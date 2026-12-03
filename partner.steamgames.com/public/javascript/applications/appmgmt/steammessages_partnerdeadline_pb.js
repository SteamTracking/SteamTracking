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
        r.prototype.partnerid || i(r.M()),
        d.Message.initialize(this, e, 0, -1, [5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            partnerid: { n: 1, br: u.readUint32, bw: s.writeUint32 },
            accountid: { n: 13, br: u.readUint32, bw: s.writeUint32 },
            type: { n: 2, br: u.readEnum, bw: s.writeEnum },
            status: { n: 3, br: u.readEnum, bw: s.writeEnum },
            due_date: { n: 4, br: u.readUint32, bw: s.writeUint32 },
            email_days_before_due: {
              n: 5,
              r: !0,
              q: !0,
              br: u.readUint32,
              pbr: u.readPackedUint32,
              bw: s.writeRepeatedUint32,
            },
            gid: { n: 6, br: u.readFixed64String, bw: s.writeFixed64String },
            store_item_type: { n: 7, br: u.readEnum, bw: s.writeEnum },
            store_item_id: { n: 8, br: u.readUint32, bw: s.writeUint32 },
            discount_event_id: { n: 9, br: u.readUint32, bw: s.writeUint32 },
            required_rights: {
              n: 11,
              br: u.readUint64String,
              bw: s.writeUint64String,
            },
            description_jsondata: {
              n: 10,
              br: u.readString,
              bw: s.writeString,
            },
            send_email_on_creation: { n: 12, br: u.readBool, bw: s.writeBool },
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
      return `CPartnerDeadline`;
    }
  },
  p = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.deadlineid || i(r.M()),
        d.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            deadlineid: {
              n: 1,
              br: u.readFixed64String,
              bw: s.writeFixed64String,
            },
            partnerid: { n: 2, br: u.readUint32, bw: s.writeUint32 },
            accountid: { n: 8, br: u.readUint32, bw: s.writeUint32 },
            type: { n: 3, br: u.readEnum, bw: s.writeEnum },
            gid: { n: 4, br: u.readFixed64String, bw: s.writeFixed64String },
            store_item_type: { n: 5, br: u.readEnum, bw: s.writeEnum },
            store_item_id: { n: 6, br: u.readUint32, bw: s.writeUint32 },
            discount_event_id: { n: 7, br: u.readUint32, bw: s.writeUint32 },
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
      return `CPartnerDeadlineLookUpKey`;
    }
  },
  m = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.partnerid || i(r.M()),
        d.Message.initialize(this, e, 0, -1, [5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            partnerid: { n: 1, br: u.readUint32, bw: s.writeUint32 },
            accountid: { n: 6, br: u.readUint32, bw: s.writeUint32 },
            start_date: { n: 2, br: u.readUint32, bw: s.writeUint32 },
            end_date: { n: 3, br: u.readUint32, bw: s.writeUint32 },
            include_complete: { n: 4, br: u.readBool, bw: s.writeBool },
            lookup_key: { n: 5, c: p, r: !0, q: !0 },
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
      return `CPartnerDeadline_GetDeadlinesForPartner_Request`;
    }
  },
  h = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.deadlines || i(r.M()),
        d.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { deadlines: { n: 1, c: g, r: !0, q: !0 } },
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
      return `CPartnerDeadline_GetDeadlinesForPartner_Response`;
    }
  },
  g = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.deadlineid || i(r.M()),
        d.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            deadlineid: {
              n: 1,
              br: u.readFixed64String,
              bw: s.writeFixed64String,
            },
            data: { n: 2, c: f },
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
      return `CPartnerDeadline_GetDeadlinesForPartner_Response_Result`;
    }
  },
  _ = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.type || i(r.M()),
        d.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            type: { n: 1, br: u.readEnum, bw: s.writeEnum },
            start_date: { n: 2, br: u.readUint32, bw: s.writeUint32 },
            end_date: { n: 3, br: u.readUint32, bw: s.writeUint32 },
            include_complete: { n: 4, br: u.readBool, bw: s.writeBool },
            store_item_type: { n: 7, br: u.readEnum, bw: s.writeEnum },
            store_item_id: { n: 8, br: u.readUint32, bw: s.writeUint32 },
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
      return `CPartnerDeadline_GetDeadlineByTimeRange_Request`;
    }
  },
  v = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.deadlines || i(r.M()),
        d.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { deadlines: { n: 1, c: y, r: !0, q: !0 } },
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
      return `CPartnerDeadline_GetDeadlineByTimeRange_Response`;
    }
  },
  y = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.deadlineid || i(r.M()),
        d.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            deadlineid: {
              n: 1,
              br: u.readFixed64String,
              bw: s.writeFixed64String,
            },
            data: { n: 2, c: f },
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
      return `CPartnerDeadline_GetDeadlineByTimeRange_Response_Result`;
    }
  },
  b = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.state || i(r.M()),
        d.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            state: { n: 1, br: u.readEnum, bw: s.writeEnum },
            accountid: { n: 2, br: u.readUint32, bw: s.writeUint32 },
            key_json: { n: 3, br: u.readString, bw: s.writeString },
            partnerid: { n: 4, br: u.readUint32, bw: s.writeUint32 },
            rtime_create: { n: 5, br: u.readUint32, bw: s.writeUint32 },
            rtime_validity: { n: 6, br: u.readUint32, bw: s.writeUint32 },
            dismiss_id: {
              n: 7,
              br: u.readFixed64String,
              bw: s.writeFixed64String,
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
      return `CDismissPinData`;
    }
  },
  x = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.dismiss_list || i(r.M()),
        d.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { dismiss_list: { n: 1, c: b, r: !0, q: !0 } },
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
      return `CPartnerDismiss_CreateDismiss_Request`;
    }
  },
  S = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.dismiss_list || i(r.M()),
        d.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { dismiss_list: { n: 1, c: b, r: !0, q: !0 } },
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
      return `CPartnerDismiss_CreateDismiss_Response`;
    }
  },
  C = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.partnerid || i(r.M()),
        d.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            partnerid: { n: 1, br: u.readUint32, bw: s.writeUint32 },
            accountid: { n: 2, br: u.readUint32, bw: s.writeUint32 },
            rtime_after: { n: 3, br: u.readUint32, bw: s.writeUint32 },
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
      return `CPartnerDismiss_GetDismissTimeRange_Request`;
    }
  },
  w = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.dismiss_list || i(r.M()),
        d.Message.initialize(this, e, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: { dismiss_list: { n: 1, c: b, r: !0, q: !0 } },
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
      return `CPartnerDismiss_GetDismissTimeRange_Response`;
    }
  },
  T = class r extends d.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(),
        r.prototype.dismiss_id || i(r.M()),
        d.Message.initialize(this, e, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (r.sm_m ||= {
          proto: r,
          fields: {
            dismiss_id: {
              n: 7,
              br: u.readFixed64String,
              bw: s.writeFixed64String,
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
      return `CPartnerDismiss_DeleteDismiss_Request`;
    }
  },
  E = class e extends d.Message {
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
      return `CPartnerDismiss_DeleteDismiss_Response`;
    }
  },
  D;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(
      `PartnerDeadline.GetDeadlinesForPartner#1`,
      c(m, t, n),
      h,
      { bConstMethod: !0, ePrivilege: 1 },
    );
  }
  e.GetDeadlinesForPartner = t;
  function n(e, t, n) {
    return e.SendMsg(
      `PartnerDeadline.GetDeadlineByTimeRange#1`,
      c(_, t, n),
      v,
      { bConstMethod: !0, ePrivilege: 4 },
    );
  }
  e.GetDeadlineByTimeRange = n;
})((D ||= {}));
var O;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`PartnerDismiss.CreateDismiss#1`, c(x, t, n), S, {
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.CreateDismiss = t;
  function n(e, t, n) {
    return e.SendMsg(`PartnerDismiss.GetDismissTimeRange#1`, c(C, t, n), w, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.GetDismissTimeRange = n;
  function r(e, t, n) {
    return e.SendMsg(`PartnerDismiss.DeleteDismiss#1`, c(T, t, n), E, {
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.DeleteDismiss = r;
})((O ||= {}));
export { O as a, C as i, x as n, T as r, b as t };
