import { _ } from "./chunk~f025431ab0.js";
import {
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
} from "./chunk~d3515eca4e.js";
import {
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
  _,
} from "./chunk~e464778a03.js";
import { _, _, _, _ } from "./chunk~0ef0cd2c00.js";
var _ = _(_(), 1),
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.bincremental || _(_._()),
        _.Message.initialize(this, _, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            bincremental: {
              _: 1,
              _: _.readBool,
              _: _.writeBool,
            },
            friends: {
              _: 2,
              _: _,
              _: !0,
              _: !0,
            },
            max_friend_count: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            active_friend_count: {
              _: 4,
              _: _.readUint32,
              _: _.writeUint32,
            },
            friends_limit_hit: {
              _: 5,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientFriendsList`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.ulfriendid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            ulfriendid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            efriendrelationship: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientFriendsList_Friend`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.persona_state_requested || _(_._()),
        _.Message.initialize(this, _, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            persona_state_requested: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            friends: {
              _: 2,
              _: !0,
              _: !0,
              _: _.readFixed64String,
              pbr: _.readPackedFixed64String,
              _: _.writeRepeatedFixed64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientRequestFriendData`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.persona_state || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            persona_state: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            player_name: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            is_auto_generated_name: {
              _: 3,
              _: _.readBool,
              _: _.writeBool,
            },
            high_priority: {
              _: 4,
              _: _.readBool,
              _: _.writeBool,
            },
            persona_set_by_user: {
              _: 5,
              _: _.readBool,
              _: _.writeBool,
            },
            persona_state_flags: {
              _: 6,
              _: 0,
              _: _.readUint32,
              _: _.writeUint32,
            },
            need_persona_response: {
              _: 7,
              _: _.readBool,
              _: _.writeBool,
            },
            is_client_idle: {
              _: 8,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientChangeStatus`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.status_flags || _(_._()),
        _.Message.initialize(this, _, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            status_flags: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            friends: {
              _: 2,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientPersonaState`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.friendid || _(_._()),
        _.Message.initialize(this, _, 0, -1, [71, 82], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            friendid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            persona_state: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            game_played_app_id: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            game_server_ip: {
              _: 4,
              _: _.readUint32,
              _: _.writeUint32,
            },
            game_server_port: {
              _: 5,
              _: _.readUint32,
              _: _.writeUint32,
            },
            persona_state_flags: {
              _: 6,
              _: _.readUint32,
              _: _.writeUint32,
            },
            online_session_instances: {
              _: 7,
              _: _.readUint32,
              _: _.writeUint32,
            },
            persona_set_by_user: {
              _: 10,
              _: _.readBool,
              _: _.writeBool,
            },
            player_name: {
              _: 15,
              _: _.readString,
              _: _.writeString,
            },
            query_port: {
              _: 20,
              _: _.readUint32,
              _: _.writeUint32,
            },
            steamid_source: {
              _: 25,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            avatar_hash: {
              _: 31,
              _: _.readBytes,
              _: _.writeBytes,
            },
            last_logoff: {
              _: 45,
              _: _.readUint32,
              _: _.writeUint32,
            },
            last_logon: {
              _: 46,
              _: _.readUint32,
              _: _.writeUint32,
            },
            last_seen_online: {
              _: 47,
              _: _.readUint32,
              _: _.writeUint32,
            },
            clan_rank: {
              _: 50,
              _: _.readUint32,
              _: _.writeUint32,
            },
            game_name: {
              _: 55,
              _: _.readString,
              _: _.writeString,
            },
            gameid: {
              _: 56,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            game_data_blob: {
              _: 60,
              _: _.readBytes,
              _: _.writeBytes,
            },
            clan_data: {
              _: 64,
              _: _,
            },
            clan_tag: {
              _: 65,
              _: _.readString,
              _: _.writeString,
            },
            rich_presence: {
              _: 71,
              _: _,
              _: !0,
              _: !0,
            },
            broadcast_id: {
              _: 72,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            game_lobby_id: {
              _: 73,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            watching_broadcast_accountid: {
              _: 74,
              _: _.readUint32,
              _: _.writeUint32,
            },
            watching_broadcast_appid: {
              _: 75,
              _: _.readUint32,
              _: _.writeUint32,
            },
            watching_broadcast_viewers: {
              _: 76,
              _: _.readUint32,
              _: _.writeUint32,
            },
            watching_broadcast_title: {
              _: 77,
              _: _.readString,
              _: _.writeString,
            },
            is_community_banned: {
              _: 78,
              _: _.readBool,
              _: _.writeBool,
            },
            player_name_pending_review: {
              _: 79,
              _: _.readBool,
              _: _.writeBool,
            },
            avatar_pending_review: {
              _: 80,
              _: _.readBool,
              _: _.writeBool,
            },
            on_steam_deck: {
              _: 81,
              _: _.readBool,
              _: _.writeBool,
            },
            other_game_data: {
              _: 82,
              _: _,
              _: !0,
              _: !0,
            },
            gaming_device_type: {
              _: 83,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientPersonaState_Friend`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.ogg_app_id || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            ogg_app_id: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            chat_group_id: {
              _: 2,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientPersonaState_Friend_ClanData`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.key || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            key: {
              _: 1,
              _: _.readString,
              _: _.writeString,
            },
            value: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientPersonaState_Friend_KV`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.gameid || _(_._()),
        _.Message.initialize(this, _, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            gameid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            rich_presence: {
              _: 2,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientPersonaState_Friend_OtherGameData`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            groupname: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            steamid_friends: {
              _: 3,
              _: !0,
              _: !0,
              _: _.readFixed64String,
              pbr: _.readPackedFixed64String,
              _: _.writeRepeatedFixed64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientCreateFriendsGroup`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.eresult || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            eresult: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            groupid: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientCreateFriendsGroupResponse`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            groupid: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientDeleteFriendsGroup`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.eresult || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            eresult: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientDeleteFriendsGroupResponse`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.groupid || _(_._()),
        _.Message.initialize(this, _, 0, -1, [3, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            groupid: {
              _: 1,
              _: _.readInt32,
              _: _.writeInt32,
            },
            groupname: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            steamid_friends_added: {
              _: 3,
              _: !0,
              _: !0,
              _: _.readFixed64String,
              pbr: _.readPackedFixed64String,
              _: _.writeRepeatedFixed64String,
            },
            steamid_friends_removed: {
              _: 4,
              _: !0,
              _: !0,
              _: _.readFixed64String,
              pbr: _.readPackedFixed64String,
              _: _.writeRepeatedFixed64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientManageFriendsGroup`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.eresult || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            eresult: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientManageFriendsGroupResponse`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.groupid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            groupid: {
              _: 1,
              _: _.readInt32,
              _: _.writeInt32,
            },
            steamiduser: {
              _: 2,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientAddFriendToGroup`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.eresult || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            eresult: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientAddFriendToGroupResponse`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.groupid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            groupid: {
              _: 1,
              _: _.readInt32,
              _: _.writeInt32,
            },
            steamiduser: {
              _: 2,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientRemoveFriendFromGroup`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.eresult || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            eresult: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientRemoveFriendFromGroupResponse`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientGetEmoticonList`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.emoticons || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1, 2, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            emoticons: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
            stickers: {
              _: 2,
              _: _,
              _: !0,
              _: !0,
            },
            effects: {
              _: 3,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientEmoticonList`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.name || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            name: {
              _: 1,
              _: _.readString,
              _: _.writeString,
            },
            count: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
            time_last_used: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            use_count: {
              _: 4,
              _: _.readUint32,
              _: _.writeUint32,
            },
            time_received: {
              _: 5,
              _: _.readUint32,
              _: _.writeUint32,
            },
            appid: {
              _: 6,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientEmoticonList_Emoticon`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.name || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            name: {
              _: 1,
              _: _.readString,
              _: _.writeString,
            },
            count: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
            time_received: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            appid: {
              _: 4,
              _: _.readUint32,
              _: _.writeUint32,
            },
            time_last_used: {
              _: 5,
              _: _.readUint32,
              _: _.writeUint32,
            },
            use_count: {
              _: 6,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientEmoticonList_Sticker`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.name || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            name: {
              _: 1,
              _: _.readString,
              _: _.writeString,
            },
            count: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
            time_received: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            infinite_use: {
              _: 4,
              _: _.readBool,
              _: _.writeBool,
            },
            appid: {
              _: 5,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CMsgClientEmoticonList_Effect`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetRecentPlaytimeSessionsForChild_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.sessions || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            sessions: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetRecentPlaytimeSessionsForChild_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.time_start || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            time_start: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            time_end: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            appid: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            device_type: {
              _: 4,
              _: _.readUint32,
              _: _.writeUint32,
            },
            disconnected: {
              _: 5,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetRecentPlaytimeSessionsForChild_Response_PlaytimeSession`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.min_last_played || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            min_last_played: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetLastPlayedTimes_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.games || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            games: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetLastPlayedTimes_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.appid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            appid: {
              _: 1,
              _: _.readInt32,
              _: _.writeInt32,
            },
            last_playtime: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            playtime_2weeks: {
              _: 3,
              _: _.readInt32,
              _: _.writeInt32,
            },
            playtime_forever: {
              _: 4,
              _: _.readInt32,
              _: _.writeInt32,
            },
            first_playtime: {
              _: 5,
              _: _.readUint32,
              _: _.writeUint32,
            },
            playtime_windows_forever: {
              _: 6,
              _: _.readInt32,
              _: _.writeInt32,
            },
            playtime_mac_forever: {
              _: 7,
              _: _.readInt32,
              _: _.writeInt32,
            },
            playtime_linux_forever: {
              _: 8,
              _: _.readInt32,
              _: _.writeInt32,
            },
            playtime_deck_forever: {
              _: 16,
              _: _.readInt32,
              _: _.writeInt32,
            },
            first_windows_playtime: {
              _: 9,
              _: _.readUint32,
              _: _.writeUint32,
            },
            first_mac_playtime: {
              _: 10,
              _: _.readUint32,
              _: _.writeUint32,
            },
            first_linux_playtime: {
              _: 11,
              _: _.readUint32,
              _: _.writeUint32,
            },
            first_deck_playtime: {
              _: 17,
              _: _.readUint32,
              _: _.writeUint32,
            },
            last_windows_playtime: {
              _: 12,
              _: _.readUint32,
              _: _.writeUint32,
            },
            last_mac_playtime: {
              _: 13,
              _: _.readUint32,
              _: _.writeUint32,
            },
            last_linux_playtime: {
              _: 14,
              _: _.readUint32,
              _: _.writeUint32,
            },
            last_deck_playtime: {
              _: 18,
              _: _.readUint32,
              _: _.writeUint32,
            },
            playtime_disconnected: {
              _: 15,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetLastPlayedTimes_Response_Game`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamids || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamids: {
              _: 1,
              _: !0,
              _: !0,
              _: _.readUint64String,
              pbr: _.readPackedUint64String,
              _: _.writeRepeatedUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.accounts || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            accounts: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.public_data || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            public_data: {
              _: 1,
              _: _,
            },
            private_data: {
              _: 2,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: !0,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            visibility_state: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
            privacy_state: {
              _: 3,
              _: _.readInt32,
              _: _.writeInt32,
            },
            profile_state: {
              _: 4,
              _: _.readInt32,
              _: _.writeInt32,
            },
            ban_expires_time: {
              _: 7,
              _: _.readUint32,
              _: _.writeUint32,
            },
            account_flags: {
              _: 8,
              _: _.readUint32,
              _: _.writeUint32,
            },
            sha_digest_avatar: {
              _: 9,
              _: _.readBytes,
              _: _.writeBytes,
            },
            persona_name: {
              _: 10,
              _: _.readString,
              _: _.writeString,
            },
            profile_url: {
              _: 11,
              _: _.readString,
              _: _.writeString,
            },
            content_country_restricted: {
              _: 12,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPublicData`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.persona_state || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            persona_state: {
              _: 1,
              _: _.readInt32,
              _: _.writeInt32,
            },
            persona_state_flags: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            time_created: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            game_id: {
              _: 4,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            game_server_steam_id: {
              _: 5,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            game_server_ip_address: {
              _: 6,
              _: _.readUint32,
              _: _.writeUint32,
            },
            game_server_port: {
              _: 7,
              _: _.readUint32,
              _: _.writeUint32,
            },
            game_extra_info: {
              _: 8,
              _: _.readString,
              _: _.writeString,
            },
            account_name: {
              _: 9,
              _: _.readString,
              _: _.writeString,
            },
            lobby_steam_id: {
              _: 10,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            rich_presence_kv: {
              _: 11,
              _: _.readString,
              _: _.writeString,
            },
            broadcast_session_id: {
              _: 12,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            watching_broadcast_accountid: {
              _: 13,
              _: _.readUint32,
              _: _.writeUint32,
            },
            watching_broadcast_appid: {
              _: 14,
              _: _.readUint32,
              _: _.writeUint32,
            },
            watching_broadcast_viewers: {
              _: 15,
              _: _.readUint32,
              _: _.writeUint32,
            },
            watching_broadcast_title: {
              _: 16,
              _: _.readString,
              _: _.writeString,
            },
            last_logoff_time: {
              _: 17,
              _: _.readUint32,
              _: _.writeUint32,
            },
            last_seen_online: {
              _: 18,
              _: _.readUint32,
              _: _.writeUint32,
            },
            game_os_type: {
              _: 19,
              _: _.readInt32,
              _: _.writeInt32,
            },
            game_device_type: {
              _: 20,
              _: _.readInt32,
              _: _.writeInt32,
            },
            game_device_name: {
              _: 21,
              _: _.readString,
              _: _.writeString,
            },
            game_is_private: {
              _: 22,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayerLinkDetails_Response_PlayerLinkDetails_AccountPrivateData`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMutualFriendsForIncomingInvites_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            mutual_friend_account_ids: {
              _: 2,
              _: !0,
              _: !0,
              _: _.readUint32,
              pbr: _.readPackedUint32,
              _: _.writeRepeatedUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_IncomingInviteMutualFriendList`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.incoming_invite_mutual_friends_lists || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            incoming_invite_mutual_friends_lists: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMutualFriendsForIncomingInvites_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            include_appinfo: {
              _: 2,
              _: _.readBool,
              _: _.writeBool,
            },
            include_played_free_games: {
              _: 3,
              _: _.readBool,
              _: _.writeBool,
            },
            appids_filter: {
              _: 4,
              _: !0,
              _: !0,
              _: _.readUint32,
              pbr: _.readPackedUint32,
              _: _.writeRepeatedUint32,
            },
            include_free_sub: {
              _: 5,
              _: _.readBool,
              _: _.writeBool,
            },
            skip_unvetted_apps: {
              _: 6,
              _: !0,
              _: _.readBool,
              _: _.writeBool,
            },
            language: {
              _: 7,
              _: _.readString,
              _: _.writeString,
            },
            include_extended_appinfo: {
              _: 8,
              _: _.readBool,
              _: _.writeBool,
            },
            include_family_licenses: {
              _: 9,
              _: _.readBool,
              _: _.writeBool,
            },
            include_all_free_games: {
              _: 10,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetOwnedGames_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.game_count || _(_._()),
        _.Message.initialize(this, _, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            game_count: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            games: {
              _: 2,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetOwnedGames_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.appid || _(_._()),
        _.Message.initialize(this, _, 0, -1, [18], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            appid: {
              _: 1,
              _: _.readInt32,
              _: _.writeInt32,
            },
            name: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            playtime_2weeks: {
              _: 3,
              _: _.readInt32,
              _: _.writeInt32,
            },
            playtime_forever: {
              _: 4,
              _: _.readInt32,
              _: _.writeInt32,
            },
            img_icon_url: {
              _: 5,
              _: _.readString,
              _: _.writeString,
            },
            has_community_visible_stats: {
              _: 7,
              _: _.readBool,
              _: _.writeBool,
            },
            playtime_windows_forever: {
              _: 8,
              _: _.readInt32,
              _: _.writeInt32,
            },
            playtime_mac_forever: {
              _: 9,
              _: _.readInt32,
              _: _.writeInt32,
            },
            playtime_linux_forever: {
              _: 10,
              _: _.readInt32,
              _: _.writeInt32,
            },
            playtime_deck_forever: {
              _: 20,
              _: _.readInt32,
              _: _.writeInt32,
            },
            rtime_last_played: {
              _: 11,
              _: _.readUint32,
              _: _.writeUint32,
            },
            capsule_filename: {
              _: 12,
              _: _.readString,
              _: _.writeString,
            },
            sort_as: {
              _: 13,
              _: _.readString,
              _: _.writeString,
            },
            has_workshop: {
              _: 14,
              _: _.readBool,
              _: _.writeBool,
            },
            has_market: {
              _: 15,
              _: _.readBool,
              _: _.writeBool,
            },
            has_dlc: {
              _: 16,
              _: _.readBool,
              _: _.writeBool,
            },
            has_leaderboards: {
              _: 17,
              _: _.readBool,
              _: _.writeBool,
            },
            content_descriptorids: {
              _: 18,
              _: !0,
              _: !0,
              _: _.readUint32,
              pbr: _.readPackedUint32,
              _: _.writeRepeatedUint32,
            },
            playtime_disconnected: {
              _: 19,
              _: _.readInt32,
              _: _.writeInt32,
            },
            family_shared: {
              _: 21,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetOwnedGames_Response_Game`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.max_age_seconds || _(_._()),
        _.Message.initialize(this, _, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            max_age_seconds: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            ignore_appids: {
              _: 2,
              _: !0,
              _: !0,
              _: _.readUint32,
              pbr: _.readPackedUint32,
              _: _.writeRepeatedUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayNext_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.last_update_time || _(_._()),
        _.Message.initialize(this, _, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            last_update_time: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            appids: {
              _: 2,
              _: !0,
              _: !0,
              _: _.readUint32,
              pbr: _.readPackedUint32,
              _: _.writeRepeatedUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPlayNext_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.play_sessions || _(_._()),
        _.Message.initialize(this, _, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            play_sessions: {
              _: 3,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RecordDisconnectedPlaytime_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.appid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            appid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            session_time_start: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            seconds: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            offline: {
              _: 4,
              _: _.readBool,
              _: _.writeBool,
            },
            owner: {
              _: 5,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RecordDisconnectedPlaytime_Request_PlayHistory`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RecordDisconnectedPlaytime_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.appid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            appid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameBadgeLevels_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.player_level || _(_._()),
        _.Message.initialize(this, _, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            player_level: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            badges: {
              _: 2,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameBadgeLevels_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.level || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            level: {
              _: 1,
              _: _.readInt32,
              _: _.writeInt32,
            },
            series: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
            border_color: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameBadgeLevels_Response_Badge`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.communityitemid || _(_._()),
        _.Message.initialize(this, _, 0, -1, [15], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            communityitemid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            image_small: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            image_large: {
              _: 3,
              _: _.readString,
              _: _.writeString,
            },
            name: {
              _: 4,
              _: _.readString,
              _: _.writeString,
            },
            item_title: {
              _: 5,
              _: _.readString,
              _: _.writeString,
            },
            item_description: {
              _: 6,
              _: _.readString,
              _: _.writeString,
            },
            appid: {
              _: 7,
              _: _.readUint32,
              _: _.writeUint32,
            },
            item_type: {
              _: 8,
              _: _.readUint32,
              _: _.writeUint32,
            },
            item_class: {
              _: 9,
              _: _.readUint32,
              _: _.writeUint32,
            },
            movie_webm: {
              _: 10,
              _: _.readString,
              _: _.writeString,
            },
            movie_mp4: {
              _: 11,
              _: _.readString,
              _: _.writeString,
            },
            movie_webm_small: {
              _: 13,
              _: _.readString,
              _: _.writeString,
            },
            movie_mp4_small: {
              _: 14,
              _: _.readString,
              _: _.writeString,
            },
            equipped_flags: {
              _: 12,
              _: _.readUint32,
              _: _.writeUint32,
            },
            profile_colors: {
              _: 15,
              _: _,
              _: !0,
              _: !0,
            },
            tiled: {
              _: 16,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `ProfileItem`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.style_name || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            style_name: {
              _: 1,
              _: _.readString,
              _: _.writeString,
            },
            color: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `ProfileItem_ProfileColor`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            language: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileBackground_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.profile_background || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            profile_background: {
              _: 1,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileBackground_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.communityitemid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            communityitemid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfileBackground_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfileBackground_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            language: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniProfileBackground_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.profile_background || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            profile_background: {
              _: 1,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniProfileBackground_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.communityitemid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            communityitemid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetMiniProfileBackground_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetMiniProfileBackground_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            language: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAvatarFrame_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.avatar_frame || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            avatar_frame: {
              _: 1,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAvatarFrame_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.communityitemid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            communityitemid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetAvatarFrame_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetAvatarFrame_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            language: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAnimatedAvatar_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.avatar || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            avatar: {
              _: 1,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAnimatedAvatar_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.communityitemid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            communityitemid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetAnimatedAvatar_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetAnimatedAvatar_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.communityitemid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            communityitemid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetSteamDeckKeyboardSkin_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetSteamDeckKeyboardSkin_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.language || _(_._()),
        _.Message.initialize(this, _, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            language: {
              _: 1,
              _: _.readString,
              _: _.writeString,
            },
            filters: {
              _: 2,
              _: !0,
              _: !0,
              _: _.readEnum,
              pbr: _.readPackedEnum,
              _: _.writeRepeatedEnum,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileItemsOwned_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.profile_backgrounds || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1, 2, 3, 4, 5, 6, 7], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            profile_backgrounds: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
            mini_profile_backgrounds: {
              _: 2,
              _: _,
              _: !0,
              _: !0,
            },
            avatar_frames: {
              _: 3,
              _: _,
              _: !0,
              _: !0,
            },
            animated_avatars: {
              _: 4,
              _: _,
              _: !0,
              _: !0,
            },
            profile_modifiers: {
              _: 5,
              _: _,
              _: !0,
              _: !0,
            },
            steam_deck_keyboard_skins: {
              _: 6,
              _: _,
              _: !0,
              _: !0,
            },
            steam_deck_startup_movies: {
              _: 7,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileItemsOwned_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            language: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileItemsEquipped_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.profile_background || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            profile_background: {
              _: 1,
              _: _,
            },
            mini_profile_background: {
              _: 2,
              _: _,
            },
            avatar_frame: {
              _: 3,
              _: _,
            },
            animated_avatar: {
              _: 4,
              _: _,
            },
            profile_modifier: {
              _: 5,
              _: _,
            },
            steam_deck_keyboard_skin: {
              _: 6,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileItemsEquipped_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.communityitemid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            communityitemid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            flags: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetEquippedProfileItemFlags_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetEquippedProfileItemFlags_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetEmoticonList_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.emoticons || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            emoticons: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetEmoticonList_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.name || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            name: {
              _: 1,
              _: _.readString,
              _: _.writeString,
            },
            count: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
            time_last_used: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            use_count: {
              _: 4,
              _: _.readUint32,
              _: _.writeUint32,
            },
            time_received: {
              _: 5,
              _: _.readUint32,
              _: _.writeUint32,
            },
            appid: {
              _: 6,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetEmoticonList_Response_Emoticon`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            badgeid: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityBadgeProgress_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.quests || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            quests: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityBadgeProgress_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.questid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            questid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            completed: {
              _: 2,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityBadgeProgress_Response_Quest`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.appid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            appid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            status_text: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_PostStatusToFriends_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_PostStatusToFriends_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            postid: {
              _: 2,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPostedStatus_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.accountid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            accountid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            postid: {
              _: 2,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            status_text: {
              _: 3,
              _: _.readString,
              _: _.writeString,
            },
            deleted: {
              _: 4,
              _: _.readBool,
              _: _.writeBool,
            },
            appid: {
              _: 5,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPostedStatus_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.postid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            postid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_DeletePostedStatus_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_DeletePostedStatus_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            language: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            max_achievements: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            appids: {
              _: 4,
              _: !0,
              _: !0,
              _: _.readUint32,
              pbr: _.readPackedUint32,
              _: _.writeRepeatedUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTopAchievementsForGames_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.games || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            games: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTopAchievementsForGames_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.statid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            statid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            bit: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            name: {
              _: 3,
              _: _.readString,
              _: _.writeString,
            },
            desc: {
              _: 4,
              _: _.readString,
              _: _.writeString,
            },
            icon: {
              _: 5,
              _: _.readString,
              _: _.writeString,
            },
            icon_gray: {
              _: 6,
              _: _.readString,
              _: _.writeString,
            },
            hidden: {
              _: 7,
              _: _.readBool,
              _: _.writeBool,
            },
            player_percent_unlocked: {
              _: 8,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTopAchievementsForGames_Response_Achievement`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.appid || _(_._()),
        _.Message.initialize(this, _, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            appid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            total_achievements: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            achievements: {
              _: 3,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTopAchievementsForGames_Response_Game`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            appid: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            sha_schema: {
              _: 3,
              _: _.readBytes,
              _: _.writeBytes,
            },
            crc_stats: {
              _: 4,
              _: _.readUint32,
              _: _.writeUint32,
            },
            crc_schema: {
              _: 5,
              _: _.readUint32,
              _: _.writeUint32,
            },
            app_running: {
              _: 6,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserStats_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.sha_schema || _(_._()),
        _.Message.initialize(this, _, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            sha_schema: {
              _: 1,
              _: _.readBytes,
              _: _.writeBytes,
            },
            crc_stats: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            schema: {
              _: 3,
              _: _.readBytes,
              _: _.writeBytes,
            },
            stats: {
              _: 4,
              _: _,
              _: !0,
              _: !0,
            },
            crc_schema: {
              _: 5,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserStats_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.achievement_bit || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            achievement_bit: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            unlock_time: {
              _: 2,
              _: _.readFixed32,
              _: _.writeFixed32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserStats_Response_Unlock_Time`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.stat_id || _(_._()),
        _.Message.initialize(this, _, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            stat_id: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            stat_value: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            unlock_times: {
              _: 3,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserStats_Response_Stats`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            language: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            appids: {
              _: 3,
              _: !0,
              _: !0,
              _: _.readUint32,
              pbr: _.readPackedUint32,
              _: _.writeRepeatedUint32,
            },
            include_unvetted_apps: {
              _: 4,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAchievementsProgress_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.achievement_progress || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            achievement_progress: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAchievementsProgress_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.appid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            appid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            unlocked: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            total: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            percentage: {
              _: 4,
              _: _.readFloat,
              _: _.writeFloat,
            },
            all_unlocked: {
              _: 5,
              _: _.readBool,
              _: _.writeBool,
            },
            cache_time: {
              _: 6,
              _: _.readUint32,
              _: _.writeUint32,
            },
            vetted: {
              _: 7,
              _: _.readBool,
              _: _.writeBool,
            },
            groups_completed_base: {
              _: 8,
              _: _.readUint32,
              _: _.writeUint32,
            },
            groups_total_base: {
              _: 9,
              _: _.readUint32,
              _: _.writeUint32,
            },
            groups_completed_dlc: {
              _: 10,
              _: _.readUint32,
              _: _.writeUint32,
            },
            groups_total_dlc: {
              _: 11,
              _: _.readUint32,
              _: _.writeUint32,
            },
            base_game_total: {
              _: 12,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetAchievementsProgress_Response_AchievementProgress`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, [5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            skip_unvetted_apps: {
              _: 2,
              _: !1,
              _: _.readBool,
              _: _.writeBool,
            },
            language: {
              _: 3,
              _: _.readString,
              _: _.writeString,
            },
            include_groups_without_progress: {
              _: 4,
              _: !1,
              _: _.readBool,
              _: _.writeBool,
            },
            appids: {
              _: 5,
              _: !0,
              _: !0,
              _: _.readUint32,
              pbr: _.readPackedUint32,
              _: _.writeRepeatedUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGamesWithAchievementProgress_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.groups || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            groups: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGamesWithAchievementProgress_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.appid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            appid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            groupid: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            dlcappid: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            localized_name: {
              _: 4,
              _: _.readString,
              _: _.writeString,
            },
            completion_achievements: {
              _: 5,
              _: _.readUint32,
              _: _.writeUint32,
            },
            completed_achievements: {
              _: 6,
              _: _.readUint32,
              _: _.writeUint32,
            },
            is_achievable: {
              _: 7,
              _: _.readBool,
              _: _.writeBool,
            },
            is_completed: {
              _: 8,
              _: _.readBool,
              _: _.writeBool,
            },
            time_completed: {
              _: 9,
              _: _.readFixed32,
              _: _.writeFixed32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGamesWithAchievementProgress_Response_GroupProgress`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.appid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            appid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            language: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            hash_only: {
              _: 3,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameAchievements_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.achievements || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            achievements: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
            schema_version: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
            groups: {
              _: 3,
              _: _,
              _: !0,
              _: !0,
            },
            schema_hash: {
              _: 4,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameAchievements_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.internal_name || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            internal_name: {
              _: 1,
              _: _.readString,
              _: _.writeString,
            },
            localized_name: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            localized_desc: {
              _: 3,
              _: _.readString,
              _: _.writeString,
            },
            icon: {
              _: 4,
              _: _.readString,
              _: _.writeString,
            },
            icon_gray: {
              _: 5,
              _: _.readString,
              _: _.writeString,
            },
            hidden: {
              _: 6,
              _: _.readBool,
              _: _.writeBool,
            },
            player_percent_unlocked: {
              _: 7,
              _: _.readString,
              _: _.writeString,
            },
            internal_key: {
              _: 8,
              _: _.readUint32,
              _: _.writeUint32,
            },
            min_progress_int: {
              _: 9,
              _: _.readInt32,
              _: _.writeInt32,
            },
            max_progress_int: {
              _: 10,
              _: _.readInt32,
              _: _.writeInt32,
            },
            groupid: {
              _: 11,
              _: _.readUint32,
              _: _.writeUint32,
            },
            archived: {
              _: 12,
              _: _.readBool,
              _: _.writeBool,
            },
            progress_type: {
              _: 13,
              _: _.readEnum,
              _: _.writeEnum,
            },
            min_progress_float: {
              _: 14,
              _: _.readFloat,
              _: _.writeFloat,
            },
            max_progress_float: {
              _: 15,
              _: _.readFloat,
              _: _.writeFloat,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameAchievements_Response_Achievement`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.groupid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            groupid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            localized_name: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            dlcappid: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            archived: {
              _: 4,
              _: _.readBool,
              _: _.writeBool,
            },
            developeronly: {
              _: 5,
              _: _.readBool,
              _: _.writeBool,
            },
            order: {
              _: 6,
              _: _.readUint32,
              _: _.writeUint32,
            },
            ispublic: {
              _: 7,
              _: _.readBool,
              _: _.writeBool,
            },
            total_achievements: {
              _: 8,
              _: _.readUint32,
              _: _.writeUint32,
            },
            completion_achievements: {
              _: 9,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGameAchievements_Response_Group`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            appid: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserAchievements_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.achievements || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            achievements: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
            schema_version: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
            schema_hash: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            groups: {
              _: 4,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserAchievements_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.internal_key || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            internal_key: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            unlocked: {
              _: 2,
              _: _.readBool,
              _: _.writeBool,
            },
            unlock_time: {
              _: 3,
              _: _.readFixed32,
              _: _.writeFixed32,
            },
            progress_int: {
              _: 4,
              _: _.readInt32,
              _: _.writeInt32,
            },
            progress_float: {
              _: 5,
              _: _.readFloat,
              _: _.writeFloat,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserAchievements_Response_Achievement`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.groupid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            groupid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            is_achievable: {
              _: 2,
              _: _.readBool,
              _: _.writeBool,
            },
            completed_achievements: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            is_completed: {
              _: 4,
              _: _.readBool,
              _: _.writeBool,
            },
            time_completed: {
              _: 9,
              _: _.readFixed32,
              _: _.writeFixed32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetUserAchievements_Response_Group`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.appid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            appid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGlobalAchievementPercentages_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.achievements || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            achievements: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
            groups: {
              _: 2,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGlobalAchievementPercentages_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.internal_key || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            internal_key: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            player_percent_unlocked: {
              _: 2,
              _: _.readFloat,
              _: _.writeFloat,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGlobalAchievementPercentages_Response_Achievement`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.groupid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            groupid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            player_percent_completed: {
              _: 2,
              _: _.readFloat,
              _: _.writeFloat,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetGlobalAchievementPercentages_Response_Group`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFavoriteBadge_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.has_favorite_badge || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            has_favorite_badge: {
              _: 1,
              _: _.readBool,
              _: _.writeBool,
            },
            badgeid: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            communityitemid: {
              _: 3,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            item_type: {
              _: 4,
              _: _.readUint32,
              _: _.writeUint32,
            },
            border_color: {
              _: 5,
              _: _.readUint32,
              _: _.writeUint32,
            },
            appid: {
              _: 6,
              _: _.readUint32,
              _: _.writeUint32,
            },
            level: {
              _: 7,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFavoriteBadge_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.communityitemid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            communityitemid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            badgeid: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetFavoriteBadge_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetFavoriteBadge_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.slot || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            slot: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            appid: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            publishedfileid: {
              _: 3,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            item_assetid: {
              _: 4,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            item_contextid: {
              _: 5,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            notes: {
              _: 6,
              _: _.readString,
              _: _.writeString,
            },
            title: {
              _: 7,
              _: _.readString,
              _: _.writeString,
            },
            accountid: {
              _: 8,
              _: _.readUint32,
              _: _.writeUint32,
            },
            badgeid: {
              _: 9,
              _: _.readUint32,
              _: _.writeUint32,
            },
            border_color: {
              _: 10,
              _: _.readUint32,
              _: _.writeUint32,
            },
            item_classid: {
              _: 11,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            item_instanceid: {
              _: 12,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            ban_check_result: {
              _: 13,
              _: _.readEnum,
              _: _.writeEnum,
            },
            replay_year: {
              _: 14,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `ProfileCustomizationSlot`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.customization_type || _(_._()),
        _.Message.initialize(this, _, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            customization_type: {
              _: 1,
              _: _.readEnum,
              _: _.writeEnum,
            },
            large: {
              _: 2,
              _: _.readBool,
              _: _.writeBool,
            },
            slots: {
              _: 3,
              _: _,
              _: !0,
              _: !0,
            },
            active: {
              _: 4,
              _: _.readBool,
              _: _.writeBool,
            },
            customization_style: {
              _: 5,
              _: _.readEnum,
              _: _.writeEnum,
            },
            purchaseid: {
              _: 6,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            level: {
              _: 7,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `ProfileCustomization`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.theme_id || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            theme_id: {
              _: 1,
              _: _.readString,
              _: _.writeString,
            },
            title: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `ProfileTheme`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.hide_profile_awards || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            hide_profile_awards: {
              _: 1,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `ProfilePreferences`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            include_inactive_customizations: {
              _: 2,
              _: _.readBool,
              _: _.writeBool,
            },
            include_purchased_customizations: {
              _: 3,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileCustomization_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.customizations || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            customizations: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
            slots_available: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            profile_theme: {
              _: 3,
              _: _,
            },
            purchased_customizations: {
              _: 4,
              _: _,
              _: !0,
              _: !0,
            },
            profile_preferences: {
              _: 5,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileCustomization_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.purchaseid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            purchaseid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            customization_type: {
              _: 2,
              _: _.readEnum,
              _: _.writeEnum,
            },
            level: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileCustomization_Response_PurchasedCustomization`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedProfileCustomizations_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.purchased_customizations || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            purchased_customizations: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedProfileCustomizations_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.purchaseid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            purchaseid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            customization_type: {
              _: 2,
              _: _.readEnum,
              _: _.writeEnum,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedProfileCustomizations_Response_PurchasedCustomization`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.purchased_customizations || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            purchased_customizations: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
            upgraded_customizations: {
              _: 2,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.customization_type || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            customization_type: {
              _: 1,
              _: _.readEnum,
              _: _.writeEnum,
            },
            count: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_PurchasedCustomization`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.customization_type || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            customization_type: {
              _: 1,
              _: _.readEnum,
              _: _.writeEnum,
            },
            level: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPurchasedAndUpgradedProfileCustomizations_Response_UpgradedCustomization`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileThemesAvailable_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.profile_themes || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            profile_themes: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetProfileThemesAvailable_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.theme_id || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            theme_id: {
              _: 1,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfileTheme_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfileTheme_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.profile_preferences || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            profile_preferences: {
              _: 1,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfilePreferences_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetProfilePreferences_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.appid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            appid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            include_family_licenses: {
              _: 2,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFriendsGameplayInfo_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.your_info || _(_._()),
        _.Message.initialize(this, _, 0, -1, [2, 3, 4, 5, 6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            your_info: {
              _: 1,
              _: _,
            },
            in_game: {
              _: 2,
              _: _,
              _: !0,
              _: !0,
            },
            played_recently: {
              _: 3,
              _: _,
              _: !0,
              _: !0,
            },
            played_ever: {
              _: 4,
              _: _,
              _: !0,
              _: !0,
            },
            owns: {
              _: 5,
              _: _,
              _: !0,
              _: !0,
            },
            in_wishlist: {
              _: 6,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFriendsGameplayInfo_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            minutes_played: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            minutes_played_forever: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFriendsGameplayInfo_Response_FriendsGameplayInfo`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            minutes_played: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            minutes_played_forever: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            in_wishlist: {
              _: 4,
              _: _.readBool,
              _: _.writeBool,
            },
            owned: {
              _: 5,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetFriendsGameplayInfo_Response_OwnGameplayInfo`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTimeSSAAccepted_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.time_ssa_accepted || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            time_ssa_accepted: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            time_ssa_updated: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            time_chinassa_accepted: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTimeSSAAccepted_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.agreement_type || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            agreement_type: {
              _: 1,
              _: _.readEnum,
              _: _.writeEnum,
            },
            time_signed_utc: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_AcceptSSA_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_AcceptSSA_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNicknameList_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.nicknames || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            nicknames: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNicknameList_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.accountid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            accountid: {
              _: 1,
              _: _.readFixed32,
              _: _.writeFixed32,
            },
            nickname: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNicknameList_Response_PlayerNickname`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.accountid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            accountid: {
              _: 1,
              _: _.readFixed32,
              _: _.writeFixed32,
            },
            nickname: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            notifications_showingame: {
              _: 3,
              _: _.readEnum,
              _: _.writeEnum,
            },
            notifications_showonline: {
              _: 4,
              _: _.readEnum,
              _: _.writeEnum,
            },
            notifications_showmessages: {
              _: 5,
              _: _.readEnum,
              _: _.writeEnum,
            },
            sounds_showingame: {
              _: 6,
              _: _.readEnum,
              _: _.writeEnum,
            },
            sounds_showonline: {
              _: 7,
              _: _.readEnum,
              _: _.writeEnum,
            },
            sounds_showmessages: {
              _: 8,
              _: _.readEnum,
              _: _.writeEnum,
            },
            notifications_sendmobile: {
              _: 9,
              _: _.readEnum,
              _: _.writeEnum,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `PerFriendPreferences`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPerFriendPreferences_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.preferences || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            preferences: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPerFriendPreferences_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.preferences || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            preferences: {
              _: 1,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetPerFriendPreferences_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetPerFriendPreferences_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_AddFriend_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.invite_sent || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            invite_sent: {
              _: 1,
              _: _.readBool,
              _: _.writeBool,
            },
            friend_relationship: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            result: {
              _: 3,
              _: _.readInt32,
              _: _.writeInt32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_AddFriend_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RemoveFriend_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.friend_relationship || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            friend_relationship: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_RemoveFriend_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            unignore: {
              _: 2,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_IgnoreFriend_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.friend_relationship || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            friend_relationship: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_IgnoreFriend_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.parenthesize_nicknames || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            parenthesize_nicknames: {
              _: 4,
              _: !1,
              _: _.readBool,
              _: _.writeBool,
            },
            text_filter_setting: {
              _: 5,
              _: _.readEnum,
              _: _.writeEnum,
            },
            text_filter_ignore_friends: {
              _: 6,
              _: !0,
              _: _.readBool,
              _: _.writeBool,
            },
            text_filter_words_revision: {
              _: 7,
              _: _.readUint32,
              _: _.writeUint32,
            },
            timestamp_updated: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_CommunityPreferences`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityPreferences_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.preferences || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            preferences: {
              _: 1,
              _: _,
            },
            content_descriptor_preferences: {
              _: 2,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetCommunityPreferences_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.preferences || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            preferences: {
              _: 1,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetCommunityPreferences_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_SetCommunityPreferences_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.text_filter_custom_banned_words || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            text_filter_custom_banned_words: {
              _: 1,
              _: !0,
              _: !0,
              _: _.readString,
              _: _.writeRepeatedString,
            },
            text_filter_custom_clean_words: {
              _: 2,
              _: !0,
              _: !0,
              _: _.readString,
              _: _.writeRepeatedString,
            },
            text_filter_words_revision: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_TextFilterWords`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTextFilterWords_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.words || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            words: {
              _: 1,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetTextFilterWords_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.language || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            language: {
              _: 1,
              _: _.readInt32,
              _: _.writeInt32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNewSteamAnnouncementState_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.state || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            state: {
              _: 1,
              _: _.readEnum,
              _: _.writeEnum,
            },
            announcement_headline: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            announcement_url: {
              _: 3,
              _: _.readString,
              _: _.writeString,
            },
            time_posted: {
              _: 4,
              _: _.readUint32,
              _: _.writeUint32,
            },
            announcement_gid: {
              _: 5,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetNewSteamAnnouncementState_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.announcement_gid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            announcement_gid: {
              _: 1,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
            time_posted: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_UpdateSteamAnnouncementLastRead_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_UpdateSteamAnnouncementLastRead_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.privacy_state || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            privacy_state: {
              _: 1,
              _: _.readInt32,
              _: _.writeInt32,
            },
            privacy_state_inventory: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
            privacy_state_gifts: {
              _: 3,
              _: _.readInt32,
              _: _.writeInt32,
            },
            privacy_state_ownedgames: {
              _: 4,
              _: _.readInt32,
              _: _.writeInt32,
            },
            privacy_state_playtime: {
              _: 5,
              _: _.readInt32,
              _: _.writeInt32,
            },
            privacy_state_friendslist: {
              _: 6,
              _: _.readInt32,
              _: _.writeInt32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPrivacySettings`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPrivacySettings_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.privacy_settings || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            privacy_settings: {
              _: 1,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetPrivacySettings_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.appid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            appid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetDurationControl_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.is_enabled || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            is_enabled: {
              _: 1,
              _: _.readBool,
              _: _.writeBool,
            },
            seconds: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
            seconds_today: {
              _: 3,
              _: _.readInt32,
              _: _.writeInt32,
            },
            is_steamchina_account: {
              _: 4,
              _: _.readBool,
              _: _.writeBool,
            },
            is_age_verified: {
              _: 5,
              _: _.readBool,
              _: _.writeBool,
            },
            seconds_allowed_today: {
              _: 6,
              _: _.readUint32,
              _: _.writeUint32,
            },
            age_verification_pending: {
              _: 7,
              _: _.readBool,
              _: _.writeBool,
            },
            block_minors: {
              _: 8,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetDurationControl_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.steamid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            steamid: {
              _: 1,
              _: _.readFixed64String,
              _: _.writeFixed64String,
            },
            appid: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            language: {
              _: 3,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.level || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            level: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            persona_name: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            avatar_hash: {
              _: 3,
              _: _.readString,
              _: _.writeString,
            },
            nickname: {
              _: 4,
              _: _.readString,
              _: _.writeString,
            },
            favorite_badge: {
              _: 5,
              _: _,
            },
            playtime: {
              _: 6,
              _: _,
            },
            in_game: {
              _: 7,
              _: _,
            },
            mini_profile_background: {
              _: 8,
              _: _,
            },
            avatar_frame: {
              _: 9,
              _: _,
            },
            animated_avatar: {
              _: 10,
              _: _,
            },
            golden_profile_appid: {
              _: 11,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.badgeid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            badgeid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            appid: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            border_color: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            level: {
              _: 4,
              _: _.readUint32,
              _: _.writeUint32,
            },
            _: {
              _: 5,
              _: _.readUint32,
              _: _.writeUint32,
            },
            name: {
              _: 6,
              _: _.readString,
              _: _.writeString,
            },
            icon: {
              _: 7,
              _: _.readString,
              _: _.writeString,
            },
            game_name: {
              _: 8,
              _: _.readString,
              _: _.writeString,
            },
            completion_time: {
              _: 9,
              _: _.readUint32,
              _: _.writeUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response_FavoriteBadge`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.playtime_2weeks || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            playtime_2weeks: {
              _: 1,
              _: _.readInt32,
              _: _.writeInt32,
            },
            playtime_forever: {
              _: 2,
              _: _.readInt32,
              _: _.writeInt32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response_Playtime`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.key || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            key: {
              _: 1,
              _: _.readString,
              _: _.writeString,
            },
            value: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response_RichPresenceKey`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.is_non_steam || _(_._()),
        _.Message.initialize(this, _, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            is_non_steam: {
              _: 1,
              _: _.readBool,
              _: _.writeBool,
            },
            name: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            appid: {
              _: 3,
              _: _.readUint32,
              _: _.writeUint32,
            },
            rich_presence: {
              _: 4,
              _: _,
              _: !0,
              _: !0,
            },
            os_type: {
              _: 5,
              _: _.readInt32,
              _: _.writeInt32,
            },
            gaming_device_type: {
              _: 6,
              _: _.readInt32,
              _: _.writeInt32,
            },
            device_name: {
              _: 7,
              _: _.readString,
              _: _.writeString,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_GetMiniprofileData_Response_InGame`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.games || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            games: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_LastPlayedTimes_Notification`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.accountid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            accountid: {
              _: 1,
              _: _.readFixed32,
              _: _.writeFixed32,
            },
            nickname: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            is_echo_to_self: {
              _: 3,
              _: _.readBool,
              _: _.writeBool,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_FriendNicknameChanged_Notification`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.accountid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            accountid: {
              _: 1,
              _: _.readFixed32,
              _: _.writeFixed32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_FriendEquippedProfileItemsChanged_Notification`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.state || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            state: {
              _: 1,
              _: _.readEnum,
              _: _.writeEnum,
            },
            announcement_headline: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            announcement_url: {
              _: 3,
              _: _.readString,
              _: _.writeString,
            },
            time_posted: {
              _: 4,
              _: _.readUint32,
              _: _.writeUint32,
            },
            announcement_gid: {
              _: 5,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_NewSteamAnnouncementState_Notification`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.preferences || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            preferences: {
              _: 1,
              _: _,
            },
            content_descriptor_preferences: {
              _: 2,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_CommunityPreferencesChanged_Notification`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.words || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            words: {
              _: 1,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_TextFilterWordsChanged_Notification`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.accountid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            accountid: {
              _: 1,
              _: _.readFixed32,
              _: _.writeFixed32,
            },
            preferences: {
              _: 2,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_PerFriendPreferencesChanged_Notification`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.privacy_settings || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            privacy_settings: {
              _: 1,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CPlayer_PrivacySettingsChanged_Notification`;
    }
  },
  _;
(function (_) {
  function _(_, _, _) {
    return _.SendMsg(
      `Player.GetRecentPlaytimeSessionsForChild#1`,
      _(_, _, _),
      _,
      {
        bConstMethod: !0,
        ePrivilege: 1,
        rgBrowserAPISites: [`all`],
      },
    );
  }
  _.GetRecentPlaytimeSessionsForChild = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetPlayerLinkDetails#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`all`],
    });
  }
  _.GetPlayerLinkDetails = _;
  function _(_, _, _) {
    return _.SendMsg(
      `Player.GetMutualFriendsForIncomingInvites#1`,
      _(_, _, _),
      _,
      {
        bConstMethod: !0,
        ePrivilege: 1,
      },
    );
  }
  _.GetMutualFriendsForIncomingInvites = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetOwnedGames#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`all`],
    });
  }
  _.GetOwnedGames = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetPlayNext#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  _.GetPlayNext = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetFriendsGameplayInfo#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  _.GetFriendsGameplayInfo = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetGameBadgeLevels#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  _.GetGameBadgeLevels = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetProfileBackground#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  _.GetProfileBackground = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.SetProfileBackground#1`, _(_, _, _), _, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  _.SetProfileBackground = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetMiniProfileBackground#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  _.GetMiniProfileBackground = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.SetMiniProfileBackground#1`, _(_, _, _), _, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  _.SetMiniProfileBackground = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetAvatarFrame#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  _.GetAvatarFrame = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.SetAvatarFrame#1`, _(_, _, _), _, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  _.SetAvatarFrame = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetAnimatedAvatar#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  _.GetAnimatedAvatar = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.SetAnimatedAvatar#1`, _(_, _, _), _, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  _.SetAnimatedAvatar = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.SetSteamDeckKeyboardSkin#1`, _(_, _, _), _, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  _.SetSteamDeckKeyboardSkin = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetProfileItemsOwned#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  _.GetProfileItemsOwned = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetProfileItemsEquipped#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  _.GetProfileItemsEquipped = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.SetEquippedProfileItemFlags#1`, _(_, _, _), _, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  _.SetEquippedProfileItemFlags = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetEmoticonList#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  _.GetEmoticonList = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetCommunityBadgeProgress#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`all`],
    });
  }
  _.GetCommunityBadgeProgress = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetTopAchievementsForGames#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`community`],
    });
  }
  _.GetTopAchievementsForGames = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetAchievementsProgress#1`, _(_, _, _), _, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`all`],
    });
  }
  _.GetAchievementsProgress = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetGameAchievements#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  _.GetGameAchievements = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetUserAchievements#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  _.GetUserAchievements = _;
  function _(_, _, _) {
    return _.SendMsg(
      `Player.GetGlobalAchievementPercentages#1`,
      _(_, _, _),
      _,
      {
        bConstMethod: !0,
        ePrivilege: 2,
        eWebAPIKeyRequirement: 1,
        rgBrowserAPISites: [`all`],
      },
    );
  }
  _.GetGlobalAchievementPercentages = _;
  function _(_, _, _) {
    return _.SendMsg(
      `Player.GetGamesWithAchievementProgress#1`,
      _(_, _, _),
      _,
      {
        bConstMethod: !0,
        ePrivilege: 2,
        rgBrowserAPISites: [`community`],
      },
    );
  }
  _.GetGamesWithAchievementProgress = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetUserStats#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 2,
    });
  }
  _.GetUserStats = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetFavoriteBadge#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  _.GetFavoriteBadge = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.SetFavoriteBadge#1`, _(_, _, _), _, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  _.SetFavoriteBadge = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetProfileCustomization#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  _.GetProfileCustomization = _;
  function _(_, _, _) {
    return _.SendMsg(
      `Player.GetPurchasedProfileCustomizations#1`,
      _(_, _, _),
      _,
      {
        bConstMethod: !0,
        ePrivilege: 2,
        eWebAPIKeyRequirement: 1,
      },
    );
  }
  _.GetPurchasedProfileCustomizations = _;
  function _(_, _, _) {
    return _.SendMsg(
      `Player.GetPurchasedAndUpgradedProfileCustomizations#1`,
      _(_, _, _),
      _,
      {
        bConstMethod: !0,
        ePrivilege: 2,
        eWebAPIKeyRequirement: 1,
        rgBrowserAPISites: [`store`],
      },
    );
  }
  _.GetPurchasedAndUpgradedProfileCustomizations = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetProfileThemesAvailable#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  _.GetProfileThemesAvailable = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.SetProfileTheme#1`, _(_, _, _), _, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`],
    });
  }
  _.SetProfileTheme = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.SetProfilePreferences#1`, _(_, _, _), _, {
      ePrivilege: 1,
    });
  }
  _.SetProfilePreferences = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.PostStatusToFriends#1`, _(_, _, _), _, {
      ePrivilege: 3,
      rgBrowserAPISites: [`all`],
    });
  }
  _.PostStatusToFriends = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetPostedStatus#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  _.GetPostedStatus = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.DeletePostedStatus#1`, _(_, _, _), _, {
      ePrivilege: 1,
    });
  }
  _.DeletePostedStatus = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.ClientGetLastPlayedTimes#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  _.ClientGetLastPlayedTimes = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetTimeSSAAccepted#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  _.GetTimeSSAAccepted = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.AcceptSSA#1`, _(_, _, _), _, {
      ePrivilege: 1,
    });
  }
  _.AcceptSSA = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetNicknameList#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  _.GetNicknameList = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetPerFriendPreferences#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  _.GetPerFriendPreferences = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.SetPerFriendPreferences#1`, _(_, _, _), _, {
      ePrivilege: 1,
    });
  }
  _.SetPerFriendPreferences = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.AddFriend#1`, _(_, _, _), _, {
      ePrivilege: 1,
    });
  }
  _.AddFriend = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.RemoveFriend#1`, _(_, _, _), _, {
      ePrivilege: 1,
    });
  }
  _.RemoveFriend = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.IgnoreFriend#1`, _(_, _, _), _, {
      ePrivilege: 1,
    });
  }
  _.IgnoreFriend = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetCommunityPreferences#1`, _(_, _, _), _, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  _.GetCommunityPreferences = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.SetCommunityPreferences#1`, _(_, _, _), _, {
      ePrivilege: 1,
    });
  }
  _.SetCommunityPreferences = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetTextFilterWords#1`, _(_, _, _), _, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  _.GetTextFilterWords = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetNewSteamAnnouncementState#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  _.GetNewSteamAnnouncementState = _;
  function _(_, _, _) {
    return _.SendMsg(
      `Player.UpdateSteamAnnouncementLastRead#1`,
      _(_, _, _),
      _,
      {
        ePrivilege: 1,
      },
    );
  }
  _.UpdateSteamAnnouncementLastRead = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetPrivacySettings#1`, _(_, _, _), _, {
      ePrivilege: 1,
    });
  }
  _.GetPrivacySettings = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetDurationControl#1`, _(_, _, _), _, {
      ePrivilege: 1,
    });
  }
  _.GetDurationControl = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.RecordDisconnectedPlaytime#1`, _(_, _, _), _, {
      ePrivilege: 1,
    });
  }
  _.RecordDisconnectedPlaytime = _;
  function _(_, _, _) {
    return _.SendMsg(`Player.GetMiniprofileData#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  _.GetMiniprofileData = _;
})((_ ||= {}));
var _;
(function (_) {
  ((_.NotifyLastPlayedTimesHandler = {
    name: `PlayerClient.NotifyLastPlayedTimes#1`,
    request: _,
  }),
    (_.NotifyFriendNicknameChangedHandler = {
      name: `PlayerClient.NotifyFriendNicknameChanged#1`,
      request: _,
    }),
    (_.NotifyFriendEquippedProfileItemsChangedHandler = {
      name: `PlayerClient.NotifyFriendEquippedProfileItemsChanged#1`,
      request: _,
    }),
    (_.NotifyNewSteamAnnouncementStateHandler = {
      name: `PlayerClient.NotifyNewSteamAnnouncementState#1`,
      request: _,
    }),
    (_.NotifyCommunityPreferencesChangedHandler = {
      name: `PlayerClient.NotifyCommunityPreferencesChanged#1`,
      request: _,
    }),
    (_.NotifyTextFilterWordsChangedHandler = {
      name: `PlayerClient.NotifyTextFilterWordsChanged#1`,
      request: _,
    }),
    (_.NotifyPerFriendPreferencesChangedHandler = {
      name: `PlayerClient.NotifyPerFriendPreferencesChanged#1`,
      request: _,
    }),
    (_.NotifyPrivacyPrivacySettingsChangedHandler = {
      name: `PlayerClient.NotifyPrivacyPrivacySettingsChanged#1`,
      request: _,
    }));
})((_ ||= {}));
var _ = 1024,
  _ = 2048;
function _(_) {
  let _ = `offline`;
  return (
    _ &&
      (_.is_ingame
        ? (_ = `ingame`)
        : _.m_broadcastAccountId
          ? (_ = `watchingbroadcast`)
          : _.is_online && (_ = `online`),
      _.is_awayOrSnooze && (_ += ` awayOrSnooze`)),
    _
  );
}
var _ = class {
  m_steamid;
  m_bInitialized = !1;
  m_ePersonaState = 0;
  m_unGamePlayedAppID = 0;
  m_gameid = `0`;
  m_unPersonaStateFlags = 0;
  m_strPlayerName = ``;
  m_strAvatarHash = _;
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
  m_mapRichPresence = _.map();
  m_bNameInitialized = !1;
  m_bStatusInitialized = !1;
  m_strProfileURL = void 0;
  constructor(_) {
    (_(this), (this.m_steamid = _));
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
  HasStateFlag(_) {
    return ((this.m_unPersonaStateFlags ?? 0) & _) != 0;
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
        ? _.GetAppInfo(this.m_unGamePlayedAppID).name
        : ``;
  }
  GetCurrentGameIconURL() {
    return this.m_unGamePlayedAppID
      ? _.GetAppInfo(this.m_unGamePlayedAppID).icon_url
      : ``;
  }
  BIsAppInfoReady() {
    return (
      !this.m_unGamePlayedAppID ||
      _.GetAppInfo(this.m_unGamePlayedAppID).is_initialized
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
      let _ = _.GetRichPresenceLoc(this.m_unGamePlayedAppID);
      if (_) {
        let _ = this.m_mapRichPresence.get(`steam_display`);
        return _.Localize(_, this.m_mapRichPresence);
      }
    } else if (this.HasStateFlag(8))
      return _(`#PersonaStateRemotePlayTogether`);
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
    let _ = 3600,
      _ = 1e3,
      _ = _.CMInterface.GetServerRTime32() - this.last_seen_online;
    return ((_ *= _ > 86400 ? _ : _ > 2 * _ ? 60 : 15), _);
  }
  GetOfflineStatusTime() {
    if (this.last_seen_online == 0) return _(`#PersonaStateOffline`);
    let _ = this.GetOfflineStatusUpdateRate();
    (!_.IN_MOBILE || _ <= 60) && _(_);
    let _ = _.CMInterface.GetServerRTime32() - this.last_seen_online;
    return _ < 60
      ? _(`#PersonaStateLastSeen_JustNow`)
      : _(`#PersonaStateLastSeen`, _(_));
  }
  GetLocalizedOnlineStatus() {
    switch (this.m_ePersonaState) {
      case 0:
      case 7:
        return this.GetOfflineStatusTime();
      case 1:
        return _(`#PersonaStateOnline`);
      case 2:
        return _(`#PersonaStateBusy`);
      case 3:
        return _(`#PersonaStateAway`);
      case 4:
        return _(`#PersonaStateSnooze`);
      case 5:
        return _(`#PersonaStateLookingToTrade`);
      case 6:
        return _(`#PersonaStateLookingToPlay`);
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
    return this.m_strAvatarHash != _;
  }
  get avatar_url() {
    return _(this.m_strAvatarHash);
  }
  get avatar_url_medium() {
    return _(this.m_strAvatarHash, `medium`);
  }
  get avatar_url_full() {
    return _(this.m_strAvatarHash, `full`);
  }
  static SortStatusComparator(_, _, _) {
    if (_.has_public_party_beacon) {
      if (!_.has_public_party_beacon) return -1;
    } else if (_.has_public_party_beacon) return 1;
    else if (_.is_ingame) {
      if (!_.is_ingame) return -1;
      if (_) {
        if (_.is_awayOrSnooze) {
          if (!_.is_awayOrSnooze) return 1;
        } else if (_.is_awayOrSnooze) return -1;
      } else return 0;
    } else if (_.is_ingame) return 1;
    if (_.is_online) {
      if (!_.is_online) return -1;
    } else if (_.is_online) return 1;
    if (_) {
      if (_.is_awayOrSnooze) {
        if (!_.is_awayOrSnooze) return 1;
      } else if (_.is_awayOrSnooze) return -1;
    }
    return 0;
  }
  GetCommunityProfileURL() {
    return this.m_strProfileURL
      ? `${_.COMMUNITY_BASE_URL}id/${this.m_strProfileURL}/`
      : `${_.COMMUNITY_BASE_URL}profiles/${this.m_steamid.ConvertTo64BitString()}/`;
  }
};
(_([_], _.prototype, `m_bInitialized`, void 0),
  _([_], _.prototype, `m_ePersonaState`, void 0),
  _([_], _.prototype, `m_unGamePlayedAppID`, void 0),
  _([_], _.prototype, `m_gameid`, void 0),
  _([_], _.prototype, `m_unPersonaStateFlags`, void 0),
  _([_], _.prototype, `m_strPlayerName`, void 0),
  _([_], _.prototype, `m_strAvatarHash`, void 0),
  _([_], _.prototype, `m_strAccountName`, void 0),
  _([_], _.prototype, `m_rtLastSeenOnline`, void 0),
  _([_], _.prototype, `m_strGameExtraInfo`, void 0),
  _([_], _.prototype, `m_unGameServerIP`, void 0),
  _([_], _.prototype, `m_unGameServerPort`, void 0),
  _([_], _.prototype, `m_game_lobby_id`, void 0),
  _([_], _.prototype, `m_bPlayerNamePending`, void 0),
  _([_], _.prototype, `m_bAvatarPending`, void 0),
  _([_], _.prototype, `m_broadcastId`, void 0),
  _([_], _.prototype, `m_broadcastAccountId`, void 0),
  _([_], _.prototype, `m_broadcastAppId`, void 0),
  _([_], _.prototype, `m_broadcastViewerCount`, void 0),
  _([_], _.prototype, `m_strBroadcastTitle`, void 0),
  _([_], _.prototype, `m_bCommunityBanned`, void 0),
  _([_], _.prototype, `m_eGamingDeviceType`, void 0),
  _([_], _.prototype, `m_bNameInitialized`, void 0));
var _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.groupid || _(_._()),
        _.Message.initialize(this, _, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            groupid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            name: {
              _: 2,
              _: _.readString,
              _: _.writeString,
            },
            accountid_members: {
              _: 3,
              _: !0,
              _: !0,
              _: _.readUint32,
              pbr: _.readPackedUint32,
              _: _.writeRepeatedUint32,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CFriendsListCategory`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_GetCategories_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.categories || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            categories: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_GetCategories_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.accountid || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            accountid: {
              _: 1,
              _: _.readUint32,
              _: _.writeUint32,
            },
            clanid: {
              _: 2,
              _: _.readUint32,
              _: _.writeUint32,
            },
            chat_group_id: {
              _: 3,
              _: _.readUint64String,
              _: _.writeUint64String,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CFriendsListFavoriteEntry`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_GetFavorites_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.favorites || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            favorites: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_GetFavorites_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.favorites || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            favorites: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_SetFavorites_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_SetFavorites_Response`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.favorites || _(_._()),
        _.Message.initialize(this, _, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            favorites: {
              _: 1,
              _: _,
              _: !0,
              _: !0,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_FavoritesChanged_Notification`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(), _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _
        ? {
            $jspbMessageInstance: _,
          }
        : {};
    }
    static fromObject(_) {
      return new _();
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _;
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {}
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_GetFriendsList_Request`;
    }
  },
  _ = class _ extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(_ = null) {
      (super(),
        _.prototype.friendslist || _(_._()),
        _.Message.initialize(this, _, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (_.sm_m ||= {
          proto: _,
          fields: {
            friendslist: {
              _: 1,
              _: _,
            },
          },
        }),
        _.sm_m
      );
    }
    static MBF() {
      return ((_.sm_mbf ||= _(_._())), _.sm_mbf);
    }
    toObject(_ = !1) {
      return _.toObject(_, this);
    }
    static toObject(_, _) {
      return _(_._(), _, _);
    }
    static fromObject(_) {
      return _(_._(), _);
    }
    static deserializeBinary(_) {
      let _ = new _.BinaryReader(_),
        _ = new _();
      return _.deserializeBinaryFromReader(_, _);
    }
    static deserializeBinaryFromReader(_, _) {
      return _(_.MBF(), _, _);
    }
    serializeBinary() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBuffer());
    }
    static serializeBinaryToWriter(_, _) {
      _(_._(), _, _);
    }
    serializeBase64String() {
      var _ = new _.BinaryWriter();
      return (_.serializeBinaryToWriter(this, _), _.getResultBase64String());
    }
    getClassName() {
      return `CFriendsList_GetFriendsList_Response`;
    }
  },
  _;
(function (_) {
  function _(_, _, _) {
    return _.SendMsg(`FriendsList.GetCategories#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  _.GetCategories = _;
  function _(_, _, _) {
    return _.SendMsg(`FriendsList.GetFriendsList#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  _.GetFriendsList = _;
  function _(_, _, _) {
    return _.SendMsg(`FriendsList.GetFavorites#1`, _(_, _, _), _, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  _.GetFavorites = _;
  function _(_, _, _) {
    return _.SendMsg(`FriendsList.SetFavorites#1`, _(_, _, _), _, {
      ePrivilege: 1,
    });
  }
  _.SetFavorites = _;
})((_ ||= {}));
var _;
(function (_) {
  _.FavoritesChangedHandler = {
    name: `FriendsListClient.FavoritesChanged#1`,
    request: _,
  };
})((_ ||= {}));
var _ = _(_());
function _(_, _) {
  return _
    ? _.COMMUNITY_CDN_URL + `economy/emoticonlarge/` + _
    : _.COMMUNITY_CDN_URL + `economy/emoticon/` + _;
}
var _ = 50,
  _ = 604800,
  _ = class _ {
    constructor() {
      _(this);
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
    static GetEmoticonURL(_, _) {
      return _(_, _);
    }
    static GetEmoticonReplaceRegex() {
      return _.sm_EmoticonRegex;
    }
    static GetUnvalidatedEmoticonReplaceRegex() {
      return _.sm_UnvalidatedEmoticonRegex;
    }
    static BEmoticonFilterMatch(_, _) {
      return `:${_.name_normalized || _.name}:`.indexOf(_.toLowerCase()) !== -1;
    }
    static FilterEmoticons(_, _) {
      return !_ || _ === `:`
        ? _
        : _.filter((_) => _.BEmoticonFilterMatch(_, _));
    }
    static BStickerFilterMatch(_, _) {
      return _.name.toLowerCase().indexOf(_.toLowerCase()) > -1;
    }
    static FilterStickers(_, _) {
      return _ ? _.filter((_) => _.BStickerFilterMatch(_, _)) : _;
    }
    SearchEmoticons(_, _ = 25, _ = !0) {
      this.UpdateEmoticonList();
      function _(_) {
        return _.name_normalized || _.name;
      }
      _ = _.toLocaleLowerCase();
      let _ = this.recent_emoticons.filter((_) => !_ || _(_).startsWith(_)),
        _ = this.recent_emoticons.filter((_) => !_ && _(_).indexOf(_) !== -1),
        _ = this.m_rgEmoticons.filter((_) => !_ || _(_).startsWith(_)),
        _ = this.m_rgEmoticons.filter((_) => !_ && _(_).indexOf(_) !== -1),
        _ = new Set(),
        _ = [];
      function _(_, _, _) {
        return _.length >= _
          ? !1
          : (_.has(_) ||
              (_.add(_),
              _.push({
                name: _(_),
                recent: _,
                new: _,
              })),
            !0);
      }
      function _(_, _, _) {
        for (let _ of _) if (!_(_, _, _(_))) break;
      }
      return (
        _(_, !0, (_) => !(_.last_used || !_.time_received)),
        _(_, !1, () => !1),
        _(_, !0, (_) => !(_.last_used || !_.time_received)),
        _(_, !1, () => !1),
        _
      );
    }
    get is_initialized() {
      return this.m_bInitialized;
    }
    async BAwaitInitialized() {
      return (
        this.m_bInitialized ||
          (this.UpdateEmoticonList(), await _(() => this.m_bInitialized)),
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
    BHasEmoticon(_) {
      return this.m_setEmoticonOwned.has(_);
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
    GetFlairListByGroupID(_) {
      return this.m_rgFlairs.filter((_) => _.flairGroupID === _);
    }
    get recent_emoticons() {
      return this.m_rgRecentEmoticons ?? this.BuildRecentEmoticonList();
    }
    get recent_stickers() {
      return this.m_rgRecentStickers ?? this.BuildRecentStickerList();
    }
    SetEmoticonTrackerCallback(_) {
      this.m_emoticonTrackerCallback = _;
    }
    SetStickerTrackerCallback(_) {
      this.m_stickerTrackerCallback = _;
    }
    TrackEmoticonUsage(_, _) {
      if (!this.m_bInitialized) return;
      this.m_emoticonTrackerCallback && this.m_emoticonTrackerCallback(_, _);
      let _ = new Map(),
        _ = /\[emoticon\]([^[]*)/g,
        _;
      for (; (_ = _.exec(_));) {
        let _ = _.get(_[1]) || 0;
        _.set(_[1], _ + 1);
      }
      let _ = !1;
      if (_.size) {
        if (this.m_rgRecentEmoticons !== void 0)
          for (let _ of this.m_rgRecentEmoticons) {
            let _ = _.get(_.name);
            _ !== void 0 &&
              ((_.last_used = _),
              (_.use_count = (_.use_count ?? 0) + _),
              _.delete(_.name),
              _.time_received && ((_ = !0), delete _.time_received));
          }
        if (_.size)
          for (let _ of this.m_rgEmoticons) {
            let _ = _.get(_.name);
            _ !== void 0 &&
              ((_.last_used = _),
              (_.use_count = (_.use_count ?? 0) + _),
              delete _.time_received,
              this.m_rgRecentEmoticons !== void 0 &&
                this.m_rgRecentEmoticons.push(_));
          }
        if (
          this.m_rgRecentEmoticons !== void 0 &&
          (this.BuildRecentEmoticonList(), _)
        ) {
          this.m_rtMostRecentEmoticon = void 0;
          for (let _ of this.m_rgRecentEmoticons)
            !_.last_used &&
              _.time_received &&
              (!this.m_rtMostRecentEmoticon ||
                _.time_received > this.m_rtMostRecentEmoticon) &&
              (this.m_rtMostRecentEmoticon = _.time_received);
        }
      }
    }
    TrackStickerUsage(_, _) {
      if (!this.m_bInitialized) return;
      this.m_stickerTrackerCallback && this.m_stickerTrackerCallback(_, _);
      let _ = this.m_rgStickers.find(({ name: _ }) => _ === _);
      _ &&
        ((_.last_used = _),
        (_.use_count = (_.use_count ?? 0) + 1),
        delete _.time_received,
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
    BuildRecentList(_) {
      let _ = this.GetServerTime() - _,
        _ = _.filter(({ last_used: _, time_received: _ }) => _ || (_ && _ > _));
      return (
        _.sort(
          (_, _) =>
            (_.last_used || _.time_received || 0) -
            (_.last_used || _.time_received || 0),
        ),
        _.slice(0, _)
      );
    }
    OnEmoticonListReceived(_) {
      ((this.m_rgFlairs = []),
        (this.m_rgEmoticons = []),
        (this.m_rgRecentEmoticons = void 0),
        (this.m_rtMostRecentEmoticon = void 0));
      let _ = this.GetServerTime() - _;
      for (let _ of _) {
        let _ = _.name;
        if (_.startsWith(`^`)) {
          let _ = _.match(new RegExp(/:(.*):/)),
            _ = _.match(new RegExp(/\^(.*)\^/));
          _ &&
            _ &&
            this.m_rgFlairs.push({
              name: _[1],
              flairGroupID: _[1],
            });
        } else {
          let _ = _.time_received;
          (!_.last_used && _ && _ > _
            ? (!this.m_rtMostRecentEmoticon ||
                _ > this.m_rtMostRecentEmoticon) &&
              (this.m_rtMostRecentEmoticon = _)
            : delete _.time_received,
            this.m_rgEmoticons.push(_));
        }
      }
      ((this.m_setEmoticonOwned = new Set(
        this.m_rgEmoticons.map((_) => _.name_normalized || _.name),
      )),
        (this.m_bInitialized = !0),
        (this.m_bEmoticonListRequested = !1));
    }
  };
(_([_], _.prototype, `m_bInitialized`, void 0),
  _([_], _.prototype, `m_rtMostRecentEmoticon`, void 0),
  _([_], _.prototype, `m_rtLastStickerOrEffect`, void 0),
  _([_], _.prototype, `TrackEmoticonUsage`, null));
var _ = _(_()),
  _ = _();
function _() {
  return (0, _.jsx)(_, {});
}
function _() {
  return _() ? (0, _.jsx)(_, {}) : (0, _.jsx)(_, {});
}
function _(_) {
  let {
      rgSources: _,
      onIncrementalError: _,
      onError: _,
      strAltText: _,
      ref: _,
      ..._
    } = _,
    [_, _] = _.useState(0),
    _ = _.useMemo(() => JSON.stringify(_), [_]),
    [_, _] = _.useState(_);
  _ != _ && (_(_), _(0));
  let _ = _.useMemo(() => {
      let _ = ``;
      return (
        _ && _.length > _ && (_ = _[_]),
        (_ ||=
          (console.warn(`MultiSourceImage created with no image src`, _, _),
          `data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=`)),
        _
      );
    }, [_, _, _]),
    _ = _.useCallback(
      (_) => {
        _?.(_, _[_], _);
        let _ = _ + 1;
        (_ >= _.length && _ && _(_), _ < _.length && _(_));
      },
      [_, _, _, _],
    ),
    _ = _.useRef(null);
  return (
    _.useImperativeHandle(
      _,
      () => ({
        imgRef: _,
        nSourceIndex: _,
        nSourceLength: _.length,
      }),
      [_, _, _],
    ),
    _.useEffect(() => {
      let _ = _.current;
      _?.complete && _.naturalWidth == 0 && (_.src = _.src);
    }, []),
    (0, _.jsx)(
      `img`,
      {
        ref: _,
        ..._,
        src: _,
        onError: _,
        alt: _,
      },
      _,
    )
  );
}
var _ = class {
    reactNodes = [];
    AppendText(_, _ = !1) {
      _.length &&
        (_
          ? this.reactNodes.push(
              _.createElement(
                `span`,
                {
                  "data-copytext": ``,
                  "data-copystyle": `merge-adjacent`,
                  "bbcode-text": _,
                },
                _,
              ),
            )
          : this.reactNodes.push(_));
    }
    AppendNode(_) {
      this.reactNodes.push(_);
    }
    GetElements() {
      return this.reactNodes;
    }
  },
  _ = class {
    m_decoratedAccumulator;
    constructor(_) {
      (_(_, `decorated accumulator cannot be null`),
        (this.m_decoratedAccumulator = _));
    }
    AppendText(_, _ = !1) {
      this.m_decoratedAccumulator.AppendText(_, _);
    }
    AppendNode(_) {
      this.m_decoratedAccumulator.AppendNode(_);
    }
    GetElements() {
      return this.m_decoratedAccumulator.GetElements();
    }
  },
  _ = class extends _ {
    constructor(_) {
      super(_);
    }
    AppendText(_) {
      let _ = _,
        _ = [];
      for (
        let _ = _.indexOf(`
`);
        _ !== -1;
        _ = _.indexOf(`
`)
      )
        (_.push(_.substr(0, _)),
          _.push(_.createElement(`br`)),
          (_ = _.substr(_ + 1)));
      (_.length && _.push(_),
        _.forEach((_) => {
          super.AppendNode(_);
        }));
    }
  },
  _ = class {
    m_fnAccumulatorFactory;
    m_dictComponents;
    constructor(_, _) {
      ((this.m_dictComponents =
        _ instanceof Map ? _ : new Map(Object.entries(_))),
        (this.m_fnAccumulatorFactory = _));
    }
    Parse(_, _, _ = !0) {
      let _ = _(_ || ``, _);
      return this.Parse_BuildElements(_, _);
    }
    Parse_BuildElements(_, _) {
      let _ = this.m_fnAccumulatorFactory(void 0),
        _ = [],
        _ = () => (_.length < 1 ? void 0 : _[_.length - 1]),
        _ = this.m_dictComponents,
        _ = (_) => !!(_.tag && _.get(_.tag)?.autocloses),
        _ = !1,
        _ = !0,
        _ = (_, _) => {
          let _ = _.text.toLowerCase();
          if (_ && _.node.tag === _ && _.get(_.node.tag)) {
            let _ = _.get(_.node.tag),
              _ = {
                tagname: _.node.tag,
                args: _.node.args,
                rawargs: _.node.rawargs,
              },
              _ = _(_.Constructor, _, ..._.GetElements());
            ((_ = _.accumulator),
              Array.isArray(_)
                ? _.forEach((_) => _.AppendNode(_))
                : _.AppendNode(_),
              (_ = !!_.skipFollowingNewline),
              (_ = _.bWrapTextForCopying));
          } else if (_) {
            let _ = _.accumulator;
            (_.AppendText(`[` + _.node.text + `]`, !1),
              _.GetElements().forEach((_) => _.AppendNode(_)),
              _.AppendText(`[/` + _.text + `]`, !1),
              (_ = _),
              (_ = _.bWrapTextForCopying));
          }
        };
      for (
        _.forEach((_, _) => {
          if (_.type == 1) {
            let _ = _ ? _.text.replace(/^[\t\r ]*\n/g, ``) : _.text;
            (_.AppendText(_, _), (_ = !1));
          } else if (_.type == 2) {
            let _ = _.get(_.tag);
            if (!_) _.AppendText(`[` + _.text + `]`, _.length == 0);
            else {
              let _ = _();
              if (_ !== void 0) {
                let _ = _.get(_.node.tag);
                _ && _.autocloses && _.tag === _.node.tag && _(_.pop(), _.node);
              }
              (_.push({
                accumulator: _,
                node: _,
                bWrapTextForCopying: _,
              }),
                (_ = this.m_fnAccumulatorFactory(_)),
                (_ = !!_.skipInternalNewline),
                (_ = _.allowWrapTextForCopying ?? !1));
            }
          } else if (_.type == 3) {
            let _ = _.text.toLowerCase();
            for (; _() && _().node.tag !== _ && _(_().node);) {
              let _ = _.pop();
              _(_, _.node);
            }
            if (_()?.node.tag == _) {
              let _ = _.pop();
              _(_, _);
            } else _.AppendText(`[/` + _.text + `]`, _.length == 0);
          }
        });
        _.length > 0;
      ) {
        let _ = _.pop();
        _(_, _.node);
      }
      return _.GetElements();
    }
  };
function _(_, _, _ = 0) {
  let { type: _, text: _ = `` } = _;
  if (_ == 2) {
    let _ = _.indexOf(`=`),
      _ = _.indexOf(` `);
    _ != -1 && (_ == -1 || _ < _) && (_ = _);
    let _,
      _,
      _ = ``;
    (_ > 0
      ? ((_ = _.substr(0, _).toLocaleLowerCase()),
        (_ = _.substr(_)),
        (_ = _(_)))
      : ((_ = {}), (_ = _.toLocaleLowerCase())),
      _.push({
        type: _,
        text: _,
        tag: _,
        args: _,
        rawargs: _,
      }));
  } else
    _ != 0 &&
      _.push({
        type: _,
        text: _,
      });
  return {
    type: _,
    text: ``,
  };
}
function _(_) {
  let _ = ``;
  return (
    _.type == 3 ? (_ = `[/`) : _.type == 2 && (_ = `[`),
    {
      type: 1,
      text: _ + (_.text ?? ``),
    }
  );
}
function _(_, _) {
  let _ = [],
    _ = {
      type: 0,
      text: ``,
    },
    _ = !1,
    _ = !1,
    _ = !1;
  for (let _ = 0; _ < _.length; _++) {
    let _ = _[_];
    switch (_.type) {
      case 0:
        _ == `[`
          ? ((_.type = 2), (_ = !0))
          : ((_.type = 1), _ == `\\` && _ ? (_ = !_) : (_.text += _));
        break;
      case 2:
      case 3:
        if (_ == `/` && _) ((_.type = 3), (_.text = ``), (_ = !1));
        else if (_ == `[` && !_) ((_ = _(_, _(_), 2)), (_ = !0));
        else if (_ == `]` && !_) {
          let _ = _.type == 2 && _.text?.toLocaleLowerCase() == `noparse`,
            _ = _.type == 3 && _.text?.toLocaleLowerCase() == `noparse`;
          (_ || (_ && !_)
            ? ((_ = _(_)), (_.text += _))
            : _
              ? (_ = !0)
              : _ && (_ = !1),
            (_ = _(_, _)),
            (_ = !1));
        } else
          _ == `\\` && _
            ? ((_.text += _), (_ = !_), (_ = !1))
            : ((_.text += _), (_ = !1), (_ = !1));
        break;
      case 1:
        _ == `[` && !_
          ? ((_ = _(_, _, 2)), (_ = !0))
          : _ == `\\` && _
            ? (_ && (_.text += _), (_ = !_))
            : ((_.text += _), (_ = !1));
    }
  }
  return (
    _.type != 0 &&
      (_.type == 2 || _.type == 3
        ? _.push(_(_))
        : _.push({
            type: _.type,
            text: _.text ?? ``,
          })),
    _
  );
}
function _(_) {
  if (!_ || _.length < 1) return {};
  let _ = {},
    _ = ``,
    _ = ``,
    _ = 0,
    _ = 0;
  _[0] == `=` && (_ = 2);
  let _ = !1;
  for (_++; _ < _.length; _++) {
    let _ = _[_],
      _ = !0,
      _ = !1;
    switch (_) {
      case 0:
        if (_ == `=`) return {};
        if (_ == ` `) continue;
        _ = 1;
        break;
      case 1:
        (_ != `=` && _ != ` `) ||
          _ ||
          (_ == ` ` ? ((_ = 0), (_ = !0)) : (_ = 2), (_ = !1));
        break;
      case 2:
        _ == ` `
          ? ((_ = 0), (_ = !1), (_ = !0))
          : _ == `"`
            ? ((_ = 4), (_ = !1))
            : (_ = 3);
        break;
      case 3:
      case 4:
        ((_ == ` ` && _ != 4 && !_) || (_ == `"` && _ == 4 && !_)) &&
          ((_ = 0), (_ = !1), (_ = !0));
    }
    if (_) {
      if (_ == `\\` && !_) _ = !0;
      else if (((_ = !1), _ == 1)) _ += _;
      else if (_ == 3 || _ == 4) _ += _;
      else throw Error(`Not expecting to accumulate buffer in state ` + _);
    }
    _ && ((_[_] = _), (_ = ``), (_ = ``));
  }
  return (_ != 0 && (_[_] = _), _);
}
var _ = class extends _ {
  m_renderingLanguage;
  constructor(_, _, _) {
    (super(_, _ ?? (() => new _())),
      (this.m_renderingLanguage = typeof _ == `string` ? _(_) : _));
  }
  UpdateOverrideLanguage(_) {
    this.m_renderingLanguage = _;
  }
  ParseBBCode(_, _, _ = !0) {
    let _ = 0,
      _ = this.Parse(
        _,
        (_, _, ..._) =>
          _.createElement(
            _,
            {
              ..._,
              context: _,
              language: this.m_renderingLanguage,
              key: `bbnode_${_++}`,
            },
            ..._,
          ),
        _,
      );
    return _.length > 1
      ? _.createElement(_.Fragment, null, ..._)
      : _.length == 1
        ? _[0]
        : null;
  }
};
function _(_) {
  if (!_) return _;
  let _ = _.trim(),
    _ = _.replace(/^[\u0000-\u0020]+/, ``)
      .replace(/[\t\n\r]/g, ``)
      .toLowerCase();
  return _.startsWith(`javascript:`) ||
    _.startsWith(`data:`) ||
    _.startsWith(`vbscript:`)
    ? ``
    : _;
}
function _(_, _, _, _) {
  let _ = (0, _.useRef)(void 0),
    _ = (0, _.useRef)(void 0),
    _ = _();
  _.current = _;
  let [_, _] = (0, _.useState)(void 0),
    {
      include_assets: _,
      include_release: _,
      include_platforms: _,
      include_all_purchase_options: _,
      include_screenshots: _,
      include_trailers: _,
      include_ratings: _,
      include_tag_count: _,
      include_reviews: _,
      include_basic_info: _,
      include_supported_languages: _,
      include_full_description: _,
      include_included_items: _,
      include_assets_without_overrides: _,
      apply_user_filters: _,
      include_links: _,
      include_extra_details: _,
      include_optin_registration_tags: _,
    } = _;
  if (
    ((0, _.useEffect)(() => {
      let _ = {
          include_assets: _,
          include_release: _,
          include_platforms: _,
          include_all_purchase_options: _,
          include_screenshots: _,
          include_trailers: _,
          include_ratings: _,
          include_tag_count: _,
          include_reviews: _,
          include_basic_info: _,
          include_supported_languages: _,
          include_full_description: _,
          include_included_items: _,
          include_assets_without_overrides: _,
          apply_user_filters: _,
          include_links: _,
          include_extra_details: _,
          include_optin_registration_tags: _,
        },
        _ = null;
      return (
        !_ ||
          _ < 0 ||
          _.Get().BHasStoreItem(_, _, _) ||
          (_ !== void 0 && _ && _ == _.current) ||
          (_ !== _.current && (_(void 0), (_.current = _)),
          (_ = _.default.CancelToken.source()),
          _.Get()
            .QueueStoreItemRequest(_, _, _)
            .then((_) => {
              (!_?.token.reason && _.current === _ && _(_ == 1), _());
            })),
        () => _?.cancel(`useStoreItemCache: unmounting`)
      );
    }, [_, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _, _]),
    !_)
  )
    return [null, 2];
  if (_ === !1 || _.Get().BIsStoreItemMissing(_, _)) return [void 0, 2];
  if (!_.Get().BHasStoreItem(_, _, _)) return [void 0, 1];
  let _ = _.Get().GetStoreItemWithLegacyVisibilityCheck(_, _);
  return _ ? [_, 3] : [null, 2];
}
function _(_, _, _) {
  return _(_, 0, _, _);
}
function _(_) {
  let { text: _ = ``, style: _, children: _ } = _;
  if (_ == null)
    return (0, _.jsx)(_.Fragment, {
      children: _,
    });
  let _;
  if (
    ((_ =
      _ instanceof Array
        ? _.map((_) => (_ ? _.toString() : ``)).filter((_) => _.length > 0)
            .join(`
`)
        : _.toString()),
    _.Children.count(_) == 1)
  ) {
    let _ = _.Children.only(_);
    return _.cloneElement(_, {
      "data-copystyle": _,
      "data-copytext": _,
    });
  }
  return (
    console.log(
      `Error: CopyableText must be the parent of exactly one child:\n\tcopystyle=${_} copytext=${_}`,
    ),
    (0, _.jsx)(_.Fragment, {
      children: _,
    })
  );
}
function _(_) {
  let _ = _.cloneContents(),
    _ = ``,
    _ = ``,
    _ = !1,
    _ = (_.querySelector(`[data-activechat=true]`) || _).querySelectorAll(
      `[data-copytext]`,
    ),
    _ = Array.from(_).map((_) => _.getAttribute(`data-copystyle`) || `msg`);
  for (let _ = 0; _ < _.length; ++_) {
    let _ = _[_],
      _ = _[_];
    if (_ + 1 < _.length && _(_, _[_ + 1])) continue;
    let _ = _.tagName.toLowerCase(),
      _ = _.includes(`block`),
      _ = _.includes(`timestamp`),
      _ = _.includes(`server`),
      _ = _.includes(`invite`),
      _ = _.includes(`emote`),
      _ = _.includes(`no-prefix`),
      _ = _.includes(`no-suffix`),
      _ = _.includes(`allow-embedded-newlines`),
      _ = _.includes(`block-continue`),
      _ = _.includes(`merge-adjacent`),
      _ = _.includes(`force-display`),
      _ = _.includes(`prepend-innertext`),
      _ = _.includes(`append-innertext`),
      _ = _.includes(`prepend-newline`),
      _ = _.includes(`append-newline`),
      _ = _.includes(`speaker`);
    if (!_) {
      let _ = _.match(/img|iframe/) != null,
        _ = _.querySelector(`img,iframe`) != null;
      if (!_.innerText && !_ && !_) continue;
    }
    (_ &&
      (_ > 0 && _[_ - 1].includes(`merge-adjacent`) && (_ = !0),
      _ + 1 < _.length && _[_ + 1].includes(`merge-adjacent`) && (_ = !0)),
      _ && (_ = !0));
    let _ = ``;
    !_ && !_ && !_ && !_ && !_
      ? (_ && (_ += `	`),
        _.includes(`msg`) && _ && (_ = !0),
        _.includes(`block`) && !_ && (_ = !0))
      : (_.length != 0 &&
          (_ += `
`),
        (_ || _) && (_ += `		`));
    let _ = _.getAttribute(`data-copytext`) ?? ``;
    (_.length == 0
      ? (_ = _.innerText)
      : _ && _.innerText.length > 0
        ? (_ = `${_.innerText}${
            _.includes(`-with-newline`)
              ? `
`
              : ` `
          }${_}`)
        : _ &&
          _.innerText.length > 0 &&
          (_ += `${
            _.includes(`-with-newline`)
              ? `
`
              : ` `
          }${_.innerText}`),
      _.length != 0 &&
        (_ &&
          (_ += `
`),
        _ || (_ += _),
        (_ += _
          ? _
          : _.replace(
              /\n/g,
              `
` + _,
            )),
        _ ||
          (_ += `
`),
        _ &&
          (_ += `
`)),
      (_ = _));
  }
  if (_.length != 0) return _;
}
function _(_) {
  let _ = _(_);
  _ != null && _(_);
}
function _(_) {
  let _ = document.createRange();
  (_.selectNode(_), _(_));
}
var _ = `pvP8JT4e7EA-`,
  _ = `FcUxYTJ41iw-`,
  _ = `CVH0kQ-5qJ4-`,
  _ = `-OdMBhmRPrM-`,
  _ = `ht2q6zu-Yn8-`,
  _ = `kzKCSSWaRZ4-`,
  _ = `KRQYA30hbUE-`,
  _ = `_1zsmA-mI3cU-`,
  _ = `_4X5-n9MaD8g-`;
function _(_, _, _ = !1) {
  return `${_}economy/sticker${_ ? `static` : ``}/${encodeURIComponent(_)}`;
}
var _ = `_6Ymd3Ej4NCU-`,
  _ = `nnMTzvpAu6Y-`,
  _ = `plDm7MqblvA-`,
  _ = `_0SYoz2hcxOY-`,
  _ = `_6gRC1q99lWw-`,
  _ = `a1l1nhz8GFU-`,
  _ = `wfpm6FahiQY-`,
  _ = `G30RxXBSXck-`,
  _ = `Mw7bdt52AuY-`,
  _ = `_0ZS8IEfJKto-`,
  _ = `R-BER3-p7c8-`,
  _ = `nCS2TzxRijY-`,
  _ = class extends _.Component {
    constructor(_) {
      (super(_),
        (this.state = {
          activeIndex: _.initialActiveIndex || 0,
        }));
    }
    render() {
      let { config: _ } = this.props,
        { activeIndex: _ } = this.state,
        _ = _[_],
        _ = _ ? _.renderContent() : null,
        _ = _.length > 1,
        _ = _
          ? ({ detail: { button: _ } }) => {
              _ === _.BUMPER_LEFT
                ? this.setState({
                    activeIndex: Math.max(0, this.state.activeIndex - 1),
                  })
                : _ === _.BUMPER_RIGHT &&
                  this.setState({
                    activeIndex: Math.min(
                      _.length - 1,
                      this.state.activeIndex + 1,
                    ),
                  });
            }
          : void 0;
      return (0, _.jsxs)(_, {
        className: _,
        onButtonDown: _,
        children: [
          _ &&
            (0, _.jsx)(_, {
              children: this.RenderTabs(),
            }),
          _,
        ],
      });
    }
    RenderTabs() {
      return this.props.config.map(({ renderTab: _ }, _) => {
        let _ = this.state.activeIndex === _;
        return (0, _.jsx)(
          _,
          {
            active: _,
            onClick: () =>
              this.setState({
                activeIndex: _,
              }),
            children: _(_),
          },
          _,
        );
      });
    }
  };
function _(_) {
  return (0, _.jsx)(_, {
    className: _,
    "flow-children": `row`,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`div`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  let { active: _, children: _, onClick: _ } = _;
  return (0, _.jsx)(_, {
    className: _(_, _ && `f-iRFuUHuSo-`),
    focusClassName: _,
    onActivate: _,
    children: (0, _.jsx)(`div`, {
      className: _(_, _ && `f-iRFuUHuSo-`),
      children: _,
    }),
  });
}
function _(_) {
  let {
      items: _,
      renderItem: _,
      onItemSelect: _,
      keyExtractor: _,
      renderEmpty: _,
    } = _,
    _ = _.map((_, _) =>
      (0, _.jsx)(
        _,
        {
          className: _,
          onActivate: () => _(_[_]),
          autoFocus: _ === 0,
          focusClassName: _,
          children: _(_[_]),
        },
        _(_),
      ),
    );
  return (
    _.length === 0 && _ && (_ = _()),
    (0, _.jsx)(_, {
      "flow-children": `grid`,
      className: _,
      children: _,
    })
  );
}
function _(_) {
  let { title: _, onFilterChange: _, filter: _, onSubmit: _, ..._ } = _;
  return (0, _.jsxs)(_.Fragment, {
    children: [
      (0, _.jsx)(_, {
        children: (0, _.jsx)(_, {
          title: _,
          children: (0, _.jsx)(_, {
            ..._,
          }),
        }),
      }),
      (0, _.jsx)(_, {
        value: _,
        onChange: _,
        onSubmit: _,
      }),
    ],
  });
}
function _(_) {
  let { onFilterChange: _, filter: _, sections: _, title: _ } = _;
  return (0, _.jsxs)(_.Fragment, {
    children: [
      (0, _.jsxs)(_, {
        children: [
          _ &&
            (0, _.jsx)(`div`, {
              className: `Zcgr0x6gQMc-`,
              children: _,
            }),
          _.map(({ title: _, ..._ }) =>
            (0, _.jsx)(
              _,
              {
                title: _,
                children: (0, _.jsx)(_, {
                  ..._,
                }),
              },
              _,
            ),
          ),
        ],
      }),
      (0, _.jsx)(_, {
        value: _,
        onChange: _,
      }),
    ],
  });
}
function _(_) {
  return (0, _.jsxs)(`div`, {
    className: void 0,
    children: [
      (0, _.jsx)(`div`, {
        className: _,
        children: _.title,
      }),
      (0, _.jsx)(`div`, {
        className: void 0,
        children: _.children,
      }),
    ],
  });
}
function _(_) {
  let { value: _, onChange: _, onSubmit: _ } = _;
  return (0, _.jsx)(`div`, {
    className: _,
    children: (0, _.jsx)(_, {
      type: `text`,
      placeholder: _(`#AddonPicker_Search`),
      className: _,
      value: _,
      onChange: (_) => _(_.target.value),
      onSubmit: _,
    }),
  });
}
function _(_) {
  let { className: _, ..._ } = _;
  return (0, _.jsx)(`div`, {
    className: _(_, _),
    ..._,
  });
}
var _ = `EYdF9T-t7r0-`,
  _ = `GlOJIpYSKE4-`,
  _ = `JQFjcVsL4SA-`,
  _ = `MHuFPh5V6r4-`,
  _ = `Gwiqr5pL1cE-`,
  _ = `w0e9THby0ZM-`,
  _ = `_4q--1VsTk5U-`,
  _ = `_669DaDTMhYs-`,
  _ = `dohGHt1ixUc-`,
  _ = `C9qi0C7EUeo-`,
  _ = `_3XkAznD5HIU-`,
  _ = `VoTYjMrv1JU-`,
  _ = `iiVnY9Z6ikk-`,
  _ = `KB63E0Y-xPo-`,
  _ = `_7tqUEqEzFXI-`;
function _(_) {
  let { emoticon: _, large: _ } = _,
    [_, _] = _(),
    [_, _] = _.useState(null),
    _ = `:${_}:`,
    _ = _(_, _);
  return (0, _.jsxs)(_.Fragment, {
    children: [
      (0, _.jsx)(_, {
        text: _,
        style: `merge-adjacent`,
        children: (0, _.jsx)(`img`, {
          ..._,
          src: _,
          className: _(_, _ ? _ : void 0),
          "data-emoticon": _,
          alt: _,
          ref: _,
        }),
      }),
      _ &&
        _ &&
        (0, _.jsx)(_, {
          target: _,
          emoticon: _,
        }),
    ],
  });
}
function _(_) {
  let { target: _, emoticon: _ } = _,
    { data: _ } = _(_);
  return (0, _.jsx)(_, {
    target: _,
    title: `:${_}:`,
    subtitle: _ && _.app_name ? _.app_name : void 0,
    children: (0, _.jsx)(_, {
      emoticon: _,
      large: !0,
    }),
  });
}
function _(_) {
  return _({
    queryKey: [`EmoticonHover`, _],
    queryFn: async () => {
      let _ = `${_.COMMUNITY_CDN_URL}economy/emoticonhoverjson/${encodeURIComponent(_)}?l=${encodeURIComponent(_.LANGUAGE)}&origin=${self.origin}`,
        _ = await fetch(_);
      if (_.status != 200)
        throw `Error fetching emoticon: ${_.status} ${_.statusText}`;
      return await _.json();
    },
  });
}
var _ = ({ target: _, title: _, subtitle: _, children: _ }) =>
    (0, _.jsxs)(_, {
      target: _,
      style: {
        zIndex: 1700,
      },
      className: _,
      children: [
        _,
        (0, _.jsxs)(`div`, {
          className: _,
          children: [
            (0, _.jsx)(`div`, {
              className: _,
              children:
                _ ||
                (0, _.jsx)(`span`, {
                  children: `\xA0`,
                }),
            }),
            (0, _.jsx)(`div`, {
              className: _,
              children:
                _ ||
                (0, _.jsx)(`span`, {
                  children: `\xA0`,
                }),
            }),
          ],
        }),
      ],
    }),
  _ = 1e3;
function _(_) {
  return _.recent_emoticons;
}
function _(_) {
  return _.recent_stickers;
}
function _(_) {
  return _(_).length + _(_).length > 0;
}
function _(_) {
  let [_, _] = (0, _.useState)(_.is_initialized);
  return (
    (0, _.useEffect)(() => {
      if (!_.is_initialized) {
        _.UpdateEmoticonList();
        let _ = _(
          () => _.is_initialized,
          () => _(_.is_initialized),
        );
        return () => _();
      }
      return () => {};
    }, [_]),
    _
  );
}
var _ = _((_) => {
    let {
      emoticonStore: _,
      roomEffectSettings: _,
      strFlairGroupID: _,
      onEmoticonSelected: _,
      onRoomEffectSelected: _,
      onStickerSelected: _,
    } = _;
    _(_);
    let _ = [];
    return (
      _(_) &&
        _.push({
          renderTab: (_) =>
            (0, _.jsx)(`span`, {
              title: _(`#AddonPicker_RecentlyUsed`),
              className: _(_, _, _ && void 0),
              children: (0, _.jsx)(_, {}),
            }),
          renderContent: () =>
            (0, _.jsx)(_, {
              store: _,
              onEmoticonSelect: (_) => _(_.name),
              onStickerSelect: (_) => _(_.name),
              flairGroupID: _,
            }),
        }),
      (0, _.jsx)(_, {
        children: (0, _.jsx)(_, {
          config: [
            ..._,
            {
              renderTab: (_) =>
                (0, _.jsx)(`span`, {
                  title: _(`#AddonPicker_Emoticons`),
                  className: _(_, _ && void 0),
                  children: (0, _.jsx)(_, {}),
                }),
              renderContent: () =>
                (0, _.jsx)(_, {
                  store: _,
                  onItemSelect: (_) => _(_.name),
                  flairGroupID: _,
                }),
            },
            {
              renderTab: (_) =>
                (0, _.jsx)(`span`, {
                  title: _(`#AddonPicker_Stickers`),
                  className: _(_, _ && void 0),
                  children: (0, _.jsx)(_, {}),
                }),
              renderContent: () =>
                (0, _.jsx)(_, {
                  store: _,
                  onItemSelect: (_) => _(_.name),
                }),
            },
            {
              renderTab: (_) =>
                (0, _.jsx)(`span`, {
                  title: _(`#AddonPicker_RoomEffects`),
                  className: _(_, _ && void 0),
                  children: (0, _.jsx)(_, {}),
                }),
              renderContent: () =>
                (0, _.jsx)(_, {
                  store: _,
                  effectSettings: _,
                  onItemSelect: (_) => _(_.name),
                }),
            },
          ],
        }),
      })
    );
  }),
  _ = class extends _.Component {
    m_disposeEmoticonStore;
    constructor(_) {
      (super(_),
        (this.state = {
          strSearchText: ``,
        }));
      let _ = this.props.emoticonStore;
      _.is_initialized ||
        (_.UpdateEmoticonList(),
        (this.m_disposeEmoticonStore = _(
          () => _.is_initialized,
          () => this.forceUpdate(),
        )));
    }
    componentWillUnmount() {
      this.m_disposeEmoticonStore && this.m_disposeEmoticonStore();
    }
    render() {
      let {
          emoticonStore: _,
          onEmoticonSelected: _,
          onStickerSelected: _,
          strFlairGroupID: _,
        } = this.props,
        _ = [];
      return (
        _(_) &&
          _.push({
            renderTab: (_) =>
              (0, _.jsx)(`span`, {
                title: _(`#AddonPicker_RecentlyUsed`),
                className: _(_, _, _ && void 0),
                children: (0, _.jsx)(_, {}),
              }),
            renderContent: () =>
              (0, _.jsx)(_, {
                store: _,
                onEmoticonSelect: (_) => _(_.name),
                onStickerSelect: (_) => _(_.name),
                flairGroupID: _,
              }),
          }),
        (0, _.jsx)(_, {
          children: (0, _.jsx)(_, {
            config: [
              ..._,
              {
                renderTab: (_) =>
                  (0, _.jsx)(`span`, {
                    title: _(`#AddonPicker_Emoticons`),
                    className: _(_, _ && void 0),
                    children: (0, _.jsx)(_, {}),
                  }),
                renderContent: () =>
                  (0, _.jsx)(_, {
                    store: _,
                    onItemSelect: (_) => _(_.name),
                    flairGroupID: _,
                  }),
              },
              {
                renderTab: (_) =>
                  (0, _.jsx)(`span`, {
                    title: _(`#AddonPicker_Stickers`),
                    className: _(_, _ && void 0),
                    children: (0, _.jsx)(_, {}),
                  }),
                renderContent: () =>
                  (0, _.jsx)(_, {
                    store: _,
                    onItemSelect: (_) => _(_.name),
                  }),
              },
            ],
          }),
        })
      );
    }
  };
_ = _([_], _);
var _ = class extends _.Component {
    m_disposeEmoticonStore;
    constructor(_) {
      (super(_),
        (this.state = {
          strSearchText: ``,
        }));
      let _ = this.props.emoticonStore;
      _.is_initialized ||
        (_.UpdateEmoticonList(),
        (this.m_disposeEmoticonStore = _(
          () => _.is_initialized,
          () => this.forceUpdate(),
        )));
    }
    componentWillUnmount() {
      this.m_disposeEmoticonStore && this.m_disposeEmoticonStore();
    }
    render() {
      return (0, _.jsx)(_, {
        children: (0, _.jsx)(_, {
          config: [
            {
              renderTab: () =>
                (0, _.jsx)(`span`, {
                  title: _(`#AddonPicker_Emoticons`),
                  className: _,
                  children: (0, _.jsx)(_, {}),
                }),
              renderContent: () =>
                (0, _.jsx)(_, {
                  store: this.props.emoticonStore,
                  onItemSelect: (_) => this.props.OnSelected(_.name, !1),
                  flairGroupID: this.props.strFlairGroupID,
                }),
            },
          ],
        }),
      });
    }
  },
  _ = class extends _.Component {
    m_disposeEmoticonStore;
    constructor(_) {
      (super(_),
        (this.state = {
          strSearchText: ``,
        }));
      let _ = this.props.emoticonStore;
      _.is_initialized ||
        (_.UpdateEmoticonList(),
        (this.m_disposeEmoticonStore = _(
          () => _.is_initialized,
          () => this.forceUpdate(),
        )));
    }
    componentWillUnmount() {
      this.m_disposeEmoticonStore && this.m_disposeEmoticonStore();
    }
    render() {
      return (0, _.jsx)(_, {
        children: (0, _.jsx)(_, {
          config: [
            {
              renderTab: () =>
                (0, _.jsx)(`span`, {
                  title: _(`#AddonPicker_Emoticons`),
                  className: _,
                  children: (0, _.jsx)(_, {}),
                }),
              renderContent: () =>
                (0, _.jsx)(_, {
                  store: this.props.emoticonStore,
                  onItemSelect: (_) => this.props.OnSelected(_.name, !1),
                  flairGroupID: this.props.strFlairGroupID,
                }),
            },
          ],
        }),
      });
    }
  },
  _ = class extends _.Component {
    state = {
      filter: ``,
    };
    render() {
      let { store: _, onEmoticonSelect: _, onStickerSelect: _ } = this.props,
        { filter: _ } = this.state,
        _ = [];
      return (
        _(_) &&
          _.push({
            title: _(`#AddonPicker_RecentEmoticons`),
            items: _.FilterEmoticons(_(_), _),
            onItemSelect: _,
            renderItem: (_) =>
              (0, _.jsx)(_, {
                emoticon: _,
              }),
            keyExtractor: (_) => _.name,
            renderEmpty: () =>
              (0, _.jsx)(_, {
                children: _
                  ? _(`#AddonPicker_NoResults`)
                  : _(`#AddonPicker_NoRecent`, _(`#AddonPicker_Emoticons`)),
              }),
          }),
        _(_).length &&
          _.push({
            title: _(`#AddonPicker_RecentStickers`),
            items: _.FilterStickers(_(_), _),
            onItemSelect: _,
            renderItem: (_) =>
              (0, _.jsx)(_, {
                sticker: _,
              }),
            keyExtractor: ({ name: _ }) => _,
            renderEmpty: () =>
              (0, _.jsx)(_, {
                children: _
                  ? _(`#AddonPicker_NoResults`)
                  : _(`#AddonPicker_NoRecent`, _(`#AddonPicker_Stickers`)),
              }),
          }),
        (0, _.jsx)(_, {
          onFilterChange: (_) =>
            this.setState({
              filter: _,
            }),
          filter: _,
          sections: _,
        })
      );
    }
  },
  _ = class extends _.Component {
    state = {
      filter: ``,
    };
    render() {
      let { store: _, onItemSelect: _, flairGroupID: _ } = this.props,
        { filter: _ } = this.state,
        _ = !_ && _ ? _.GetFlairListByGroupID(_) : _.emoticon_list,
        _ = _.FilterEmoticons(_, _).slice(0, _);
      return (0, _.jsx)(_, {
        title: _(`#AddonPicker_Emoticons`),
        items: _,
        onItemSelect: _,
        renderItem: (_) =>
          (0, _.jsx)(_, {
            emoticon: _,
          }),
        keyExtractor: (_) => _.name,
        onFilterChange: (_) =>
          this.setState({
            filter: _,
          }),
        filter: _,
        onSubmit: () => _(_[0]),
        renderEmpty: () =>
          _
            ? (0, _.jsx)(_, {
                children: _(`#AddonPicker_NoResults`),
              })
            : (0, _.jsx)(_, {}),
      });
    }
  };
function _() {
  return (0, _.jsxs)(_.Fragment, {
    children: [
      (0, _.jsx)(_, {
        children: _(`#AddonPicker_NoneOwned`, _(`#AddonPicker_Emoticons`)),
      }),
      (0, _.jsx)(_, {
        children: _(
          `#AddonPicker_AcquireAtPointsShopOrMarket`,
          (0, _.jsx)(_, {
            href: `${_.STORE_BASE_URL}points/shop/c/emoticons`,
            children: _(`#AddonPicker_AcquireAtPointsShop_Link`),
          }),
          (0, _.jsx)(_, {
            href: `${_.COMMUNITY_BASE_URL}market`,
            children: _(`#AddonPicker_AcquireAtPointsShopOrMarket_Link`),
          }),
        ),
      }),
    ],
  });
}
var _ = class extends _.Component {
    state = {
      filter: ``,
    };
    render() {
      let { store: _, onItemSelect: _ } = this.props,
        { filter: _ } = this.state,
        _ = _.FilterStickers(_.GetStickerList(), _);
      return (0, _.jsx)(_, {
        title: _(`#EmoticonPicker_StickerHeading`),
        items: _,
        onItemSelect: _,
        renderItem: (_) =>
          (0, _.jsx)(_, {
            sticker: _,
          }),
        keyExtractor: ({ name: _ }) => _,
        onFilterChange: (_) =>
          this.setState({
            filter: _,
          }),
        filter: _,
        onSubmit: () => _(_[0]),
        renderEmpty: () =>
          _
            ? (0, _.jsx)(_, {
                children: _(`#AddonPicker_NoResults`),
              })
            : (0, _.jsxs)(_.Fragment, {
                children: [
                  (0, _.jsx)(_, {
                    children: _(
                      `#AddonPicker_NoneOwned`,
                      _(`#AddonPicker_Stickers`),
                    ),
                  }),
                  (0, _.jsx)(_, {
                    children: _(
                      `#AddonPicker_AcquireAtPointsShop`,
                      (0, _.jsx)(_, {
                        href: `${_.STORE_BASE_URL}points/shop/c/stickers`,
                        children: _(`#AddonPicker_AcquireAtPointsShop_Link`),
                      }),
                    ),
                  }),
                ],
              }),
      });
    }
  },
  _ = class extends _.Component {
    state = {
      filter: ``,
    };
    render() {
      let { store: _, effectSettings: _, onItemSelect: _ } = this.props,
        { filter: _ } = this.state,
        _ = _.GetEffectList().filter(({ name: _ }) => _.indexOf(_) > -1);
      return (0, _.jsx)(_, {
        title: _(`#EmoticonPicker_EffectHeading`),
        items: _,
        onItemSelect: _,
        renderItem: (_) =>
          (0, _.jsx)(_, {
            effect: _,
            roomEffectSettings: _,
          }),
        keyExtractor: ({ name: _ }) => _,
        onFilterChange: (_) =>
          this.setState({
            filter: _,
          }),
        filter: _,
        onSubmit: () => _(_[0]),
        renderEmpty: () =>
          _
            ? (0, _.jsx)(_, {
                children: _(`#AddonPicker_NoResults`),
              })
            : (0, _.jsxs)(_.Fragment, {
                children: [
                  (0, _.jsx)(_, {
                    children: _(
                      `#AddonPicker_NoneOwned`,
                      _(`#AddonPicker_RoomEffects`),
                    ),
                  }),
                  (0, _.jsx)(_, {
                    children: _(
                      `#AddonPicker_AcquireAtPointsShop`,
                      (0, _.jsx)(_, {
                        href: `${_.STORE_BASE_URL}points/shop/c/chateffects`,
                        children: _(`#AddonPicker_AcquireAtPointsShop_Link`),
                      }),
                    ),
                  }),
                ],
              }),
      });
    }
  },
  _ = class extends _.Component {
    state = {
      filter: ``,
    };
    render() {
      let { store: _, onItemSelect: _, flairGroupID: _ } = this.props,
        { filter: _ } = this.state,
        _ = [];
      return (
        _(_).length &&
          _.push({
            title: _(`#AddonPicker_RecentEmoticons`),
            items: _.FilterEmoticons(_(_), _),
            onItemSelect: _,
            renderItem: (_) =>
              (0, _.jsx)(_, {
                emoticon: _,
              }),
            keyExtractor: (_) => _.name,
            renderEmpty: () =>
              (0, _.jsx)(_, {
                children: _
                  ? _(`#AddonPicker_NoResults`)
                  : _(`#AddonPicker_NoRecent`, _(`#AddonPicker_Emoticons`)),
              }),
          }),
        (0, _.jsx)(_, {
          onFilterChange: (_) =>
            this.setState({
              filter: _,
            }),
          filter: _,
          sections: [
            ..._,
            {
              title: _(`#AddonPicker_AllEmoticons`),
              items: _.FilterStickers(_.emoticon_list, _).slice(0, _),
              onItemSelect: _,
              renderItem: (_) =>
                (0, _.jsx)(_, {
                  emoticon: _,
                }),
              keyExtractor: (_) => _.name,
              renderEmpty: () =>
                _
                  ? (0, _.jsx)(_, {
                      children: _(`#AddonPicker_NoResults`),
                    })
                  : (0, _.jsx)(_, {}),
            },
          ],
        })
      );
    }
  };
_ = _([_], _);
var _ = class extends _.Component {
  state = {
    filter: ``,
  };
  render() {
    let { store: _, onItemSelect: _, flairGroupID: _ } = this.props,
      { filter: _ } = this.state;
    return (0, _.jsx)(_, {
      onFilterChange: (_) =>
        this.setState({
          filter: _,
        }),
      filter: _,
      sections: [
        {
          title: _(`#ChatEntryButton_Flair`),
          items: _.FilterStickers(_.GetFlairListByGroupID(_), _),
          onItemSelect: _,
          renderItem: (_) =>
            (0, _.jsx)(_, {
              emoticon: _,
            }),
          keyExtractor: (_) => _.name,
          renderEmpty: () =>
            _
              ? (0, _.jsx)(_, {
                  children: _(`#AddonPicker_NoResults`),
                })
              : (0, _.jsx)(_, {}),
        },
      ],
    });
  }
};
_ = _([_], _);
var _ = (_) => {
    let { emoticon: _, large: _ } = _,
      _ = !_.last_used && _.time_received;
    return (0, _.jsxs)(`div`, {
      className: _,
      children: [
        (0, _.jsx)(_, {
          emoticon: _.name,
          large: _,
        }),
        _ && (0, _.jsx)(_, {}),
      ],
    });
  },
  _ = class extends _.Component {
    state = {
      showHover: !1,
    };
    m_ref = _.createRef();
    render() {
      let { sticker: _, className: _, ..._ } = this.props,
        _ = _(_.COMMUNITY_CDN_URL, _.name);
      return (0, _.jsxs)(`div`, {
        ref: this.m_ref,
        className: _(_, _),
        onMouseOver: () =>
          this.setState({
            showHover: !0,
          }),
        onFocus: () =>
          this.setState({
            showHover: !0,
          }),
        onMouseLeave: () =>
          this.setState({
            showHover: !1,
          }),
        onBlur: () =>
          this.setState({
            showHover: !1,
          }),
        ..._,
        children: [
          (0, _.jsx)(`img`, {
            style: {
              width: `100%`,
            },
            src: _,
          }),
          this.state.showHover &&
            this.m_ref.current &&
            (0, _.jsx)(_, {
              target: this.m_ref.current,
              sticker: _,
            }),
        ],
      });
    }
  },
  _ = _((_) => {
    let {
        target: _,
        sticker: { name: _, appid: _ },
      } = _,
      [_] = _(_, {});
    return (0, _.jsx)(_, {
      target: _,
      title: _,
      subtitle: _?.GetName(),
      children: (0, _.jsx)(`img`, {
        src: _(_.COMMUNITY_CDN_URL, _),
        className: _,
      }),
    });
  }),
  _ = class extends _.Component {
    state = {
      showHover: !1,
    };
    m_ref = _.createRef();
    render() {
      let { effect: _, roomEffectSettings: _, className: _, ..._ } = this.props,
        _ = _[_.name];
      return (0, _.jsxs)(`div`, {
        ref: this.m_ref,
        onMouseOver: () =>
          this.setState({
            showHover: !0,
          }),
        onFocus: () =>
          this.setState({
            showHover: !0,
          }),
        onMouseLeave: () =>
          this.setState({
            showHover: !1,
          }),
        onBlur: () =>
          this.setState({
            showHover: !1,
          }),
        className: _(_, _),
        ..._,
        children: [
          _.renderEffectIcon(),
          this.state.showHover &&
            this.m_ref.current &&
            (0, _.jsx)(_, {
              target: this.m_ref.current,
              effect: _,
              roomEffectSettings: _,
            }),
        ],
      });
    }
  },
  _ = _((_) => {
    let {
        target: _,
        effect: { name: _, appid: _ },
        roomEffectSettings: _,
      } = _,
      _ = _[_],
      [_] = _(_, {});
    return (0, _.jsx)(_, {
      target: _,
      title: _,
      subtitle: _?.GetName(),
      children: (0, _.jsx)(`div`, {
        className: _,
        children: _.renderEffectIcon(),
      }),
    });
  });
function _() {
  return (0, _.jsx)(`div`, {
    className: _,
    children: (0, _.jsx)(`div`, {
      className: _,
    }),
  });
}
function _(_) {
  return (0, _.jsxs)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 36 36`,
    fill: `none`,
    ..._,
    children: [
      (0, _.jsx)(`path`, {
        fill: `currentColor`,
        _: `M8 4C5.79086 4 4 5.79086 4 8V27C4 29.2091 5.79086 31 8 31H13V20C13 16.134 16.134 13 20 13H31V8C31 5.79086 29.2091 4 27 4H8Z`,
      }),
      (0, _.jsx)(`path`, {
        fill: `currentColor`,
        _: `M16 20C16 17.7909 17.7909 16 20 16H31L16 31V20Z`,
      }),
      (0, _.jsx)(`path`, {
        fill: `currentColor`,
        _: `M29 24.0625V25C29 25.2671 28.9738 25.5282 28.9239 25.7806L30.8858 26.1688C30.9609 25.7892 31 25.3982 31 25V24.0625H29Z`,
      }),
      (0, _.jsx)(`path`, {
        fill: `currentColor`,
        _: `M28.3263 27.2225C28.0342 27.6587 27.6587 28.0342 27.2225 28.3263L28.3351 29.9882C28.9885 29.5507 29.5507 28.9885 29.9882 28.3351L28.3263 27.2225Z`,
      }),
      (0, _.jsx)(`path`, {
        fill: `currentColor`,
        _: `M21 29H22.1875V31H19L21 29Z`,
      }),
      (0, _.jsx)(`path`, {
        fill: `currentColor`,
        _: `M24.0625 29H25C25.2671 29 25.5282 28.9738 25.7806 28.9239L26.1688 30.8858C25.7892 30.9609 25.3982 31 25 31H24.0625V29Z`,
      }),
      (0, _.jsx)(`path`, {
        fill: `currentColor`,
        _: `M29 22.1875V21L31 19V22.1875H29Z`,
      }),
    ],
  });
}
function _(_) {
  return (0, _.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 36 36`,
    fill: `none`,
    ..._,
    children: (0, _.jsx)(`path`, {
      fill: `currentColor`,
      fillRule: `evenodd`,
      clipRule: `evenodd`,
      _: `M18 3C15.0333 3 12.1332 3.87973 9.66645 5.52796C7.19972 7.17618 5.27713 9.51886 4.14181 12.2597C3.0065 15.0006 2.70945 18.0166 3.28823 20.9264C3.86701 23.8361 5.29562 26.5088 7.3934 28.6066C9.49119 30.7044 12.1639 32.133 15.0737 32.7118C17.9834 33.2906 20.9994 32.9935 23.7403 31.8582C26.4811 30.7229 28.8238 28.8003 30.472 26.3336C32.1203 23.8668 33 20.9667 33 18C33 16.0302 32.612 14.0796 31.8582 12.2597C31.1044 10.4399 29.9995 8.78628 28.6066 7.3934C27.2137 6.00052 25.5601 4.89563 23.7403 4.14181C21.9204 3.38799 19.9698 3 18 3ZM9.00001 15C9.00001 14.4067 9.17595 13.8266 9.5056 13.3333C9.83524 12.8399 10.3038 12.4554 10.852 12.2284C11.4001 12.0013 12.0033 11.9419 12.5853 12.0576C13.1672 12.1734 13.7018 12.4591 14.1213 12.8787C14.5409 13.2982 14.8266 13.8328 14.9424 14.4147C15.0581 14.9967 14.9987 15.5999 14.7716 16.1481C14.5446 16.6962 14.1601 17.1648 13.6667 17.4944C13.1734 17.8241 12.5934 18 12 18C11.2044 18 10.4413 17.6839 9.87869 17.1213C9.31608 16.5587 9.00001 15.7956 9.00001 15ZM24 18C23.4067 18 22.8266 17.8241 22.3333 17.4944C21.8399 17.1648 21.4554 16.6962 21.2284 16.1481C21.0013 15.5999 20.9419 14.9967 21.0576 14.4147C21.1734 13.8328 21.4591 13.2982 21.8787 12.8787C22.2982 12.4591 22.8328 12.1734 23.4147 12.0576C23.9967 11.9419 24.5999 12.0013 25.1481 12.2284C25.6962 12.4554 26.1648 12.8399 26.4944 13.3333C26.8241 13.8266 27 14.4067 27 15C27 15.7956 26.6839 16.5587 26.1213 17.1213C25.5587 17.6839 24.7957 18 24 18ZM26.3149 23.6788C26.7672 22.8295 27 21.9193 27 21H18H9C9 21.9193 9.23279 22.8295 9.68508 23.6788C10.1374 24.5281 10.8003 25.2997 11.636 25.9497C12.4718 26.5998 13.4639 27.1154 14.5558 27.4672C15.6478 27.8189 16.8181 28 18 28C19.1819 28 20.3522 27.8189 21.4442 27.4672C22.5361 27.1154 23.5282 26.5998 24.364 25.9497C25.1997 25.2997 25.8626 24.5281 26.3149 23.6788Z`,
    }),
  });
}
function _(_) {
  return (0, _.jsxs)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 36 36`,
    fill: `none`,
    ..._,
    children: [
      (0, _.jsx)(`path`, {
        fill: `currentColor`,
        _: `M14.7163 7.6875L17.2476 15.5344C17.564 16.6102 18.4499 17.4328 19.5257 17.8125L27.3726 20.3438L19.5257 22.875C18.4499 23.1914 17.6273 24.0773 17.2476 25.1531L14.7163 33L12.1851 25.1531C11.8687 24.0773 10.9827 23.2547 9.90696 22.875L2.06009 20.3438L9.90696 17.8125C10.9827 17.4961 11.8054 16.6102 12.1851 15.5344L14.7163 7.6875Z`,
      }),
      (0, _.jsx)(`path`, {
        fill: `currentColor`,
        _: `M24.488 3L25.7861 7.06499C25.9591 7.63321 26.3918 8.07031 26.9543 8.24514L30.9784 9.55643L26.9543 10.8677C26.3918 11.0426 25.9591 11.4796 25.7861 12.0479L24.488 16.1129L23.1899 12.0479C23.0168 11.4796 22.5841 11.0426 22.0216 10.8677L17.9976 9.55643L22.0216 8.24514C22.5841 8.07031 23.0168 7.63321 23.1899 7.06499L24.488 3Z`,
      }),
      (0, _.jsx)(`path`, {
        fill: `currentColor`,
        _: `M8.11778 3.9375L8.76682 5.99185C8.85336 6.25411 9.0697 6.47265 9.32932 6.56007L11.363 7.21571L9.32932 7.87136C9.0697 7.95878 8.85336 8.17732 8.76682 8.43958L8.11778 10.4939L7.46874 8.43958C7.3822 8.17732 7.16586 7.95878 6.90624 7.87136L4.87259 7.21571L6.90624 6.56007C7.16586 6.47265 7.3822 6.25411 7.46874 5.99185L8.11778 3.9375Z`,
      }),
      (0, _.jsx)(`path`, {
        fill: `currentColor`,
        _: `M30.6178 12.375L31.2668 14.4293C31.3534 14.6916 31.5697 14.9102 31.8293 14.9976L33.863 15.6532L31.8293 16.3089C31.5697 16.3963 31.3534 16.6148 31.2668 16.8771L30.6178 18.9314L29.9687 16.8771C29.8822 16.6148 29.6659 16.3963 29.4062 16.3089L27.3726 15.6532L29.4062 14.9976C29.6659 14.9102 29.8822 14.6916 29.9687 14.4293L30.6178 12.375Z`,
      }),
      (0, _.jsx)(`path`, {
        fill: `currentColor`,
        _: `M25.9303 24.5625L26.5793 26.6168C26.6659 26.8791 26.8822 27.0977 27.1418 27.1851L29.1755 27.8407L27.1418 28.4964C26.8822 28.5838 26.6659 28.8023 26.5793 29.0646L25.9303 31.1189L25.2812 29.0646C25.1947 28.8023 24.9784 28.5838 24.7187 28.4964L22.6851 27.8407L24.7187 27.1851C24.9784 27.0977 25.1947 26.8791 25.2812 26.6168L25.9303 24.5625Z`,
      }),
    ],
  });
}
function _(_) {
  let { className: _, ..._ } = _;
  return (0, _.jsx)(`svg`, {
    className: _(`SVGIcon_Button SVGIcon_Clock`, _),
    version: `1.1`,
    _: `0px`,
    _: `0px`,
    width: `20px`,
    height: `20px`,
    viewBox: `0 0 24 24`,
    ..._,
    children: (0, _.jsx)(`path`, {
      _: `M15.999 15c-.15 0-.303-.034-.446-.105l-4-2A1.001 1.001 0 0111 12V5a1 1 0 012 0v6.382l3.447 1.724A1 1 0 0115.999 15zM12 24C5.383 24 0 18.617 0 12S5.383 0 12 0s12 5.383 12 12-5.383 12-12 12zm0-22C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2z`,
    }),
  });
}
var _ = 1576780700,
  _ = class extends _.Component {
    OnEmoticonClick(_) {
      let {
          emoticonStore: _,
          strFlairGroupID: _,
          SetUIDisplayPref: _,
          contextOptions: _,
          bShowChatAddons: _,
        } = this.props,
        {
          roomEffectSettings: _,
          onRoomEffectSelected: _,
          onStickerSelected: _,
        } = this.props,
        _ = null;
      if (
        ((_ =
          _ && _ && _ && _
            ? (0, _.jsx)(_, {
                emoticonStore: this.props.emoticonStore,
                strFlairGroupID: this.props.strFlairGroupID,
                onEmoticonSelected: (_) => this.props.OnEmoticonSelected(_, !1),
                roomEffectSettings: _,
                onRoomEffectSelected: _,
                onStickerSelected: _,
              })
            : _ && _.flair_list && _.GetFlairListByGroupID(_)?.length > 0
              ? (0, _.jsx)(_, {
                  emoticonStore: this.props.emoticonStore,
                  strFlairGroupID: this.props.strFlairGroupID,
                  OnSelected: this.props.OnEmoticonSelected,
                })
              : (0, _.jsx)(_, {
                  emoticonStore: this.props.emoticonStore,
                  strFlairGroupID: this.props.strFlairGroupID,
                  OnSelected: this.props.OnEmoticonSelected,
                })),
        _(
          _,
          _,
          _ || {
            bOverlapHorizontal: !0,
            bPreferPopLeft: !0,
            bPreferPopTop: !0,
          },
        ),
        this.BHaveUnseenEmoticons() && _)
      ) {
        let _ = this.GetNewestIndicatorTime();
        ((!_ || _ < _) && (_ = _), _(`rtLastAckedNewEmoticons`, _));
      }
    }
    GetNewestIndicatorTime() {
      let _ = this.props.emoticonStore,
        _ = -(2 ** 53 - 1),
        _ = _.GetTimeReceivedNewestEmoticon();
      _ && (_ = _);
      let _ = _.GetTimeReceivedForStickerOrEffect();
      return ((_ = Math.max(_, _)), _ > -(2 ** 53 - 1) ? _ : void 0);
    }
    BHaveUnseenEmoticons() {
      let { rtLastAckedNewEmoticons: _ } = this.props,
        _ = this.GetNewestIndicatorTime();
      return !_ || _ < _ || (_ && (!_ || _ < _));
    }
    render() {
      let { disabled: _, className: _, ttip: _, useImg: _ } = this.props,
        _ = [_],
        _ = !1;
      return (
        _ ? _.push(`disabled`) : this.BHaveUnseenEmoticons() && (_ = !0),
        _ && _.push(`ttip`),
        _
          ? (0, _.jsx)(_, {
              onClick: this.OnEmoticonClick,
              onOKActionDescription: _(`#ChatEntryButton_Emoticon`),
              focusable: !0,
              children: (0, _.jsx)(_, {
                toolTipContent: _,
                children: (0, _.jsx)(`img`, {
                  src: this.props.useImg,
                  className: _(..._),
                  title: this.props.title || _(`#ChatEntryButton_Emoticon`),
                }),
              }),
            })
          : (_.push(_, _),
            (0, _.jsx)(_, {
              className: _(..._),
              onOKActionDescription: _(`#ChatEntryButton_Emoticon`),
              type: `button`,
              onClick: this.OnEmoticonClick,
              title: this.props.title || _(`#ChatEntryButton_Emoticon`),
              disabled: _,
              children: (0, _.jsxs)(_, {
                toolTipContent: _,
                children: [
                  this.props.buttonIcon || (0, _.jsx)(_, {}),
                  _ && (0, _.jsx)(_, {}),
                ],
              }),
            }))
      );
    }
  };
(_([_], _.prototype, `OnEmoticonClick`, null), (_ = _([_], _)));
var _ = _,
  _ = `_0ayR5P4snOQ-`,
  _ = `CTubiAgon4c-`,
  _ = `_4Y5F2iyNmd4-`,
  _ = `_7zJSazZLpTI-`,
  _ = `xFTxNDMXZvw-`,
  _ = class extends _.Component {
    m_strLastSearch;
    m_rgCurrentMatches = [];
    m_mapMatchByKey = new Map();
    containerRef = _.createRef();
    constructor(_) {
      (super(_),
        (this.m_hMobxSearchDisposer = _(async () => {
          (await this.UpdateSearchResults(this.props.strSearch),
            this.forceUpdate());
        })),
        (this.state = {
          selectedIndex: void 0,
        }));
    }
    OnKeyDown(_) {
      this.BHandleKeyPress(_.keyCode) && _.preventDefault();
    }
    BHandleKeyPress(_) {
      switch (_) {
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
      let _ = this.containerRef.current,
        _ = _ && _.firstElementChild,
        _ = this.m_rgCurrentMatches.length;
      if ((_ > this.getMaxMatches() && (_ = this.getMaxMatches()), _ && _)) {
        let _ = _.scrollHeight / _,
          _ = _.clientHeight / _;
        return Math.max(1, Math.floor(_));
      }
      return 5;
    }
    ChooseSuggestion(_) {
      this.props.onSuggestionSelected(
        this.props.strSearch,
        _ ? this.getSelection(_) : void 0,
      );
    }
    SetSelectedIndexDelta(_) {
      this.state.selectedIndex === void 0
        ? this.SetSelectedIndex(_ === 1 ? 0 : _)
        : this.SetSelectedIndex(this.state.selectedIndex + _);
    }
    SetSelectedIndex(_) {
      if (!this.m_rgCurrentMatches.length) return;
      let _ = this.m_rgCurrentMatches.length;
      (_ > this.getMaxMatches() && (_ = this.getMaxMatches()),
        (_ %= _),
        _ < 0 && (_ += _),
        this.setState({
          selectedIndex: _,
        }));
    }
    FindKeyIndex(_) {
      if (!this.m_mapMatchByKey.size && this.m_rgCurrentMatches.length)
        for (let _ = 0; _ < this.m_rgCurrentMatches.length; _++)
          this.m_mapMatchByKey.set(this.getKey(this.m_rgCurrentMatches[_]), _);
      return this.m_mapMatchByKey.get(_);
    }
    OnClickSuggestion(_) {
      let _ = this.FindKeyIndex(_);
      _ !== void 0 && this.ChooseSuggestion(this.m_rgCurrentMatches[_]);
    }
    OnMouseOverSuggestion(_) {
      let _ = this.FindKeyIndex(_);
      _ !== void 0 && this.SetSelectedIndex(_);
    }
    BindSelectedElement(_) {
      if (!_) return;
      let _ = this.containerRef.current,
        _ = _.containerRef.current,
        _ = _ && _.firstElementChild;
      _ &&
        _ &&
        (_.scrollTop + _.clientHeight < _.offsetTop ||
          _.offsetTop < _.scrollTop) &&
        _.scrollIntoView();
    }
    async UpdateSearchResults(_) {
      ((this.m_rgCurrentMatches = await this.performSearch(_)),
        (this.m_strLastSearch = _),
        this.m_mapMatchByKey.clear(),
        this.m_rgCurrentMatches.length
          ? !this.state || this.state.selectedIndex === void 0
            ? (this.props.nMinimumSearchLengthBeforeAutoSelection === void 0 ||
                _.length >=
                  this.props.nMinimumSearchLengthBeforeAutoSelection) &&
              this.setState({
                selectedIndex: 0,
              })
            : this.state.selectedIndex >= this.m_rgCurrentMatches.length &&
              this.setState({
                selectedIndex: 0,
              })
          : this.state &&
            this.state.selectedIndex !== void 0 &&
            this.setState({
              selectedIndex: void 0,
            }));
    }
    m_hMobxSearchDisposer;
    componentWillUnmount() {
      this.m_hMobxSearchDisposer &&= (this.m_hMobxSearchDisposer(), void 0);
    }
    async componentDidUpdate(_) {
      this.m_strLastSearch != this.props.strSearch &&
        (await this.UpdateSearchResults(this.props.strSearch),
        this.forceUpdate());
    }
    render() {
      let _ = [];
      if (this.m_rgCurrentMatches.length) {
        let _ = this.getMaxMatches();
        for (let _ = 0; _ < Math.min(_, this.m_rgCurrentMatches.length); _++) {
          let _ = this.m_rgCurrentMatches[_],
            _ = this.getKey(_),
            _ = _ === this.state.selectedIndex;
          _.push(
            (0, _.jsx)(
              _,
              {
                matchKey: _,
                fnOnClick: this.OnClickSuggestion,
                fnOnMouseOver: this.OnMouseOverSuggestion,
                bIsSelected: _,
                ref: _ ? this.BindSelectedElement : void 0,
                children: this.renderMatch(_),
              },
              _,
            ),
          );
        }
        this.m_rgCurrentMatches.length > _ &&
          _.push(
            this.renderTooManyMatchesMessage(
              this.m_rgCurrentMatches.length - _,
            ),
          );
      } else {
        let _ = this.renderNoMatchMessage();
        if (!_) return null;
        _.push(_);
      }
      return (0, _.jsx)(`div`, {
        className: _,
        ref: this.containerRef,
        children: (0, _.jsxs)(`div`, {
          className: _,
          tabIndex: 0,
          onKeyDown: this.OnKeyDown,
          children: [this.renderHeader(), _],
        }),
      });
    }
  };
(_([_], _.prototype, `OnKeyDown`, null),
  _([_], _.prototype, `OnClickSuggestion`, null),
  _([_], _.prototype, `OnMouseOverSuggestion`, null),
  _([_], _.prototype, `BindSelectedElement`, null));
var _ = class extends _.PureComponent {
  containerRef = _.createRef();
  OnMouseOver(_) {
    this.props.fnOnMouseOver(this.props.matchKey);
  }
  OnClick(_) {
    this.props.fnOnClick(this.props.matchKey);
  }
  render() {
    return (0, _.jsx)(`div`, {
      className: _(_, _, this.props.bIsSelected ? _ : ``),
      onMouseEnter: this.OnMouseOver,
      onClick: this.OnClick,
      ref: this.containerRef,
      children: this.props.children,
    });
  }
};
(_([_], _.prototype, `OnMouseOver`, null),
  _([_], _.prototype, `OnClick`, null));
var _ = `ARyrUoFBJKQ-`,
  _ = class extends _ {
    performSearch(_) {
      return this.props.emoticonStore.SearchEmoticons(_, 10, !1);
    }
    getSelection(_) {
      return _.name;
    }
    getKey(_) {
      return _.name;
    }
    renderMatch(_) {
      return (0, _.jsxs)(`div`, {
        className: _(void 0, _.recent ? `Recent` : ``),
        children: [
          (0, _.jsxs)(`div`, {
            className: _,
            children: [
              (0, _.jsx)(_, {
                emoticon: _.name,
              }),
              _.new && (0, _.jsx)(_, {}),
            ],
          }),
          `:`,
          _.name,
          `:`,
        ],
      });
    }
    renderNoMatchMessage() {
      return null;
    }
    renderTooManyMatchesMessage(_) {
      return null;
    }
    renderHeader() {
      return null;
    }
    getMaxMatches() {
      return Number.MAX_VALUE;
    }
  },
  _ = _(_());
function _(_, _) {
  if (!_ || _(_) || _(_) || !_) return;
  let _ = _.getElementsByTagName(`video`);
  if (_.length == 0) return;
  let _ = _[0];
  _.webkitSetPresentationMode && _.webkitSetPresentationMode(`fullscreen`);
}
(0, _.createContext)(void 0);
function _(_) {
  return _ ? _ instanceof HTMLDialogElement : !1;
}
function _(_) {
  return _ ? _.hasAttribute(`popover`) : !1;
}
var _ = (0, _.createContext)(void 0);
function _(_) {
  let {
      iosVideoFallback: _,
      supportsTheater: _,
      supportsFullscreen: _,
      children: _,
    } = _,
    _ = (0, _.useRef)(null),
    _ = (0, _.useRef)(null),
    [_, _] = (0, _.useState)(`none`);
  (_(_ == `theater`), (_ = !!_), (_ = !!_));
  let _ = _(
      (_) => {
        if (((_.current = _), !_)) return;
        let _ = () => {
          _((_) => (_(_) ? `fullscreen` : _ == `fullscreen` ? `none` : _));
        };
        return (
          _.addEventListener(`fullscreenchange`, _),
          () => _.removeEventListener(`fullscreenchange`, _)
        );
      },
      [_],
    ),
    _ = _(
      (_) => {
        if (((_.current = _), !_)) return;
        let _ = () => {
            _((_) => (_ == `theater` ? `none` : _));
          },
          _ = (_) => {
            _.currentTarget == _.target && _(_) && _.close();
          },
          _ = (_) => {
            _.newState == `close` && _();
          },
          _ = new _();
        return (
          _(_)
            ? (_.AddEventListener(_, `close`, _),
              _.AddEventListener(_, `click`, _))
            : _(_)
              ? _.AddEventListener(_, `beforetoggle`, _)
              : _(!1, `Was expecting a dialog or popover`),
          () => _.Unregister()
        );
      },
      [_],
    ),
    _ = (0, _.useCallback)(
      (_) => {
        let _ = _.current,
          _ = _.current;
        (_ &&
          (_ != `fullscreen` && _(_) && _(_), _ == `fullscreen` && _(_, !!_)),
          _(_) &&
            (_ != `theater` && _.open && _.close(),
            _ == `theater` && _.showModal()),
          _(_) &&
            (_ != `theater` && _.matches(`:popover-open`) && _.hidePopover(),
            _ == `theater` && _.showPopover()),
          _(_));
      },
      [_],
    );
  (0, _.useEffect)(() => {
    _ == `theater` && !_ && _(`none`);
  }, [_, _, _]);
  let _ = (0, _.useMemo)(
    () => ({
      refFullscreen: _,
      refTheater: _,
      strMode: _,
      bSupportsTheater: _,
      bSupportsFullscreen: _,
      fnSetMode: _,
    }),
    [_, _, _, _, _, _],
  );
  return (0, _.jsx)(_.Provider, {
    value: _,
    children: _,
  });
}
function _() {
  return (0, _.useContext)(_);
}
function _(_, _) {
  return (0, _.useCallback)(() => {
    _ && (_.strMode == _ ? _.fnSetMode(`none`) : _.fnSetMode(_));
  }, [_, _]);
}
var _ = `DGBHQeifcPs-`,
  _ = `dYxCj-H04rc-`,
  _ = `JHqvAwJwrJY-`,
  _ = `BfhKYW6TTzA-`,
  _ = `cy-zo5afOio-`,
  _ = `SOW8GvMXTHk-`,
  _ = `x9MpgTrN4Ww-`,
  _ = `i1AHn-0vXik-`,
  _ = `_2TfKaaLCT2o-`,
  _ = `LIXVgsnL-4M-`,
  _ = `K-jxiBASh0s-`,
  _ = `-eZXYCqUwL8-`,
  _ = `gK4c0jTYof8-`,
  _ = `HEUr5N26q0w-`,
  _ = `_1fCwA2q2sU4-`,
  _ = `_9zPcl3a3vcw-`,
  _ = `SA3Jp-lZuK8-`,
  _ = `-zMHRhhepPU-`,
  _ = `oJ15Z0k4q2M-`,
  _ = `sOsaxzBzN2Q-`,
  _ = `nqnnf2IPKes-`,
  _ = `-CpmJ6WkwpQ-`,
  _ = `WuW68UdAsvI-`,
  _ = `NKJXBcarNSw-`,
  _ = `v27si2jXkow-`,
  _ = `_6yveHYc0OtM-`,
  _ = `wf2m1NyifjE-`,
  _ = `YBHm3uck7ds-`,
  _ = `lnrpYhOnF4E-`,
  _ = `oNRva9jZn5I-`,
  _ = `TMyoK8naM1k-`,
  _ = `_94faQspIw2E-`,
  _ = `C-B3bdlHS0I-`;
function _(_) {
  return !(
    (!_(_.sPoster) && !_(_.sPoster)) ||
    (_.rgVideoSources && _.rgVideoSources.some((_) => !_(_.sURL))) ||
    (_.rgVideoTracks && _.rgVideoTracks.some((_) => !_(_.sURL)))
  );
}
var _ = class _ {
    m_bUserHasVolumePreference = !1;
    m_flVolumePreference = 0;
    BUserHasVolumePreference() {
      return this.m_bUserHasVolumePreference;
    }
    SetVolumePreference(_) {
      ((this.m_flVolumePreference = _), (this.m_bUserHasVolumePreference = !0));
    }
    GetVolumePreference() {
      return this.m_flVolumePreference;
    }
    BVolumePreferenceMuted() {
      return this.m_flVolumePreference < 0.001;
    }
    static s_Singleton;
    static Get() {
      return ((_.s_Singleton ||= new _()), _.s_Singleton);
    }
  },
  _ = (0, _.forwardRef)(function (_, _) {
    let {
        video: _,
        bAutoPlay: _,
        bControls: _,
        bLoop: _,
        bMuted: _,
        className: _,
        mediaScale: _,
        flAspectRatio: _,
        onClick: _,
        altText: _,
      } = _,
      _ = (0, _.useMemo)(
        () =>
          !!_.rgVideoTracks?.some(
            (_) => _.sKind == `subtitles` || _.sKind == `captions`,
          ),
        [_.rgVideoTracks],
      ),
      [_, _] = _.useState(!1),
      _ = _();
    if (!_.rgVideoSources || !_.rgVideoSources.length) return null;
    let _ = _(_),
      _;
    (!_ || (_ && _.EUNIVERSE == 1)) && (_ = `anonymous`);
    let _ = _ || (_ && _.Get().BVolumePreferenceMuted()),
      _ = _.sPoster ? _(_.sPoster, _) : ``;
    return (0, _.jsxs)(`video`, {
      width: `100%`,
      height: `auto`,
      autoPlay: _,
      muted: _,
      playsInline: !0,
      controls: _,
      poster: _,
      loop: _,
      crossOrigin: _,
      onVolumeChange: (_) => {
        let _ = _.target,
          _ = _.muted ? 0 : _.volume;
        _ && _.Get().SetVolumePreference(_);
      },
      onPlay: (_) => {
        let _ = _.target,
          _ = _.currentTime == 0,
          _ = _.Get().BUserHasVolumePreference();
        if ((_(!0), _)) {
          if (!_ && !_) {
            let _ = _.muted ? 0 : _.volume;
            _.Get().SetVolumePreference(_);
          } else
            _ &&
              ((_.volume = _.Get().GetVolumePreference()),
              (_.muted = _.Get().BVolumePreferenceMuted()));
        }
      },
      ref: _,
      className: _,
      onClick: _,
      "aria-label": _,
      style: {
        width: _ && _ >= 1 && _ < 100 ? `${_}%` : void 0,
        aspectRatio: _ || void 0,
      },
      children: [
        (0, _.jsx)(_, {
          rgVideoSources: _.rgVideoSources,
          strCacheBreakOrigin: _,
        }),
        (0, _.jsx)(_, {
          rgVideoTracks: _.rgVideoTracks,
          strCacheBreakOrigin: _,
        }),
      ],
    });
  });
function _() {
  let _ = window.location.href,
    _ = [
      _.STORE_BASE_URL,
      _.COMMUNITY_BASE_URL,
      _.PARTNER_BASE_URL,
      _.HELP_BASE_URL,
      _.STATS_BASE_URL,
      _.STORE_CHECKOUT_BASE_URL,
    ].find((_) => _ && _.startsWith(_));
  if (_) return _;
  try {
    return new URL(_).origin + `/`;
  } catch {
    return `unknown`;
  }
}
function _(_, _) {
  if (_) {
    if (_(_)) return _;
    try {
      let _ = new URL(_);
      return (
        (_.search = (_.search ? _.search + `&` : `?`) + `origin=` + _),
        _.toString()
      );
    } catch {
      return _;
    }
  }
}
function _(_) {
  let { rgVideoSources: _, strCacheBreakOrigin: _ } = _;
  return _.filter((_) => !!_.sURL).map((_) =>
    (0, _.jsx)(
      `source`,
      {
        src: _(_.sURL, _),
        type: _.sFormat,
      },
      _.sURL,
    ),
  );
}
function _(_) {
  let { rgVideoTracks: _, strCacheBreakOrigin: _ } = _;
  return _
    ? _.map((_, _) =>
        (0, _.jsx)(
          _,
          {
            track: _,
            rgVideoTracks: _,
            strCacheBreakOrigin: _,
          },
          _,
        ),
      )
    : null;
}
function _(_) {
  let { track: _, rgVideoTracks: _, strCacheBreakOrigin: _ } = _,
    _ = _.eLanguage;
  if (_.EREALM == _.k_ESteamRealmChina) {
    if (_.IsELanguageValidInRealm(_, _.k_ESteamRealmChina))
      _ = _.GetELanguageFallback(_);
    else if (_ === 6) {
      if (_.find((_) => _.GetELanguageFallback(_.eLanguage) === _)) return null;
    } else return null;
  } else if (!_.IsELanguageValidInRealm(_, _.k_ESteamRealmGlobal)) return null;
  return (0, _.jsx)(`track`, {
    src: _(_.sURL, _),
    kind: _.sKind,
    default: _.bDefault,
    srcLang: _(_),
    label: _(_),
  });
}
function _(_) {
  let _ = _(_, `poster`);
  _ &&= _(_);
  let _ = [];
  {
    let _ = _(_, `mp4`);
    _ &&
      _.push({
        sURL: _(_),
        sFormat: `video/mp4`,
      });
    let _ = _(_, `webm`);
    _ &&
      _.push({
        sURL: _(_),
        sFormat: `video/webm`,
      });
  }
  let _ = _(_.LANGUAGE),
    _ = _ != 0,
    _ = [];
  for (let _ = 0; _ < 32; _++) {
    let _ = _(_, `sub_` + _(_));
    _ &&
      _.push({
        sURL: _(_),
        eLanguage: _,
        sKind: `subtitles`,
        bDefault: _ && _ == _,
      });
    let _ = _(_, `cap_` + _(_));
    _ &&
      _.push({
        sURL: _(_),
        eLanguage: _,
        sKind: `captions`,
        bDefault: _ && _ == _,
      });
  }
  return {
    sPoster: _,
    rgVideoSources: _,
    rgVideoTracks: _,
  };
}
function _(_) {
  let _ = _(_.args);
  return (0, _.jsx)(_, {
    video: _,
    bAutoPlay: !0,
    bControls: !1,
    bLoop: !0,
  });
}
function _(_) {
  let _ = _(_.args),
    _ = _.children ? _.children.toString() : void 0;
  _ &&
    _.startsWith(`http`) &&
    _.rgVideoSources.push({
      sURL: _(_),
      sFormat: `video/webm`,
    });
  let _ = _(_.args, `autoplay`),
    _ = _ !== `0` && _ !== `off` && _ !== `false`,
    _ = _(_.args, `controls`),
    _ = _ !== `0` && _ !== `off` && _ !== `false`,
    _ = _(_.args, `loop`);
  return (0, _.jsx)(_, {
    video: _,
    bAutoPlay: _,
    bControls: _,
    bLoop: _ ? _ !== `0` && _ !== `off` && _ !== `false` : _,
  });
}
var _ = `m6bojdeQzBM-`,
  _ = `KNKcwZZR0so-`,
  _ = `OACV7AX319w-`,
  _ = `D7GTf0-swcc-`,
  _ = `L7AE1SvWgtA-`,
  _ = `_7iMZXddr1CI-`,
  _ = `sNG-BnwzjYs-`,
  _ = `maYcJlnc0JU-`,
  _ = `akuZJwBr6xc-`,
  _ = `ZfFIRgkpA2M-`,
  _ = {
    Box: _,
    Preview: _,
    Type: void 0,
  };
function _(_) {
  return (0, _.jsx)(`img`, {
    className: _,
    src: _.strURL || void 0,
    alt: _.strAlt ?? ``,
  });
}
function _(_) {
  return (0, _.jsx)(`div`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`div`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`div`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`span`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`div`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`span`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`div`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`div`, {
    className: _,
    children: _.children,
  });
}
var _ = {
  countrycodes: {
    countries: {
      _: `Afghanistan`,
      _: `Aland Islands`,
      _: `Albania`,
      _: `Algeria`,
      _: `American Samoa`,
      _: `Andorra`,
      _: `Angola`,
      _: `Anguilla`,
      _: `Antarctica`,
      _: `Antigua and Barbuda`,
      _: `Argentina`,
      _: `Armenia`,
      _: `Aruba`,
      _: `Australia`,
      _: `Austria`,
      _: `Azerbaijan`,
      _: `Bahamas`,
      _: `Bahrain`,
      _: `Bangladesh`,
      _: `Barbados`,
      _: `Belarus`,
      _: `Belgium`,
      _: `Belize`,
      _: `Benin`,
      _: `Bermuda`,
      _: `Bhutan`,
      _: `Bolivia`,
      _: `Bosnia and Herzegovina`,
      _: `Botswana`,
      _: `Bouvet Island`,
      _: `Brazil`,
      _: `British Indian Ocean Territory`,
      _: `Brunei Darussalam`,
      _: `Bulgaria`,
      _: `Burkina Faso`,
      _: `Burundi`,
      _: `Cambodia`,
      _: `Cameroon`,
      _: `Canada`,
      _: `Cabo Verde`,
      _: `Cayman Islands`,
      _: `Central African Republic`,
      _: `Chad`,
      _: `Chile`,
      _: `China`,
      _: `China`,
      _: `Christmas Island`,
      _: `Cocos (Keeling) Islands`,
      _: `Colombia`,
      _: `Comoros`,
      _: `Congo`,
      _: `Congo, the Democratic Republic of the`,
      _: `Cook Islands`,
      _: `Costa Rica`,
      _: `Cote d'Ivoire`,
      _: `Croatia`,
      _: `Cyprus`,
      _: `Czech Republic`,
      _: `Denmark`,
      _: `Djibouti`,
      _: `Dominica`,
      _: `Dominican Republic`,
      _: `Ecuador`,
      _: `Egypt`,
      _: `El Salvador`,
      _: `Equatorial Guinea`,
      _: `Eritrea`,
      _: `Estonia`,
      _: `Ethiopia`,
      _: `Falkland Islands (Malvinas)`,
      _: `Faroe Islands`,
      _: `Fiji`,
      _: `Finland`,
      _: `France`,
      _: `French Guiana`,
      _: `French Polynesia`,
      _: `French Southern Territories`,
      _: `Gabon`,
      _: `Gambia`,
      _: `Georgia`,
      _: `Germany`,
      _: `Ghana`,
      _: `Gibraltar`,
      _: `Greece`,
      _: `Greenland`,
      _: `Grenada`,
      _: `Guadeloupe`,
      _: `Guam`,
      _: `Guatemala`,
      _: `Guinea`,
      _: `Guinea-Bissau`,
      _: `Guernsey`,
      _: `Guyana`,
      _: `Haiti`,
      _: `Heard and Mc Donald Islands`,
      _: `Holy See(Vatican City State)`,
      _: `Honduras`,
      _: `Hong Kong`,
      _: `Hungary`,
      _: `Iceland`,
      _: `India`,
      _: `Indonesia`,
      _: `Iraq`,
      _: `Ireland`,
      _: `Isle of Man`,
      _: `Israel`,
      _: `Italy`,
      _: `Jamaica`,
      _: `Japan`,
      _: `Jersey`,
      _: `Jordan`,
      _: `Kazakhstan`,
      _: `Kenya`,
      _: `Kiribati`,
      _: `Korea, Republic of`,
      _: `Kuwait`,
      _: `Kyrgyzstan`,
      _: `Lao People's Democratic Republic`,
      _: `Latvia`,
      _: `Lebanon`,
      _: `Lesotho`,
      _: `Liberia`,
      _: `Liechtenstein`,
      _: `Lithuania`,
      _: `Luxembourg`,
      _: `Libya`,
      _: `Macau`,
      _: `North Macedonia, Republic of`,
      _: `Madagascar`,
      _: `Malawi`,
      _: `Malaysia`,
      _: `Maldives`,
      _: `Mali`,
      _: `Malta`,
      _: `Marshall Islands`,
      _: `Martinique`,
      _: `Mauritania`,
      _: `Mauritius`,
      _: `Mayotte`,
      _: `Mexico`,
      _: `Micronesia, Federated States of`,
      _: `Moldova, Republic of`,
      _: `Monaco`,
      _: `Mongolia`,
      _: `Montenegro`,
      _: `Montserrat`,
      _: `Morocco`,
      _: `Mozambique`,
      _: `Myanmar`,
      _: `Namibia`,
      _: `Nauru`,
      _: `Nepal`,
      _: `Netherlands`,
      _: `Netherlands Antilles`,
      _: `New Caledonia`,
      _: `New Zealand`,
      _: `Nicaragua`,
      _: `Niger`,
      _: `Nigeria`,
      _: `Niue`,
      _: `Norfolk Island`,
      _: `Northern Mariana Islands`,
      _: `Norway`,
      _: `Oman`,
      _: `Pakistan`,
      _: `Palau`,
      _: `Palestinian Territory, Occupied`,
      _: `Panama`,
      _: `Papua New Guinea`,
      _: `Paraguay`,
      _: `Peru`,
      _: `Philippines`,
      _: `Pitcairn`,
      _: `Poland`,
      _: `Portugal`,
      _: `Puerto Rico`,
      _: `Qatar`,
      _: `Reunion`,
      _: `Romania`,
      _: `Russian Federation`,
      _: `Rwanda`,
      _: `Saint Helena`,
      _: `Saint Kitts and Nevis`,
      _: `Saint Lucia`,
      _: `Saint Pierre and Miquelon`,
      _: `Saint Vincent and the Grenadines`,
      _: `Samoa`,
      _: `San Marino`,
      _: `Sao Tome and Principe`,
      _: `Saudi Arabia`,
      _: `Senegal`,
      _: `Serbia`,
      _: `Seychelles`,
      _: `Sierra Leone`,
      _: `Singapore`,
      _: `Slovakia`,
      _: `Slovenia`,
      _: `Solomon Islands`,
      _: `Somalia`,
      _: `South Africa`,
      _: `South Georgia and the South Sandwich Islands`,
      _: `Spain`,
      _: `Sri Lanka`,
      _: `Sudan`,
      _: `Suriname`,
      _: `Svalbard and Jan Mayen`,
      _: `Syria`,
      _: `Eswatini`,
      _: `Sweden`,
      _: `Switzerland`,
      _: `Taiwan`,
      _: `Tajikistan`,
      _: `Tanzania, United Republic of`,
      _: `Thailand`,
      _: `Timor-Leste`,
      _: `Togo`,
      _: `Tokelau`,
      _: `Tonga`,
      _: `Trinidad and Tobago`,
      _: `Tunisia`,
      _: `Turkey`,
      _: `Turkmenistan`,
      _: `Turks and Caicos Islands`,
      _: `Tuvalu`,
      _: `Uganda`,
      _: `Ukraine`,
      _: `United Arab Emirates`,
      _: `United Kingdom`,
      _: `United States`,
      _: `United States Minor Outlying Islands`,
      _: `Uruguay`,
      _: `Uzbekistan`,
      _: `Vanuatu`,
      _: `Venezuela`,
      _: `Viet Nam`,
      _: `Virgin Islands, British`,
      _: `Virgin Islands, U.S.`,
      _: `Wallis and Futuna`,
      _: `Western Sahara`,
      _: `Yemen`,
      _: `Zambia`,
      _: `Zimbabwe`,
    },
    eucountries: {
      _: `Austria`,
      _: `Belgium`,
      _: `Bulgaria`,
      _: `Croatia`,
      _: `Cyprus`,
      _: `Czech Republic`,
      _: `Denmark`,
      _: `Estonia`,
      _: `Finland`,
      _: `France`,
      _: `Germany`,
      _: `Greece`,
      _: `Hungary`,
      _: `Ireland`,
      _: `Italy`,
      _: `Latvia`,
      _: `Lithuania`,
      _: `Luxembourg`,
      _: `Malta`,
      _: `Netherlands`,
      _: `Poland`,
      _: `Portugal`,
      _: `Romania`,
      _: `Slovakia`,
      _: `Slovenia`,
      _: `Spain`,
      _: `Sweden`,
      _: `United Kingdom`,
    },
    eeacountries: {
      _: `Norway`,
      _: `Iceland`,
      _: `Liechtenstein`,
    },
    usstates: {
      _: `Alabama`,
      _: `Alaska`,
      _: `American Samoa`,
      _: `Arizona`,
      _: `Arkansas`,
      _: `California`,
      _: `Colorado`,
      _: `Connecticut`,
      _: `Delaware`,
      _: `District of Columbia`,
      _: `Federated States of Micronesia`,
      _: `Florida`,
      _: `Georgia`,
      _: `Guam`,
      _: `Hawaii`,
      _: `Idaho`,
      _: `Illinois`,
      _: `Indiana`,
      _: `Iowa`,
      _: `Kansas`,
      _: `Kentucky`,
      _: `Louisiana`,
      _: `Maine`,
      _: `Marshall Islands`,
      _: `Maryland`,
      _: `Massachusetts`,
      _: `Michigan`,
      _: `Minnesota`,
      _: `Mississippi`,
      _: `Missouri`,
      _: `Montana`,
      _: `Nebraska`,
      _: `Nevada`,
      _: `New Hampshire`,
      _: `New Jersey`,
      _: `New Mexico`,
      _: `New York`,
      _: `North Carolina`,
      _: `North Dakota`,
      _: `Northern Mariana Islands`,
      _: `Ohio`,
      _: `Oklahoma`,
      _: `Oregon`,
      _: `Palau`,
      _: `Pennsylvania`,
      _: `Puerto Rico`,
      _: `Rhode Island`,
      _: `South Carolina`,
      _: `South Dakota`,
      _: `Tennessee`,
      _: `Texas`,
      _: `Utah`,
      _: `Vermont`,
      _: `U.S. Virgin Islands`,
      _: `Virginia`,
      _: `Washington`,
      _: `West Virginia`,
      _: `Wisconsin`,
      _: `Wyoming`,
      _: `Armed Forces Americas`,
      _: `Armed Forces`,
      _: `Armed Forces Pacific`,
    },
  },
}.countrycodes;
function _(_, _) {
  switch (_.preference_state) {
    case 0:
    case 1:
      return !0;
    case 2:
      return !1;
    default:
      switch (_) {
        case `youtube`:
          return _.third_party_content?.youtube;
        case `vimeo`:
          return _.third_party_content?.vimeo;
        case `sketchfab`:
          return _.third_party_content?.sketchfab;
        case `generic`:
          return !1;
      }
  }
}
function _(_) {
  switch (_.preference_state) {
    case 0:
    case 1:
      return !1;
    default:
      return !0;
  }
}
async function _(_, _, _, _) {
  if (_(_))
    return {
      version: 1,
      preference_state: 0,
    };
  if (_) {
    let _ = (await _.GetCookiePreferences(_, {})).Body().toObject().preferences;
    if (_ && _.version !== void 0 && _.version != 0) return _;
  }
  try {
    let _ = _(_);
    if (_) {
      let _ = JSON.parse(_);
      if (_ && _.version !== void 0 && _.version != 0) return _;
    }
  } catch {}
  return _ in _.eucountries || _ in _.eeacountries || _ === `CH`
    ? {
        version: 1,
        preference_state: 4,
      }
    : {
        version: 1,
        preference_state: 0,
      };
}
function _(_) {
  return {
    queryKey: [`CookiePreferences`],
    queryFn: () => _(_, _.logged_in, _.COUNTRY, _.EREALM),
  };
}
function _() {
  let _ = _();
  return _(_(_));
}
function _(_) {
  let { data: _ } = _();
  return _ ? _(_, _) : void 0;
}
function _() {
  let { data: _ } = _();
  return _ ? !_(_) : void 0;
}
var _ = 20,
  _ = /^.*youtube[^v]+v=(.{11}).*/,
  _ = /^.*youtu\.be\/(.{11}).*/,
  _ = /^.*youtube.*\/embed\/(.{11}).*/,
  _ = /^.*[?&]t=([^&]+)(?:&|$)/,
  _ = /^(?:(?:([\d]+)h)?(?:([\d]+)m)?(?:([\d]+)s)?|([\d]+))$/;
function _(_) {
  return (_?.length < _ ? void 0 : _.exec(_) || _.exec(_) || _.exec(_))?.[1];
}
function _(_) {
  return _.exec(_)?.[1];
}
function _(_) {
  let _ = _.exec(_);
  if (!(_?.[1] || _?.[2] || _?.[3] || _?.[4])) return;
  if (_?.[4]) return parseInt(_?.[4]);
  let _ = 0;
  return (
    _?.[1] && (_ += 3600 * parseInt(_[1])),
    _?.[2] && (_ += 60 * parseInt(_[2])),
    _?.[3] && (_ += parseInt(_[3])),
    _
  );
}
function _(_) {
  let _ = _(_);
  if (!_) return;
  let _ = _(_);
  return {
    strVideoID: _,
    nStartSeconds: _ ? _(_) : void 0,
  };
}
function _(_) {
  let _ = _(_, _.options);
  return (0, _.jsx)(`span`, {
    ref: _,
    style: {
      fontSize: 0,
    },
  });
}
var _ = _.forwardRef(function (_, _) {
    let { onLeave: _, onEnter: _, options: _, ..._ } = _,
      _ = _(_, _.options),
      _ = _(_, _);
    return (0, _.jsx)(`div`, {
      ref: _,
      ..._,
    });
  }),
  _ = 0,
  _ = [];
function _(_) {
  if (_ == 2) _ && _();
  else {
    if (_ == 0) {
      let _ = document.createElement(`script`);
      _.src = `https://www.youtube.com/iframe_api`;
      let _ = document.getElementsByTagName(`script`)[0];
      (_.parentNode?.insertBefore(_, _), (window.onYouTubeIframeAPIReady = _));
    }
    _ && (_.includes(_) || _.push(_));
  }
}
function _(_) {
  _(_, _);
}
function _() {
  _ = 2;
  for (let _ of _) _();
  _ = [];
}
var _ = class _ extends _.Component {
  m_strPlayerID = ``;
  m_player = null;
  m_playerContainer = null;
  m_bPlayerReady = !1;
  static s_nPlayerIndex = 0;
  constructor(_) {
    (super(_),
      (this.m_strPlayerID = `YoutubePlayer_` + _.s_nPlayerIndex++),
      (this.state = {
        bYoutubeLoaded: !1,
      }));
  }
  componentWillUnmount() {
    (this.DestroyPlayer(), _(this.OnYoutubeScriptsReady));
  }
  shouldComponentUpdate(_, _) {
    if (!this.m_player) return !1;
    let _ = this.props;
    return _.autoplay != _.autoplay ||
      _.controls != _.controls ||
      _.showInfo != _.showInfo ||
      _.video != _.video
      ? (this.CreatePlayer(_), !1)
      : ((_.width != _.width || _.height != _.height) &&
          this.m_bPlayerReady &&
          _.width &&
          _.height &&
          this.m_player.setSize(_.width, _.height),
        _.forcePause != _.forcePause);
  }
  componentDidUpdate(_) {
    _.forcePause != this.props.forcePause && this.ApplyForcePause();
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
  BindPlayerContainer(_) {
    _ &&
      this.m_playerContainer != _ &&
      ((this.m_playerContainer = _),
      this.DestroyPlayer(),
      _(this.OnYoutubeScriptsReady));
  }
  OnYoutubeScriptsReady() {
    this.CreatePlayer(this.props);
  }
  CreatePlayer(_) {
    if ((this.DestroyPlayer(), !this.m_playerContainer)) return;
    let _ = _.autoplay === !1 ? 0 : 1,
      _ = +(_.showInfo === !0),
      _ = +(_.controls === !0),
      _ = +(_.showFullscreenBtn === !0),
      _ = +(_.playsInline === !0),
      _ = {
        width: _.width === void 0 ? void 0 : String(_.width),
        height: _.height === void 0 ? void 0 : String(_.height),
        videoId: _.video,
        host: `https://www.youtube-nocookie.com`,
        playerVars: {
          autoplay: _,
          showinfo: _,
          autohide: 1,
          _: _,
          modestbranding: 1,
          rel: 0,
          playsinline: _,
          iv_load_policy: 3,
          controls: _,
          start: _.startSeconds,
        },
        events: {
          onReady: this.OnPlayerReady,
          onStateChange: this.OnPlayerStateChange,
          onError: this.OnError,
        },
      },
      _ = this.m_playerContainer.firstElementChild;
    ((this.m_bPlayerReady = !1), (this.m_player = new _.Player(_, _)));
  }
  OnPlayerReady(_) {
    if (
      ((this.m_bPlayerReady = !0),
      this.props.onVideoInfoChanged && this.m_player)
    ) {
      let _ = this.m_player.getVideoData(),
        _ = {
          strAuthor: ``,
          strTitle: ``,
          strVideoID: ``,
        };
      (_.author && (_.strAuthor = _.author),
        _.title && (_.strTitle = _.title),
        _.video_id && (_.strVideoID = _.video_id),
        this.props.onVideoInfoChanged(_));
    }
    (this.props.width &&
      this.props.height &&
      this.m_player?.setSize(this.props.width, this.props.height),
      this.props.forcePause
        ? this.ApplyForcePause()
        : this.props.autoplay && this.m_player?.playVideo(),
      this.props.onPlayerReady && this.props.onPlayerReady());
  }
  OnPlayerStateChange(_) {
    switch (_.data) {
      case _.PlayerState.UNSTARTED:
        break;
      case _.PlayerState.BUFFERING:
        this.props.onBuffering && this.props.onBuffering();
        break;
      case _.PlayerState.PLAYING:
        this.props.onPlaying && this.props.onPlaying();
        break;
      case _.PlayerState.PAUSED:
        this.props.onPaused && this.props.onPaused();
        break;
      case _.PlayerState.ENDED:
        this.props.onMovieEnd && this.props.onMovieEnd();
    }
  }
  OnError(_) {
    (console.log(`Youtube: Playback failed`, _),
      this.props.onError && this.props.onError(_));
  }
  OnPlayerLeftView() {
    this.props.autopause &&
      this.m_player &&
      this.m_bPlayerReady &&
      this.m_player.pauseVideo();
  }
  PlayVideo(_) {
    this.m_player &&
      this.m_bPlayerReady &&
      (_ && this.m_player.seekTo(0, !0), this.m_player.playVideo());
  }
  render() {
    return (0, _.jsx)(_, {
      video: this.props.video,
      children: (0, _.jsx)(
        _,
        {
          onLeave: this.props.autopause ? this.OnPlayerLeftView : void 0,
          ref: this.BindPlayerContainer,
          className: _(`YoutubePlayer`, this.props.classnames),
          children: (0, _.jsx)(_, {
            className: `YoutubePlayerThrobber`,
          }),
        },
        this.m_strPlayerID,
      ),
    });
  }
};
(_([_], _.prototype, `BindPlayerContainer`, null),
  _([_], _.prototype, `OnYoutubeScriptsReady`, null),
  _([_], _.prototype, `CreatePlayer`, null),
  _([_], _.prototype, `OnPlayerReady`, null),
  _([_], _.prototype, `OnPlayerStateChange`, null),
  _([_], _.prototype, `OnError`, null),
  _([_], _.prototype, `OnPlayerLeftView`, null),
  _([_], _.prototype, `PlayVideo`, null));
function _(_) {
  let { video: _, children: _ } = _;
  return _(`youtube`)
    ? _
    : (0, _.jsx)(`a`, {
        href: `https://www.youtube.com/watch?v=${_}`,
        children: _(`#EventCalendar_WatchYouTubeVideo`),
      });
}
function _(_) {
  let _ = new URLSearchParams({
    autoplay: _.autoplay ? `1` : `0`,
    controls: _.controls ? `1` : `0`,
    _: _.showFullscreenBtn ? `1` : `0`,
    playsinline: _.playsInline ? `1` : `0`,
    rel: `0`,
    iv_load_policy: `3`,
    modestbranding: `1`,
    enablejsapi: `1`,
  });
  return (
    _.startSeconds && _.set(`start`, String(_.startSeconds)),
    `https://www.youtube-nocookie.com/embed/${encodeURIComponent(_.video)}?${_.toString()}`
  );
}
function _(_) {
  let { video: _, autopause: _, className: _ } = _,
    _ = _.useRef(null),
    _ = _.useRef(null),
    _ = _.useRef(void 0),
    _ = _.useCallback(() => {
      typeof _.current?.pauseVideo == `function` && _.current.pauseVideo();
    }, []),
    _ = _.useCallback((_) => {
      _.current = _.isIntersecting;
    }, []),
    _ = _({
      onLeave: _ ? _ : void 0,
      onIntersectionChange: _,
    }),
    _ = _(_, _);
  return (
    _.useEffect(() => {
      let _ = () => {
          _.current === !1 && _();
        },
        _ = () => {
          _.current &&
            (_.current = new _.Player(_.current, {
              events: {
                onReady: _,
              },
            }));
        };
      return (
        _ && _(_),
        () => {
          (_(_), (_.current = null));
        }
      );
    }, [_, _]),
    (0, _.jsx)(`iframe`, {
      ref: _,
      className: _,
      src: _(_),
      title: _,
      allow: `autoplay; encrypted-media; picture-in-picture; web-share`,
      allowFullScreen: !0,
      frameBorder: 0,
    })
  );
}
function _(_) {
  return _.replace(/&lt;/g, `<`)
    .replace(/&gt;/g, `>`)
    .replace(/&quot;/g, `"`)
    .replace(/&amp;/g, `&`);
}
async function _(_) {
  let _ =
      _.STORE_BASE_URL +
      `events/ajaxgetdynamiceventmetadata?` +
      new URLSearchParams(_).toString(),
    _ = await fetch(_, {
      credentials: `include`,
    });
  if (!_._) throw Error(`${_} answered ${_.status}`);
  return await _.json();
}
function _(_) {
  return [`DynamicEventMetadata`, `youtube`, _];
}
function _(_, _ = !0) {
  return {
    queryKey: _(_),
    queryFn: async () => {
      let _ = await _({
          youtubevideoids: _,
        }),
        _ = _.youtube?.find((_) => _.videoid == _) ?? _.youtube?.[0];
      if (!_) throw Error(`no metadata for youtube video ${_}`);
      return {
        ..._,
        title: _(_.title),
        description: _(_.description),
      };
    },
    enabled: _ && !0,
    staleTime: 36e5,
    retry: !1,
  };
}
function _(_, _ = !0) {
  return _(_(_, _));
}
function _(_) {
  return [`DynamicEventMetadata`, `sharedfile`, _];
}
function _(_) {
  return {
    queryKey: _(_),
    queryFn: async () => {
      let _ = await _({
          sharedfileids: _,
        }),
        _ =
          _.sharedfiles?.find((_) => _.sharedfileid == _) ?? _.sharedfiles?.[0];
      if (!_) throw Error(`no metadata for shared file ${_}`);
      return {
        ..._,
        title: _(_.title),
        description: _(_.description),
        type: _(_.type),
      };
    },
    enabled: !0,
    staleTime: 36e5,
    retry: !1,
  };
}
function _(_) {
  return _(_(_));
}
var _ = `brm0OeRsTm4-`,
  _ = `pcxkPBR3wVQ-`,
  _ = `Mamx1lJ2lKQ-`,
  _ = `MCiiNDFcgvA-`,
  _ = `wDoQNUlMcwk-`,
  _ = `AiYAf8NbQ-E-`,
  _ = (function (_) {
    return (
      (_.left = `leftthumb`),
      (_.right = `rightthumb`),
      (_.full = `full`),
      (_.summary = `summary`),
      _
    );
  })({});
function _(_) {
  return _ == `full` ? _ : _(_, _ == `leftthumb` ? _ : _);
}
function _(_) {
  let {
      videoID: _,
      bShowVideoImmediately: _,
      bAutoPlay: _,
      nStartSeconds: _,
      align: _ = `full`,
    } = _,
    [_, _] = (0, _.useState)(!_),
    { data: _, isSuccess: _ } = _(_, _);
  if (_) {
    let _ = _?.title ?? _(`#Loading`),
      _ = _?.views ?? `0`,
      _ = _?.description ?? ``,
      _ = () => _(!1);
    return (0, _.jsxs)(`div`, {
      className: _.Box,
      role: `button`,
      tabIndex: 0,
      onClick: _,
      onKeyDown: (_) => {
        (_.key == `Enter` || _.key == ` `) && (_.preventDefault(), _());
      },
      children: [
        (0, _.jsx)(_, {
          strURL: `https://img.youtube.com/vi/` + _ + `/0.jpg`,
        }),
        (0, _.jsxs)(_, {
          children: [
            (0, _.jsx)(_, {
              children: _(`#EventEditor_YouTubeVideoTitle`, _),
            }),
            (0, _.jsx)(_, {
              children: _(`#EventEditor_YouTubeVideoViews`, _(Number(_))),
            }),
            (0, _.jsxs)(_, {
              children: [
                _ && _,
                !_ &&
                  (0, _.jsx)(_, {
                    size: `medium`,
                  }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  return (0, _.jsx)(_, {
    video: _,
    children: (0, _.jsxs)(`div`, {
      className: _(_, _(_)),
      _: _,
      children: [
        (0, _.jsx)(`img`, {
          className: _,
          alt: ``,
          src:
            _.COMMUNITY_CDN_URL +
            `public/shared/images/responsive/youtube_16x9_placeholder.gif`,
        }),
        (0, _.jsx)(_, {
          video: _,
          autoplay: _ ?? !1,
          startSeconds: _,
          controls: !0,
          playsInline: !0,
          autopause: !0,
          showFullscreenBtn: !0,
        }),
      ],
    }),
  });
}
function _(_, _) {
  if (_.EREALM === _.k_ESteamRealmChina) return null;
  let _ = _(_);
  return _?.strVideoID === void 0
    ? _(_, _?.event)
    : (0, _.jsx)(_, {
        videoID: _.strVideoID,
        nStartSeconds: _.nStartSeconds,
        bShowVideoImmediately: !1,
      });
}
function _() {
  return _.EREALM === _.k_ESteamRealmChina;
}
function _(_) {
  if (_()) return null;
  let _ = _(_.args);
  if (_) {
    let _ = _.split(`;`);
    if (_.length == 2) {
      let _ = _[0],
        _ = _[1].toLocaleLowerCase();
      return (0, _.jsx)(_, {
        videoID: _,
        align: _,
        bShowVideoImmediately: !0,
      });
    }
  }
  return (0, _.jsx)(_.Fragment, {});
}
function _(_) {
  if (_() || _.COUNTRY.toLocaleUpperCase() == `CN`) return _(_);
  let _ = _(_.args, `youtubeid`),
    _ = _(_.args, `size`),
    _ = _(_.args, `seconds`);
  return (0, _.jsx)(_, {
    videoID: _,
    nStartSeconds: _ ? Number.parseInt(_) : void 0,
    align: _,
    bShowVideoImmediately: !0,
  });
}
var _ = new Map([
  [
    `b`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `i`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `h1`,
    {
      Constructor: _,
      autocloses: !1,
      skipFollowingNewline: !0,
    },
  ],
  [
    `h2`,
    {
      Constructor: _,
      autocloses: !1,
      skipFollowingNewline: !0,
    },
  ],
  [
    `h3`,
    {
      Constructor: _,
      autocloses: !1,
      skipFollowingNewline: !0,
    },
  ],
  [
    `h4`,
    {
      Constructor: _,
      autocloses: !1,
      skipFollowingNewline: !0,
    },
  ],
  [
    `h5`,
    {
      Constructor: _,
      autocloses: !1,
      skipFollowingNewline: !0,
    },
  ],
  [
    `center`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `smalltext`,
    {
      Constructor: _,
      autocloses: !1,
      skipFollowingNewline: !0,
    },
  ],
  [
    `u`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `strike`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `spoiler`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `hr`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `noparse`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `url`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `quote`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `pullquote`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `code`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `c`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `list`,
    {
      Constructor: _,
      autocloses: !1,
      skipInternalNewline: !0,
    },
  ],
  [
    `olist`,
    {
      Constructor: _,
      autocloses: !1,
      skipInternalNewline: !0,
    },
  ],
  [
    `*`,
    {
      Constructor: _,
      autocloses: !0,
      skipInternalNewline: !0,
    },
  ],
  [
    `table`,
    {
      Constructor: _,
      autocloses: !1,
      skipInternalNewline: !0,
    },
  ],
  [
    `tr`,
    {
      Constructor: _,
      autocloses: !1,
      skipInternalNewline: !0,
      skipFollowingNewline: !0,
    },
  ],
  [
    `th`,
    {
      Constructor: _,
      autocloses: !1,
      skipInternalNewline: !0,
      skipFollowingNewline: !0,
    },
  ],
  [
    `td`,
    {
      Constructor: _,
      autocloses: !1,
      skipInternalNewline: !0,
      skipFollowingNewline: !0,
    },
  ],
  [
    `expand`,
    {
      Constructor: _,
      autocloses: !1,
      skipInternalNewline: !0,
      allowWrapTextForCopying: !0,
    },
  ],
  [
    `calendarevent`,
    {
      Constructor: _,
      autocloses: !0,
    },
  ],
  [
    `doclink`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `color`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `bgcolor`,
    {
      Constructor: _,
      autocloses: !1,
    },
  ],
  [
    `p`,
    {
      Constructor: _,
      autocloses: !1,
      skipFollowingNewline: !0,
    },
  ],
]);
function _(_, _) {
  return _ === void 0 ? _[``] : _[_];
}
function _(_, _) {
  return (_) =>
    _({
      ..._,
      className: _,
    });
}
function _(_) {
  return (0, _.jsx)(`b`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`i`, {
    className: _(_, `BB_Italic`),
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`u`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`s`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsxs)(`p`, {
    className: _,
    children: [_.children, (0, _.jsx)(`wbr`, {})],
  });
}
function _(_) {
  return (0, _.jsxs)(`div`, {
    className: _,
    role: `paragraph`,
    children: [_.children, (0, _.jsx)(`wbr`, {})],
  });
}
function _(_, _, _) {
  let _ = _(_.args, `id`);
  return (
    (_ ||= _(_.args)),
    _ &&
      typeof _ == `string` &&
      _.length > 0 &&
      _[0] === `#` &&
      (_ = _.substring(1)),
    (0, _.jsx)(_, {
      _: _ || void 0,
      className: _(_, _.className),
      children: _.children,
    })
  );
}
function _(_) {
  return _(`h1`, _, _(_, `BB_Header1`));
}
function _(_) {
  return _(`h2`, _, _(_, `BB_Header2`));
}
function _(_) {
  return _(`h3`, _, _(_, `BB_Header3`));
}
function _(_) {
  return _(`h4`, _, _(_, `BB_Header4`));
}
function _(_) {
  return _(`h5`, _, _(_, `BB_Header5`));
}
function _(_) {
  let _ = _(_.args, `id`);
  return (
    _ &&
      typeof _ == `string` &&
      _.length > 0 &&
      _[0] === `#` &&
      (_ = _.substring(1)),
    (0, _.jsx)(`span`, {
      _: _ || void 0,
      className: _(_, `BB_Center`),
      children: _.children,
    })
  );
}
function _(_) {
  return _(`div`, _, _(_, `BB_SmallText`));
}
function _(_) {
  let [_, _] = _.useState(!1),
    _ = _.useCallback(() => {
      _(!_);
    }, [_]);
  return (0, _.jsx)(_, {
    className: _(_, _ && `YDb-da9VezY-`),
    focusable: !0,
    onActivate: _,
    onOKActionDescription: _(
      _ ? `#Bbcode_Spoiler_Hide` : `#Bbcode_Spoiler_Show`,
    ),
    children: (0, _.jsx)(`span`, {
      className: _,
      children: _.children,
    }),
  });
}
function _(_) {
  return (0, _.jsx)(`hr`, {
    className: _,
  });
}
function _(_) {
  let _ = _(_.args);
  return (0, _.jsx)(`span`, {
    style: {
      color: _,
    },
    children: _.children,
  });
}
function _(_) {
  let _ = _(_.args);
  return (0, _.jsx)(`span`, {
    style: {
      backgroundColor: _,
    },
    children: _.children,
  });
}
function _(_) {
  let _ = _(_(_.args));
  if (!_) {
    let _ = _.children;
    typeof _ == `string` && _(_) && (_ = _(_));
  }
  let _ = _(_.args, `style`) == `button` ? _ : void 0,
    _ = _ && _(_.args, `buttoncolor`),
    _ = _(_.args, `id`);
  return (
    _ &&
      typeof _ == `string` &&
      _.length > 0 &&
      _[0] === `#` &&
      (_ = _.substring(1)),
    _ === void 0 && !_
      ? _.children || ``
      : _ === void 0 || (typeof _ == `string` && _.length > 0 && _[0] == `#`)
        ? (0, _.jsx)(`a`, {
            href: _ ?? null,
            _: _,
            children: _.children,
          })
        : (0, _.jsx)(_, {
            className: _,
            href: _,
            _: _,
            style: {
              backgroundColor: _,
            },
            children: _.children,
          })
  );
}
function _(_) {
  let _ = _(_.args),
    _ = _(_.args, `style`) == `button` ? _ : void 0,
    _ = _ && _(_.args, `buttoncolor`);
  return (0, _.jsx)(_, {
    className: _,
    style: {
      backgroundColor: _,
    },
    href: `${_.PARTNER_BASE_URL}doc/${_}`,
    children: _.children,
  });
}
var _ = (_) => {
  let { href: _, ..._ } = _,
    _ = _(_ ?? ``),
    _;
  _(_)
    ? ((_ = (_.IN_CLIENT ? `steam://openurl_external/` : ``) + _(_)),
      (_ = `noopener nofollow`))
    : (_ = _(_));
  let _ =
    typeof _.children == `string` &&
    _.children.length > 0 &&
    _ &&
    !_.startsWith(`steam://`)
      ? _(_)
      : void 0;
  return (0, _.jsx)(_, {
    toolTipContent: _,
    direction: `top`,
    children: (0, _.jsx)(_, {
      ..._,
      href: _,
      rel: _,
      children: _.children,
    }),
  });
};
function _(_) {
  let _ = _(_.args, `author`);
  return (0, _.jsxs)(`blockquote`, {
    className: _(_, _.className),
    children: [
      !!_ &&
        (0, _.jsxs)(`div`, {
          className: `iZjggU7O-fs-`,
          children: [
            _(`#Bbcode_Originally_Posted_By`) + ` `,
            ` `,
            (0, _.jsx)(`b`, {
              children: _ + `:`,
            }),
          ],
        }),
      _.children,
    ],
  });
}
function _(_) {
  return (0, _.jsx)(`div`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`code`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`code`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`ul`, {
    className: _(_, `bullets`),
    children: _.children,
  });
}
function _(_) {
  return (0, _.jsx)(`ol`, {
    className: _,
    children: _.children,
  });
}
function _(_) {
  let _ = _(_.args, `id`);
  return (
    _ &&
      typeof _ == `string` &&
      _.length > 0 &&
      _[0] === `#` &&
      (_ = _.substring(1)),
    (0, _.jsx)(`li`, {
      className: _,
      _: _ || void 0,
      children: _.children,
    })
  );
}
function _(_) {
  return _.children;
}
function _(_) {
  let _ = _(_.args, `noborder`),
    _ = _(_.args, `equalcells`),
    _ = _(_.args, `colwidth`);
  return (0, _.jsxs)(`table`, {
    className: _(_, `BB_Table`, _ && `b20E2IrghSY-`, _ && `zJnyxE63CCk-`),
    children: [
      _ &&
        (0, _.jsx)(`colgroup`, {
          children: _.split(`,`).map((_, _) =>
            (0, _.jsx)(
              _,
              {
                width: _,
              },
              _,
            ),
          ),
        }),
      (0, _.jsx)(`tbody`, {
        children: _.children,
      }),
    ],
  });
}
function _(_) {
  let { width: _ } = _,
    _;
  return (
    _ &&
      parseInt(_) > 0 &&
      (_ = {
        width: `${_}px`,
      }),
    (0, _.jsx)(`col`, {
      style: _,
    })
  );
}
function _(_) {
  return (0, _.jsx)(`tr`, {
    className: _(_, `BB_TableRow`),
    children: _.children,
  });
}
function _(_, _) {
  let _ = _(_.args, `width`),
    _ = _(_.args, `colspan`),
    _ = _(_.args, `rowspan`),
    _ = {};
  return (
    _ && parseInt(_) > 1 && (_.colSpan = parseInt(_)),
    _ && parseInt(_) > 1 && (_.rowSpan = parseInt(_)),
    (0, _.jsx)(_, {
      className: _(_, _ == `td` && `BB_TableData`),
      ..._,
      style: _
        ? {
            width: _,
          }
        : void 0,
      children: _.children,
    })
  );
}
function _(_) {
  return _(`th`, _);
}
function _(_) {
  return _(`td`, _);
}
function _(_, _, _, _) {
  switch (_) {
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
        collapsed: _ || _ || `#Bbcode_Expand_ShowMore_Collapsed`,
        expanded: _ || _ || `#Bbcode_Expand_ShowMore_Expanded`,
        style: _,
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
function _(_) {
  let _ = !!_(_.args, `expanded`),
    [_, _] = _.useState(_),
    _ = _(_.args, `title`),
    _ = _(_.args, `collapsed_str`),
    _ = _(_.args, `expanded_str`),
    _ = _(_(_.args, `type`), _, _, _);
  return (0, _.jsxs)(`div`, {
    className: _({
      [_]: !0,
      [_.style ?? ``]: _.style != null,
      [void 0]: _,
      [void 0]: !_,
      BBCodeExpanded: _,
      BBCodeCollapsed: !_,
    }),
    children: [
      (0, _.jsxs)(`div`, {
        className: _,
        onClick: () => _(!_),
        children: [
          _(_ ? _.expanded : _.collapsed),
          (0, _.jsx)(`div`, {
            className: _,
            children: (0, _.jsx)(_, {
              angle: _ ? 180 : 0,
            }),
          }),
        ],
      }),
      _ &&
        (0, _.jsx)(`div`, {
          className: `Lwo0pX9leRw-`,
          children: _.children,
        }),
    ],
  });
}
function _(_) {
  let _ = _(_.args, `title`),
    _ = _(_.args, `start`) ?? _(_.args, `datetime`),
    _ = _(_.args, `end`) ?? _(_.args, `datetime`),
    _ = _(_.args, `body`) ?? null,
    _ = _(_.args, `location`) ?? null,
    _ = _(_.args, `id`) ?? ``,
    _ = new Date(_),
    _ = `${_.getUTCFullYear()}${(`0` + (_.getUTCMonth() + 1)).slice(-2)}${(`0` + _.getUTCDate()).slice(-2)}T${(`0` + _.getUTCHours()).slice(-2)}${(`0` + _.getUTCMinutes()).slice(-2)}00Z`,
    _ = new Date(_),
    _ = `${_.getUTCFullYear()}${(`0` + (_.getUTCMonth() + 1)).slice(-2)}${(`0` + _.getUTCDate()).slice(-2)}T${(`0` + _.getUTCHours()).slice(-2)}${(`0` + _.getUTCMinutes()).slice(-2)}00Z`,
    _;
  try {
    let _ = `BEGIN:VCALENDAR\r
`;
    ((_ += `VERSION:2.0\r
`),
      (_ += `BEGIN:VEVENT\r
`),
      (_ += `DTSTART:${_}\r\n`),
      (_ += `DTEND:${_}\r\n`),
      (_ += `SUMMARY:${_.replace(
        `
`,
        `\\n`,
      )}\r\n`),
      _ &&
        (_ += `DESCRIPTION:${_.replace(
          `
`,
          `\\n`,
        )}\r\n`),
      _ &&
        (_ += `LOCATION:${_.replace(
          `
`,
          `\\n`,
        )}\r\n`),
      (_ += `END:VEVENT\r
`),
      (_ += `END:VCALENDAR\r
`),
      (_ = `data:text/calendar;charset=utf-8;base64,${_.fromByteArray(new TextEncoder().encode(_))}`));
  } catch (_) {
    console.error(_);
  }
  let _ = `https://calendar.google.com/calendar/render?action=TEMPLATE`;
  ((_ += `&text=${encodeURI(_)}`),
    (_ += `&details=${encodeURI(_)}`),
    (_ += `&dates=${encodeURI(_ + `/` + _)}`));
  let _ = (_) => {
    if (`ReactNativeWebView` in window) {
      let _ = window.ReactNativeWebView,
        _ = {
          event_name: `addcalendarevent`,
          tsStart: _.getTime(),
          tsEnd: _.getTime(),
          strTitle: _,
          strNotes: _,
          strLocation: _,
        };
      (_.postMessage(JSON.stringify(_)), _.preventDefault());
    }
  };
  return (0, _.jsxs)(`div`, {
    className: _(`SaleSectionCalendarEventContainer`, _),
    _: _,
    children: [
      _ &&
        (0, _.jsx)(`a`, {
          className: _(`SaleSectionCalendarEventLink`, `C-B3bdlHS0I-`),
          href: _,
          onClick: _,
          download: `calendar.ics`,
          children: `Apple`,
        }),
      (0, _.jsx)(`a`, {
        className: _(`SaleSectionCalendarEventLink`, _),
        href: _,
        children: `Google`,
      }),
      _ &&
        (0, _.jsx)(`a`, {
          className: _(`SaleSectionCalendarEventLink`, `C-B3bdlHS0I-`),
          href: _,
          onClick: _,
          download: `calendar.ics`,
          children: `Outlook`,
        }),
    ],
  });
}
function _(_) {
  return new _(new _());
}
function _() {
  return new Map([...Array.from(_.entries())]);
}
function _(_) {
  let { text: _, languageOverride: _ } = _,
    [_] = (0, _.useState)(new _(_(), _, _ ?? _.LANGUAGE));
  return (0, _.jsx)(_.Fragment, {
    children: _.ParseBBCode(_, {}),
  });
}
var _ = `L3HaktJsWWA-`,
  _ = `YebKQISqLCs-`,
  _ = `Ct9yU89TArw-`,
  _ = `_7-cDUja4KeQ-`,
  _ = `PBXxHejQZTU-`,
  _ = `JX6irDhLeng-`,
  _ = _((_) => {
    let _ = _(_.photo, _(_.LANGUAGE)),
      _ = _ ? (typeof _ == `string` ? _ : _[1]) : void 0,
      _ = !!_.title,
      _ = !!_.company;
    return (0, _.jsxs)(`div`, {
      className: _,
      onMouseLeave: _.fnClose,
      children: [
        (0, _.jsxs)(`div`, {
          className: _,
          children: [
            _.photo &&
              (0, _.jsx)(`img`, {
                src: _,
              }),
            (0, _.jsxs)(`div`, {
              className: _,
              children: [
                (0, _.jsx)(`div`, {
                  children: _.name,
                }),
                (_ || _) &&
                  (0, _.jsxs)(`div`, {
                    children: [
                      _ &&
                        (0, _.jsx)(`span`, {
                          className: `zv2bYEkwS4A-`,
                          children: _.title,
                        }),
                      _ &&
                        _ &&
                        (0, _.jsx)(`span`, {
                          children: `, `,
                        }),
                      _ &&
                        (0, _.jsx)(`span`, {
                          children: _.company,
                        }),
                    ],
                  }),
              ],
            }),
          ],
        }),
        _.bio &&
          (0, _.jsxs)(`div`, {
            className: `sAGOlXZOYoQ-`,
            children: [
              _.bio,
              _.bioString &&
                (0, _.jsx)(_, {
                  text: _.bioString,
                }),
            ],
          }),
      ],
    });
  }),
  _ = class _ extends _.Component {
    static sm_embeddedElements = new _(`presenter-hover-source-elements`);
    m_refAnchor = _.createRef();
    m_fnHidePopup = null;
    m_nScrollPosAtHoverStart = 0;
    ClosePopup() {
      _() ||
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
    OnHover(_) {
      let _ = this.m_refAnchor.current;
      if (!_) return;
      let _ = {
          direction: `right`,
          bEnablePointerEvents: !0,
          style: {
            maxWidth: 640,
            minHeight: _.clientHeight,
          },
          target: _,
        },
        _ = `presenter-hover-` + Math.floor(Math.random() * 1e8);
      ((this.m_fnHidePopup = () =>
        _.sm_embeddedElements.HideElement(_.ownerDocument, _)),
        window.addEventListener(`scroll`, this.OnScroll),
        (this.m_nScrollPosAtHoverStart = window.scrollY),
        _.sm_embeddedElements.ShowElementDelayed(
          _.ownerDocument,
          150,
          (0, _.jsx)(_, {
            ..._,
            children: (0, _.jsx)(_, {
              ...this.props,
              fnClose: this.OnLeave,
            }),
          }),
          _,
        ));
    }
    OnLeave(_) {
      this.ClosePopup();
    }
    render() {
      return (0, _.jsx)(`div`, {
        className: _,
        ref: this.m_refAnchor,
        onMouseEnter: this.OnHover,
        onFocus: this.OnHover,
        onMouseLeave: this.OnLeave,
        onBlur: this.OnLeave,
        children: this.props.children,
      });
    }
  };
(_([_], _.prototype, `ClosePopup`, null),
  _([_], _.prototype, `OnScroll`, null),
  _([_], _.prototype, `OnHover`, null),
  _([_], _.prototype, `OnLeave`, null));
function _(_) {
  let {
      photo: _,
      name: _,
      title: _,
      company: _,
      hidePhotoInCompactView: _,
    } = _,
    _ = _(_, _(_.LANGUAGE)),
    _ = _ && !_ ? (typeof _ == `string` ? _ : _[1]) : null,
    _ = !!_,
    _ = !!_;
  return (0, _.jsx)(`div`, {
    className: _,
    children: (0, _.jsx)(_, {
      ..._,
      children: (0, _.jsx)(`div`, {
        className: _,
        children: (0, _.jsxs)(`div`, {
          className: _,
          children: [
            !!_ &&
              (0, _.jsx)(`img`, {
                src: _,
              }),
            (0, _.jsxs)(`div`, {
              className: _,
              children: [
                (0, _.jsx)(`div`, {
                  children: _,
                }),
                (_ || _) &&
                  (0, _.jsxs)(`div`, {
                    children: [
                      _ &&
                        (0, _.jsx)(`span`, {
                          className: `zv2bYEkwS4A-`,
                          children: _,
                        }),
                      _ &&
                        _ &&
                        (0, _.jsx)(`span`, {
                          children: `, `,
                        }),
                      _ &&
                        (0, _.jsx)(`span`, {
                          children: _,
                        }),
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
var _ = `hPeepTEP2A0-`,
  _ = `RzxfM12jbio-`,
  _ = `kQJ64kMGQbg-`,
  _ = `_74WMutU3Gxc-`,
  _ = (0, _.createContext)({});
function _() {
  return (0, _.useContext)(_);
}
var _ = 5,
  _ = (function (_) {
    return (
      (_[(_.None = 0)] = `None`),
      (_[(_.Play = 1)] = `Play`),
      (_[(_.Pause = 2)] = `Pause`),
      _
    );
  })({}),
  _ = class {
    m_elVideo = null;
    m_player = null;
    m_listeners = new _();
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
    m_eFailureReason = _.Invalid;
    m_maxDimensions = null;
    m_bPlaybackStarted = !1;
    m_bBuffering = !0;
    m_bHasCaptions = !1;
    m_bShowingCaption = !1;
    m_nPlaybackTime = 0;
    m_nVideoStartTime = 0;
    m_nVideoDuration = 0;
    m_nBufferedEndTime = 0;
    constructor(_) {
      (_(this), (this.m_persistState = _ || {}));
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
    Start(_, _, _, _, _) {
      (this.Stop(),
        (this.m_strStatsURL = _ || ``),
        (this.m_elVideo = _),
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
        (this.m_player = new _(this.m_elVideo)),
        this.m_player.SetTimeoutAfterFailedDownload(!1));
      let _ =
        this.m_persistState.m_bAudioMuted !== void 0 &&
        this.m_persistState.m_bAudioMuted;
      this.SetMute(_, !0);
      let _ =
        this.m_persistState.m_nPlayerVolume === void 0
          ? 1
          : this.m_persistState.m_nPlayerVolume;
      (this.SetVolume(_, !0),
        this.m_player.SetMuteOnAutoplayBlocked(this.m_bMuteWhenAutoplayBlocked),
        this.m_player.PlayMPD(_, _, _));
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
      let _ = this.m_bPaused;
      ((this.m_bPaused = !1),
        (this.m_bUserInputNeeded = !1),
        _ && this.m_fnOnPlayPauseChange && this.m_fnOnPlayPauseChange(!0));
    }
    OnVideoPause() {
      let _ = this.m_bPaused;
      ((this.m_bPaused = !0),
        !_ && this.m_fnOnPlayPauseChange && this.m_fnOnPlayPauseChange(!1));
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
    OnDownloadFailed(_) {
      (console.log(`video download failed`, _.detail),
        (this.m_eFailureReason = _.detail || _.PlaybackError));
    }
    OnUserInputNeeded() {
      this.m_bUserInputNeeded = !0;
    }
    OnMetadataChanged() {
      if (!this.IsInitialized()) return;
      let _ = this.m_player.GetMaxWidthAndHeight();
      _ &&
        ((this.m_maxDimensions &&
          this.m_maxDimensions.nWidth == _.nWidth &&
          this.m_maxDimensions.nHeight == _.nHeight) ||
          (this.m_maxDimensions = _));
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
    SetVolume(_, _ = !1) {
      this.IsInitialized() &&
        ((this.m_nVolume = _),
        this.m_player.SetVolume(_),
        !_ &&
          this.m_persistState.m_fnSetPlayerVolume &&
          this.m_persistState.m_fnSetPlayerVolume(_));
    }
    SetMute(_, _ = !1) {
      this.IsInitialized() &&
        (this.SetMuteInternal(_),
        this.m_player.SetMuted(_),
        !_ &&
          this.m_persistState.m_fnSetAudioMuted &&
          this.m_persistState.m_fnSetAudioMuted(_));
    }
    SetMuteInternal(_) {
      this.m_bMuted != _ &&
        ((this.m_bMuted = _),
        this.m_fnOnMuteChange && this.m_fnOnMuteChange(_));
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
    Seek(_) {
      this.IsInitialized() && this.m_player.Seek(this.m_nVideoStartTime + _);
    }
    SeekRelative(_) {
      this.IsInitialized() && this.m_player.Seek(this.m_nPlaybackTime + _);
    }
    UpdatePersistState(_) {
      this.m_persistState != _ &&
        ((this.m_persistState = _),
        this.IsInitialized() &&
          (_.m_nPlayerVolume !== void 0 &&
            this.SetVolume(_.m_nPlayerVolume, !0),
          _.m_bAudioMuted !== void 0 && this.SetMute(_.m_bAudioMuted, !0)));
    }
    SetMuteWhenAutoplayBlocked(_) {
      ((this.m_bMuteWhenAutoplayBlocked = _),
        this.IsInitialized() && this.m_player.SetMuteOnAutoplayBlocked(_));
    }
    SetPlaybackEndCallback(_) {
      this.m_fnOnPlaybackEnd = _;
    }
    SetOnPlayPauseChangeCallback(_) {
      this.m_fnOnPlayPauseChange = _;
    }
    SetOnMuteChangeCallback(_) {
      this.m_fnOnMuteChange = _;
    }
    GetThumbnail(_) {
      return this.IsInitialized() ? this.m_player.GetThumbnail(_) : null;
    }
    GetVideoRepresentations() {
      return this.IsInitialized()
        ? this.m_player.GetVideoRepresentations()
        : [];
    }
    SetVideoRepresentation(_) {
      this.IsInitialized() && this.m_player.SetVideoRepresentation(_);
    }
    GetCaptionRepresentations() {
      return this.IsInitialized()
        ? this.m_player.GetCaptionRepresentations()
        : [];
    }
    SetCaptionRepresentation(_) {
      this.IsInitialized() && this.m_player.SetSubtitles(_);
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
        (_(this.m_player, this.m_strStatsURL, this.m_eFailureReason),
        (this.m_bSentStats = !0));
    }
  };
(_([_], _.prototype, `m_bPaused`, void 0),
  _([_], _.prototype, `m_bUserInputNeeded`, void 0),
  _([_], _.prototype, `m_bMuted`, void 0),
  _([_], _.prototype, `m_nVolume`, void 0),
  _([_], _.prototype, `m_eFailureReason`, void 0),
  _([_], _.prototype, `m_maxDimensions`, void 0),
  _([_], _.prototype, `m_bPlaybackStarted`, void 0),
  _([_], _.prototype, `m_bBuffering`, void 0),
  _([_], _.prototype, `m_bHasCaptions`, void 0),
  _([_], _.prototype, `m_bShowingCaption`, void 0),
  _([_], _.prototype, `m_nPlaybackTime`, void 0),
  _([_], _.prototype, `m_nVideoStartTime`, void 0),
  _([_], _.prototype, `m_nVideoDuration`, void 0),
  _([_], _.prototype, `m_nBufferedEndTime`, void 0),
  _([_.bound], _.prototype, `OnVideoPlaying`, null),
  _([_], _.prototype, `OnVideoPause`, null),
  _([_.bound], _.prototype, `OnVideoTimeUpdate`, null),
  _([_], _.prototype, `OnVolumeChange`, null),
  _([_], _.prototype, `OnVideoEnd`, null),
  _([_], _.prototype, `OnVideoValveEnded`, null),
  _([_], _.prototype, `OnDownloadFailed`, null),
  _([_], _.prototype, `OnUserInputNeeded`, null),
  _([_.bound], _.prototype, `OnMetadataChanged`, null),
  _([_.bound], _.prototype, `OnCaptionsChange`, null),
  _([_], _.prototype, `UserInputReceived`, null),
  _([_.bound], _.prototype, `SetMuteInternal`, null),
  _([_], _.prototype, `SendStats`, null));
function _(_, _, _, _, _, _, _) {
  let _ = _(),
    _ = (0, _.useRef)(void 0);
  _.current ||= new _(_);
  let _ = _(
    (_) => {
      if (_) return (_.current.Start(_, _, _, _, _), () => _.current.Stop());
    },
    [_, _, _, _],
  );
  return (
    (0, _.useEffect)(() => {
      _.current.UpdatePersistState(_);
    }, [_]),
    (0, _.useEffect)(() => {
      _.current.SetPlaybackEndCallback(_);
    }, [_]),
    (0, _.useEffect)(() => {
      _.current.SetOnPlayPauseChangeCallback(_);
    }, [_]),
    (0, _.useEffect)(() => {
      (_.current.SetOnMuteChangeCallback(_), _ && _(_.current.GetMuted()));
    }, [_]),
    [_, _.current]
  );
}
function _(_, _) {
  ((_ = !!_),
    (0, _.useEffect)(() => {
      _.SetMuteWhenAutoplayBlocked(_);
    }, [_, _]));
}
function _(_, _) {
  let _ = (0, _.useRef)(!1),
    _ = (0, _.useRef)(!1),
    _ = (0, _.useRef)(!1);
  return (
    (0, _.useEffect)(() => {
      _.current != _ &&
        (_ ? ((_.current = _.IsPaused()), _.Pause()) : _.current || _.Play(),
        (_.current = _));
    }, [_, _, _, _]),
    _ || (_.current = !0),
    !_.current
  );
}
function _(_, _, _) {
  if (!navigator || navigator.sendBeacon === void 0) return;
  let _ = _.GetDASHPlayerStats().GetPlayerStatsSummary(),
    _ = _.GetAndCloseWatchedIntervals();
  if (_.reduce((_, _) => _ + (_[1] - _[0]), 0) < _ && _ == _.Invalid) return;
  let _ = {
      strManifest: _.IsPlayingHLS() ? _.GetHLSURL() : _.GetMPDURL(),
      watched: _,
      eFailureReason: _,
      ..._,
    },
    _ = JSON.stringify(_),
    _ = new FormData();
  (_.append(`stats`, _), navigator.sendBeacon(_, _));
}
var _ = `A5RRwjvEUvY-`,
  _ = `-H-CbOmskAk-`,
  _ = `BhmPQ-Xd2d8-`,
  _ = `_7zvFUI6bX2k-`,
  _ = `uacZ-90MOII-`,
  _ = `k9Sm1n-4mwI-`,
  _ = `EE0MOLi31qY-`,
  _ = `_7GE4TR2MB3I-`,
  _ = `pQYV6KivA1I-`,
  _ = `pEu8vzuL1UY-`,
  _ = `ntDKWvpd0tk-`,
  _ = `m9RGLw-x46M-`;
function _() {
  return _((_) => {
    if (!_) return;
    let _ = (_) => {
        _.target == _ && (_.style.pointerEvents = `none`);
      },
      _ = (_) => {
        _.target == _ && (_.style.pointerEvents = `auto`);
      };
    return (
      _.addEventListener(`transitionstart`, _),
      _.addEventListener(`transitionend`, _),
      _.addEventListener(`transitioncancel`, _),
      () => {
        (_.removeEventListener(`transitionstart`, _),
          _.removeEventListener(`transitionend`, _),
          _.removeEventListener(`transitioncancel`, _));
      }
    );
  }, []);
}
var _ = (0, _.forwardRef)(function (_, _) {
    let { children: _, ..._ } = _,
      _ = _(),
      _ = _(_, _);
    return (0, _.jsx)(`div`, {
      ref: _,
      ..._,
      children: _,
    });
  }),
  _ = 2e3,
  _ = 500,
  _ = 4e3,
  _ = -1,
  _ = _.createContext(void 0);
function _() {
  return (0, _.useContext)(_);
}
function _(_, _, _) {
  return (0, _.useMemo)(
    () => ({
      m_bMenuVisible: _,
      m_fnSetMenuVisible: _,
      m_refMenuLayer: _,
    }),
    [_, _, _],
  );
}
function _() {
  let _ = _();
  return _ ? _.m_bMenuVisible : !1;
}
function _() {
  let _ = _();
  _(_, `Missing controls context`);
  let _ = _.m_fnSetMenuVisible;
  return ((0, _.useEffect)(() => (_(!0), () => _(!1)), [_]), _.m_refMenuLayer);
}
function _(_, _) {
  let [_, _] = _(_);
  return [_ || _, _];
}
function _(_) {
  return _.pointerType == `touch` ? _ : _;
}
function _() {
  return _;
}
function _(_) {
  let [_, _] = _(),
    _ = (0, _.useRef)(void 0),
    _ = (0, _.useRef)(!1),
    _ = (0, _.useRef)({
      element: void 0,
      bKeepControls: !1,
    }),
    _ = (0, _.useCallback)(
      (_) => {
        if (_.target == _.current.element) return;
        let _ = _(_);
        _.current = {
          element: _.target,
          bKeepControls: _,
        };
      },
      [_],
    ),
    _ = (0, _.useCallback)(
      (_) => {
        _.current.bKeepControls || _.current ? _(!0, 0) : _(!0, _);
      },
      [_, _, _],
    );
  (_(_),
    _(
      _,
      (0, _.useCallback)(
        (_) => {
          ((_.current = _), _(_));
        },
        [_, _],
      ),
    ),
    _(
      _,
      (0, _.useCallback)(() => {
        _(_);
      }, [_]),
    ));
  let _ = (0, _.useCallback)(
      (_) => {
        _.pointerType != `touch` && (_(_), _(_(_)));
      },
      [_, _],
    ),
    _ = (0, _.useCallback)(
      (_) => {
        _.pointerType != `touch` && (_(_), _(_(_)));
      },
      [_, _],
    ),
    _ = (0, _.useCallback)(
      (_) => {
        _.pointerType != `touch` &&
          ((_.current = {
            element: void 0,
            bKeepControls: !1,
          }),
          _(_()));
      },
      [_, _],
    ),
    _ = (0, _.useCallback)(
      (_) => {
        _.current = _.currentTarget;
      },
      [_],
    ),
    _ = (0, _.useCallback)(
      (_) => {
        _.current = void 0;
      },
      [_],
    );
  return [
    _,
    {
      onPointerEnter: _,
      onPointerMove: _,
      onPointerLeave: _,
      onPointerDown: _,
      onPointerUp: (0, _.useCallback)(
        (_) => {
          let _ = _.current;
          ((_.current = void 0), _.currentTarget == _ && _(_(_)));
        },
        [_],
      ),
      onPointerCancel: _,
    },
  ];
}
function _(_) {
  let _ = _.target,
    _ = _.currentTarget;
  for (; _ && _ != _;) {
    if (_.dataset?.keepcontrols == `true`) return !0;
    _ = _.parentElement;
  }
  return !1;
}
function _(_) {
  let _ = (0, _.useRef)(_);
  return {
    onPointerDown: (0, _.useCallback)(
      (_) => {
        (_.pointerType !== `mouse` || _.button == 0) &&
          (_.currentTarget.setPointerCapture(_.pointerId),
          (_.current = _.pointerId));
      },
      [_],
    ),
    onPointerCancel: (0, _.useCallback)(
      (_) => {
        _.current == _.pointerId && (_.current = _);
      },
      [_],
    ),
    onPointerUp: (0, _.useCallback)(
      (_) => {
        if (_.current != _.pointerId) return;
        (_.currentTarget.releasePointerCapture(_.pointerId), (_.current = _));
        let _ = _.currentTarget.getBoundingClientRect(),
          { clientX: _, clientY: _ } = _;
        _ >= _.left && _ <= _.right && _ >= _.top && _ <= _.bottom && _(_);
      },
      [_, _],
    ),
  };
}
function _() {
  let [_, _] = (0, _.useState)(!1),
    _ = (0, _.useRef)(void 0),
    _ = (0, _.useCallback)(
      (_, _) => {
        ((_.current &&= (window.clearTimeout(_.current), void 0)),
          _(_),
          _ && _ != 0 && (_.current = window.setTimeout(() => _(!1), _)));
      },
      [_],
    );
  return (
    (0, _.useEffect)(
      () => () => {
        _.current && window.clearTimeout(_.current);
      },
      [],
    ),
    [_, _]
  );
}
function _(_, _) {
  let _ = (0, _.useRef)(!0),
    _ = _(_);
  (0, _.useEffect)(() => {
    let _ = _.current;
    ((_.current = !1), (!_ || _) && _(_));
  }, [_, _, _]);
}
function _(_, _) {
  let _ = (0, _.useRef)(!0),
    _ = _(() => _.GetMuted());
  (0, _.useEffect)(() => {
    let _ = _.current;
    ((_.current = !1), !_ && _());
  }, [_, _, _]);
}
function _(_) {
  let [_, _] = _(() => [_.GetMuted(), _.GetVolume()]);
  return [
    _,
    _,
    (0, _.useCallback)(
      (_) => {
        (_.SetMute(!1), _.SetVolume(_));
      },
      [_],
    ),
    (0, _.useCallback)(() => _.SetMute(!_), [_, _]),
  ];
}
function _(_) {
  return _(() => [
    _.GetPlaybackTime(),
    _.GetTimelineDuration(),
    _.GetBufferedEndTime(),
  ]);
}
function _(_) {
  return _(() => _.GetFailureReason());
}
function _(_) {
  return _(() => _.IsPaused());
}
function _(_) {
  return (0, _.useCallback)(() => {
    _.TogglePlayPause();
  }, [_]);
}
function _(_, _) {
  (0, _.useEffect)(() => {
    let _ = _(() => {
      let _ = _.GetMaxVideoDimensions();
      _(
        _
          ? {
              nWidth: _.nWidth,
              nHeight: _.nHeight,
            }
          : null,
      );
    });
    return () => _();
  }, [_, _]);
}
function _(_) {
  return _(() => _.HasPlaybackStarted());
}
function _(_) {
  return _(() => ({
    bHasCaptions: _.HasCaptions(),
    bShowingCaption: _.IsShowingCaption(),
  }));
}
var _ = `cOcEiRe-dIg-`,
  _ = `QkF4JCVWpWw-`,
  _ = `_8RH876Wgr7A-`,
  _ = `b0G5PgYKHAM-`,
  _ = `_68B-8ItOIlc-`,
  _ = `GsDewiltMCM-`,
  _ = `BffT7IQWKYg-`,
  _ = `aejFKWIp7Dg-`,
  _ = `eBjRkRA8NpA-`,
  _ = `RrXwg35xzWc-`,
  _ = `_98b2uQrBfN4-`,
  _ = `LCeQJ5hJTnk-`,
  _ = `OPuK3adv80Y-`,
  _ = `qFZtjvdCOxo-`,
  _ = `vzX4l4uGgUg-`,
  _ = `HOEA4Jz0kQU-`,
  _ = `AAuicaihzn0-`,
  _ = {};
((_.arabic = () =>
  _(() => import(`./chunk~15fc297361.js`), [], import.meta.url)),
  (_.brazilian = () =>
    _(() => import(`./chunk~271b0bde8a.js`), [], import.meta.url)),
  (_.bulgarian = () =>
    _(() => import(`./chunk~1cb30bbf4f.js`), [], import.meta.url)),
  (_.czech = () =>
    _(() => import(`./chunk~cbcc556ab5.js`), [], import.meta.url)),
  (_.danish = () =>
    _(() => import(`./chunk~5c75804a95.js`), [], import.meta.url)),
  (_.dutch = () =>
    _(() => import(`./chunk~8c0c792670.js`), [], import.meta.url)),
  (_.english = () =>
    _(() => import(`./chunk~e7d89a4199.js`), [], import.meta.url)),
  (_.finnish = () =>
    _(() => import(`./chunk~06f7875ba1.js`), [], import.meta.url)),
  (_.french = () =>
    _(() => import(`./chunk~3e87475e99.js`), [], import.meta.url)),
  (_.german = () =>
    _(() => import(`./chunk~914182d6d9.js`), [], import.meta.url)),
  (_.greek = () =>
    _(() => import(`./chunk~7176660b7d.js`), [], import.meta.url)),
  (_.hungarian = () =>
    _(() => import(`./chunk~87b3222571.js`), [], import.meta.url)),
  (_.indonesian = () =>
    _(() => import(`./chunk~5510fc6d67.js`), [], import.meta.url)),
  (_.italian = () =>
    _(() => import(`./chunk~643e72814a.js`), [], import.meta.url)),
  (_.japanese = () =>
    _(() => import(`./chunk~dfdc60a744.js`), [], import.meta.url)),
  (_.koreana = () =>
    _(() => import(`./chunk~3b423a4cf9.js`), [], import.meta.url)),
  (_.latam = () =>
    _(() => import(`./chunk~1e2e824c4a.js`), [], import.meta.url)),
  (_.malay = () =>
    _(() => import(`./chunk~3770e3453d.js`), [], import.meta.url)),
  (_.norwegian = () =>
    _(() => import(`./chunk~d4c8a21b7c.js`), [], import.meta.url)),
  (_.polish = () =>
    _(() => import(`./chunk~4d4be3bbe6.js`), [], import.meta.url)),
  (_.portuguese = () =>
    _(() => import(`./chunk~0145d99c18.js`), [], import.meta.url)),
  (_.romanian = () =>
    _(() => import(`./chunk~de571667db.js`), [], import.meta.url)),
  (_.russian = () =>
    _(() => import(`./chunk~8d38d8594a.js`), [], import.meta.url)),
  (_.sc_schinese = () =>
    _(() => import(`./chunk~57306d4383.js`), [], import.meta.url)),
  (_.schinese = () =>
    _(() => import(`./chunk~54799c0222.js`), [], import.meta.url)),
  (_.spanish = () =>
    _(() => import(`./chunk~853e04c5a4.js`), [], import.meta.url)),
  (_.swedish = () =>
    _(() => import(`./chunk~93b2fc55fc.js`), [], import.meta.url)),
  (_.tchinese = () =>
    _(() => import(`./chunk~72ca3fead7.js`), [], import.meta.url)),
  (_.thai = () =>
    _(() => import(`./chunk~9fe0450caa.js`), [], import.meta.url)),
  (_.turkish = () =>
    _(() => import(`./chunk~e65ab760ae.js`), [], import.meta.url)),
  (_.ukrainian = () =>
    _(() => import(`./chunk~4787f8286c.js`), [], import.meta.url)),
  (_.vietnamese = () =>
    _(() => import(`./chunk~31d1f07f01.js`), [], import.meta.url)));
async function _(_) {
  if (_[_]) return await _[_]();
}
var _ = _(_);
function _(_) {
  switch (_) {
    case 1:
      return _.Localize(`#StoreTrailer_Title_Category_Gameplay`);
    case 2:
      return _.Localize(`#StoreTrailer_Title_Category_Teaser`);
    case 3:
      return _.Localize(`#StoreTrailer_Title_Category_Cinematic`);
    case 4:
      return _.Localize(`#StoreTrailer_Title_Category_Update`);
    case 5:
      return _.Localize(`#StoreTrailer_Title_Category_Accolades`);
    case 6:
      return _.Localize(`#StoreTrailer_Title_Category_Interview`);
  }
  return _.Localize(`#StoreTrailer_Title_Category_Unknown`);
}
var _ = _(_(), 1),
  _ = `12px`,
  _ = `LzRinklSJ-4-`,
  _ = `_2uk-hbrhKFI-`,
  _ = `Y9S-qDK8XPE-`,
  _ = 4,
  _ = parseInt(_);
function _(_) {
  let { refButton: _, onClose: _, scroll: _, children: _ } = _,
    _ = (0, _.useRef)(null),
    [_, _] = (0, _.useState)({
      nLeft: 0,
      nTop: 0,
    }),
    _ = _(),
    _ = _(
      (_) => {
        if (((_.current = _), !_)) return;
        let _ = (_) => {
          let _ = _(_, _.target),
            _ = _(_.current, _.target);
          !_ && !_ && _();
        };
        if (_.ownerDocument.defaultView)
          return (
            _.ownerDocument.defaultView.addEventListener(`mouseup`, _),
            () => _.ownerDocument.defaultView?.removeEventListener(`mouseup`, _)
          );
      },
      [_, _, _],
    );
  if (
    ((0, _.useLayoutEffect)(() => {
      if (!_.current || !_.current || !_.current) return;
      let _ = _.current.getBoundingClientRect(),
        _ = _.current.getBoundingClientRect(),
        _ = _.current.getBoundingClientRect(),
        _ = _.right - _.left,
        _ = _.right - _.left,
        _ = _.left - _.left + _ / 2,
        _ = _.right - _.left,
        _ = _(_ - _ / 2, 0 + _, _ - _ - _),
        _ = _.bottom - _.top,
        _ = _.top - _ - _ - _.top;
      _({
        nLeft: _,
        nTop: _,
      });
    }, [_, _, _]),
    !_.current || !_)
  )
    return null;
  let _ = {
      left: _.nLeft,
      top: _.nTop,
    },
    _ = _(_, !!_ && `kaHR0KlvcO4-`),
    _ = (0, _.jsx)(`div`, {
      ref: _,
      style: _,
      className: _,
      role: `menu`,
      children: _,
    });
  return _.createPortal(_, _.current);
}
function _(_) {
  return (0, _.jsx)(`div`, {
    className: _,
    role: `separator`,
  });
}
function _(_) {
  let { onClick: _, checked: _, children: _ } = _,
    [_, _] = _(),
    _ = _(_, _ && `vi2dzrdIGJY-`),
    _ = `#2d73ff`,
    _ = `#00ccff`;
  return (
    _ && ((_ = `#eeeeee`), (_ = `#ffffff`)),
    (0, _.jsxs)(`div`, {
      className: _,
      role: `menuitemcheckbox`,
      "aria-checked": _,
      tabIndex: 0,
      onClick: _,
      onKeyDown: (_) => {
        (_.key === `Enter` || _.key === ` `) && (_.preventDefault(), _());
      },
      ..._,
      children: [
        _,
        _ &&
          (0, _.jsx)(_, {
            color: _,
            highlightColor: _,
          }),
      ],
    })
  );
}
function _(_) {
  let { player: _, refButton: _, onClose: _ } = _,
    _ = _(),
    _ = _.GetVideoRepresentations().map((_) => {
      let _ = () => {
          (_.SetVideoRepresentation(_), _());
        },
        _ = _(_);
      return (0, _.jsx)(
        _,
        {
          onClick: _,
          checked: _.selected,
          children: _,
        },
        _._,
      );
    }),
    _ = _.length > 1,
    _ = !!_.m_fnSetAutoplayEnabled,
    _ = _ || !_;
  return (0, _.jsxs)(_, {
    refButton: _,
    onClose: _,
    children: [
      _ && _,
      _ && _ && (0, _.jsx)(_, {}),
      _ &&
        (0, _.jsx)(_, {
          onClose: _,
        }),
    ],
  });
}
function _(_) {
  let { onClose: _ } = _,
    _ = _(),
    _ = _.m_bAutoplayEnabled == 1,
    _ = (0, _.useCallback)(() => {
      (_.m_fnSetAutoplayEnabled && _.m_fnSetAutoplayEnabled(!_), _());
    }, [_, _, _]);
  return (
    _.use(_.Ready()),
    (0, _.jsx)(_, {
      onClick: _,
      checked: _,
      children: _.Localize(`#StoreTrailer_AutoPlayVideos`),
    })
  );
}
function _(_) {
  return _(_)
    ? _.Localize(`#TrailerPlayer_Quality_Auto`)
    : _.height == 2160
      ? `2160p (4k)`
      : `${_.height}p`;
}
function _(_) {
  let { player: _, refButton: _, onClose: _ } = _,
    _ = _(_.LANGUAGE),
    _ = (0, _.useMemo)(() => {
      let _ = [..._.GetCaptionRepresentations()],
        _ = _.findIndex((_) => _.m_eLanguage == _);
      return (_ > 0 && _(_, _, 0), _);
    }, [_, _]),
    _ = [];
  for (let _ of _)
    (_.push(
      (0, _.jsx)(
        _,
        {
          onClick: () => {
            (_.SetCaptionRepresentation(_.m_eLanguage), _());
          },
          checked: !1,
          children: _.m_strLabel,
        },
        _.m_eLanguage,
      ),
    ),
      _.m_eLanguage == _ && _.push((0, _.jsx)(_, {})));
  return _.length == 0
    ? null
    : (0, _.jsx)(_, {
        refButton: _,
        onClose: _,
        scroll: !0,
        children: _,
      });
}
var _ = 4,
  _ = 130,
  _ = _.forwardRef(function (_, _) {
    let {
        tooltip: _,
        onActivate: _,
        size: _,
        children: _,
        disableTooltip: _,
      } = _,
      _ = _(),
      _ = _(_);
    return (0, _.jsx)(_, {
      toolTipContent: _,
      direction: `top`,
      usePointerEvents: !0,
      bDisabled: _ || _,
      children: (0, _.jsx)(`div`, {
        ref: _,
        className: _,
        ..._,
        "data-keepcontrols": !0,
        children: _,
      }),
    });
  });
function _(_) {
  let { player: _ } = _,
    [_, _] = _(_),
    _ = _(_, !1),
    _ = _(_, !1);
  return (0, _.jsxs)(`div`, {
    className: _,
    children: [
      (0, _.jsx)(`span`, {
        children: _,
      }),
      (0, _.jsx)(`span`, {
        className: _,
        children: `/`,
      }),
      (0, _.jsx)(`span`, {
        children: _,
      }),
    ],
  });
}
function _(_) {
  let _ = _(),
    _ = _(_, `theater`);
  if (!_ || !_.bSupportsTheater) return null;
  _.use(_.Ready());
  let _ = _.strMode == `theater`,
    _ = _ ? (0, _.jsx)(_, {}) : (0, _.jsx)(_, {}),
    _ = _.Localize(
      _
        ? `#TrailerPlayer_ExitTheater_Tooltip`
        : `#TrailerPlayer_EnterTheater_Tooltip`,
    );
  return (0, _.jsx)(_, {
    onActivate: _,
    tooltip: _,
    children: _,
  });
}
function _(_) {
  let _ = _(),
    _ = _(_, `fullscreen`);
  if (!_ || !_.bSupportsFullscreen) return null;
  _.use(_.Ready());
  let _ = _.strMode == `fullscreen`,
    _ = _ ? (0, _.jsx)(_, {}) : (0, _.jsx)(_, {}),
    _ = _.Localize(
      _
        ? `#TrailerPlayer_ExitFullScreen_Tooltip`
        : `#TrailerPlayer_FullScreen_Tooltip`,
    );
  return (0, _.jsx)(_, {
    onActivate: _,
    tooltip: _,
    children: _,
  });
}
function _(_) {
  let { player: _ } = _,
    [_, _] = (0, _.useState)(!1),
    _ = (0, _.useCallback)(() => _(!1), [_]),
    _ = (0, _.useRef)(null),
    _ = _(),
    _ = (0, _.useCallback)(() => {
      _((_) => !_);
    }, [_]),
    _ = _(_, _ && `cXAaD-hLPZ0-`);
  return (
    _.use(_.Ready()),
    (0, _.jsxs)(_.Fragment, {
      children: [
        (0, _.jsx)(_, {
          ref: _,
          onActivate: _,
          tooltip: _.Localize(`#TrailerPlayer_Settings_Tooltip`),
          disableTooltip: _,
          children: (0, _.jsx)(_, {
            className: _,
          }),
        }),
        _ &&
          (0, _.jsx)(_, {
            player: _,
            refButton: _,
            onClose: _,
          }),
      ],
    })
  );
}
function _(_) {
  let { player: _ } = _,
    [_, _] = (0, _.useState)(!1),
    _ = (0, _.useCallback)(() => _(!1), [_]),
    _ = (0, _.useRef)(null),
    { bHasCaptions: _, bShowingCaption: _ } = _(_),
    _ = (0, _.useCallback)(() => {
      _ ? _.DisableCaptions() : _((_) => !_);
    }, [_, _, _]);
  return (
    _.use(_.Ready()),
    _
      ? (0, _.jsxs)(_.Fragment, {
          children: [
            (0, _.jsxs)(_, {
              ref: _,
              onActivate: _,
              tooltip: _.Localize(`#TrailerPlayer_Captions_Tooltip`),
              children: [_ && (0, _.jsx)(_, {}), !_ && (0, _.jsx)(_, {})],
            }),
            _ &&
              (0, _.jsx)(_, {
                player: _,
                refButton: _,
                onClose: _,
              }),
          ],
        })
      : null
  );
}
function _(_) {
  let { player: _, showHoverThumb: _, onTouchSeek: _ } = _;
  _.use(_.Ready());
  let _ = (0, _.useRef)(null),
    [_, _, _] = _(_),
    [_, _] = _(_, _),
    _ = _();
  _() && (_ = null);
  let _ = _(_);
  _ || (_ = void 0);
  let _ = {
    display: `none`,
  };
  _ && ((_.left = _.nTickOffset), (_.display = `block`));
  let _ = _(_, 0, _, 0, 100),
    _ = _(_, 0, _, 0, 100),
    _ = {
      width: `${_.toFixed(1)}%`,
    },
    _ = {
      width: `${_.toFixed(1)}%`,
    },
    _ = (_) => {
      _.key === `Home`
        ? (_.preventDefault(), _.Seek(0))
        : _.key === `End` &&
          (_.preventDefault(), _.Seek(_.GetTimelineDuration()));
    },
    _ = _(_, _ && `OXlEV5w6w1E-`);
  return (0, _.jsxs)(`div`, {
    ref: _,
    className: _,
    "data-keepcontrols": !!_,
    role: `slider`,
    tabIndex: 0,
    "aria-label": _.Localize(`#TrailerPlayer_Seek_Label`),
    "aria-valuemin": 0,
    "aria-valuemax": Math.round(_),
    "aria-valuenow": Math.round(_),
    "aria-valuetext": `${_(_, !1)} / ${_(_, !1)}`,
    onClick: _,
    onKeyDown: _,
    onPointerMove: _.onPointerMove,
    onPointerLeave: _.onPointerLeave,
    onPointerDown: _.onPointerDown,
    onLostPointerCapture: _.onLostPointerCapture,
    children: [
      (0, _.jsxs)(`div`, {
        ref: _,
        className: _,
        onPointerEnter: _.onPointerEnter,
        children: [
          (0, _.jsx)(`div`, {
            className: _(_, _),
            style: _,
          }),
          (0, _.jsx)(`div`, {
            className: _(_, _),
            style: _,
          }),
          (0, _.jsx)(`div`, {
            className: _(_),
            style: _,
          }),
        ],
      }),
      (0, _.jsx)(_, {
        refTimeline: _,
        hoverState: _,
        showHoverThumb: _,
      }),
    ],
  });
}
function _() {
  return _((_) => {
    if (!_) return;
    let _ = (_) => {
        _.stopPropagation();
      },
      _ = (_) => {
        _.stopPropagation();
      };
    return (
      _.addEventListener(`touchstart`, _, {
        passive: !1,
      }),
      _.addEventListener(`touchend`, _, {
        passive: !1,
      }),
      () => {
        (_.removeEventListener(`touchstart`, _),
          _.removeEventListener(`touchend`, _));
      }
    );
  }, []);
}
function _(_) {
  let { refTimeline: _, hoverState: _, showHoverThumb: _ } = _,
    _ = (0, _.useRef)(null),
    [_, _] = (0, _.useState)({
      nHoverLeft: 0,
      bFitsInParent: !1,
    });
  if (
    ((0, _.useLayoutEffect)(() => {
      if (!_ || !_.current || !_.current) return;
      let _ = _.current.getBoundingClientRect(),
        _ = _.current.getBoundingClientRect(),
        _ = _.right - _.left,
        _ = _.right - _.left,
        _ = _(_.nTickOffset - _ / 2, 0 + _, _ - _ - _),
        _ = _(
          _.current.ownerDocument.documentElement,
          _.current,
          `data-trailer-player`,
        ),
        _ = !0;
      if (_) {
        let _ = _.getBoundingClientRect();
        _ = _.top > _.top;
      }
      _((_) =>
        _.nHoverLeft == _ && _.bFitsInParent == _
          ? _
          : {
              nHoverLeft: _,
              bFitsInParent: _,
            },
      );
    }, [_, _, _, _]),
    !_)
  )
    return null;
  let _ = {
      left: _.nHoverLeft,
      visibility: _.bFitsInParent ? `visible` : `hidden`,
    },
    _,
    _ = _ ? _.thumbnail : null;
  if (_) {
    let _ = _ / _.nThumbnailHeight;
    _ = {
      width: `${_.nThumbnailWidth * _}px`,
      height: `${_.nThumbnailHeight * _}px`,
      backgroundImage: `url(${_.strTileURL})`,
      backgroundPosition: `-${_._ * _}px -${_._ * _}px`,
      backgroundSize: `${_.nImageWidth * _}px ${_.nImageHeight * _}px`,
      backgroundRepeat: `no-repeat`,
    };
  }
  return (0, _.jsxs)(`div`, {
    ref: _,
    style: _,
    className: _,
    children: [
      !!_ &&
        (0, _.jsx)(`div`, {
          style: _,
          className: `nCXGrQlbkbg-`,
        }),
      (0, _.jsx)(`span`, {
        className: _,
        children: _(_.nPlaybackSeconds, !0),
      }),
    ],
  });
}
function _(_) {
  return (0, _.useCallback)(
    (_) => {
      let _ = _.currentTarget.getBoundingClientRect(),
        _ = (_.pageX - _.left) / (_.right - _.left);
      (_.Seek(_ * _.GetTimelineDuration()),
        _.preventDefault(),
        _.stopPropagation());
    },
    [_],
  );
}
function _(_, _, _) {
  let _ = _ - _.left,
    _ = _.right - _.left;
  _ = _(_, 0, _);
  let _ = _ / _,
    _ = Math.floor(_.GetTimelineDuration() * _),
    _ = _.GetThumbnail(_);
  return _
    ? {
        nTickOffset: _,
        nPlaybackSeconds: _,
        thumbnail: _,
      }
    : null;
}
function _(_, _) {
  let [_, _] = (0, _.useState)(null),
    _ = (0, _.useRef)(null),
    _ = (0, _.useRef)(null);
  return [
    {
      onPointerEnter: (0, _.useCallback)(
        (_) => {
          if (_.pointerType != `mouse` && _.pointerType != `pen`) return;
          _.current = _.currentTarget;
          let _ = _(_, _.current.getBoundingClientRect(), _.clientX);
          _(_);
        },
        [_, _, _],
      ),
      onPointerMove: (0, _.useCallback)(
        (_) => {
          let _ = _.current;
          if (((_ ||= _.current), !_)) return;
          let _ = _(_, _.getBoundingClientRect(), _.clientX);
          (_(_),
            _.current &&
              _ &&
              _(
                _
                  ? {
                      thumbnail: _.thumbnail,
                      nPlaybackSeconds: _.nPlaybackSeconds,
                    }
                  : null,
              ));
        },
        [_, _, _, _, _],
      ),
      onPointerLeave: (0, _.useCallback)(
        (_) => {
          _.current && ((_.current = null), _((_) => null));
        },
        [_],
      ),
      onPointerDown: (0, _.useCallback)(
        (_) => {
          ((_.current = _.currentTarget),
            _.current.setPointerCapture(_.pointerId),
            (document.body.style.userSelect = `none`));
          let _ = _(_, _.current.getBoundingClientRect(), _.clientX);
          (_(_),
            _ &&
              _(
                _
                  ? {
                      thumbnail: _.thumbnail,
                      nPlaybackSeconds: _.nPlaybackSeconds,
                    }
                  : null,
              ));
        },
        [_, _, _],
      ),
      onLostPointerCapture: (0, _.useCallback)(
        (_) => {
          _.current &&
            ((_.current = null),
            (document.body.style.userSelect = ``),
            _.current || _(null),
            _ && _(null));
        },
        [_, _, _, _],
      ),
    },
    _,
  ];
}
function _(_) {
  let { player: _ } = _,
    _ = _(_);
  _.use(_.Ready());
  let _ = ``;
  return (
    _ == _.UnsupportedMediaType
      ? (_ = _.Localize(`#TrailerPlayer_Error_UnsupportedCodec`))
      : _ != _.Invalid && (_ = _.Localize(`#TrailerPlayer_Error_Playback`)),
    _
      ? (0, _.jsx)(`div`, {
          className: _,
          children: (0, _.jsx)(`span`, {
            children: _,
          }),
        })
      : null
  );
}
function _(_) {
  let { player: _ } = _,
    [_, _, _, _] = _(_);
  _.use(_.Ready());
  let _ = _(),
    _ = _ ? (0, _.jsx)(_, {}) : (0, _.jsx)(_, {}),
    _ = _.Localize(
      _ ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
    );
  return (0, _.jsx)(_, {
    onActivate: _,
    tooltip: _,
    disableTooltip: _,
    children: _,
  });
}
function _(_) {
  let { player: _ } = _,
    _ = _(_);
  _.use(_.Ready());
  let _ = _ ? (0, _.jsx)(_, {}) : (0, _.jsx)(_, {}),
    _ = _.Localize(
      _ ? `#TrailerPlayer_Play_Tooltip` : `#TrailerPlayer_Pause_Tooltip`,
    ),
    _ = _(_);
  return (0, _.jsx)(_, {
    onActivate: _,
    tooltip: _,
    children: _,
  });
}
function _(_) {
  let { category: _, title: _ } = _,
    _ = _(_);
  return (0, _.jsxs)(`div`, {
    className: _,
    children: [
      (0, _.jsx)(`span`, {
        className: _,
        children: _,
      }),
      (0, _.jsx)(`span`, {
        className: _,
      }),
      (0, _.jsx)(`span`, {
        className: _,
        children: _,
      }),
    ],
  });
}
function _(_, _, _) {
  let _ = _(_),
    [_, _] = (0, _.useState)(``),
    _ = (0, _.useRef)(0);
  ((0, _.useEffect)(() => {
    _ &&
      !_ &&
      _ == `` &&
      (_(`active`), (_.current = window.setTimeout(() => _(`complete`), 4e3)));
  }, [_, _, _, _, _]),
    (0, _.useEffect)(() => {
      _ && (_(`complete`), window.clearTimeout(_.current));
    }, [_]),
    (0, _.useEffect)(() => () => window.clearTimeout(_.current), []));
  let _ = (0, _.useRef)(!1);
  return (
    _ == `complete` && !_ && (_.current = !0),
    _ == `once` && _.current ? !1 : _ == `active` || _
  );
}
var _ = 200,
  _ = 5e3;
function _(_) {
  let { player: _, category: _, title: _, focus: _ } = _,
    _ = (0, _.useRef)(null),
    _ = (0, _.useRef)(null),
    [_, _] = _(_, !1),
    [_, _] = (0, _.useState)(!1),
    _ = _(_, _, _);
  _ ||= _;
  let _ = _(_),
    _ = _(!!_),
    _ = _(_, _ && `YnJEGhfB0wI-`);
  return (0, _.jsx)(_.Provider, {
    value: _,
    children: (0, _.jsxs)(`div`, {
      ref: _,
      className: _,
      ..._,
      onKeyDown: _,
      tabIndex: 0,
      children: [
        (0, _.jsxs)(`div`, {
          className: _,
          children: [
            (0, _.jsx)(_, {
              player: _,
              enabled: _ && !_,
            }),
            (0, _.jsx)(_, {}),
            (0, _.jsxs)(_, {
              ref: _,
              className: _,
              children: [
                (0, _.jsx)(_, {
                  player: _,
                  showHoverThumb: !0,
                }),
                (0, _.jsxs)(`div`, {
                  className: _,
                  children: [
                    (0, _.jsxs)(`div`, {
                      className: _,
                      children: [
                        (0, _.jsx)(_, {
                          player: _,
                        }),
                        (0, _.jsx)(_, {
                          player: _,
                          refControlsHover: _,
                        }),
                        (0, _.jsx)(_, {
                          player: _,
                        }),
                      ],
                    }),
                    (0, _.jsxs)(`div`, {
                      className: _,
                      children: [
                        (0, _.jsx)(_, {
                          player: _,
                        }),
                        (0, _.jsx)(_, {
                          player: _,
                        }),
                        (0, _.jsx)(_, {}),
                        (0, _.jsx)(_, {}),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, _.jsx)(_, {
          player: _,
          controlsVisible: _,
          category: _,
          title: _,
        }),
        (0, _.jsx)(`div`, {
          ref: _,
          className: _,
        }),
      ],
    }),
  });
}
function _(_) {
  let _ = _(_(), `fullscreen`);
  return (0, _.useCallback)(
    (_) => {
      _.repeat ||
        (_.code == `Space`
          ? (_.TogglePlayPause(), _.preventDefault())
          : _.code == `ArrowLeft`
            ? _.SeekRelative(-5)
            : _.code == `ArrowRight`
              ? _.SeekRelative(_ / 1e3)
              : _.key == `f` || _.key == `F`
                ? (_(), _.preventDefault())
                : (_.key == `m` || _.key == `M`) &&
                  (_.SetMute(!_.GetMuted()), _.preventDefault()));
    },
    [_, _],
  );
}
function _(_, _) {
  let _ = (0, _.useRef)(null),
    _ = (0, _.useRef)(1),
    _ = (0, _.useRef)(0),
    [_, _] = (0, _.useState)([]),
    _ = (0, _.useCallback)(
      (_) => {
        if (_.target != _.current) return;
        let _ = _.TogglePlayPauseState(),
          _ = _.current++;
        _((_) => [
          {
            nID: _,
            eState: _,
          },
          ..._,
        ]);
        let _ = () => {
          ((_.current = 0), _.TogglePlayPause());
        };
        _.pointerType == `mouse`
          ? _.current
            ? (window.clearTimeout(_.current), (_.current = 0), _())
            : (_.current = window.setTimeout(_, _))
          : _();
      },
      [_, _, _, _, _],
    ),
    _ = (0, _.useCallback)(
      (_) => {
        _((_) => _.filter((_) => _.nID != _));
      },
      [_],
    );
  return (
    (0, _.useEffect)(
      () => () => {
        (window.clearTimeout(_.current), (_.current = 0));
      },
      [_],
    ),
    {
      refBackground: _,
      inputEvents: _(_),
      clickEvents: _,
      fnRemoveEvent: _,
    }
  );
}
function _(_) {
  let { player: _, controlsVisible: _, category: _, title: _ } = _,
    _ = _(`once`, _, _);
  if (_ == 0 || !_) return null;
  let _ = _(_, _ && `YnJEGhfB0wI-`);
  return (0, _.jsx)(`div`, {
    className: _,
    children: (0, _.jsx)(_, {
      category: _,
      title: _,
    }),
  });
}
function _(_) {
  let { player: _, enabled: _ } = _,
    {
      refBackground: _,
      inputEvents: _,
      clickEvents: _,
      fnRemoveEvent: _,
    } = _(_, _(_(), `fullscreen`)),
    _ = _(_, _ && `T3UUyZ88ees-`);
  return (0, _.jsx)(`div`, {
    ref: _,
    className: _,
    ..._,
    children: _.map((_) =>
      (0, _.jsx)(
        _,
        {
          event: _,
          removeEvent: _,
        },
        `icon_${_.nID}`,
      ),
    ),
  });
}
function _(_) {
  let { event: _, removeEvent: _ } = _,
    _ = _.nID,
    _ = (0, _.useCallback)(() => {
      _(_);
    }, [_, _]),
    _ = null;
  return (
    _.eState == _.Play
      ? (_ = (0, _.jsx)(_, {}))
      : _.eState == _.Pause && (_ = (0, _.jsx)(_, {})),
    (0, _.jsx)(`div`, {
      className: _,
      onAnimationEnd: _,
      children: _,
    })
  );
}
function _(_) {
  return (0, _.jsx)(`div`, {
    className: _,
  });
}
function _(_) {
  let { player: _, refControlsHover: _ } = _,
    [_, _, _, _] = _(_),
    [_, _] = _(_),
    _;
  _ =
    _ || _ === 0
      ? (0, _.jsx)(_, {})
      : _ < 0.3
        ? (0, _.jsx)(_, {})
        : _ < 0.6
          ? (0, _.jsx)(_, {})
          : (0, _.jsx)(_, {});
  let _ = _.Localize(
    _ ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
  );
  return (0, _.jsxs)(`div`, {
    className: _,
    onMouseEnter: _,
    "data-keepcontrols": !0,
    children: [
      (0, _.jsx)(_, {
        onActivate: _,
        tooltip: _,
        children: _,
      }),
      _ &&
        (0, _.jsx)(`div`, {
          className: `KiYQJsCfGxI-`,
          children: (0, _.jsx)(_, {
            min: 0,
            max: 1,
            value: _ ? 0 : _,
            step: 0.01,
            onChange: _,
            dpadStep: 0.1,
          }),
        }),
    ],
  });
}
function _(_) {
  let [_, _] = (0, _.useState)(!1),
    _ = (0, _.useCallback)(() => _(!0), [_]);
  return (
    _(_, `mouseleave`, (_) => {
      _.target == _.currentTarget && _(!1);
    }),
    [_, _]
  );
}
var _ = `WRCisr6uZYw-`,
  _ = `gbdFcNy5G4k-`,
  _ = `lX5nIJvBefY-`,
  _ = `iAXbsgjjZHI-`,
  _ = `-EEbXf-3XVE-`,
  _ = `iFREa-vsmpo-`,
  _ = `AP1io-MKcDs-`,
  _ = `Bxu-c02i-fA-`,
  _ = `pYxY-oYjIxc-`,
  _ = `xbX-APAH9aY-`,
  _ = `RjlRnmjZiYM-`,
  _ = 3e3,
  _ = 1e3;
function _(_) {
  let { player: _, category: _, title: _ } = _,
    _ = (0, _.useRef)(null),
    [_, _] = _(_, _, !1),
    _ = (0, _.useRef)(null),
    [_, _] = (0, _.useState)(!1),
    _ = _(_, _, _);
  _ ||= _;
  let [_, _] = _(_),
    _ = _(_, _ && `CjbQpCvOpk4-`),
    _ = _(_, !!_ && `X3KS6LYOx9o-`);
  return (0, _.jsx)(_.Provider, {
    value: _,
    children: (0, _.jsxs)(`div`, {
      className: _,
      ..._,
      children: [
        (0, _.jsxs)(`div`, {
          ref: _,
          className: _,
          children: [
            (0, _.jsx)(_, {
              thumbnail: _,
            }),
            (0, _.jsx)(_, {}),
            (0, _.jsx)(`div`, {
              className: _,
              children: (0, _.jsx)(_, {
                player: _,
              }),
            }),
            (0, _.jsxs)(`div`, {
              className: _,
              children: [
                (0, _.jsx)(_, {
                  player: _,
                  onTouchSeek: _,
                  showHoverThumb: !1,
                }),
                (0, _.jsxs)(`div`, {
                  className: _,
                  children: [
                    (0, _.jsx)(`div`, {
                      className: _,
                      children: (0, _.jsx)(_, {
                        player: _,
                      }),
                    }),
                    (0, _.jsxs)(`div`, {
                      className: _,
                      children: [
                        (0, _.jsx)(_, {
                          player: _,
                        }),
                        (0, _.jsx)(_, {
                          player: _,
                        }),
                        (0, _.jsx)(_, {
                          player: _,
                        }),
                        (0, _.jsx)(_, {}),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, _.jsx)(_, {
          player: _,
          controlsVisible: _,
          category: _,
          title: _,
        }),
        (0, _.jsx)(`div`, {
          ref: _,
          className: void 0,
        }),
      ],
    }),
  });
}
function _(_, _, _) {
  let [_, _] = _(_, _);
  return ((_ ||= _), [_, _]);
}
function _(_, _) {
  let [_, _] = _(),
    _ = (0, _.useRef)(null),
    _ = (0, _.useRef)(!0),
    _ = _(_);
  return (
    (0, _.useEffect)(() => {
      let _ = _.current;
      ((_.current = !1), (!_ || _) && _(!0, _ ? 0 : _));
    }, [_, _, _]),
    [
      _,
      {
        onPointerDown: (0, _.useCallback)(
          (_) => {
            _.current = _.target;
          },
          [_],
        ),
        onPointerCancel: (0, _.useCallback)(
          (_) => {
            _.current = null;
          },
          [_],
        ),
        onPointerUp: (0, _.useCallback)(
          (_) => {
            let _ = _.current;
            if (((_.current = null), _ == null)) return;
            let _ = _ ? 0 : _;
            _.target != _ || _.current != _ ? _(!0, _) : _(!_, _);
          },
          [_, _, _, _],
        ),
      },
    ]
  );
}
function _(_) {
  let { player: _, controlsVisible: _, category: _, title: _ } = _,
    _ = _(`standard`, _, _);
  if (_ == 0 || !_) return null;
  let _ = _(_, _ && !_ && `lwGDx-ob6f4-`, _ && `FEfadjF0-XY-`);
  return (0, _.jsx)(`div`, {
    className: _,
    children: (0, _.jsx)(_, {
      category: _,
      title: _,
    }),
  });
}
function _(_) {
  return (0, _.jsx)(`div`, {
    className: _,
  });
}
function _(_) {
  let { thumbnail: _ } = _,
    [_, _] = (0, _.useState)(null),
    _ = (0, _.useCallback)(
      (_) => {
        if (!_) {
          _(null);
          return;
        }
        let _ = _.getBoundingClientRect(),
          _ = _.right - _.left,
          _ = _.bottom - _.top;
        _({
          width: _,
          height: _,
        });
      },
      [_],
    );
  if (!_) return null;
  let _ = {
    display: `none`,
  };
  if (_) {
    let _ = _.width / _.nThumbnailWidth,
      _ = _.height / _.nThumbnailHeight,
      _ = Math.min(_, _);
    _ = {
      width: `${_.nThumbnailWidth * _}px`,
      height: `${_.nThumbnailHeight * _}px`,
      backgroundImage: `url(${_.strTileURL})`,
      backgroundPosition: `-${_._ * _}px -${_._ * _}px`,
      backgroundSize: `${_.nImageWidth * _}px ${_.nImageHeight * _}px`,
      backgroundRepeat: `no-repeat`,
    };
  }
  return (0, _.jsx)(`div`, {
    ref: _,
    className: _,
    children: (0, _.jsx)(`div`, {
      style: _,
      className: void 0,
    }),
  });
}
function _(_) {
  let [_, _] = (0, _.useState)(null),
    _ = (0, _.useRef)(!1),
    _ = (0, _.useRef)(null);
  return [
    _,
    _.useCallback(
      (_) => {
        let _ = _ ? _.thumbnail : null;
        (!_.IsPaused() && _ && ((_.current = !0), _.Pause()),
          !_ && _.current && (_.Play(), (_.current = !1)),
          _.current && !_ && _.Seek(_.current.nPlaybackSeconds),
          (_.current = _),
          _(_));
      },
      [_, _, _],
    ),
  ];
}
function _(_) {
  let { player: _ } = _,
    _ = _(_),
    _ = _(_(_)),
    _ = _ ? (0, _.jsx)(_, {}) : (0, _.jsx)(_, {});
  return (0, _.jsx)(`div`, {
    className: _,
    ..._,
    children: _,
  });
}
var _ = `_3uW6UUMmrCg-`,
  _ = `fqgqcMMEHV0-`,
  _ = `_6koTzpHyyWw-`,
  _ = `wz7DrfLBweo-`,
  _ = `qHxUvsFtfPA-`,
  _ = `Mq-yAxjkoj4-`,
  _ = `v15xRo4R128-`,
  _ = `_5mPY672VSPM-`,
  _ = `rlgvACT4pJc-`,
  _ = 3e3,
  _ = 1500;
function _(_) {
  let { player: _, category: _, title: _ } = _,
    [_, _] = _(_, !1),
    _ = _(_),
    _ = _(_, _),
    _ = _(_),
    [_, _, _, _] = _(_),
    _ = (0, _.useCallback)(() => {
      (_(), _());
    }, [_, _]),
    _ = (0, _.useCallback)(
      (_) => {
        !_.IsPaused() && _.currentTarget == _.target && _.TogglePlayPause();
      },
      [_],
    ),
    _ = (0, _.useRef)(null),
    [_, _] = (0, _.useState)(!1),
    _ = _(_, _, _),
    _ = _ ? `#TrailerPlayer_Unmute_Tooltip` : `#TrailerPlayer_Mute_Tooltip`,
    _ = _ ? `#TrailerPlayer_Play_Tooltip` : `#TrailerPlayer_Pause_Tooltip`,
    _ = _(_, _ && `wXx6UBVpmP0-`);
  return (0, _.jsx)(_.Provider, {
    value: _,
    children: (0, _.jsxs)(_, {
      className: _,
      focusable: !0,
      onClick: _,
      onOKActionDescription: _.Localize(_),
      onOKButton: _,
      onSecondaryButton: _,
      onSecondaryActionDescription: _.Localize(_),
      onButtonDown: _,
      children: [
        (0, _.jsxs)(`div`, {
          className: _,
          children: [
            (0, _.jsx)(_, {}),
            (0, _.jsxs)(`div`, {
              className: _,
              children: [
                (0, _.jsx)(_, {
                  player: _,
                  showHoverThumb: !1,
                }),
                (0, _.jsxs)(`div`, {
                  className: _,
                  children: [
                    (0, _.jsxs)(`div`, {
                      className: _,
                      children: [
                        (0, _.jsx)(_, {
                          player: _,
                        }),
                        (0, _.jsx)(_, {
                          player: _,
                        }),
                      ],
                    }),
                    (0, _.jsx)(`div`, {
                      className: _,
                      children: (0, _.jsx)(_, {
                        player: _,
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, _.jsx)(_, {
          player: _,
          controlsVisible: _,
          category: _,
          title: _,
        }),
        (0, _.jsx)(`div`, {
          ref: _,
          className: void 0,
        }),
      ],
    }),
  });
}
function _(_, _) {
  let [_, _] = _(),
    _ = (0, _.useRef)(!0),
    _ = _(_);
  return (
    (0, _.useEffect)(() => {
      let _ = _.current;
      ((_.current = !1), (!_ || _) && _(!0, _ ? 0 : _));
    }, [_, _, _]),
    [
      _,
      (0, _.useCallback)(() => {
        _(!0, _);
      }, [_]),
    ]
  );
}
function _(_, _) {
  return (0, _.useCallback)(
    (_) => {
      if (_.detail.button == _.TRIGGER_LEFT && _) {
        let _ = Math.max(0, _.GetPlaybackTime() - 10);
        (_.Seek(_), _(), _.preventDefault(), _.stopPropagation());
      } else if (_.detail.button == _.TRIGGER_RIGHT && _) {
        let _ = Math.min(_.GetTimelineDuration(), _.GetPlaybackTime() + 10);
        (_.Seek(_), _(), _.preventDefault(), _.stopPropagation());
      }
    },
    [_, _],
  );
}
function _(_) {
  let { player: _, controlsVisible: _, category: _, title: _ } = _,
    _ = _(`standard`, _, _);
  if (_ == 0 || !_) return null;
  let _ = _(_, _ && `wXx6UBVpmP0-`);
  return (0, _.jsx)(`div`, {
    className: _,
    children: (0, _.jsx)(`div`, {
      className: _,
      children: (0, _.jsx)(_, {
        category: _,
        title: _,
      }),
    }),
  });
}
function _(_) {
  return (0, _.jsx)(`div`, {
    className: _,
  });
}
var _ = 500,
  _ = `responsive_menu_ignore_touch`;
function _(_) {
  return _()
    ? (0, _.jsx)(_.Suspense, {
        children: (0, _.jsx)(_, {
          ..._,
          localContext: !1,
        }),
      })
    : (0, _.jsx)(_.Suspense, {
        children: (0, _.jsx)(_, {
          iosVideoFallback: !0,
          supportsTheater: !1,
          supportsFullscreen: !0,
          children: (0, _.jsx)(_, {
            ..._,
            localContext: !0,
          }),
        }),
      });
}
function _(_) {
  let {
    ref: _,
    dashManifests: _,
    hlsManifest: _,
    captionManifest: _,
    screenshot: _,
    forcePause: _,
    onPlaybackStart: _,
    onPlaybackEnd: _,
    onPlayPauseChange: _,
    onMuteChange: _,
    uiMode: _,
    altText: _,
    title: _,
    category: _,
    statsURL: _,
    muteWhenAutoplayBlocked: _,
    localContext: _,
    focus: _,
  } = _;
  ((_ ||= ``), (_ ||= 0));
  let [_, _] = _(_, _, _, _, _, _, _);
  (_(_, _), _(_, !!_));
  let [_, _] = _(_),
    _ = _(),
    _ = _ && _ ? _.refFullscreen : null,
    _ = _(_, _),
    _ = _(_, !!_),
    _ = _ ? void 0 : _,
    _ = {};
  _ && ((_.width = `${_.nWidth}px`), (_.height = `${_.nHeight}px`));
  let _ = _(() => _.IsBuffering());
  (_.useEffect(() => {
    _ || (_ && _());
  }, [_, _]),
    _.use(_.Ready()));
  let _ = _(_, _);
  return (0, _.jsxs)(`div`, {
    ref: _,
    className: _,
    "data-trailer-player": !0,
    children: [
      (0, _.jsx)(`video`, {
        ref: _,
        style: _,
        controls: !1,
        playsInline: !0,
        "aria-label": _,
        crossOrigin: `anonymous`,
      }),
      (0, _.jsx)(_, {
        player: _,
        uiMode: _,
        category: _,
        title: _,
        focus: _,
      }),
      (0, _.jsx)(_, {
        player: _,
      }),
      !_ &&
        (0, _.jsx)(_, {
          player: _,
          screenshot: _,
        }),
      !_ &&
        (0, _.jsx)(_, {
          player: _,
        }),
    ],
  });
}
function _(_, _) {
  (0, _.useImperativeHandle)(
    _,
    () => ({
      Play() {
        _.Play();
      },
      Pause() {
        _.Pause();
      },
      IsPaused() {
        return _.IsPaused();
      },
      SeekToStart() {
        _.Seek(0);
      },
      GetVolume() {
        return _.GetVolume();
      },
      SetVolume(_, _) {
        _.SetVolume(_, _);
      },
    }),
    [_],
  );
}
function _(_) {
  let _ = (0, _.useRef)(null),
    _ = (0, _.useRef)(null),
    _ = (0, _.useRef)(null),
    _ = _(),
    _ = (0, _.useCallback)(() => {
      let _ = _.current,
        _ = _.current;
      if (!_ || !_) return;
      let [_, _] = _(_.nWidth, _.nHeight, _.nWidth, _.nHeight);
      ((_ = _.nWidth - _ < 2 ? _.nWidth : Math.ceil(_)),
        (_ = _.nHeight - _ < 2 ? _.nHeight : Math.ceil(_)));
      let _ = _.current;
      (_ && _.nWidth == _ && _.nHeight == _) ||
        ((_.current = {
          nWidth: _,
          nHeight: _,
        }),
        _());
    }, [_, _, _, _]);
  _(
    _,
    (0, _.useCallback)(
      (_) => {
        ((_.current = _), _());
      },
      [_, _],
    ),
  );
  let _ = (0, _.useCallback)(
    (_) => {
      ((_.current = {
        nWidth: _.contentRect.width,
        nHeight: _.contentRect.height,
      }),
        _());
    },
    [_, _],
  );
  return [_(_), _.current];
}
function _(_) {
  let { player: _, uiMode: _, category: _, title: _, focus: _ } = _,
    _ = _(),
    _ = _();
  return (
    (_ && _ != `auto`) || (_ = _() || _ ? `touch` : _ ? `gamepad` : `desktop`),
    _ == `touch`
      ? (0, _.jsx)(_, {
          player: _,
          category: _,
          title: _,
        })
      : _ == `gamepad`
        ? (0, _.jsx)(_, {
            player: _,
            category: _,
            title: _,
          })
        : (0, _.jsx)(_, {
            player: _,
            category: _,
            title: _,
            focus: _,
          })
  );
}
function _(_) {
  let { player: _ } = _,
    [_, _] = (0, _.useState)(`norender`),
    _ = _(() => _.IsBuffering());
  ((0, _.useEffect)(() => {
    if (!_) return;
    let _ = window.setTimeout(() => _(`fadein`), 1e3);
    return () => {
      _ && window.clearTimeout(_);
    };
  }, [_, _]),
    (0, _.useEffect)(() => {
      if (_) return;
      _(`fadeout`);
      let _ = window.setTimeout(() => _(`norender`), 300);
      return () => window.clearTimeout(_);
    }, [_, _]));
  let _ = _ != `norender`,
    _ = _(_, _ == `fadein` && `ZxF0VUYsuGU-`);
  return (0, _.jsx)(`div`, {
    className: _,
    children:
      _ &&
      (0, _.jsx)(_, {
        size: `large`,
        position: `center`,
      }),
  });
}
function _(_) {
  let { player: _, screenshot: _ } = _,
    _ = _(() => _.GetUserInputNeeded()),
    _ = _(_, _),
    [_, _] = (0, _.useState)(!1),
    _ = _.useCallback(() => {
      (_.UserInputReceived(), _(!0));
    }, [_]);
  if (
    (_.useEffect(() => {
      if (!_) return;
      let _ = setTimeout(() => _(!1), 500);
      return () => clearTimeout(_);
    }, [_]),
    !_)
  )
    return null;
  _.use(_.Ready());
  let _ = {};
  return (
    _ && (_.backgroundImage = `url('${_}')`),
    (0, _.jsx)(`div`, {
      style: _,
      className: _,
      role: `button`,
      tabIndex: 0,
      "aria-label": _.Localize(`#TrailerPlayer_Play_Tooltip`),
      onClick: _,
      onKeyDown: (_) => {
        (_.key === `Enter` || _.key === ` `) && (_.preventDefault(), _());
      },
      children: (0, _.jsx)(`div`, {
        className: _(_, _ && `_5fVtqw5G7SE-`),
        children: (0, _.jsx)(_, {}),
      }),
    })
  );
}
function _(..._) {
  return _.join(` `);
}
