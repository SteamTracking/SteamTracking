/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
/* Third-party software licenses can be found at licenses.txt */
import {
  At as e,
  Gt as t,
  J as n,
  Jt as r,
  Kt as i,
  Qt as a,
  S as o,
  W as s,
  Wt as c,
  Xt as l,
  Yt as u,
  Zt as d,
  bt as f,
  cn as p,
  i as ee,
  kt as te,
  l as ne,
  p as re,
  qt as m,
  rn as h,
  t as ie,
  zt as g,
} from "./chunk~de7f2df91c.js";
var _ = p(e(), 1),
  v = p(a(), 1),
  ae = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.title || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { title: { n: 1, br: m.readString, bw: d.writeString } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `SteamAward_Localization`;
    }
  },
  oe = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.voteid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            voteid: { n: 1, br: m.readInt32, bw: d.writeInt32 },
            localization: { n: 2, c: ae },
            award_year: { n: 3, br: m.readInt32, bw: d.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `SteamAward`;
    }
  },
  se = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rtime || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rtime: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            coming_soon_display_type: {
              n: 2,
              br: m.readString,
              bw: d.writeString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSeasonPassDateAndDisplay`;
    }
  },
  ce = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.milestone_id || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [2, 5, 9, 10], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            milestone_id: { n: 1, br: m.readInt32, bw: d.writeInt32 },
            title: { n: 2, c: g, r: !0, q: !0 },
            appid: { n: 3, br: m.readUint32, bw: d.writeUint32 },
            event_gid: {
              n: 4,
              br: m.readFixed64String,
              bw: d.writeFixed64String,
            },
            dates: { n: 5, c: se, r: !0, q: !0 },
            shipped: { n: 6, br: m.readBool, bw: d.writeBool },
            rtime_complete: { n: 7, br: m.readUint32, bw: d.writeUint32 },
            milestone_desc: { n: 9, c: g, r: !0, q: !0 },
            image: { n: 10, c: g, r: !0, q: !0 },
            backfilled_release: { n: 11, br: m.readBool, bw: d.writeBool },
            coming_soon_appid: { n: 12, br: m.readUint32, bw: d.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSeasonPassMilestone`;
    }
  },
  le = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            milestones: { n: 2, c: ce, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSeasonPass`;
    }
  },
  y = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sale_filter || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            sale_filter: { n: 1, c: b },
            content_hub_filter: { n: 2, c: x },
            store_filters: { n: 3, c: ue, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStorePageFilter`;
    }
  },
  b = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sale_tagid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            sale_tagid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            creator_clan_account_id: {
              n: 2,
              br: m.readUint32,
              bw: d.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStorePageFilter_SalePageFilter`;
    }
  },
  x = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.hub_type || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            hub_type: { n: 1, br: m.readString, bw: d.writeString },
            hub_category: { n: 2, br: m.readString, bw: d.writeString },
            hub_tagid: { n: 3, br: m.readUint32, bw: d.writeUint32 },
            discount_filter: { n: 4, br: m.readEnum, bw: d.writeEnum },
            optin: { n: 5, c: S },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStorePageFilter_ContentHubFilter`;
    }
  },
  S = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: m.readString, bw: d.writeString },
            optin_tagid: { n: 2, br: m.readUint32, bw: d.writeUint32 },
            prune_tagid: { n: 3, br: m.readUint32, bw: d.writeUint32 },
            optin_only: { n: 4, br: m.readBool, bw: d.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStorePageFilter_ContentHubFilter_OptInInfo`;
    }
  },
  ue = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.filter_json || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            filter_json: { n: 1, br: m.readString, bw: d.writeString },
            cache_key: { n: 2, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStorePageFilter_StoreFilter`;
    }
  };
function de(e) {
  return `unknown EStoreItemType ( ` + e + ` )`;
}
var fe = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.type || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [3, 9, 12], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            type: { n: 1, br: m.readString, bw: d.writeString },
            rating: { n: 2, br: m.readString, bw: d.writeString },
            descriptors: {
              n: 3,
              r: !0,
              q: !0,
              br: m.readString,
              bw: d.writeRepeatedString,
            },
            interactive_elements: { n: 4, br: m.readString, bw: d.writeString },
            agency: { n: 5, br: m.readEnum, bw: d.writeEnum },
            banned: { n: 6, br: m.readBool, bw: d.writeBool },
            esrb_online_music_not_rated: {
              n: 7,
              br: m.readBool,
              bw: d.writeBool,
            },
            esrb_online_interactions_not_rated: {
              n: 8,
              br: m.readBool,
              bw: d.writeBool,
            },
            survey_interactive_elements: {
              n: 9,
              r: !0,
              q: !0,
              br: m.readEnum,
              pbr: m.readPackedEnum,
              bw: d.writeRepeatedEnum,
            },
            required_age: { n: 10, br: m.readInt32, bw: d.writeInt32 },
            use_age_gate: { n: 11, br: m.readBool, bw: d.writeBool },
            descriptor_images: {
              n: 12,
              r: !0,
              q: !0,
              br: m.readEnum,
              pbr: m.readPackedEnum,
              bw: d.writeRepeatedEnum,
            },
            content_survey_notes: {
              n: 13,
              br: m.readString,
              bw: d.writeString,
            },
            agency_rating: { n: 14, br: m.readEnum, bw: d.writeEnum },
            image_url: { n: 20, br: m.readString, bw: d.writeString },
            image_target: { n: 21, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreGameRating`;
    }
  },
  C = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.item_type || c(e.M()),
        v.Message.initialize(
          this,
          t,
          0,
          -1,
          [11, 12, 20, 21, 25, 41, 52, 71, 74, 77, 78],
          null,
        ));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            item_type: { n: 1, br: m.readEnum, bw: d.writeEnum },
            id: { n: 2, br: m.readUint32, bw: d.writeUint32 },
            gid: { n: 76, br: m.readFixed64String, bw: d.writeFixed64String },
            success: { n: 3, br: m.readUint32, bw: d.writeUint32 },
            visible: { n: 4, br: m.readBool, bw: d.writeBool },
            unvailable_for_country_restriction: {
              n: 5,
              br: m.readBool,
              bw: d.writeBool,
            },
            name: { n: 6, br: m.readString, bw: d.writeString },
            store_url_path: { n: 7, br: m.readString, bw: d.writeString },
            store_url_slug: { n: 8, br: m.readString, bw: d.writeString },
            appid: { n: 9, br: m.readUint32, bw: d.writeUint32 },
            type: { n: 10, br: m.readEnum, bw: d.writeEnum },
            included_types: {
              n: 11,
              r: !0,
              q: !0,
              br: m.readEnum,
              pbr: m.readPackedEnum,
              bw: d.writeRepeatedEnum,
            },
            included_appids: {
              n: 12,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            is_free: { n: 13, br: m.readBool, bw: d.writeBool },
            is_early_access: { n: 14, br: m.readBool, bw: d.writeBool },
            related_items: { n: 15, c: he },
            included_items: { n: 16, c: ge },
            content_descriptorids: {
              n: 20,
              r: !0,
              q: !0,
              br: m.readEnum,
              pbr: m.readPackedEnum,
              bw: d.writeRepeatedEnum,
            },
            tagids: {
              n: 21,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            categories: { n: 22, c: _e },
            reviews: { n: 23, c: ve },
            basic_info: { n: 24, c: ye },
            tags: { n: 25, c: xe, r: !0, q: !0 },
            assets: { n: 30, c: D },
            release: { n: 31, c: Se },
            platforms: { n: 32, c: Ce },
            game_rating: { n: 33, c: fe },
            is_coming_soon: { n: 34, br: m.readBool, bw: d.writeBool },
            best_purchase_option: { n: 40, c: O },
            purchase_options: { n: 41, c: O, r: !0, q: !0 },
            self_purchase_option: { n: 43, c: O },
            screenshots: { n: 50, c: De },
            trailers: { n: 51, c: Oe },
            supported_languages: { n: 52, c: je, r: !0, q: !0 },
            store_url_path_override: {
              n: 53,
              br: m.readString,
              bw: d.writeString,
            },
            free_weekend: { n: 54, c: Me },
            unlisted: { n: 55, br: m.readBool, bw: d.writeBool },
            game_count: { n: 56, br: m.readUint32, bw: d.writeUint32 },
            internal_name: { n: 57, br: m.readString, bw: d.writeString },
            full_description_bbcode: {
              n: 58,
              br: m.readString,
              bw: d.writeString,
            },
            is_free_temporarily: { n: 59, br: m.readBool, bw: d.writeBool },
            assets_without_overrides: { n: 60, c: D },
            user_filter_failure: { n: 70, c: wt },
            links: { n: 71, c: Ne, r: !0, q: !0 },
            purchase_description_bbcode: {
              n: 72,
              br: m.readString,
              bw: d.writeString,
            },
            package_groups: { n: 74, c: Pe, r: !0, q: !0 },
            extra_details: { n: 75, c: Fe },
            optin_registration_tags: { n: 77, c: at, r: !0, q: !0 },
            purchase_notes: { n: 78, c: ot, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem`;
    }
  },
  w = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            label: { n: 2, br: m.readString, bw: d.writeString },
            show_above_purchase: { n: 3, br: m.readBool, bw: d.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Demo`;
    }
  },
  pe = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            is_open: { n: 2, br: m.readBool, bw: d.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Playtest`;
    }
  },
  me = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            header_text: { n: 2, br: m.readString, bw: d.writeString },
            description_text: { n: 3, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_RelatedF2P`;
    }
  },
  he = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.parent_appid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [2, 3, 4, 5, 6, 9, 10], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            parent_appid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            demo_appid: {
              n: 2,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            standalone_demo_appid: {
              n: 3,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            demos: { n: 4, c: w, r: !0, q: !0 },
            standalone_demos: { n: 5, c: w, r: !0, q: !0 },
            playtests: { n: 6, c: pe, r: !0, q: !0 },
            related_f2p: { n: 7, c: me },
            dlc_parent_appids: {
              n: 9,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            provides_engine_appid: {
              n: 10,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_RelatedItems`;
    }
  },
  ge = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.included_apps || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1, 2, 3, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            included_apps: { n: 1, c: C, r: !0, q: !0 },
            included_packages: { n: 2, c: C, r: !0, q: !0 },
            included_bundles: { n: 3, c: C, r: !0, q: !0 },
            included_creators: { n: 4, c: C, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_IncludedItems`;
    }
  },
  _e = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.supported_player_categoryids || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [2, 3, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            supported_player_categoryids: {
              n: 2,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            feature_categoryids: {
              n: 3,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            controller_categoryids: {
              n: 4,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Categories`;
    }
  },
  ve = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.summary_filtered || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            summary_filtered: { n: 1, c: T },
            summary_unfiltered: { n: 2, c: T },
            summary_language_specific: { n: 3, c: T },
            counts_all_purchases: { n: 4, br: m.readBool, bw: d.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Reviews`;
    }
  },
  T = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.review_count || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            review_count: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            percent_positive: { n: 2, br: m.readInt32, bw: d.writeInt32 },
            review_score: { n: 3, br: m.readEnum, bw: d.writeEnum },
            review_score_label: { n: 4, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Reviews_StoreReviewSummary`;
    }
  },
  ye = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.short_description || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [2, 3, 4, 6, 8], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            short_description: { n: 1, br: m.readString, bw: d.writeString },
            publishers: { n: 2, c: E, r: !0, q: !0 },
            developers: { n: 3, c: E, r: !0, q: !0 },
            franchises: { n: 4, c: E, r: !0, q: !0 },
            capsule_headline: { n: 5, br: m.readString, bw: d.writeString },
            featured_creator_home_clan_account_ids: {
              n: 6,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            first_franchise_clan_account_id: {
              n: 7,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            featured_creator_home_apps: { n: 8, c: be, r: !0, q: !0 },
            featured_creator_home_sort: {
              n: 9,
              br: m.readEnum,
              bw: d.writeEnum,
            },
            featured_creator_home_first_app_reason: {
              n: 10,
              br: m.readEnum,
              bw: d.writeEnum,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_BasicInfo`;
    }
  },
  E = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: m.readString, bw: d.writeString },
            creator_clan_account_id: {
              n: 2,
              br: m.readUint32,
              bw: d.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_BasicInfo_CreatorHomeLink`;
    }
  },
  be = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            creator_clan_account_id: {
              n: 2,
              br: m.readUint32,
              bw: d.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_BasicInfo_FeaturedCreatorHomeApp`;
    }
  },
  xe = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.tagid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            tagid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            weight: { n: 2, br: m.readUint32, bw: d.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Tag`;
    }
  },
  D = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.asset_url_format || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            asset_url_format: { n: 1, br: m.readString, bw: d.writeString },
            main_capsule: { n: 2, br: m.readString, bw: d.writeString },
            main_capsule_2x: { n: 18, br: m.readString, bw: d.writeString },
            small_capsule: { n: 3, br: m.readString, bw: d.writeString },
            small_capsule_2x: { n: 19, br: m.readString, bw: d.writeString },
            header: { n: 4, br: m.readString, bw: d.writeString },
            header_2x: { n: 20, br: m.readString, bw: d.writeString },
            package_header: { n: 5, br: m.readString, bw: d.writeString },
            page_background: { n: 6, br: m.readString, bw: d.writeString },
            hero_capsule: { n: 7, br: m.readString, bw: d.writeString },
            hero_capsule_2x: { n: 8, br: m.readString, bw: d.writeString },
            library_capsule: { n: 9, br: m.readString, bw: d.writeString },
            library_capsule_2x: { n: 10, br: m.readString, bw: d.writeString },
            library_hero: { n: 11, br: m.readString, bw: d.writeString },
            library_hero_2x: { n: 12, br: m.readString, bw: d.writeString },
            community_icon: { n: 13, br: m.readString, bw: d.writeString },
            clan_avatar: { n: 14, br: m.readString, bw: d.writeString },
            page_background_path: {
              n: 15,
              br: m.readString,
              bw: d.writeString,
            },
            raw_page_background: { n: 16, br: m.readString, bw: d.writeString },
            edition_comparison: { n: 17, br: m.readString, bw: d.writeString },
            last_modified: { n: 21, br: m.readUint32, bw: d.writeUint32 },
            creator_home_background: {
              n: 22,
              br: m.readString,
              bw: d.writeString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Assets`;
    }
  },
  Se = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steam_release_date || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steam_release_date: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            original_release_date: {
              n: 2,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            original_steam_release_date: {
              n: 3,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            release_from_early_access_date: {
              n: 11,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            release_from_early_access_style: {
              n: 12,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            is_coming_soon: { n: 4, br: m.readBool, bw: d.writeBool },
            is_preload: { n: 5, br: m.readBool, bw: d.writeBool },
            custom_release_date_message: {
              n: 6,
              br: m.readString,
              bw: d.writeString,
            },
            is_abridged_release_date: { n: 7, br: m.readBool, bw: d.writeBool },
            coming_soon_display: { n: 8, br: m.readString, bw: d.writeString },
            is_early_access: { n: 10, br: m.readBool, bw: d.writeBool },
            mac_release_date: { n: 20, br: m.readUint32, bw: d.writeUint32 },
            linux_release_date: { n: 21, br: m.readUint32, bw: d.writeUint32 },
            limited_launch_active: { n: 22, br: m.readBool, bw: d.writeBool },
            advance_access_date: { n: 23, br: m.readUint32, bw: d.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ReleaseInfo`;
    }
  },
  Ce = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.windows || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            windows: { n: 1, br: m.readBool, bw: d.writeBool },
            mac: { n: 2, br: m.readBool, bw: d.writeBool },
            steamos_linux: { n: 3, br: m.readBool, bw: d.writeBool },
            vr_support: { n: 10, c: we },
            steam_deck_compat_category: {
              n: 11,
              br: m.readEnum,
              bw: d.writeEnum,
            },
            steam_os_compat_category: {
              n: 12,
              br: m.readEnum,
              bw: d.writeEnum,
            },
            steam_frame_compat_category: {
              n: 13,
              br: m.readEnum,
              bw: d.writeEnum,
            },
            steam_machine_compat_category: {
              n: 14,
              br: m.readEnum,
              bw: d.writeEnum,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Platforms`;
    }
  },
  we = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.vrhmd || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            vrhmd: { n: 1, br: m.readBool, bw: d.writeBool },
            vrhmd_only: { n: 2, br: m.readBool, bw: d.writeBool },
            show_optional_vr_mode_notice: {
              n: 3,
              br: m.readBool,
              bw: d.writeBool,
            },
            htc_vive: { n: 40, br: m.readBool, bw: d.writeBool },
            oculus_rift: { n: 41, br: m.readBool, bw: d.writeBool },
            windows_mr: { n: 42, br: m.readBool, bw: d.writeBool },
            valve_index: { n: 43, br: m.readBool, bw: d.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Platforms_VRSupport`;
    }
  },
  O = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.packageid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [20], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            packageid: { n: 1, br: m.readInt32, bw: d.writeInt32 },
            bundleid: { n: 2, br: m.readInt32, bw: d.writeInt32 },
            purchase_option_name: { n: 3, br: m.readString, bw: d.writeString },
            final_price_in_cents: {
              n: 5,
              br: m.readInt64String,
              bw: d.writeInt64String,
            },
            original_price_in_cents: {
              n: 6,
              br: m.readInt64String,
              bw: d.writeInt64String,
            },
            formatted_final_price: {
              n: 8,
              br: m.readString,
              bw: d.writeString,
            },
            formatted_original_price: {
              n: 9,
              br: m.readString,
              bw: d.writeString,
            },
            discount_pct: { n: 10, br: m.readInt32, bw: d.writeInt32 },
            bundle_discount_pct: { n: 12, br: m.readInt32, bw: d.writeInt32 },
            is_free_to_keep: { n: 13, br: m.readBool, bw: d.writeBool },
            price_before_bundle_discount: {
              n: 14,
              br: m.readInt64String,
              bw: d.writeInt64String,
            },
            formatted_price_before_bundle_discount: {
              n: 15,
              br: m.readString,
              bw: d.writeString,
            },
            active_discounts: { n: 20, c: Te, r: !0, q: !0 },
            user_can_purchase_as_gift: {
              n: 31,
              br: m.readBool,
              bw: d.writeBool,
            },
            is_commercial_license: { n: 40, br: m.readBool, bw: d.writeBool },
            should_suppress_discount_pct: {
              n: 41,
              br: m.readBool,
              bw: d.writeBool,
            },
            hide_discount_pct_for_compliance: {
              n: 42,
              d: !1,
              br: m.readBool,
              bw: d.writeBool,
            },
            included_game_count: {
              n: 43,
              d: 1,
              br: m.readInt32,
              bw: d.writeInt32,
            },
            lowest_recent_price_in_cents: {
              n: 44,
              br: m.readInt64String,
              bw: d.writeInt64String,
            },
            requires_shipping: { n: 45, br: m.readBool, bw: d.writeBool },
            recurrence_info: { n: 46, c: Ee },
            free_to_keep_ends: { n: 47, br: m.readUint32, bw: d.writeUint32 },
            must_purchase_as_set: {
              n: 48,
              d: !1,
              br: m.readBool,
              bw: d.writeBool,
            },
            package_group: {
              n: 49,
              d: `default`,
              br: m.readString,
              bw: d.writeString,
            },
            is_edition: { n: 50, br: m.readBool, bw: d.writeBool },
            free_to_keep_base_package: {
              n: 51,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            price_cannot_be_displayed_as_discount: {
              n: 52,
              d: !1,
              br: m.readBool,
              bw: d.writeBool,
            },
            free_with_master_sub_appid: {
              n: 54,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            formatted_lowest_recent_price: {
              n: 55,
              br: m.readString,
              bw: d.writeString,
            },
            is_free_license: { n: 56, br: m.readBool, bw: d.writeBool },
            combined_discount_pct: { n: 57, br: m.readInt32, bw: d.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_PurchaseOption`;
    }
  },
  Te = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.discount_amount || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            discount_amount: {
              n: 1,
              br: m.readInt64String,
              bw: d.writeInt64String,
            },
            discount_description: { n: 2, br: m.readString, bw: d.writeString },
            discount_end_date: { n: 3, br: m.readUint32, bw: d.writeUint32 },
            master_sub_appid: { n: 4, br: m.readUint32, bw: d.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_PurchaseOption_Discount`;
    }
  },
  Ee = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.packageid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            packageid: { n: 1, br: m.readInt32, bw: d.writeInt32 },
            billing_agreement_type: { n: 2, br: m.readInt32, bw: d.writeInt32 },
            renewal_time_unit: { n: 3, br: m.readInt32, bw: d.writeInt32 },
            renewal_time_period: { n: 4, br: m.readInt32, bw: d.writeInt32 },
            renewal_price_in_cents: {
              n: 5,
              br: m.readInt64String,
              bw: d.writeInt64String,
            },
            formatted_renewal_price: {
              n: 6,
              br: m.readString,
              bw: d.writeString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_PurchaseOption_RecurrenceInfo`;
    }
  },
  De = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.all_ages_screenshots || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [2, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            all_ages_screenshots: { n: 2, c: k, r: !0, q: !0 },
            mature_content_screenshots: { n: 3, c: k, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Screenshots`;
    }
  },
  k = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.filename || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            filename: { n: 1, br: m.readString, bw: d.writeString },
            ordinal: { n: 2, br: m.readInt32, bw: d.writeInt32 },
            alt_text: { n: 3, br: m.readString, bw: d.writeString },
            category: { n: 4, br: m.readEnum, bw: d.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Screenshots_Screenshot`;
    }
  },
  Oe = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.highlights || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            highlights: { n: 1, c: A, r: !0, q: !0 },
            other_trailers: { n: 2, c: A, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Trailers`;
    }
  },
  ke = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.filename || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            filename: { n: 1, br: m.readString, bw: d.writeString },
            type: { n: 2, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Trailers_VideoSource`;
    }
  },
  Ae = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.cdn_path || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            cdn_path: { n: 1, br: m.readString, bw: d.writeString },
            encoding: { n: 2, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Trailers_AdaptiveTrailer`;
    }
  },
  A = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.trailer_name || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [5, 6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            trailer_name: { n: 1, br: m.readString, bw: d.writeString },
            trailer_url_format: { n: 2, br: m.readString, bw: d.writeString },
            trailer_category: { n: 13, br: m.readEnum, bw: d.writeEnum },
            microtrailer: { n: 5, c: ke, r: !0, q: !0 },
            adaptive_trailers: { n: 6, c: Ae, r: !0, q: !0 },
            captions_manifest: { n: 7, br: m.readString, bw: d.writeString },
            screenshot_medium: { n: 10, br: m.readString, bw: d.writeString },
            screenshot_full: { n: 11, br: m.readString, bw: d.writeString },
            trailer_base_id: { n: 12, br: m.readInt32, bw: d.writeInt32 },
            all_ages: { n: 14, br: m.readBool, bw: d.writeBool },
            screenshot_small: { n: 15, br: m.readString, bw: d.writeString },
            trailer_id: { n: 16, br: m.readUint32, bw: d.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Trailers_Trailer`;
    }
  },
  je = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.elanguage || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            elanguage: { n: 1, d: -1, br: m.readInt32, bw: d.writeInt32 },
            eadditionallanguage: {
              n: 5,
              d: -1,
              br: m.readInt32,
              bw: d.writeInt32,
            },
            supported: { n: 2, br: m.readBool, bw: d.writeBool },
            full_audio: { n: 3, br: m.readBool, bw: d.writeBool },
            subtitles: { n: 4, br: m.readBool, bw: d.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_SupportedLanguage`;
    }
  },
  Me = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.start_time || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            start_time: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            end_time: { n: 2, br: m.readUint32, bw: d.writeUint32 },
            text: { n: 3, br: m.readString, bw: d.writeString },
            appid: { n: 4, br: m.readUint32, bw: d.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_FreeWeekend`;
    }
  },
  Ne = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.link_type || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            link_type: { n: 1, br: m.readEnum, bw: d.writeEnum },
            url: { n: 2, br: m.readString, bw: d.writeString },
            text: { n: 3, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_Link`;
    }
  },
  Pe = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: m.readString, bw: d.writeString },
            heading: { n: 2, br: m.readString, bw: d.writeString },
            display_type: { n: 3, br: m.readEnum, bw: d.writeEnum },
            dropdown_title: { n: 4, br: m.readString, bw: d.writeString },
            dropdown_description_bbcode: {
              n: 5,
              br: m.readString,
              bw: d.writeString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_PackageGroup`;
    }
  },
  Fe = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steam_award || c(e.M()),
        v.Message.initialize(
          this,
          t,
          0,
          -1,
          [1, 10, 13, 15, 18, 31, 36],
          null,
        ));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steam_award: { n: 1, c: oe, r: !0, q: !0 },
            vetted: { n: 2, br: m.readBool, bw: d.writeBool },
            no_mouse_keyboard_support: {
              n: 3,
              br: m.readBool,
              bw: d.writeBool,
            },
            controller_wizard_complete: {
              n: 4,
              br: m.readBool,
              bw: d.writeBool,
            },
            drm_third_party_type: { n: 5, br: m.readString, bw: d.writeString },
            drm_activation_limit: { n: 6, br: m.readString, bw: d.writeString },
            user_account_third_party: {
              n: 7,
              br: m.readString,
              bw: d.writeString,
            },
            user_account_third_party_link_to_steam: {
              n: 8,
              br: m.readBool,
              bw: d.writeBool,
            },
            anticheat: { n: 9, c: Ie },
            eula: { n: 10, c: Le, r: !0, q: !0 },
            ai_generation_service: { n: 11, c: Re },
            refund_checks_ea_playtime: {
              n: 12,
              br: m.readBool,
              bw: d.writeBool,
            },
            section: { n: 13, c: ze, r: !0, q: !0 },
            legal_notice_bbcode: { n: 14, br: m.readString, bw: d.writeString },
            interactive_elements: {
              n: 15,
              r: !0,
              q: !0,
              br: m.readEnum,
              pbr: m.readPackedEnum,
              bw: d.writeRepeatedEnum,
            },
            content_survey_notes: {
              n: 16,
              br: m.readString,
              bw: d.writeString,
            },
            content_survey_ai_notes: {
              n: 17,
              br: m.readString,
              bw: d.writeString,
            },
            press_review: { n: 18, c: Be, r: !0, q: !0 },
            partner_awards_bbcode: {
              n: 19,
              br: m.readString,
              bw: d.writeString,
            },
            early_access: { n: 20, c: Ve },
            season_pass: { n: 21, c: le },
            links_and_info: { n: 22, c: He },
            item_store_eligible: { n: 23, br: m.readBool, bw: d.writeBool },
            points_shop_eligible: { n: 24, br: m.readBool, bw: d.writeBool },
            metacritic: { n: 26, c: Ue },
            cast_and_crew: { n: 27, c: We },
            system_requirements: { n: 28, c: Ge },
            running_time_minutes: {
              n: 29,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            episode: { n: 30, c: qe },
            seasons: { n: 31, c: Je, r: !0, q: !0 },
            video_extras_note: { n: 32, br: m.readEnum, bw: d.writeEnum },
            has_community_hub: { n: 33, br: m.readBool, bw: d.writeBool },
            event_spotlight: { n: 34, c: Ye },
            music_album: { n: 35, c: Xe },
            sale_pages: { n: 36, c: Qe, r: !0, q: !0 },
            item_store_show_featured: {
              n: 37,
              br: m.readBool,
              bw: d.writeBool,
            },
            hardware_compatibility: { n: 38, c: $e },
            dlc_for_purchase: { n: 39, c: tt },
            public_branch_time_updated: {
              n: 40,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            master_sub: { n: 41, c: it },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails`;
    }
  },
  Ie = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.kernel_mode || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            kernel_mode: { n: 1, br: m.readBool, bw: d.writeBool },
            uninstall_completely: { n: 2, br: m.readBool, bw: d.writeBool },
            boot_protection: { n: 3, br: m.readBool, bw: d.writeBool },
            boot_protection_name: { n: 4, br: m.readString, bw: d.writeString },
            name: { n: 5, br: m.readString, bw: d.writeString },
            name_loc: { n: 6, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_Anticheat`;
    }
  },
  Le = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: m.readString, bw: d.writeString },
            url: { n: 2, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_Eula`;
    }
  },
  Re = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: m.readString, bw: d.writeString },
            url: { n: 2, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_AIGeneratedContentService`;
    }
  },
  ze = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.label || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            label: { n: 1, br: m.readString, bw: d.writeString },
            content_bbcode: { n: 2, br: m.readString, bw: d.writeString },
            banner: { n: 3, br: m.readEnum, bw: d.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_PageSection`;
    }
  },
  Be = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.quote || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            quote: { n: 1, br: m.readString, bw: d.writeString },
            score: { n: 2, br: m.readString, bw: d.writeString },
            site: { n: 3, br: m.readString, bw: d.writeString },
            url: { n: 4, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_PressReview`;
    }
  },
  Ve = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.why_bbcode || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            why_bbcode: { n: 1, br: m.readString, bw: d.writeString },
            how_long_bbcode: { n: 2, br: m.readString, bw: d.writeString },
            full_version_bbcode: { n: 3, br: m.readString, bw: d.writeString },
            current_state_bbcode: { n: 4, br: m.readString, bw: d.writeString },
            pricing_bbcode: { n: 5, br: m.readString, bw: d.writeString },
            community_bbcode: { n: 6, br: m.readString, bw: d.writeString },
            description_bbcode: { n: 7, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_EarlyAccess`;
    }
  },
  He = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.website || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [6, 7, 8], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            website: { n: 1, br: m.readString, bw: d.writeString },
            stats_url: { n: 2, br: m.readString, bw: d.writeString },
            online_manual_url: { n: 3, br: m.readString, bw: d.writeString },
            health_warning_url: { n: 4, br: m.readString, bw: d.writeString },
            privacy_policy_url: { n: 5, br: m.readString, bw: d.writeString },
            available_documents: {
              n: 6,
              r: !0,
              q: !0,
              br: m.readEnum,
              pbr: m.readPackedEnum,
              bw: d.writeRepeatedEnum,
            },
            genreids: {
              n: 7,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            manufacturers: {
              n: 8,
              r: !0,
              q: !0,
              br: m.readString,
              bw: d.writeRepeatedString,
            },
            achievements_visible: { n: 9, br: m.readBool, bw: d.writeBool },
            achievement_count: { n: 10, br: m.readUint32, bw: d.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_LinksAndInfo`;
    }
  },
  Ue = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.score || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            score: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            url: { n: 2, br: m.readString, bw: d.writeString },
            always_show: { n: 3, br: m.readBool, bw: d.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_Metacritic`;
    }
  },
  We = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.directors || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1, 2, 3, 4, 5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            directors: {
              n: 1,
              r: !0,
              q: !0,
              br: m.readString,
              bw: d.writeRepeatedString,
            },
            producers: {
              n: 2,
              r: !0,
              q: !0,
              br: m.readString,
              bw: d.writeRepeatedString,
            },
            writers: {
              n: 3,
              r: !0,
              q: !0,
              br: m.readString,
              bw: d.writeRepeatedString,
            },
            music: {
              n: 4,
              r: !0,
              q: !0,
              br: m.readString,
              bw: d.writeRepeatedString,
            },
            actors: {
              n: 5,
              r: !0,
              q: !0,
              br: m.readString,
              bw: d.writeRepeatedString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_CastAndCrew`;
    }
  },
  Ge = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.platforms || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { platforms: { n: 1, c: Ke, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_SystemRequirements`;
    }
  },
  j = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.amount || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            amount: { n: 1, br: m.readString, bw: d.writeString },
            units: { n: 2, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_SystemRequirements_Size`;
    }
  },
  M = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.os_version || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            os_version: { n: 1, br: m.readString, bw: d.writeString },
            os_version_unsupported: { n: 2, br: m.readBool, bw: d.writeBool },
            processor: { n: 3, br: m.readString, bw: d.writeString },
            memory: { n: 4, c: j },
            graphics: { n: 5, br: m.readString, bw: d.writeString },
            directx: { n: 6, br: m.readString, bw: d.writeString },
            broadband: { n: 7, br: m.readBool, bw: d.writeBool },
            storage: { n: 8, c: j },
            storage_hq: { n: 9, c: j },
            sound_card: { n: 10, br: m.readString, bw: d.writeString },
            vr_support: { n: 11, br: m.readString, bw: d.writeString },
            notes: { n: 12, br: m.readString, bw: d.writeString },
            legacy_bbcode: { n: 13, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_SystemRequirements_Requirements`;
    }
  },
  Ke = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.platform || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            platform: { n: 1, br: m.readEnum, bw: d.writeEnum },
            minimum: { n: 2, c: M },
            recommended: { n: 3, c: M },
            requires_64bit: { n: 4, br: m.readBool, bw: d.writeBool },
            requires_apple_silicon: { n: 5, br: m.readBool, bw: d.writeBool },
            unsupported_os_note: { n: 6, br: m.readEnum, bw: d.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_SystemRequirements_PlatformRequirements`;
    }
  },
  qe = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.number || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            number: { n: 1, br: m.readString, bw: d.writeString },
            type: { n: 2, br: m.readEnum, bw: d.writeEnum },
            hide_details: { n: 3, br: m.readBool, bw: d.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_Episode`;
    }
  },
  Je = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.index || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            index: { n: 1, br: m.readInt32, bw: d.writeInt32 },
            name: { n: 2, br: m.readString, bw: d.writeString },
            episode_appids: {
              n: 3,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_Season`;
    }
  },
  Ye = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            event_gid: {
              n: 2,
              br: m.readFixed64String,
              bw: d.writeFixed64String,
            },
            announcement_gid: {
              n: 3,
              br: m.readFixed64String,
              bw: d.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_EventSpotlight`;
    }
  },
  Xe = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.tracks || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            tracks: { n: 1, c: Ze, r: !0, q: !0 },
            artist: { n: 2, br: m.readString, bw: d.writeString },
            composer: { n: 3, br: m.readString, bw: d.writeString },
            label: { n: 4, br: m.readString, bw: d.writeString },
            other_credits: { n: 5, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_MusicAlbum`;
    }
  },
  Ze = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.disc_number || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            disc_number: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            track_number: { n: 2, br: m.readUint32, bw: d.writeUint32 },
            name: { n: 3, br: m.readString, bw: d.writeString },
            other_name: { n: 4, br: m.readString, bw: d.writeString },
            duration_seconds: { n: 5, br: m.readUint32, bw: d.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_MusicAlbum_Track`;
    }
  },
  Qe = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            event_gid: {
              n: 2,
              br: m.readFixed64String,
              bw: d.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_SalePage`;
    }
  },
  $e = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steam_deck_tests || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1, 2, 3, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steam_deck_tests: { n: 1, c: N, r: !0, q: !0 },
            steam_os_tests: { n: 2, c: et, r: !0, q: !0 },
            steam_machine_tests: { n: 3, c: N, r: !0, q: !0 },
            steam_frame_tests: { n: 4, c: N, r: !0, q: !0 },
            steam_deck_blog_url: { n: 5, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_HardwareCompatibility`;
    }
  },
  N = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.display_type || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            display_type: { n: 1, br: m.readEnum, bw: d.writeEnum },
            loc_token: { n: 2, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_HardwareCompatibility_TestResult`;
    }
  },
  et = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.display_type || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            display_type: { n: 1, br: m.readEnum, bw: d.writeEnum },
            loc_token: { n: 2, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_HardwareCompatibility_SteamOSTestResult`;
    }
  },
  tt = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.dlc || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            dlc: { n: 1, c: nt, r: !0, q: !0 },
            dlc_count: { n: 2, br: m.readUint32, bw: d.writeUint32 },
            dependencies: { n: 3, c: rt, r: !0, q: !0 },
            packageid: { n: 4, br: m.readUint32, bw: d.writeUint32 },
            formatted_total_price: {
              n: 5,
              br: m.readString,
              bw: d.writeString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_DLCForPurchase`;
    }
  },
  nt = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            packageid: { n: 2, br: m.readUint32, bw: d.writeUint32 },
            content_descriptorids: {
              n: 3,
              r: !0,
              q: !0,
              br: m.readEnum,
              pbr: m.readPackedEnum,
              bw: d.writeRepeatedEnum,
            },
            highlight_reason: { n: 4, br: m.readEnum, bw: d.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_DLCForPurchase_DLC`;
    }
  },
  rt = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            packageid: { n: 2, br: m.readUint32, bw: d.writeUint32 },
            required: { n: 3, br: m.readBool, bw: d.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_DLCForPurchase_Dependency`;
    }
  },
  it = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.has_purchase_option || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            has_purchase_option: { n: 1, br: m.readBool, bw: d.writeBool },
            more_info_page: { n: 2, br: m.readString, bw: d.writeString },
            badge_image: { n: 3, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_ExtraDetails_MasterSub`;
    }
  },
  at = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.optin_name || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            optin_name: { n: 1, br: m.readString, bw: d.writeString },
            values: {
              n: 2,
              r: !0,
              q: !0,
              br: m.readString,
              bw: d.writeRepeatedString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_OptInRegistrationTags`;
    }
  },
  ot = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.type || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            type: { n: 1, br: m.readEnum, bw: d.writeEnum },
            highlighted: { n: 2, br: m.readBool, bw: d.writeBool },
            text_bbcode: { n: 3, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItem_PurchaseNote`;
    }
  },
  P = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.include_assets || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            include_assets: { n: 1, br: m.readBool, bw: d.writeBool },
            include_release: { n: 2, br: m.readBool, bw: d.writeBool },
            include_platforms: { n: 3, br: m.readBool, bw: d.writeBool },
            include_all_purchase_options: {
              n: 4,
              br: m.readBool,
              bw: d.writeBool,
            },
            include_screenshots: { n: 5, br: m.readBool, bw: d.writeBool },
            include_trailers: { n: 6, br: m.readBool, bw: d.writeBool },
            include_ratings: { n: 7, br: m.readBool, bw: d.writeBool },
            include_tag_count: { n: 8, br: m.readInt32, bw: d.writeInt32 },
            include_reviews: { n: 9, br: m.readBool, bw: d.writeBool },
            include_basic_info: { n: 10, br: m.readBool, bw: d.writeBool },
            include_supported_languages: {
              n: 11,
              br: m.readBool,
              bw: d.writeBool,
            },
            include_full_description: {
              n: 12,
              br: m.readBool,
              bw: d.writeBool,
            },
            include_included_items: { n: 13, br: m.readBool, bw: d.writeBool },
            included_item_data_request: { n: 14, c: e },
            include_assets_without_overrides: {
              n: 15,
              br: m.readBool,
              bw: d.writeBool,
            },
            apply_user_filters: { n: 16, br: m.readBool, bw: d.writeBool },
            include_links: { n: 17, br: m.readBool, bw: d.writeBool },
            include_extra_details: { n: 18, br: m.readBool, bw: d.writeBool },
            include_best_purchase_option: {
              n: 19,
              d: !0,
              br: m.readBool,
              bw: d.writeBool,
            },
            include_optin_registration_tags: {
              n: 20,
              br: m.readBool,
              bw: d.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreBrowseItemDataRequest`;
    }
  },
  F = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.language || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            language: { n: 1, br: m.readString, bw: d.writeString },
            elanguage: { n: 2, br: m.readInt32, bw: d.writeInt32 },
            country_code: { n: 3, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreBrowseContext`;
    }
  },
  I = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            packageid: { n: 2, br: m.readUint32, bw: d.writeUint32 },
            bundleid: { n: 3, br: m.readUint32, bw: d.writeUint32 },
            tagid: { n: 4, br: m.readUint32, bw: d.writeUint32 },
            creatorid: { n: 5, br: m.readUint32, bw: d.writeUint32 },
            hubcategoryid: { n: 6, br: m.readUint32, bw: d.writeUint32 },
            salepagegid: {
              n: 7,
              br: m.readFixed64String,
              bw: d.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreItemID`;
    }
  },
  L = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.ids || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            ids: { n: 1, c: I, r: !0, q: !0 },
            context: { n: 2, c: F },
            data_request: { n: 3, c: P },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetItems_Request`;
    }
  },
  R = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.store_items || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { store_items: { n: 1, c: C, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetItems_Response`;
    }
  },
  st = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.language || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            language: { n: 1, br: m.readString, bw: d.writeString },
            elanguage: { n: 2, d: -1, br: m.readInt32, bw: d.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetStoreCategories_Request`;
    }
  },
  ct = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.categories || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { categories: { n: 1, c: lt, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetStoreCategories_Response`;
    }
  },
  lt = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.categoryid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            categoryid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            type: { n: 2, br: m.readEnum, bw: d.writeEnum },
            internal_name: { n: 3, br: m.readString, bw: d.writeString },
            display_name: { n: 4, br: m.readString, bw: d.writeString },
            image_url: { n: 5, br: m.readString, bw: d.writeString },
            show_in_search: { n: 6, br: m.readBool, bw: d.writeBool },
            computed: { n: 7, br: m.readBool, bw: d.writeBool },
            edit_url: { n: 8, br: m.readString, bw: d.writeString },
            edit_sort_order: { n: 9, br: m.readUint32, bw: d.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetStoreCategories_Response_Category`;
    }
  },
  ut = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.context || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            context: { n: 1, c: F },
            excluded_content_descriptorids: {
              n: 2,
              r: !0,
              q: !0,
              br: m.readEnum,
              pbr: m.readPackedEnum,
              bw: d.writeRepeatedEnum,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetContentHubConfig_Request`;
    }
  },
  dt = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.hubconfigs || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { hubconfigs: { n: 1, c: ft, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetContentHubConfig_Response`;
    }
  },
  ft = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.hubcategoryid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [6, 7, 8, 9], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            hubcategoryid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            type: { n: 2, br: m.readString, bw: d.writeString },
            handle: { n: 3, br: m.readString, bw: d.writeString },
            display_name: { n: 4, br: m.readString, bw: d.writeString },
            url_path: { n: 5, br: m.readString, bw: d.writeString },
            replaces_tags: {
              n: 6,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            must_have_tags: {
              n: 7,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            any_one_of_tags: {
              n: 8,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            must_not_have_tags: {
              n: 9,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            hub_description: { n: 10, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetContentHubConfig_Response_ContentHubConfig`;
    }
  },
  pt = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.country_code || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            country_code: { n: 1, br: m.readString, bw: d.writeString },
            currency_code: { n: 2, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetPriceStops_Request`;
    }
  },
  mt = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.price_stops || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            price_stops: { n: 1, c: ht, r: !0, q: !0 },
            currency_code: { n: 2, br: m.readString, bw: d.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetPriceStops_Response`;
    }
  },
  ht = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.formatted_amount || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            formatted_amount: { n: 1, br: m.readString, bw: d.writeString },
            amount_in_cents: {
              n: 2,
              br: m.readInt64String,
              bw: d.writeInt64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetPriceStops_Response_PriceStop`;
    }
  },
  gt = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.context || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            context: { n: 1, c: F },
            store_page_filter: { n: 2, c: y },
            appids: { n: 3, c: I, r: !0, q: !0 },
            steamid: { n: 4, br: m.readUint64String, bw: d.writeUint64String },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetDLCForApps_Request`;
    }
  },
  _t = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.dlc_data || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            dlc_data: { n: 1, c: vt, r: !0, q: !0 },
            playtime: { n: 2, c: yt, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetDLCForApps_Response`;
    }
  },
  vt = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            parentappid: { n: 2, br: m.readUint32, bw: d.writeUint32 },
            release_date: { n: 3, br: m.readUint32, bw: d.writeUint32 },
            coming_soon: { n: 4, br: m.readBool, bw: d.writeBool },
            price: { n: 5, br: m.readInt64String, bw: d.writeInt64String },
            discount: { n: 6, br: m.readUint32, bw: d.writeUint32 },
            free: { n: 7, br: m.readBool, bw: d.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetDLCForApps_Response_DLCData`;
    }
  },
  yt = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            playtime: { n: 2, br: m.readUint32, bw: d.writeUint32 },
            last_played: { n: 3, br: m.readUint32, bw: d.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetDLCForApps_Response_PlaytimeForApp`;
    }
  },
  z = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.context || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            context: { n: 1, c: F },
            appids: {
              n: 2,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            flavor: { n: 3, br: m.readString, bw: d.writeString },
            count: { n: 4, br: m.readUint32, bw: d.writeUint32 },
            store_page_filter: { n: 5, c: y },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetDLCForAppsSolr_Request`;
    }
  },
  bt = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.dlc_lists || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { dlc_lists: { n: 1, c: xt, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetDLCForAppsSolr_Response`;
    }
  },
  xt = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.parent_appid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            parent_appid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            dlc_appids: {
              n: 2,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetDLCForAppsSolr_Response_DLCList`;
    }
  },
  B = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.packageid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            packageid: {
              n: 1,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            context: { n: 2, c: F },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetHardwareItems_Request`;
    }
  },
  St = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.packageid || c(e.M()),
        v.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            packageid: { n: 1, br: m.readUint32, bw: d.writeUint32 },
            inventory_available: { n: 3, br: m.readBool, bw: d.writeBool },
            high_pending_orders: { n: 4, br: m.readBool, bw: d.writeBool },
            account_restricted_from_purchasing: {
              n: 5,
              br: m.readBool,
              bw: d.writeBool,
            },
            requires_reservation: { n: 6, br: m.readBool, bw: d.writeBool },
            rtime_estimated_notification: {
              n: 7,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            notificaton_token: { n: 8, br: m.readString, bw: d.writeString },
            reservation_state: { n: 9, br: m.readInt32, bw: d.writeInt32 },
            expired: { n: 10, br: m.readBool, bw: d.writeBool },
            time_expires: { n: 11, br: m.readUint32, bw: d.writeUint32 },
            time_reserved: { n: 12, br: m.readUint32, bw: d.writeUint32 },
            allow_quantity_purchase: { n: 13, br: m.readBool, bw: d.writeBool },
            max_quantity_per_purchase: {
              n: 14,
              br: m.readInt32,
              bw: d.writeInt32,
            },
            allow_purchase_in_country: {
              n: 15,
              br: m.readBool,
              bw: d.writeBool,
            },
            estimated_delivery_soonest_business_days: {
              n: 17,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            estimated_delivery_latest_business_days: {
              n: 18,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            not_allowed_to_reserved_because_already_owned: {
              n: 19,
              br: m.readBool,
              bw: d.writeBool,
            },
            appid_ownership_not_allowed_to_reserve: {
              n: 20,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            account_first_date_purchase_requirement: {
              n: 21,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            position_is_waitlist: { n: 22, br: m.readBool, bw: d.writeBool },
            user_waitlist_token: { n: 23, br: m.readString, bw: d.writeString },
            queue_in_waitlist: { n: 24, br: m.readBool, bw: d.writeBool },
            queue_waitlist_token: {
              n: 25,
              br: m.readString,
              bw: d.writeString,
            },
            collection_time_active: {
              n: 26,
              br: m.readUint32,
              bw: d.writeUint32,
            },
            reservation_not_allowed: { n: 27, br: m.readBool, bw: d.writeBool },
            requires_signature: { n: 28, br: m.readBool, bw: d.writeBool },
            new_reservations_disabled: {
              n: 29,
              br: m.readBool,
              bw: d.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CHardwarePackageDetails`;
    }
  },
  Ct = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.details || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { details: { n: 1, c: St, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreBrowse_GetHardwareItems_Response`;
    }
  },
  wt = class e extends v.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.filter_failure || c(e.M()),
        v.Message.initialize(this, t, 0, -1, [21, 30], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            filter_failure: { n: 1, d: 0, br: m.readEnum, bw: d.writeEnum },
            already_owned: { n: 5, br: m.readBool, bw: d.writeBool },
            on_wishlist: { n: 6, br: m.readBool, bw: d.writeBool },
            ignored: { n: 7, br: m.readBool, bw: d.writeBool },
            ignored_creator: { n: 8, br: m.readBool, bw: d.writeBool },
            not_in_users_language: { n: 10, br: m.readBool, bw: d.writeBool },
            not_on_users_platform: { n: 11, br: m.readBool, bw: d.writeBool },
            demo_for_owned_game: { n: 12, br: m.readBool, bw: d.writeBool },
            dlc_for_unowned_game: { n: 13, br: m.readBool, bw: d.writeBool },
            nonpreferred_product_early_access: {
              n: 22,
              br: m.readBool,
              bw: d.writeBool,
            },
            nonpreferred_product_prepurchase: {
              n: 23,
              br: m.readBool,
              bw: d.writeBool,
            },
            nonpreferred_product_software: {
              n: 24,
              br: m.readBool,
              bw: d.writeBool,
            },
            nonpreferred_product_vr: { n: 25, br: m.readBool, bw: d.writeBool },
            excluded_tagids: {
              n: 21,
              r: !0,
              q: !0,
              br: m.readUint32,
              pbr: m.readPackedUint32,
              bw: d.writeRepeatedUint32,
            },
            excluded_content_descriptorids: {
              n: 30,
              r: !0,
              q: !0,
              br: m.readEnum,
              pbr: m.readPackedEnum,
              bw: d.writeRepeatedEnum,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= r(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return l(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new v.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      u(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new v.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `StoreBrowseFilterFailure`;
    }
  },
  V;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`StoreBrowse.GetItems#1`, f(L, t, n), R, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetItems = t;
  function n(e, t, n) {
    return e.SendMsg(`StoreBrowse.GetStoreCategories#1`, f(st, t, n), ct, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetStoreCategories = n;
  function r(e, t, n) {
    return e.SendMsg(`StoreBrowse.GetContentHubConfig#1`, f(ut, t, n), dt, {
      bConstMethod: !0,
      ePrivilege: 0,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetContentHubConfig = r;
  function i(e, t, n) {
    return e.SendMsg(`StoreBrowse.GetPriceStops#1`, f(pt, t, n), mt, {
      bConstMethod: !0,
      ePrivilege: 0,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetPriceStops = i;
  function a(e, t, n) {
    return e.SendMsg(`StoreBrowse.GetDLCForApps#1`, f(gt, t, n), _t, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetDLCForApps = a;
  function o(e, t, n) {
    return e.SendMsg(`StoreBrowse.GetDLCForAppsSolr#1`, f(z, t, n), bt, {
      bConstMethod: !0,
      ePrivilege: 0,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetDLCForAppsSolr = o;
  function s(e, t, n) {
    return e.SendMsg(`StoreBrowse.GetHardwareItems#1`, f(B, t, n), Ct, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetHardwareItems = s;
})((V ||= {}));
var Tt = new Set(
  `sc_schinese.schinese.tchinese.japanese.koreana.thai.arabic.indonesian.malay.bulgarian.czech.danish.german.english.spanish.latam.greek.french.italian.hungarian.dutch.norwegian.polish.portuguese.brazilian.romanian.russian.finnish.swedish.turkish.vietnamese.ukrainian`.split(
    `.`,
  ),
);
function Et(e) {
  return Tt.has(e);
}
var Dt = new Map([
    [`en`, `english`],
    [`de`, `german`],
    [`fr`, `french`],
    [`it`, `italian`],
    [`ko`, `koreana`],
    [`es-419`, `latam`],
    [`es`, `spanish`],
    [`zh`, `schinese`],
    [`zh-cn`, `schinese`],
    [`zh-tw`, `tchinese`],
    [`ru`, `russian`],
    [`ar`, `arabic`],
    [`th`, `thai`],
    [`ja`, `japanese`],
    [`pt-br`, `brazilian`],
    [`pt`, `portuguese`],
    [`pl`, `polish`],
    [`da`, `danish`],
    [`nl`, `dutch`],
    [`fi`, `finnish`],
    [`nb`, `norwegian`],
    [`no`, `norwegian`],
    [`sv`, `swedish`],
    [`hu`, `hungarian`],
    [`cs`, `czech`],
    [`ro`, `romanian`],
    [`tr`, `turkish`],
    [`bg`, `bulgarian`],
    [`el`, `greek`],
    [`uk`, `ukrainian`],
    [`vn`, `vietnamese`],
    [`vi`, `vietnamese`],
    [`id`, `indonesian`],
    [`ms`, `malay`],
  ]),
  H = new Map();
for (let [e, t] of Dt.entries()) H.set(t, e);
(H.set(`sc_schinese`, H.get(`schinese`)), H.set(`korean`, H.get(`koreana`)));
function U(e) {
  if (e !== `english`) return e === `sc_schinese` ? `schinese` : `english`;
}
function Ot(e) {
  return e === `arabic`;
}
function W(e, ...t) {
  return (
    t.length == 0 ||
      (e = e.replace(/%(?:(\d+)\$)?s/g, function (e, n) {
        if (n <= t.length && n >= 1) {
          let e = t[n - 1];
          return String(e ?? ``);
        }
        return e;
      })),
    e
  );
}
var G;
G ??= new Set();
var K = void 0;
function kt() {
  return (K ??= Promise.all(G));
}
function At(e) {
  ((G ??= new Set()), G.add(e), (K = Promise.all(G)));
}
var jt = {
  5: `_Guide`,
  10: `_Hardware`,
  4: `_DLC`,
  11: `_Music`,
  8: `_Series`,
  1: `_Demo`,
};
function Mt(e, t, n) {
  switch (t) {
    case 6:
      return e + `_Software`;
    case 7:
      return e + `_Video`;
  }
  let r = jt[t];
  return r && n(e + r) ? e + r : e;
}
function Nt(e) {
  let t = new Map();
  async function r() {
    await n();
    let r = q(),
      i = new Set([]);
    for (let e of r.languages) {
      i.add(e.strLanguage);
      let t = U(e.strLanguage);
      t && i.add(t);
    }
    return Promise.all(
      Array.from(i).map((n) =>
        e(n).then((e) => {
          if (!e) {
            console.error(`Project loc failed to load language ${n}, got ${e}`);
            return;
          }
          let r = new Map();
          for (let [t, n] of Object.entries(e)) r.set(`#` + t, n);
          t.set(n, r);
        }),
      ),
    );
  }
  let i = r(),
    a = !1,
    o = !1;
  (i
    .then(() => (a = !0))
    .catch((e) => {
      (console.error(`LoadStrings error`, e), (o = !0));
    }),
    At(i));
  function s(e, n) {
    let [r, ...c] = n,
      l =
        t.get(r.strLanguage)?.get(e) ??
        t.get(U(r.strLanguage) ?? `english`)?.get(e);
    if (l !== void 0) return l;
    if (c.length === 0) {
      if (o)
        return (
          console.warn(
            `Couldn't find localization key ${e} after erroring loading strings`,
          ),
          e
        );
      if (!a) throw i;
      return (
        te().ReportError(Error(`Couldn't find localization key ${e}`), {
          bIncludeMessageInIdentifier: !0,
        }),
        console.warn(`Couldn't find localization key ${e}`),
        e
      );
    }
    return s(e, c);
  }
  function c(e, ...t) {
    let n = q().languages;
    return W(s(e, n), ...t);
  }
  function l(e) {
    let n = q().languages,
      r = [...n.map((e) => e.strLanguage), U(n[0].strLanguage)];
    for (let n of r) {
      if (!n) continue;
      let r = t.get(n);
      if (r && r.has(e)) return !0;
    }
    return !1;
  }
  return {
    Localize(e, ...t) {
      return c(e, ...t);
    },
    LocalizeReact(e, ...t) {
      let n = this.Localize(e);
      if (n === e) return n;
      let r = [],
        i = /(.*?)%(\d+)\$s/g,
        a = 0,
        o;
      for (; (o = i.exec(n));) {
        ((a += o[0].length), r.push(o[1]));
        let e = parseInt(o[2]);
        e >= 1 && e <= t.length && r.push(t[e - 1]);
      }
      return (r.push(n.slice(a)), _.createElement(_.Fragment, null, ...r));
    },
    LocalizePlural(e, t, ...n) {
      return c(t === 1 || t === `1` ? e : e + `_Plural`, t, ...n);
    },
    GetAppTypeLocKey(e, t) {
      return Mt(e, t, l);
    },
    GetAppTypePluralLocKey(e, t) {
      switch (t) {
        case 6:
          return e + `_Software`;
        case 7:
          return e + `_Video`;
        default:
          return e;
      }
    },
    LocalizeInSpecificLang(e, t, ...n) {
      return W(s(t, [e]), ...n);
    },
    Ready() {
      return i;
    },
    IsReady() {
      return a;
    },
    HasKey: l,
  };
}
function q() {
  if (!Et(s.LANGUAGE)) throw `unknown language ${s.LANGUAGE}`;
  return {
    languages: [
      { strLanguage: s.LANGUAGE, strISOCode: H.get(s.LANGUAGE), eSource: 5 },
    ],
  };
}
if (!_.useState)
  throw Error(`mobx-react-lite requires React with Hooks support`);
if (!o)
  throw Error(
    `mobx-react-lite@3 requires mobx at least version 6 to be available`,
  );
var Pt = p(ie());
function Ft(e) {
  e();
}
function It(e) {
  ((e ||= Ft), ne({ reactionScheduler: e }));
}
function Lt(e) {
  return re(e);
}
var Rt = !1;
function J() {
  return Rt;
}
var zt = 1e4,
  Bt = 1e4,
  Vt = (function () {
    function e(e) {
      var t = this;
      (Object.defineProperty(this, "finalize", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: e,
      }),
        Object.defineProperty(this, "registrations", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: new Map(),
        }),
        Object.defineProperty(this, "sweepTimeout", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "sweep", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: function (e) {
            (e === void 0 && (e = zt),
              clearTimeout(t.sweepTimeout),
              (t.sweepTimeout = void 0));
            var n = Date.now();
            (t.registrations.forEach(function (r, i) {
              n - r.registeredAt >= e &&
                (t.finalize(r.value), t.registrations.delete(i));
            }),
              t.registrations.size > 0 && t.scheduleSweep());
          },
        }),
        Object.defineProperty(this, "finalizeAllImmediately", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: function () {
            t.sweep(0);
          },
        }));
    }
    return (
      Object.defineProperty(e.prototype, "register", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e, t, n) {
          (this.registrations.set(n, { value: t, registeredAt: Date.now() }),
            this.scheduleSweep());
        },
      }),
      Object.defineProperty(e.prototype, "unregister", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e) {
          this.registrations.delete(e);
        },
      }),
      Object.defineProperty(e.prototype, "scheduleSweep", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          this.sweepTimeout === void 0 &&
            (this.sweepTimeout = setTimeout(this.sweep, Bt));
        },
      }),
      e
    );
  })(),
  Y = new (typeof FinalizationRegistry < `u` ? FinalizationRegistry : Vt)(
    function (e) {
      var t;
      ((t = e.reaction) == null || t.dispose(), (e.reaction = null));
    },
  ),
  Ht = h((t) => {
    var n = e();
    function r(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var i = typeof Object.is == `function` ? Object.is : r,
      a = n.useState,
      o = n.useEffect,
      s = n.useLayoutEffect,
      c = n.useDebugValue;
    function l(e, t) {
      var n = t(),
        r = a({ inst: { value: n, getSnapshot: t } }),
        i = r[0].inst,
        l = r[1];
      return (
        s(
          function () {
            ((i.value = n), (i.getSnapshot = t), u(i) && l({ inst: i }));
          },
          [e, n, t],
        ),
        o(
          function () {
            return (
              u(i) && l({ inst: i }),
              e(function () {
                u(i) && l({ inst: i });
              })
            );
          },
          [e],
        ),
        c(n),
        n
      );
    }
    function u(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !i(e, n);
      } catch {
        return !0;
      }
    }
    function d(e, t) {
      return t();
    }
    var f =
      typeof window > `u` ||
      window.document === void 0 ||
      window.document.createElement === void 0
        ? d
        : l;
    t.useSyncExternalStore =
      n.useSyncExternalStore === void 0 ? f : n.useSyncExternalStore;
  }),
  X = h((e, t) => {
    t.exports = Ht();
  }),
  Ut = X(),
  Wt = function () {};
function Z(e) {
  e.reaction = new ee(`observer${e.name}`, function () {
    var t;
    ((e.stateVersion = Symbol()), (t = e.onStoreChange) == null || t.call(e));
  });
}
function Q(e, t) {
  if ((t === void 0 && (t = `observed`), J())) return e();
  var n = _.useRef(null);
  if (!n.current) {
    var r = {
      reaction: null,
      onStoreChange: null,
      stateVersion: Symbol(),
      name: t,
      subscribe: function (e) {
        return (
          Y.unregister(r),
          (r.onStoreChange = e),
          r.reaction || (Z(r), (r.stateVersion = Symbol())),
          function () {
            var e;
            ((r.onStoreChange = null),
              (e = r.reaction) == null || e.dispose(),
              (r.reaction = null));
          }
        );
      },
      getSnapshot: function () {
        return r.stateVersion;
      },
    };
    n.current = r;
  }
  var i = n.current;
  (i.reaction || (Z(i), Y.register(n, i, i)),
    _.useDebugValue(i.reaction, Lt),
    (0, Ut.useSyncExternalStore)(i.subscribe, i.getSnapshot, Wt));
  var a, o;
  if (
    (i.reaction.track(function () {
      try {
        a = e();
      } catch (e) {
        o = e;
      }
    }),
    o)
  )
    throw o;
  return a;
}
var Gt = typeof Symbol == `function` && Symbol.for,
  Kt = Gt
    ? Symbol.for(`react.forward_ref`)
    : typeof _.forwardRef == `function` &&
      (0, _.forwardRef)(function (e) {
        return null;
      }).$$typeof,
  $ = Gt
    ? Symbol.for(`react.memo`)
    : typeof _.memo == `function` &&
      (0, _.memo)(function (e) {
        return null;
      }).$$typeof;
function qt(e, t) {
  if ($ && e.$$typeof === $)
    throw Error(
      "[mobx-react-lite] You are trying to use `observer` on a function component wrapped in either another `observer` or `React.memo`. The observer already applies 'React.memo' for you.",
    );
  if (J()) return e;
  var n = t?.forwardRef ?? !1,
    r = e,
    i = e.displayName || e.name;
  if (
    Kt &&
    e.$$typeof === Kt &&
    ((n = !0), (r = e.render), typeof r != `function`)
  )
    throw Error(
      "[mobx-react-lite] `render` property of ForwardRef was not a function",
    );
  var a = function (e, t) {
    return Q(function () {
      return r(e, t);
    }, i);
  };
  return (
    (a.displayName = e.displayName),
    Object.defineProperty(a, "name", {
      value: e.name,
      writable: !0,
      configurable: !0,
    }),
    e.contextTypes && (a.contextTypes = e.contextTypes),
    n && (a = (0, _.forwardRef)(a)),
    (a = (0, _.memo)(a)),
    Yt(e, a),
    a
  );
}
var Jt = { $$typeof: !0, render: !0, compare: !0, type: !0, displayName: !0 };
function Yt(e, t) {
  Object.keys(e).forEach(function (n) {
    Jt[n] || Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(e, n));
  });
}
(It(Pt.unstable_batchedUpdates), Y.finalizeAllImmediately);
function Xt(e, t) {
  return (t === void 0 && (t = `observed`), Q(e, t));
}
export {
  b as C,
  S,
  V as _,
  J as a,
  y as b,
  kt as c,
  B as d,
  L as f,
  P as g,
  F as h,
  Y as i,
  Ot as l,
  de as m,
  qt as n,
  Nt as o,
  R as p,
  X as r,
  q as s,
  Xt as t,
  z as u,
  C as v,
  x,
  I as y,
};
