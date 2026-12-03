/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  At as e,
  Gt as t,
  Jt as n,
  Kt as r,
  Qt as i,
  Wt as a,
  Xt as o,
  Yt as s,
  Zt as c,
  bt as l,
  cn as u,
  nn as d,
  qt as f,
  tn as p,
  vt as m,
  yt as h,
} from "./chunk~de7f2df91c.js";
import {
  B as g,
  F as _,
  I as v,
  L as ee,
  M as y,
  N as te,
  P as ne,
  R as b,
  z as x,
} from "./chunk~44f252525d.js";
import { n as re } from "./chunk~f8b6a4beb3.js";
import { i as S } from "./chunk~8fb30ea08b.js";
import { t as C } from "./chunk~ede3e357a2.js";
import { t as ie } from "./chunk~4406a7b793.js";
function w(e, t) {
  return e.split(t);
}
var T = u(i(), 1),
  E = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.released_only || a(e.M()),
        T.Message.initialize(
          this,
          t,
          0,
          -1,
          [4, 10, 11, 15, 16, 45, 46, 48],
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
            released_only: { n: 1, br: f.readBool, bw: c.writeBool },
            coming_soon_only: { n: 2, br: f.readBool, bw: c.writeBool },
            type_filters: { n: 3, c: ae },
            exclude_from: {
              n: 4,
              r: !0,
              q: !0,
              br: f.readEnum,
              pbr: f.readPackedEnum,
              bw: c.writeRepeatedEnum,
            },
            predefined_filter: { n: 5, c: oe },
            tagids_must_match: { n: 10, c: se, r: !0, q: !0 },
            tagids_exclude: {
              n: 11,
              r: !0,
              q: !0,
              br: f.readInt32,
              pbr: f.readPackedInt32,
              bw: c.writeRepeatedInt32,
            },
            price_filters: { n: 12, c: ce },
            release_date_filter: { n: 13, c: le },
            discounted_dates_filter: { n: 17, c: ue },
            compatibility_filter: { n: 18, c: de },
            review_score_filter: { n: 19, c: fe },
            discount_ends_within_hours: {
              n: 20,
              br: f.readUint32,
              bw: c.writeUint32,
            },
            content_descriptors_must_match: {
              n: 15,
              r: !0,
              q: !0,
              br: f.readEnum,
              pbr: f.readPackedEnum,
              bw: c.writeRepeatedEnum,
            },
            content_descriptors_excluded: {
              n: 16,
              r: !0,
              q: !0,
              br: f.readEnum,
              pbr: f.readPackedEnum,
              bw: c.writeRepeatedEnum,
            },
            regional_top_n_sellers: {
              n: 40,
              br: f.readInt32,
              bw: c.writeInt32,
            },
            global_top_n_sellers: { n: 41, br: f.readInt32, bw: c.writeInt32 },
            regional_long_term_top_n_sellers: {
              n: 42,
              br: f.readInt32,
              bw: c.writeInt32,
            },
            global_long_term_top_n_sellers: {
              n: 43,
              br: f.readInt32,
              bw: c.writeInt32,
            },
            store_page_filter: { n: 44, c: g },
            parent_appids: {
              n: 45,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: c.writeRepeatedUint32,
            },
            creator_clan_account_ids_exclude: {
              n: 46,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: c.writeRepeatedUint32,
            },
            platform_filter: { n: 47, c: pe },
            mod_for_engine_appids: {
              n: 48,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: c.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQueryFilters`;
    }
  },
  ae = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.include_apps || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            include_apps: { n: 1, br: f.readBool, bw: c.writeBool },
            include_packages: { n: 2, br: f.readBool, bw: c.writeBool },
            include_bundles: { n: 3, br: f.readBool, bw: c.writeBool },
            include_games: { n: 10, br: f.readBool, bw: c.writeBool },
            include_demos: { n: 11, br: f.readBool, bw: c.writeBool },
            include_mods: { n: 12, br: f.readBool, bw: c.writeBool },
            include_dlc: { n: 13, br: f.readBool, bw: c.writeBool },
            include_software: { n: 14, br: f.readBool, bw: c.writeBool },
            include_video: { n: 15, br: f.readBool, bw: c.writeBool },
            include_hardware: { n: 16, br: f.readBool, bw: c.writeBool },
            include_series: { n: 17, br: f.readBool, bw: c.writeBool },
            include_music: { n: 18, br: f.readBool, bw: c.writeBool },
            dlc_for_appid: { n: 19, br: f.readUint32, bw: c.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQueryFilters_TypeFilters`;
    }
  },
  oe = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.filter_type || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            filter_type: { n: 1, br: f.readEnum, bw: c.writeEnum },
            language_preferences: {
              n: 2,
              r: !0,
              q: !0,
              br: f.readInt32,
              pbr: f.readPackedInt32,
              bw: c.writeRepeatedInt32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQueryFilters_PredefinedFilter`;
    }
  },
  se = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.tagids || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            tagids: {
              n: 1,
              r: !0,
              q: !0,
              br: f.readInt32,
              pbr: f.readPackedInt32,
              bw: c.writeRepeatedInt32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQueryFilters_TagFilter`;
    }
  },
  ce = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.only_free_items || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            only_free_items: { n: 1, br: f.readBool, bw: c.writeBool },
            exclude_free_items: { n: 2, br: f.readBool, bw: c.writeBool },
            min_discount_percent: { n: 3, br: f.readInt32, bw: c.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQueryFilters_PriceFilters`;
    }
  },
  le = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.release_date_type || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            release_date_type: { n: 1, br: f.readEnum, bw: c.writeEnum },
            start_date: { n: 2, br: f.readInt32, bw: c.writeInt32 },
            end_date: { n: 3, br: f.readInt32, bw: c.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQueryFilters_ReleaseDateFilter`;
    }
  },
  ue = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.start_date || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            start_date: { n: 1, br: f.readUint32, bw: c.writeUint32 },
            end_date: { n: 2, br: f.readUint32, bw: c.writeUint32 },
            allow_partial_overlap: { n: 3, br: f.readBool, bw: c.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQueryFilters_DiscountedDatesFilter`;
    }
  },
  de = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.device || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            device: { n: 1, br: f.readEnum, bw: c.writeEnum },
            categories: {
              n: 2,
              r: !0,
              q: !0,
              br: f.readEnum,
              pbr: f.readPackedEnum,
              bw: c.writeRepeatedEnum,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQueryFilters_CompatibilityFilter`;
    }
  },
  fe = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.min_score || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            min_score: { n: 1, br: f.readEnum, bw: c.writeEnum },
            allow_unreviewed: { n: 2, br: f.readBool, bw: c.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQueryFilters_ReviewScoreFilter`;
    }
  },
  pe = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.include_windows || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            include_windows: { n: 1, br: f.readBool, bw: c.writeBool },
            include_mac: { n: 2, br: f.readBool, bw: c.writeBool },
            include_linux: { n: 3, br: f.readBool, bw: c.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQueryFilters_PlatformFilter`;
    }
  },
  me = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.start || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            start: { n: 1, d: 0, br: f.readInt32, bw: c.writeInt32 },
            count: { n: 2, d: 10, br: f.readInt32, bw: c.writeInt32 },
            sort: { n: 10, d: 0, br: f.readEnum, bw: c.writeEnum },
            filters: { n: 20, c: E },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQueryParams`;
    }
  },
  he = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.id || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            id: { n: 1, c: x },
            score: { n: 2, br: f.readDouble, bw: c.writeDouble },
            spellcheck_generated_result: {
              n: 3,
              br: f.readBool,
              bw: c.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQueryPerResultMetadata`;
    }
  },
  D = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.total_matching_records || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [4, 5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            total_matching_records: { n: 1, br: f.readInt32, bw: c.writeInt32 },
            start: { n: 2, br: f.readInt32, bw: c.writeInt32 },
            count: { n: 3, br: f.readInt32, bw: c.writeInt32 },
            per_result_metadata: { n: 4, c: he, r: !0, q: !0 },
            spellcheck_suggestions: {
              n: 5,
              r: !0,
              q: !0,
              br: f.readString,
              bw: c.writeRepeatedString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQueryResultMetadata`;
    }
  },
  ge = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.query_name || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            query_name: { n: 1, br: f.readString, bw: c.writeString },
            query: { n: 2, c: me },
            context: { n: 3, c: _ },
            data_request: { n: 4, c: v },
            override_country_code: {
              n: 5,
              br: f.readString,
              bw: c.writeString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_Query_Request`;
    }
  },
  _e = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.metadata || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [2, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            metadata: { n: 1, c: D },
            ids: { n: 2, c: x, r: !0, q: !0 },
            store_items: { n: 3, c: b, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_Query_Response`;
    }
  },
  ve = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.query_name || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            query_name: { n: 1, br: f.readString, bw: c.writeString },
            context: { n: 2, c: _ },
            search_term: { n: 3, br: f.readString, bw: c.writeString },
            max_results: { n: 4, br: f.readUint32, bw: c.writeUint32 },
            filters: { n: 5, c: E },
            data_request: { n: 6, c: v },
            use_spellcheck: { n: 7, br: f.readBool, bw: c.writeBool },
            search_tags: { n: 8, br: f.readBool, bw: c.writeBool },
            search_creators: { n: 9, br: f.readBool, bw: c.writeBool },
            use_name_match_scoring: { n: 11, br: f.readBool, bw: c.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_SearchSuggestions_Request`;
    }
  },
  ye = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.metadata || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [2, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            metadata: { n: 1, c: D },
            ids: { n: 2, c: x, r: !0, q: !0 },
            store_items: { n: 3, c: b, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_SearchSuggestions_Response`;
    }
  },
  be = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.query_name || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            query_name: { n: 1, br: f.readString, bw: c.writeString },
            context: { n: 2, c: _ },
            data_request: { n: 3, c: v },
            item_id: { n: 4, c: x },
            count: { n: 5, d: 20, br: f.readInt32, bw: c.writeInt32 },
            filters: { n: 6, c: E },
            options: { n: 7, c: xe },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_MoreLikeThis_Request`;
    }
  },
  xe = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.tag_weight || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            tag_weight: { n: 1, d: 90, br: f.readFloat, bw: c.writeFloat },
            exclude_featured_creator_homes: {
              n: 2,
              br: f.readBool,
              bw: c.writeBool,
            },
            apply_user_preferences: { n: 3, br: f.readBool, bw: c.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_MoreLikeThis_Request_MoreLikeThisOptions`;
    }
  },
  Se = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.metadata || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [2, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            metadata: { n: 1, c: D },
            ids: { n: 2, c: x, r: !0, q: !0 },
            store_items: { n: 3, c: b, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_MoreLikeThis_Response`;
    }
  },
  Ce = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.filters || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [6, 7], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            filters: { n: 2, c: g },
            sections: { n: 6, c: we, r: !0, q: !0 },
            context: { n: 5, c: _ },
            recommended_tags: { n: 7, c: Te, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_GetItemsByUserRecommendedTags_Request`;
    }
  },
  we = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sort || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            sort: { n: 1, d: 0, br: f.readEnum, bw: c.writeEnum },
            min_items: { n: 2, br: f.readUint32, bw: c.writeUint32 },
            randomize: { n: 3, br: f.readBool, bw: c.writeBool },
            include_packages: { n: 4, d: !1, br: f.readBool, bw: c.writeBool },
            include_bundles: { n: 5, d: !1, br: f.readBool, bw: c.writeBool },
            include_dlc: { n: 6, br: f.readBool, bw: c.writeBool },
            min_discount_percent: { n: 7, br: f.readInt32, bw: c.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_GetItemsByUserRecommendedTags_Request_Section`;
    }
  },
  Te = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.tagid || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            tagid: { n: 1, br: f.readUint32, bw: c.writeUint32 },
            name: { n: 2, br: f.readString, bw: c.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_GetItemsByUserRecommendedTags_Request_RecommendedTag`;
    }
  },
  Ee = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sections || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { sections: { n: 1, c: De, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_GetItemsByUserRecommendedTags_Response`;
    }
  },
  De = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.tagid || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            tagid: { n: 1, br: f.readUint32, bw: c.writeUint32 },
            store_item_ids: { n: 2, c: x, r: !0, q: !0 },
            tag_name: { n: 3, br: f.readString, bw: c.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_GetItemsByUserRecommendedTags_Response_Section`;
    }
  },
  Oe = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sort || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            sort: { n: 1, d: 0, br: f.readEnum, bw: c.writeEnum },
            max_items: { n: 2, br: f.readUint32, bw: c.writeUint32 },
            randomize: { n: 3, br: f.readBool, bw: c.writeBool },
            include_packages: { n: 4, d: !1, br: f.readBool, bw: c.writeBool },
            include_bundles: { n: 5, d: !1, br: f.readBool, bw: c.writeBool },
            filters: { n: 6, c: g },
            context: { n: 7, c: _ },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_GetItemByUserCombinedTagsPriority_Request`;
    }
  },
  ke = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.tagid || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [1, 2, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            tagid: {
              n: 1,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: c.writeRepeatedUint32,
            },
            store_item_ids: { n: 2, c: x, r: !0, q: !0 },
            tag_name: {
              n: 3,
              r: !0,
              q: !0,
              br: f.readString,
              bw: c.writeRepeatedString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_GetItemByUserCombinedTagsPriority_Response`;
    }
  },
  Ae = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.context || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            context: { n: 1, c: _ },
            flavor: { n: 2, br: f.readEnum, bw: c.writeEnum },
            store_page_filter: { n: 3, c: g },
            excluded_content_descriptors: {
              n: 4,
              r: !0,
              q: !0,
              br: f.readEnum,
              pbr: f.readPackedEnum,
              bw: c.writeRepeatedEnum,
            },
            start: { n: 5, d: 0, br: f.readInt32, bw: c.writeInt32 },
            count: { n: 6, d: 50, br: f.readInt32, bw: c.writeInt32 },
            prioritize_discounts: { n: 7, br: f.readBool, bw: c.writeBool },
            allow_demos: { n: 8, br: f.readBool, bw: c.writeBool },
            request_facet_counts: { n: 9, br: f.readBool, bw: c.writeBool },
            search_term: { n: 10, br: f.readString, bw: c.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_GetSaleBrowserItems_Request`;
    }
  },
  je = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.ids || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [1, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            ids: { n: 1, c: x, r: !0, q: !0 },
            total_matching: { n: 2, br: f.readInt32, bw: c.writeInt32 },
            more_results_remaining: { n: 3, br: f.readBool, bw: c.writeBool },
            facet_fields: { n: 4, c: Ne, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_GetSaleBrowserItems_Response`;
    }
  },
  Me = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.value || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            value: { n: 1, br: f.readString, bw: c.writeString },
            count: { n: 2, br: f.readUint32, bw: c.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_GetSaleBrowserItems_Response_FacetValue`;
    }
  },
  Ne = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.field || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            field: { n: 1, br: f.readString, bw: c.writeString },
            values: { n: 2, c: Me, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreQuery_GetSaleBrowserItems_Response_FacetField`;
    }
  },
  Pe;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`StoreQuery.Query#1`, l(ge, t, n), _e, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.Query = t;
  function n(e, t, n) {
    return e.SendMsg(`StoreQuery.SearchSuggestions#1`, l(ve, t, n), ye, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.SearchSuggestions = n;
  function r(e, t, n) {
    return e.SendMsg(`StoreQuery.MoreLikeThis#1`, l(be, t, n), Se, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.MoreLikeThis = r;
  function i(e, t, n) {
    return e.SendMsg(
      `StoreQuery.GetItemsByUserRecommendedTags#1`,
      l(Ce, t, n),
      Ee,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`all`] },
    );
  }
  e.GetItemsByUserRecommendedTags = i;
  function a(e, t, n) {
    return e.SendMsg(
      `StoreQuery.GetItemByUserCombinedTagsPriority#1`,
      l(Oe, t, n),
      ke,
      { bConstMethod: !0, ePrivilege: 1 },
    );
  }
  e.GetItemByUserCombinedTagsPriority = a;
  function o(e, t, n) {
    return e.SendMsg(`StoreQuery.GetSaleBrowserItems#1`, l(Ae, t, n), je, {
      bConstMethod: !0,
      ePrivilege: 0,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetSaleBrowserItems = o;
})((Pe ||= {}));
function O(e) {
  if (e.bIncludeUnpublished) return `partner-unpublished`;
  if (e.bUsePartnerAPI) return `partner`;
}
function Fe(e, t) {
  t.Body().set_context(Ie(e));
}
function Ie(e) {
  let t = new _();
  return (
    e.bUsePartnerAPI || t.set_country_code(e.country),
    t.set_language(e.language),
    t
  );
}
function Le(e, t) {
  e.Body().set_data_request(v.fromObject(t));
}
var k = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.getitems_request || a(e.M()),
        T.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            getitems_request: { n: 1, c: y },
            include_unpublished: { n: 2, br: f.readBool, bw: c.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerStoreBrowse_GetItems_Request`;
    }
  },
  A = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.ids || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { ids: { n: 1, c: x, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerStoreBrowse_GetCountryRestrictions_Request`;
    }
  },
  Re = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.results || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            results: { n: 1, c: ze, r: !0, q: !0 },
            no_info: { n: 2, c: x, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerStoreBrowse_GetCountryRestrictions_Response`;
    }
  },
  ze = class e extends T.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.id || a(e.M()),
        T.Message.initialize(this, t, 0, -1, [3, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            id: { n: 1, c: x },
            no_restrictions: { n: 2, br: f.readBool, bw: c.writeBool },
            allowed_countries: {
              n: 3,
              r: !0,
              q: !0,
              br: f.readString,
              bw: c.writeRepeatedString,
            },
            restricted_countries: {
              n: 4,
              r: !0,
              q: !0,
              br: f.readString,
              bw: c.writeRepeatedString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return o(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new T.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      s(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new T.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerStoreBrowse_GetCountryRestrictions_Response_CCountryRestrictions`;
    }
  },
  j;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`PartnerStoreBrowse.GetItems#1`, l(k, t, n), te, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`, `community`, `store`, `support`, `help`],
    });
  }
  e.GetItems = t;
  function n(e, t, n) {
    return e.SendMsg(
      `PartnerStoreBrowse.GetCountryRestrictions#1`,
      l(A, t, n),
      Re,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetCountryRestrictions = n;
})((j ||= {}));
function M(e) {
  return `appid` in e
    ? `app_${e.appid}`
    : `packageid` in e
      ? `package_${e.packageid}`
      : `bundleid` in e
        ? `bundle_${e.bundleid}`
        : `tagid` in e
          ? `tag_${e.tagid}`
          : `creatorid` in e
            ? `creator_${e.creatorid}`
            : `hubcategoryid` in e
              ? `hubcategory_${e.hubcategoryid}`
              : `salepagegid` in e
                ? `salepage_${e.salepagegid}`
                : (d(e, `Unknown store item id type`), ``);
}
function Be(e, t) {
  switch (e) {
    case 0:
      return `app_${t}`;
    case 1:
      return `package_${t}`;
    case 2:
      return `bundle_${t}`;
    case 4:
      return `tag_${t}`;
    case 5:
      return `creator_${t}`;
    case 6:
      return `hubcategory_${t}`;
    case 7:
      return `salepage_${t}`;
    case 3:
    case -1:
      return ``;
    default:
      return (d(e, `Unknown EStoreItemType ${e} ${ne(e)} `), ``);
  }
}
var N = /^(app|package|bundle|mtx|tag|creator|hubcategory|salepage)_(\d*)$/;
function Ve(e) {
  let t = e.match(N);
  if (t)
    switch (t[1]) {
      case `app`:
        return { appid: parseInt(t[2]) };
      case `package`:
        return { packageid: parseInt(t[2]) };
      case `bundle`:
        return { bundleid: parseInt(t[2]) };
      case `tag`:
        return { tagid: parseInt(t[2]) };
      case `creator`:
        return { creatorid: parseInt(t[2]) };
      case `hubcategory`:
        return { hubcategoryid: parseInt(t[2]) };
      case `salepage`:
        return { salepagegid: t[2] };
    }
  p(!1, `Failed to parse StoreItemID ${e}`);
}
function He(e) {
  let t = e.match(N);
  if (t)
    switch (t[1]) {
      case `app`:
        return { item_type: 0, id: parseInt(t[2]) };
      case `package`:
        return { item_type: 1, id: parseInt(t[2]) };
      case `bundle`:
        return { item_type: 2, id: parseInt(t[2]) };
      case `tag`:
        return { item_type: 4, id: parseInt(t[2]) };
      case `creator`:
        return { item_type: 5, id: parseInt(t[2]) };
      case `hubcategory`:
        return { item_type: 6, id: parseInt(t[2]) };
      case `salepage`:
        return { item_type: 7, id: 0, gid: t[2] };
    }
  return { item_type: -1, id: t ? parseInt(t[2]) : 0 };
}
function Ue(e) {
  if (e) {
    if (`appid` in e) return { item_type: 0, id: e.appid };
    if (`packageid` in e) return { item_type: 1, id: e.packageid };
    if (`bundleid` in e) return { item_type: 2, id: e.bundleid };
    if (`tagid` in e) return { item_type: 4, id: e.tagid };
    if (`creatorid` in e) return { item_type: 5, id: e.creatorid };
    if (`hubcategoryid` in e) return { item_type: 6, id: e.hubcategoryid };
    if (`salepagegid` in e) return { item_type: 7, id: 0, gid: e.salepagegid };
    d(e, `Unknown store item id type`);
  }
  return { item_type: -1, id: 0 };
}
function P(e) {
  let t = e.item_type ?? -1,
    n = e.id || 0;
  switch (t) {
    case 0:
      return { appid: n };
    case 1:
      return { packageid: n };
    case 2:
      return { bundleid: n };
    case 4:
      return { tagid: n };
    case 5:
      return { creatorid: n };
    case 6:
      return { hubcategoryid: n };
    case 7:
      return e.gid ? { salepagegid: e.gid } : void 0;
    case 3:
    case -1:
      return;
    default:
      d(t, `Unknown EStoreItemType ${t} ${ne(t)} `);
      return;
  }
}
var We = u(ie(), 1);
function Ge(e, t, n, r, i = !1) {
  p(
    !t.bIncludeUnpublished || !!t.bUsePartnerAPI,
    `bIncludeUnpublished requires bUsePartnerAPI`,
  );
  let a = new We.default(
    async (n) => {
      let a = new Set(),
        o = new Map(),
        s = new Set();
      s.add(`default_info`);
      let c = {};
      if (
        (n.forEach((e) => {
          let [t, n = `default_info`] = w(e, `|`);
          (a.add(t),
            s.has(n) ||
              (n == `top_tags`
                ? (c.include_tag_count = 20)
                : n != `default_info` && (c[n] = !0),
              s.add(n)));
          let r = o.get(t);
          (r || ((r = new Set()), o.set(t, r)), r.add(n));
        }),
        c.include_included_items)
      ) {
        let { include_included_items: e, ...t } = c;
        c.included_item_data_request = t;
      }
      let l = h.Init(y);
      (Fe(t, l), Le(l, c));
      let u = [];
      a.forEach((e) => {
        let t = Ve(e);
        t && (l.Body().add_ids(x.fromObject(t)), u.push(e));
      });
      let d;
      if (t.bUsePartnerAPI) {
        let n = h.Init(k);
        (n.Body().set_getitems_request(l.Body()),
          n.Body().set_include_unpublished(!!t.bIncludeUnpublished),
          (d = await j.GetItems(e, n)));
      } else d = await ee.GetItems(e, l);
      if (i && !d.BSuccess())
        throw `Error loading store items: ${d.GetErrorMessage()}`;
      let f = new Map();
      (d
        .Body()
        .store_items()
        .forEach((e, t) => {
          let n = e.item_type(),
            r = n === void 0 ? u[t] : Be(n, e.gid() ?? e.id());
          r && f.set(r, e);
        }),
        r && Ke(f, s, o, c.included_item_data_request, r));
      let p = new Map();
      return n.map((e) => {
        let [t] = w(e, `|`),
          n = f.get(t);
        if (!n) return { ...He(t), success: 2 };
        let r = p.get(t);
        return (r || ((r = n.toObject()), p.set(t, r)), r);
      });
    },
    { maxBatchSize: 500, cache: !1, ...n },
  );
  return ((a.cacheScope = O(t)), a);
}
function Ke(e, t, n, r, i) {
  e.forEach((e, a) => {
    let o = n.get(a);
    if ((p(o, `Missing request data for ${a}`), !o)) return;
    let s = !1,
      c = {};
    if (
      (t.forEach((e) => {
        o.has(e) ||
          ((s = !0),
          e == `top_tags`
            ? (c.include_tag_count = 20)
            : e && e != `default_info` && (c[e] = !0));
      }),
      c.include_included_items)
    ) {
      let { include_included_items: e, ...t } = c;
      c.included_item_data_request = t;
    }
    s && i(e, c);
    let l = e.included_items(!1);
    if (o.has(`include_included_items`) && r && l)
      for (let e of [
        ...l.included_apps(),
        ...l.included_packages(),
        ...l.included_bundles(),
        ...l.included_creators(),
      ])
        i(e, r);
  });
}
function qe(e) {
  let t = $();
  return C(W(t, e));
}
function Je(e) {
  return F(e, W);
}
function Ye(e) {
  return F(e, L, `include_assets`);
}
function F(e, t, n) {
  let r = $(),
    i = S(),
    a = e && `packageid` in e && !!e.packageid,
    o;
  if (a) {
    let t = i.getQueryData(q(e, `default_info`, r.cacheScope));
    t &&
      t.included_appids?.length == 1 &&
      (o = { appid: t.included_appids[0] });
  }
  let { data: s } = C({ ...Xe(r, e, n), enabled: a && !o });
  return (s && s.length == 1 && (o = { appid: s[0] }), C(t(r, a && o ? o : e)));
}
function Xe(e, t, n) {
  let r = t && `appid` in t && !!t.appid;
  return {
    queryKey: q(t, `include_included_items`, e.cacheScope),
    queryFn: async () => (
      n && X(e, t, n).catch(() => {}),
      (await X(e, t, `include_included_items`)).included_appids ?? []
    ),
    initialData: r ? [t.appid] : void 0,
    enabled: !r,
  };
}
function Ze(e, t, n, r) {
  e.setQueryData(q(t, `include_included_items`, r), n.included_appids ?? []);
}
function Qe(e) {
  let t = $();
  return C(I(t, e));
}
function $e(e) {
  let t = $();
  return C(G(t, e));
}
function et(e) {
  let t = $();
  return C(K(t, e));
}
function tt(e) {
  let t = $();
  return C(e && `bundleid` in e ? G(t, e) : Pt(t, e));
}
function nt(e, t = !1) {
  let n = $();
  return C(t ? yt(n, e) : L(n, e));
}
function rt(e) {
  let t = $();
  return C(R(t, e));
}
function it(e) {
  let t = $();
  return C(ht(t, e));
}
function at(e) {
  let t = $();
  return C(_t(t, e));
}
function ot(e) {
  let t = $();
  return C(xt(t, e));
}
function st(e) {
  let t = $();
  return C(Ct(t, e));
}
function ct(e) {
  let t = $();
  return C(z(t, e));
}
function lt(e) {
  let t = $();
  return C(Et(t, e));
}
function ut(e) {
  let t = $();
  return C(B(t, e));
}
function I(e, t) {
  return H(e, t, `include_basic_info`, `basic_info`);
}
function dt(e, t, n, r) {
  U(e, t, n, `include_basic_info`, `basic_info`, r);
}
function ft(e, t, n, r) {
  U(e, t, n, `include_full_description`, `full_description_bbcode`, r);
}
function L(e, t) {
  return H(e, t, `include_assets`, `assets`);
}
function pt(e, t, n, r) {
  U(e, t, n, `include_assets`, `assets`, r);
}
function R(e, t) {
  return H(e, t, `include_screenshots`, `screenshots`);
}
function mt(e, t, n, r) {
  U(e, t, n, `include_screenshots`, `screenshots`, r);
}
function ht(e, t) {
  return H(e, t, `include_links`, `links`);
}
function gt(e, t, n, r) {
  U(e, t, n, `include_links`, `links`, r);
}
function _t(e, t) {
  return H(e, t, `include_trailers`, `trailers`);
}
function vt(e, t, n, r) {
  U(e, t, n, `include_trailers`, `trailers`, r);
}
function yt(e, t) {
  return H(
    e,
    t,
    `include_assets_without_overrides`,
    `assets_without_overrides`,
  );
}
function bt(e, t, n, r) {
  U(e, t, n, `include_assets_without_overrides`, `assets_without_overrides`, r);
}
function xt(e, t) {
  return H(e, t, `include_reviews`, `reviews`);
}
function St(e, t, n, r) {
  U(e, t, n, `include_reviews`, `reviews`, r);
}
function Ct(e, t) {
  return H(e, t, `include_release`, `release`);
}
function wt(e, t, n, r) {
  U(e, t, n, `include_release`, `release`, r);
}
function z(e, t) {
  return H(e, t, `top_tags`, `tags`);
}
function Tt(e, t, n, r) {
  U(e, t, n, `top_tags`, `tags`, r);
}
function Et(e, t) {
  return H(e, t, `include_platforms`, `platforms`);
}
function Dt(e, t, n, r) {
  U(e, t, n, `include_platforms`, `platforms`, r);
}
function B(e, t) {
  return H(e, t, `apply_user_filters`, `user_filter_failure`);
}
function Ot(e, t, n, r) {
  U(e, t, n, `apply_user_filters`, `user_filter_failure`, r);
}
function kt(e, t, n, r) {
  e.setQueryData(q(t, `include_all_purchase_options`, r), {
    purchase_options: n.purchase_options,
    package_groups: n.package_groups,
    purchase_notes: n.purchase_notes,
  });
}
function At(e, t, n, r) {
  U(e, t, n, `include_supported_languages`, `supported_languages`, r);
}
function jt(e, t, n, r) {
  U(e, t, n, `include_extra_details`, `extra_details`, r);
}
function Mt(e, t, n, r) {
  U(e, t, n, `include_ratings`, `game_rating`, r);
}
function Nt(e, t, n, r) {
  U(e, t, n, `include_optin_registration_tags`, `optin_registration_tags`, r);
}
function V(e) {
  return e
    ? `appid` in e && !e.appid
      ? (p(!1, `Invalid appid passed to useStoreItem`), !1)
      : `bundleid` in e && !e.bundleid
        ? (p(!1, `Invalid bundleid passed to useStoreItem`), !1)
        : !0
    : !1;
}
function H(e, t, n, r) {
  return {
    queryKey: q(t, n, e.cacheScope),
    queryFn: async () => (await X(e, t, n))[r] || null,
    staleTime: 216e5,
    enabled: V(t),
  };
}
function U(e, t, n, r, i, a) {
  e.setQueryData(q(t, r, a), n[i] ?? null);
}
function W(e, t) {
  return {
    queryKey: q(t, `default_info`, e.cacheScope),
    queryFn: async () => Y(await X(e, t, `default_info`)),
    staleTime: 216e5,
    enabled: V(t),
  };
}
function G(e, t) {
  return {
    ...W(e, t),
    select: (e) => e.best_purchase_option || null,
    staleTime: 6e5,
  };
}
function Pt(e, t) {
  return {
    ...K(e, t),
    select: (e) =>
      e?.purchase_options && e.purchase_options.length > 0
        ? e.purchase_options[0]
        : null,
    staleTime: 6e5,
  };
}
function K(e, t) {
  let n = `include_all_purchase_options`;
  return {
    queryKey: q(t, n, e.cacheScope),
    queryFn: async () => {
      let r = await X(e, t, n);
      return {
        purchase_options: r.purchase_options,
        package_groups: r.package_groups,
        purchase_notes: r.purchase_notes,
      };
    },
    staleTime: 6e5,
    enabled: V(t),
  };
}
var Ft = `StoreItem`;
function q(e, t, n) {
  let r = [Ft, e && M(e), t];
  return (n && r.push(n), r);
}
function J(e, t, n, r) {
  let i = P(t);
  i &&
    (Lt(e, i, t, r),
    n.include_basic_info && dt(e, i, t, r),
    n.include_assets && pt(e, i, t, r),
    n.include_screenshots && mt(e, i, t, r),
    n.include_links && gt(e, i, t, r),
    n.include_trailers && vt(e, i, t, r),
    n.include_assets_without_overrides && bt(e, i, t, r),
    n.include_reviews && St(e, i, t, r),
    n.include_release && wt(e, i, t, r),
    n.include_tag_count && n.include_tag_count > 0 && Tt(e, i, t, r),
    n.include_platforms && Dt(e, i, t, r),
    n.apply_user_filters && Ot(e, i, t, r),
    n.include_all_purchase_options && kt(e, i, t, r),
    n.include_full_description && ft(e, i, t, r),
    n.include_supported_languages && At(e, i, t, r),
    n.include_extra_details && jt(e, i, t, r),
    n.include_ratings && Mt(e, i, t, r),
    n.include_optin_registration_tags && Nt(e, i, t, r),
    n.include_included_items && Ze(e, i, t, r),
    n.include_included_items &&
      n.included_item_data_request &&
      (t.included_items?.included_apps?.forEach((t) =>
        J(e, t, n.included_item_data_request, r),
      ),
      t.included_items?.included_packages?.forEach((t) =>
        J(e, t, n.included_item_data_request, r),
      ),
      t.included_items?.included_bundles?.forEach((t) =>
        J(e, t, n.included_item_data_request, r),
      ),
      t.included_items?.included_creators?.forEach((t) =>
        J(e, t, n.included_item_data_request, r),
      )));
}
var It = [
  `assets`,
  `tagids`,
  `tags`,
  `basic_info`,
  `reviews`,
  `game_rating`,
  `purchase_options`,
  `screenshots`,
  `trailers`,
  `supported_languages`,
  `full_description_bbcode`,
  `assets_without_overrides`,
  `user_filter_failure`,
  `links`,
  `platforms`,
  `release`,
  `package_groups`,
  `purchase_notes`,
  `extra_details`,
  `optin_registration_tags`,
];
function Y(e) {
  let t = { ...e };
  for (let e of It) delete t[e];
  return t;
}
function Lt(e, t, n, r) {
  e.setQueryData(q(t, `default_info`, r), Y(n));
}
async function X(e, t, n) {
  return await e.load(`${M(t)}|${n}`);
}
var Z = u(e(), 1),
  Rt = m(),
  Q = Z.createContext({});
function $() {
  return Z.useContext(Q).dataLoader;
}
function zt() {
  return Z.useContext(Q).storeBrowseContext;
}
function Bt() {
  return Z.useContext(Q);
}
function Vt(e) {
  let {
      context: t,
      msDelayBatch: n,
      serviceTransportOverride: r,
      legacyCacheStoreItemData: i,
      bRejectOnRequestFailure: a,
      children: o,
    } = e,
    s = re(),
    c = S(),
    { country: l, language: u, bUsePartnerAPI: d, bIncludeUnpublished: f } = t,
    p = Z.useMemo(
      () => ({
        country: l,
        language: u,
        bUsePartnerAPI: d,
        bIncludeUnpublished: f,
      }),
      [l, u, d, f],
    ),
    m = O(p),
    h = Z.useCallback(
      (e, t) => {
        (J(c, e.toObject(), t, m), i && i(e, t));
      },
      [c, i, m],
    ),
    g = r || s,
    _ = Z.useMemo(() => {
      let e = n ? Ht(n) : void 0;
      return Ge(g, p, { cache: !1, batchScheduleFn: e }, h, a);
    }, [g, h, p, n, a]),
    v = Z.useMemo(
      () => ({ dataLoader: _, storeBrowseContext: p, cacheStoreItemData: h }),
      [_, p, h],
    );
  return (0, Rt.jsx)(Q.Provider, { value: v, children: o });
}
function Ht(e) {
  let t = 0;
  return (n) => {
    let r,
      i = performance.now() - t;
    (i < e && (r = e - i),
      setTimeout(() => {
        ((t = performance.now()), n());
      }, r));
  };
}
export {
  M as A,
  rt as C,
  ut as D,
  at as E,
  k as M,
  j as N,
  Ue as O,
  w as P,
  ot as S,
  ct as T,
  qe as _,
  L as a,
  Ye as b,
  R as c,
  B as d,
  et as f,
  tt as g,
  $e as h,
  $ as i,
  A as j,
  P as k,
  Et as l,
  Qe as m,
  Bt as n,
  I as o,
  nt as p,
  zt as r,
  W as s,
  Vt as t,
  z as u,
  it as v,
  lt as w,
  st as x,
  Je as y,
};
