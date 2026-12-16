/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  Gt as e,
  Ht as t,
  Jt as n,
  Kt as r,
  Qt as i,
  Ut as a,
  Wt as o,
  Xt as s,
  Yt as c,
  Zt as l,
  bt as u,
  cn as d,
  qt as f,
} from "./chunk~de7f2df91c.js";
import { b as p, g as m, h, v as g } from "./chunk~c0bc1e08f9.js";
var _ = d(i(), 1),
  ee = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.activation_code || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            activation_code: { n: 1, br: f.readString, bw: l.writeString },
            purchase_platform: { n: 2, br: f.readInt32, bw: l.writeInt32 },
            is_request_from_client: { n: 3, br: f.readBool, bw: l.writeBool },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_RegisterCDKey_Request`;
    }
  },
  v = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.transactionid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [18], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            transactionid: {
              n: 1,
              br: f.readUint64String,
              bw: l.writeUint64String,
            },
            packageid: { n: 2, br: f.readUint32, bw: l.writeUint32 },
            purchase_status: { n: 3, br: f.readUint32, bw: l.writeUint32 },
            result_detail: { n: 4, br: f.readUint32, bw: l.writeUint32 },
            transaction_time: { n: 5, br: f.readUint32, bw: l.writeUint32 },
            payment_method: { n: 6, br: f.readUint32, bw: l.writeUint32 },
            base_price: {
              n: 7,
              br: f.readUint64String,
              bw: l.writeUint64String,
            },
            total_discount: {
              n: 8,
              br: f.readUint64String,
              bw: l.writeUint64String,
            },
            tax: { n: 9, br: f.readUint64String, bw: l.writeUint64String },
            shipping: {
              n: 10,
              br: f.readUint64String,
              bw: l.writeUint64String,
            },
            currency_code: { n: 11, br: f.readUint32, bw: l.writeUint32 },
            country_code: { n: 12, br: f.readString, bw: l.writeString },
            error_headline: { n: 13, br: f.readString, bw: l.writeString },
            error_string: { n: 14, br: f.readString, bw: l.writeString },
            error_link_text: { n: 15, br: f.readString, bw: l.writeString },
            error_link_url: { n: 16, br: f.readString, bw: l.writeString },
            error_appid: { n: 17, br: f.readUint32, bw: l.writeUint32 },
            line_items: { n: 18, c: y, r: !0, q: !0 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_PurchaseReceiptInfo`;
    }
  },
  y = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.packageid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            packageid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            appid: { n: 2, br: f.readUint32, bw: l.writeUint32 },
            line_item_description: {
              n: 3,
              br: f.readString,
              bw: l.writeString,
            },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_PurchaseReceiptInfo_LineItem`;
    }
  },
  te = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.purchase_result_details || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            purchase_result_details: {
              n: 1,
              br: f.readInt32,
              bw: l.writeInt32,
            },
            purchase_receipt_info: { n: 2, c: v },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_RegisterCDKey_Response`;
    }
  },
  b = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.language || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            language: { n: 2, br: f.readString, bw: l.writeString },
            country_code: { n: 3, br: f.readString, bw: l.writeString },
            favor_rarer_tags: { n: 4, br: f.readBool, bw: l.writeBool },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetRecommendedTagsForUser_Request`;
    }
  },
  x = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.tags || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { tags: { n: 1, c: S, r: !0, q: !0 } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetRecommendedTagsForUser_Response`;
    }
  },
  S = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.tagid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            tagid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            name: { n: 2, br: f.readString, bw: l.writeString },
            weight: { n: 3, br: f.readFloat, bw: l.writeFloat },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetRecommendedTagsForUser_Response_Tag`;
    }
  },
  ne = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.language || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { language: { n: 1, br: f.readString, bw: l.writeString } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetMostPopularTags_Request`;
    }
  },
  re = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.tags || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { tags: { n: 1, c: C, r: !0, q: !0 } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetMostPopularTags_Response`;
    }
  },
  C = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.tagid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            tagid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            name: { n: 2, br: f.readString, bw: l.writeString },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetMostPopularTags_Response_Tag`;
    }
  },
  w = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.language || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            language: { n: 1, br: f.readString, bw: l.writeString },
            tagids: {
              n: 2,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: l.writeRepeatedUint32,
            },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetLocalizedNameForTags_Request`;
    }
  },
  T = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.tags || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { tags: { n: 1, c: E, r: !0, q: !0 } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetLocalizedNameForTags_Response`;
    }
  },
  E = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.tagid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            tagid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            english_name: { n: 2, br: f.readString, bw: l.writeString },
            name: { n: 3, br: f.readString, bw: l.writeString },
            normalized_name: { n: 4, br: f.readString, bw: l.writeString },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetLocalizedNameForTags_Response_Tag`;
    }
  },
  D = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.language || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            language: { n: 1, br: f.readString, bw: l.writeString },
            have_version_hash: { n: 2, br: f.readString, bw: l.writeString },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetTagList_Request`;
    }
  },
  ie = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.version_hash || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            version_hash: { n: 1, br: f.readString, bw: l.writeString },
            tags: { n: 2, c: O, r: !0, q: !0 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetTagList_Response`;
    }
  },
  O = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.tagid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            tagid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            name: { n: 2, br: f.readString, bw: l.writeString },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetTagList_Response_Tag`;
    }
  },
  k = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.os_win || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [10, 16], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            os_win: { n: 4, br: f.readBool, bw: l.writeBool },
            os_mac: { n: 5, br: f.readBool, bw: l.writeBool },
            os_linux: { n: 6, br: f.readBool, bw: l.writeBool },
            full_controller_support: { n: 7, br: f.readBool, bw: l.writeBool },
            native_steam_controller: { n: 8, br: f.readBool, bw: l.writeBool },
            include_coming_soon: { n: 9, br: f.readBool, bw: l.writeBool },
            excluded_tagids: {
              n: 10,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: l.writeRepeatedUint32,
            },
            exclude_early_access: { n: 11, br: f.readBool, bw: l.writeBool },
            exclude_videos: { n: 12, br: f.readBool, bw: l.writeBool },
            exclude_software: { n: 13, br: f.readBool, bw: l.writeBool },
            exclude_dlc: { n: 14, br: f.readBool, bw: l.writeBool },
            exclude_soundtracks: { n: 15, br: f.readBool, bw: l.writeBool },
            featured_tagids: {
              n: 16,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: l.writeRepeatedUint32,
            },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStoreDiscoveryQueueSettings`;
    }
  },
  A = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.queue_type || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            queue_type: { n: 1, br: f.readEnum, bw: l.writeEnum },
            country_code: { n: 2, br: f.readString, bw: l.writeString },
            rebuild_queue: { n: 3, br: f.readBool, bw: l.writeBool },
            settings_changed: { n: 4, br: f.readBool, bw: l.writeBool },
            settings: { n: 5, c: k },
            rebuild_queue_if_stale: { n: 6, br: f.readBool, bw: l.writeBool },
            ignore_user_preferences: { n: 8, br: f.readBool, bw: l.writeBool },
            no_experimental_results: { n: 9, br: f.readBool, bw: l.writeBool },
            experimental_cohort: { n: 10, br: f.readUint32, bw: l.writeUint32 },
            debug_get_solr_query: { n: 11, br: f.readBool, bw: l.writeBool },
            store_page_filter: { n: 12, c: p },
            context: { n: 13, c: h },
            data_request: { n: 14, c: m },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetDiscoveryQueue_Request`;
    }
  },
  ae = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appids || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1, 8], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            appids: {
              n: 1,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: l.writeRepeatedUint32,
            },
            country_code: { n: 2, br: f.readString, bw: l.writeString },
            settings: { n: 3, c: k },
            skipped: { n: 4, br: f.readInt32, bw: l.writeInt32 },
            exhausted: { n: 5, br: f.readBool, bw: l.writeBool },
            experimental_cohort: { n: 6, br: f.readUint32, bw: l.writeUint32 },
            debug_solr_query: { n: 7, br: f.readString, bw: l.writeString },
            store_items: { n: 8, c: g, r: !0, q: !0 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetDiscoveryQueue_Response`;
    }
  },
  oe = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.queue_type || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            queue_type: { n: 1, br: f.readEnum, bw: l.writeEnum },
            store_page_filter: { n: 2, c: p },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetDiscoveryQueueSettings_Request`;
    }
  },
  se = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.country_code || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            country_code: { n: 1, br: f.readString, bw: l.writeString },
            settings: { n: 2, c: k },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetDiscoveryQueueSettings_Response`;
    }
  },
  j = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.queue_type || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            queue_type: { n: 1, br: f.readEnum, bw: l.writeEnum },
            appid: { n: 2, br: f.readUint32, bw: l.writeUint32 },
            store_page_filter: { n: 3, c: p },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_SkipDiscoveryQueueItem_Request`;
    }
  },
  ce = class e extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), _.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new _.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_SkipDiscoveryQueueItem_Response`;
    }
  },
  le = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            appid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            store_appid: { n: 2, br: f.readUint32, bw: l.writeUint32 },
            beta_appid: { n: 3, br: f.readUint32, bw: l.writeUint32 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetUserGameInterestState_Request`;
    }
  },
  M = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.owned || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [5, 6, 7, 8, 10], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            owned: { n: 1, br: f.readBool, bw: l.writeBool },
            wishlist: { n: 2, br: f.readBool, bw: l.writeBool },
            ignored: { n: 3, br: f.readBool, bw: l.writeBool },
            following: { n: 4, br: f.readBool, bw: l.writeBool },
            in_queues: {
              n: 5,
              r: !0,
              q: !0,
              br: f.readEnum,
              pbr: f.readPackedEnum,
              bw: l.writeRepeatedEnum,
            },
            queues_with_skip: {
              n: 6,
              r: !0,
              q: !0,
              br: f.readEnum,
              pbr: f.readPackedEnum,
              bw: l.writeRepeatedEnum,
            },
            queue_items_remaining: {
              n: 7,
              r: !0,
              q: !0,
              br: f.readInt32,
              pbr: f.readPackedInt32,
              bw: l.writeRepeatedInt32,
            },
            queue_items_next_appid: {
              n: 8,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: l.writeRepeatedUint32,
            },
            temporarily_owned: { n: 9, br: f.readBool, bw: l.writeBool },
            queues: { n: 10, c: N, r: !0, q: !0 },
            ignored_reason: { n: 11, br: f.readInt32, bw: l.writeInt32 },
            beta_status: { n: 12, br: f.readEnum, bw: l.writeEnum },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetUserGameInterestState_Response`;
    }
  },
  N = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.type || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            type: { n: 1, br: f.readEnum, bw: l.writeEnum },
            skipped: { n: 2, br: f.readBool, bw: l.writeBool },
            items_remaining: { n: 3, br: f.readInt32, bw: l.writeInt32 },
            next_appid: { n: 4, br: f.readUint32, bw: l.writeUint32 },
            experimental_cohort: { n: 5, br: f.readUint32, bw: l.writeUint32 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetUserGameInterestState_Response_InQueue`;
    }
  },
  P = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.steamid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            steamid: {
              n: 1,
              br: f.readFixed64String,
              bw: l.writeFixed64String,
            },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetGamesFollowed_Request`;
    }
  },
  F = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appids || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            appids: {
              n: 1,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: l.writeRepeatedUint32,
            },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetGamesFollowed_Response`;
    }
  },
  I = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.steamid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            steamid: {
              n: 1,
              br: f.readFixed64String,
              bw: l.writeFixed64String,
            },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetGamesFollowedCount_Request`;
    }
  },
  L = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.followed_game_count || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            followed_game_count: { n: 1, br: f.readUint32, bw: l.writeUint32 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetGamesFollowedCount_Response`;
    }
  },
  R = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            appid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            report_type: { n: 2, br: f.readEnum, bw: l.writeEnum },
            report: { n: 3, br: f.readString, bw: l.writeString },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_ReportApp_Request`;
    }
  },
  z = class e extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), _.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new _.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_ReportApp_Response`;
    }
  },
  B = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.primary_language || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            primary_language: { n: 1, br: f.readInt32, bw: l.writeInt32 },
            secondary_languages: {
              n: 2,
              br: f.readUint64String,
              bw: l.writeUint64String,
            },
            platform_windows: { n: 3, br: f.readBool, bw: l.writeBool },
            platform_mac: { n: 4, br: f.readBool, bw: l.writeBool },
            platform_linux: { n: 5, br: f.readBool, bw: l.writeBool },
            timestamp_updated: { n: 8, br: f.readUint32, bw: l.writeUint32 },
            hide_store_broadcast: { n: 9, br: f.readBool, bw: l.writeBool },
            review_score_preference: { n: 10, br: f.readEnum, bw: l.writeEnum },
            timestamp_content_descriptor_preferences_updated: {
              n: 11,
              br: f.readInt32,
              bw: l.writeInt32,
            },
            provide_deck_feedback: { n: 12, br: f.readEnum, bw: l.writeEnum },
            additional_languages: {
              n: 13,
              br: f.readString,
              bw: l.writeString,
            },
            game_frame_rate_reporting: {
              n: 14,
              br: f.readEnum,
              bw: l.writeEnum,
            },
            disable_microtrailers: { n: 15, br: f.readBool, bw: l.writeBool },
            disable_animated_marketing: {
              n: 16,
              br: f.readBool,
              bw: l.writeBool,
            },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_UserPreferences`;
    }
  },
  V = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.tags_to_exclude || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { tags_to_exclude: { n: 1, c: H, r: !0, q: !0 } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_UserTagPreferences`;
    }
  },
  H = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.tagid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            tagid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            name: { n: 2, br: f.readString, bw: l.writeString },
            timestamp_added: { n: 3, br: f.readUint32, bw: l.writeUint32 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_UserTagPreferences_Tag`;
    }
  },
  U = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.country_code || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            country_code: { n: 1, br: f.readString, bw: l.writeString },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetStorePreferences_Request`;
    }
  },
  W = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.preferences || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            preferences: { n: 1, c: B },
            tag_preferences: { n: 2, c: V },
            content_descriptor_preferences: { n: 3, c: a },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetStorePreferences_Response`;
    }
  },
  ue = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.num_apps || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            num_apps: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            num_top_friends: { n: 2, br: f.readUint32, bw: l.writeUint32 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetTrendingAppsAmongFriends_Request`;
    }
  },
  de = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.trending_apps || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { trending_apps: { n: 1, c: fe, r: !0, q: !0 } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetTrendingAppsAmongFriends_Response`;
    }
  },
  fe = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            appid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            steamids_top_friends: {
              n: 2,
              r: !0,
              q: !0,
              br: f.readUint64String,
              pbr: f.readPackedUint64String,
              bw: l.writeRepeatedUint64String,
            },
            total_friends: { n: 3, br: f.readUint32, bw: l.writeUint32 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetTrendingAppsAmongFriends_Response_TrendingAppData`;
    }
  },
  pe = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.packages_to_reserve || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            packages_to_reserve: {
              n: 1,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: l.writeRepeatedUint32,
            },
            packages_to_unreserve: {
              n: 2,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: l.writeRepeatedUint32,
            },
            country_code: { n: 3, br: f.readString, bw: l.writeString },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_UpdatePackageReservations_Request`;
    }
  },
  me = class i extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        i.prototype.reservation_status || o(i.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (i.sm_m ||= {
          proto: i,
          fields: { reservation_status: { n: 1, c: t, r: !0, q: !0 } },
        }),
        i.sm_m
      );
    }
    static MBF() {
      return ((i.sm_mbf ||= n(i.M())), i.sm_mbf);
    }
    toObject(e = !1) {
      return i.toObject(e, this);
    }
    static toObject(e, t) {
      return s(i.M(), e, t);
    }
    static fromObject(e) {
      return r(i.M(), e);
    }
    static deserializeBinary(e) {
      let t = new _.BinaryReader(e),
        n = new i();
      return i.deserializeBinaryFromReader(n, t);
    }
    static deserializeBinaryFromReader(t, n) {
      return e(i.MBF(), t, n);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (i.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {
      c(i.M(), e, t);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (i.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_UpdatePackageReservations_Response`;
    }
  },
  G = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.edistributor || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            edistributor: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            product_identifier: { n: 2, br: f.readString, bw: l.writeString },
            start_queue_position: { n: 3, br: f.readUint32, bw: l.writeUint32 },
            rtime_estimated_notification: {
              n: 4,
              br: f.readUint32,
              bw: l.writeUint32,
            },
            localization_token: { n: 5, br: f.readString, bw: l.writeString },
            accountid: { n: 6, br: f.readUint32, bw: l.writeUint32 },
            rtime_created: { n: 7, br: f.readUint32, bw: l.writeUint32 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CReservationPositionMessage`;
    }
  },
  K = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.settings || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { settings: { n: 1, c: G, r: !0, q: !0 } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_SetReservationPositionMessage_Request`;
    }
  },
  he = class e extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), _.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new _.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_SetReservationPositionMessage_Response`;
    }
  },
  q = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.edistributor || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            edistributor: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            product_identifier: { n: 2, br: f.readString, bw: l.writeString },
            start_queue_position: { n: 3, br: f.readUint32, bw: l.writeUint32 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_DeleteReservationPositionMessage_Request`;
    }
  },
  ge = class e extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), _.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new _.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_DeleteReservationPositionMessage_Response`;
    }
  },
  _e = class e extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), _.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new _.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetAllReservationPositionMessages_Request`;
    }
  },
  ve = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.settings || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { settings: { n: 1, c: G, r: !0, q: !0 } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetAllReservationPositionMessages_Response`;
    }
  },
  J = class e extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), _.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new _.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_ReloadAllReservationPositionMessages_Notification`;
    }
  },
  ye = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.accountid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            accountid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            browserid: {
              n: 2,
              br: f.readUint64String,
              bw: l.writeUint64String,
            },
            backfill_source: { n: 3, br: f.readEnum, bw: l.writeEnum },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_MigratePartnerLinkTracking_Notification`;
    }
  },
  be = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            appid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            feedback: { n: 2, br: f.readEnum, bw: l.writeEnum },
            feedback_details: { n: 3, br: f.readUint32, bw: l.writeUint32 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CSteamDeckCompatibility_SetFeedback_Request`;
    }
  },
  xe = class e extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), _.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new _.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSteamDeckCompatibility_SetFeedback_Response`;
    }
  },
  Se = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { appid: { n: 1, br: f.readUint32, bw: l.writeUint32 } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CSteamDeckCompatibility_ShouldPrompt_Request`;
    }
  },
  Ce = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.prompt || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            prompt: { n: 1, br: f.readBool, bw: l.writeBool },
            feedback_eligible: { n: 2, br: f.readBool, bw: l.writeBool },
            existing_feedback: { n: 3, br: f.readEnum, bw: l.writeEnum },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CSteamDeckCompatibility_ShouldPrompt_Response`;
    }
  },
  Y = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            appid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            demo_appid: { n: 2, br: f.readUint32, bw: l.writeUint32 },
            allow_late_firing: { n: 3, br: f.readBool, bw: l.writeBool },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetWishlistDemoEmailStatus_Request`;
    }
  },
  we = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.can_fire || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            can_fire: { n: 1, d: !1, br: f.readBool, bw: l.writeBool },
            time_staged: { n: 2, br: f.readUint32, bw: l.writeUint32 },
            demo_release_date: { n: 3, br: f.readUint32, bw: l.writeUint32 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetWishlistDemoEmailStatus_Response`;
    }
  },
  X = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            appid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            demo_appid: { n: 2, br: f.readUint32, bw: l.writeUint32 },
            allow_late_firing: { n: 3, br: f.readBool, bw: l.writeBool },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_QueueWishlistDemoEmailToFire_Request`;
    }
  },
  Te = class e extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), _.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new _.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new _.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_QueueWishlistDemoEmailToFire_Response`;
    }
  },
  Z = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.steamid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            steamid: {
              n: 1,
              br: f.readFixed64String,
              bw: l.writeFixed64String,
            },
            queue_type: { n: 2, br: f.readEnum, bw: l.writeEnum },
            store_page_filter: { n: 3, c: p },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetDiscoveryQueueSkippedApps_Request`;
    }
  },
  Ee = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appids || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            appids: {
              n: 1,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: l.writeRepeatedUint32,
            },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetDiscoveryQueueSkippedApps_Response`;
    }
  },
  De = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.preferences || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            preferences: { n: 1, c: B },
            tag_preferences: { n: 2, c: V },
            content_descriptor_preferences: { n: 3, c: a },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CStore_StorePreferencesChanged_Notification`;
    }
  },
  Oe = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            appid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            steamid: {
              n: 2,
              br: f.readFixed64String,
              bw: l.writeFixed64String,
            },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_RequestInvite_Request`;
    }
  },
  ke = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.invites_remaining || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            invites_remaining: { n: 1, br: f.readInt32, bw: l.writeInt32 },
            status: { n: 2, br: f.readEnum, bw: l.writeEnum },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_RequestInvite_Response`;
    }
  },
  Ae = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.invite_ids || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            invite_ids: {
              n: 1,
              r: !0,
              q: !0,
              br: f.readUint64String,
              pbr: f.readPackedUint64String,
              bw: l.writeRepeatedUint64String,
            },
            status: { n: 2, br: f.readEnum, bw: l.writeEnum },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_UpdateInvites_Request`;
    }
  },
  je = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.invites_updated || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            invites_updated: { n: 1, br: f.readUint32, bw: l.writeUint32 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_UpdateInvites_Response`;
    }
  },
  Me = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.invite_id || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            invite_id: {
              n: 1,
              br: f.readUint64String,
              bw: l.writeUint64String,
            },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_GetInvites_Request`;
    }
  },
  Ne = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.invites || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { invites: { n: 1, c: Pe, r: !0, q: !0 } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_GetInvites_Response`;
    }
  },
  Pe = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.invite_id || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            invite_id: {
              n: 1,
              br: f.readUint64String,
              bw: l.writeUint64String,
            },
            appid: { n: 2, br: f.readUint32, bw: l.writeUint32 },
            steamid_inviter: {
              n: 3,
              br: f.readFixed64String,
              bw: l.writeFixed64String,
            },
            status: { n: 4, br: f.readEnum, bw: l.writeEnum },
            time_created: { n: 5, br: f.readUint32, bw: l.writeUint32 },
            app_name: { n: 6, br: f.readString, bw: l.writeString },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_GetInvites_Response_Invite`;
    }
  },
  Fe = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.limit || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            limit: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            time_before: { n: 2, br: f.readUint32, bw: l.writeUint32 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_GetInviteHistory_Request`;
    }
  },
  Q = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.invites || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { invites: { n: 1, c: Ie, r: !0, q: !0 } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_GetInviteHistory_Response`;
    }
  },
  Ie = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            appid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            steamid_invited: {
              n: 2,
              br: f.readFixed64String,
              bw: l.writeFixed64String,
            },
            time_created: { n: 3, br: f.readUint32, bw: l.writeUint32 },
            app_name: { n: 4, br: f.readString, bw: l.writeString },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_GetInviteHistory_Response_Invite`;
    }
  },
  Le = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { appid: { n: 1, br: f.readUint32, bw: l.writeUint32 } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_GetUserStatus_Request`;
    }
  },
  Re = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.results || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { results: { n: 1, c: ze, r: !0, q: !0 } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_GetUserStatus_Response`;
    }
  },
  ze = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            appid: { n: 1, br: f.readUint32, bw: l.writeUint32 },
            status: { n: 2, br: f.readEnum, bw: l.writeEnum },
            invites_remaining: { n: 3, br: f.readInt32, bw: l.writeInt32 },
            time_joined: { n: 4, br: f.readUint32, bw: l.writeUint32 },
            packageid: { n: 5, br: f.readUint32, bw: l.writeUint32 },
            invites_sent: { n: 6, br: f.readInt32, bw: l.writeInt32 },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_GetUserStatus_Response_AppStatus`;
    }
  },
  Be = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.appid || o(t.M()),
        _.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: { appid: { n: 1, br: f.readUint32, bw: l.writeUint32 } },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_GetInviteOptions_Request`;
    }
  },
  Ve = class t extends _.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        t.prototype.ineligible_friends || o(t.M()),
        _.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (t.sm_m ||= {
          proto: t,
          fields: {
            ineligible_friends: {
              n: 1,
              r: !0,
              q: !0,
              br: f.readUint32,
              pbr: f.readPackedUint32,
              bw: l.writeRepeatedUint32,
            },
          },
        }),
        t.sm_m
      );
    }
    static MBF() {
      return ((t.sm_mbf ||= n(t.M())), t.sm_mbf);
    }
    toObject(e = !1) {
      return t.toObject(e, this);
    }
    static toObject(e, n) {
      return s(t.M(), e, n);
    }
    static fromObject(e) {
      return r(t.M(), e);
    }
    static deserializeBinary(e) {
      let n = new _.BinaryReader(e),
        r = new t();
      return t.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return e(t.MBF(), n, r);
    }
    serializeBinary() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBuffer());
    }
    static serializeBinaryToWriter(e, n) {
      c(t.M(), e, n);
    }
    serializeBase64String() {
      var e = new _.BinaryWriter();
      return (t.serializeBinaryToWriter(this, e), e.getResultBase64String());
    }
    getClassName() {
      return `CPlaytest_GetInviteOptions_Response`;
    }
  },
  $;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`Store.RegisterCDKey#1`, u(ee, t, n), te, {
      ePrivilege: 1,
    });
  }
  e.RegisterCDKey = t;
  function n(e, t, n) {
    return e.SendMsg(`Store.GetRecommendedTagsForUser#1`, u(b, t, n), x, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`store`, `checkout`],
    });
  }
  e.GetRecommendedTagsForUser = n;
  function r(e, t, n) {
    return e.SendMsg(`Store.GetMostPopularTags#1`, u(ne, t, n), re, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetMostPopularTags = r;
  function i(e, t, n) {
    return e.SendMsg(`Store.GetLocalizedNameForTags#1`, u(w, t, n), T, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetLocalizedNameForTags = i;
  function a(e, t, n) {
    return e.SendMsg(`Store.GetTagList#1`, u(D, t, n), ie, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetTagList = a;
  function o(e, t, n) {
    return e.SendMsg(`Store.GetDiscoveryQueue#1`, u(A, t, n), ae, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetDiscoveryQueue = o;
  function s(e, t, n) {
    return e.SendMsg(`Store.GetDiscoveryQueueSettings#1`, u(oe, t, n), se, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetDiscoveryQueueSettings = s;
  function c(e, t, n) {
    return e.SendMsg(`Store.SkipDiscoveryQueueItem#1`, u(j, t, n), ce, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.SkipDiscoveryQueueItem = c;
  function l(e, t, n) {
    return e.SendMsg(`Store.GetUserGameInterestState#1`, u(le, t, n), M, {
      ePrivilege: 1,
    });
  }
  e.GetUserGameInterestState = l;
  function d(e, t, n) {
    return e.SendMsg(`Store.GetGamesFollowed#1`, u(P, t, n), F, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetGamesFollowed = d;
  function f(e, t, n) {
    return e.SendMsg(`Store.GetGamesFollowedCount#1`, u(I, t, n), L, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetGamesFollowedCount = f;
  function p(e, t, n) {
    return e.SendMsg(`Store.GetDiscoveryQueueSkippedApps#1`, u(Z, t, n), Ee, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetDiscoveryQueueSkippedApps = p;
  function m(e, t, n) {
    return e.SendMsg(`Store.ReportApp#1`, u(R, t, n), z, { ePrivilege: 3 });
  }
  e.ReportApp = m;
  function h(e, t, n) {
    return e.SendMsg(`Store.GetStorePreferences#1`, u(U, t, n), W, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetStorePreferences = h;
  function g(e, t, n) {
    return e.SendMsg(`Store.GetTrendingAppsAmongFriends#1`, u(ue, t, n), de, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetTrendingAppsAmongFriends = g;
  function _(e, t) {
    return e.SendNotification(`Store.MigratePartnerLinkTracking#1`, u(ye, t), {
      ePrivilege: 1,
    });
  }
  e.MigratePartnerLinkTracking = _;
  function v(e, t, n) {
    return e.SendMsg(`Store.UpdatePackageReservations#1`, u(pe, t, n), me, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.UpdatePackageReservations = v;
  function y(e, t, n) {
    return e.SendMsg(`Store.GetWishlistDemoEmailStatus#1`, u(Y, t, n), we, {
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.GetWishlistDemoEmailStatus = y;
  function S(e, t, n) {
    return e.SendMsg(`Store.QueueWishlistDemoEmailToFire#1`, u(X, t, n), Te, {
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.QueueWishlistDemoEmailToFire = S;
  function C(e, t, n) {
    return e.SendMsg(`Store.SetReservationPositionMessage#1`, u(K, t, n), he, {
      ePrivilege: 4,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.SetReservationPositionMessage = C;
  function E(e, t, n) {
    return e.SendMsg(
      `Store.DeleteReservationPositionMessage#1`,
      u(q, t, n),
      ge,
      { ePrivilege: 4, rgBrowserAPISites: [`partner`] },
    );
  }
  e.DeleteReservationPositionMessage = E;
  function O(e, t, n) {
    return e.SendMsg(
      `Store.GetAllReservationPositionMessages#1`,
      u(_e, t, n),
      ve,
      { bConstMethod: !0, ePrivilege: 4 },
    );
  }
  e.GetAllReservationPositionMessages = O;
  function k(e, t) {
    return e.SendNotification(
      `Store.ReloadAllReservationPositionMessages#1`,
      u(J, t),
      { ePrivilege: 4, rgBrowserAPISites: [`partner`] },
    );
  }
  e.ReloadAllReservationPositionMessages = k;
  function N(e, t, n) {
    return e.SendMsg(`Store.SetCompatibilityFeedback#1`, u(be, t, n), xe, {
      ePrivilege: 1,
    });
  }
  e.SetCompatibilityFeedback = N;
  function B(e, t, n) {
    return e.SendMsg(
      `Store.ShouldPromptForCompatibilityFeedback#1`,
      u(Se, t, n),
      Ce,
      { ePrivilege: 1 },
    );
  }
  e.ShouldPromptForCompatibilityFeedback = B;
})(($ ||= {}));
var He;
(function (e) {
  e.NotifyStorePreferencesChangedHandler = {
    name: `StoreClient.NotifyStorePreferencesChanged#1`,
    request: De,
  };
})((He ||= {}));
var Ue;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`Playtest.RequestInvite#1`, u(Oe, t, n), ke, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.RequestInvite = t;
  function n(e, t, n) {
    return e.SendMsg(`Playtest.UpdateInvites#1`, u(Ae, t, n), je, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.UpdateInvites = n;
  function r(e, t, n) {
    return e.SendMsg(`Playtest.GetInvites#1`, u(Me, t, n), Ne, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.GetInvites = r;
  function i(e, t, n) {
    return e.SendMsg(`Playtest.GetInviteHistory#1`, u(Fe, t, n), Q, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.GetInviteHistory = i;
  function a(e, t, n) {
    return e.SendMsg(`Playtest.GetUserStatus#1`, u(Le, t, n), Re, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.GetUserStatus = a;
  function o(e, t, n) {
    return e.SendMsg(`Playtest.GetInviteOptions#1`, u(Be, t, n), Ve, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.GetInviteOptions = o;
})((Ue ||= {}));
export {
  D as a,
  J as c,
  $ as d,
  U as i,
  K as l,
  Z as n,
  Y as o,
  A as r,
  X as s,
  q as t,
  j as u,
};
