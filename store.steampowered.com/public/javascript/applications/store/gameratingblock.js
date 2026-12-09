/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, Nt as n, dt as r } from "./chunk~01cfc309bf.js";
import {
  Ax as i,
  Da as a,
  Ea as o,
  Fc as s,
  Gv as c,
  Lb as l,
  Ma as ee,
  Rb as u,
  _S as d,
  _l as f,
  dS as p,
  ex as te,
  fS as m,
  gS as h,
  hS as g,
  ka as _,
  mS as v,
  pS as y,
  qv as b,
  rx as x,
  vS as S,
  va as C,
} from "./main.js";
var w = e(n(), 1),
  T = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.descriptors || p(e.M()),
        w.Message.initialize(this, t, 0, -1, [1, 2, 6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            descriptors: {
              n: 1,
              r: !0,
              q: !0,
              br: v.readString,
              bw: S.writeRepeatedString,
            },
            interactive_elements: {
              n: 2,
              r: !0,
              q: !0,
              br: v.readString,
              bw: S.writeRepeatedString,
            },
            official_id: { n: 3, br: v.readString, bw: S.writeString },
            esrb_online_music_not_rated: {
              n: 4,
              br: v.readBool,
              bw: S.writeBool,
            },
            esrb_online_interactions_not_rated: {
              n: 5,
              br: v.readBool,
              bw: S.writeBool,
            },
            descriptor_images: {
              n: 6,
              r: !0,
              q: !0,
              br: v.readEnum,
              pbr: v.readPackedEnum,
              bw: S.writeRepeatedEnum,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `AppRatingAuxData`;
    }
  },
  E = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rating_agency || p(e.M()),
        w.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rating_agency: { n: 1, br: v.readEnum, bw: S.writeEnum },
            rating: { n: 2, br: v.readString, bw: S.writeString },
            source: { n: 3, br: v.readEnum, bw: S.writeEnum },
            banned: { n: 4, br: v.readBool, bw: S.writeBool },
            required_age: { n: 5, br: v.readUint32, bw: S.writeUint32 },
            use_age_gate: { n: 6, br: v.readBool, bw: S.writeBool },
            aux_data: { n: 7, c: T },
            agency_rating: { n: 8, br: v.readEnum, bw: S.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `AppRating`;
    }
  },
  D = `TirLOrXjWHY-`,
  O = `_-5gZZ1l2Tv0-`,
  ne = e(t(), 1),
  k = r();
function A(e) {
  let t = ee({ ...e, className: e.className }, re);
  return (0, k.jsx)(`img`, { ...t });
}
var re = [
    ..._,
    {
      prop: `objectFit`,
      responsive: !0,
      className: D,
      cssProperty: `--object-fit`,
    },
    {
      prop: `objectPosition`,
      responsive: !0,
      className: O,
      cssProperty: `--object-position`,
    },
  ],
  j = `ISKtd7ho5yI-`,
  M = `oa0trKwN3-o-`,
  N = `jBf4xkdtSI8-`,
  P = `TBhKaBJLEZo-`,
  F = `ShrTG-8TFvg-`,
  I = {};
((I.arabic = () =>
  l(() => import(`./chunk~04a8fde58d.js`), [], import.meta.url)),
  (I.brazilian = () =>
    l(() => import(`./chunk~1d5790496b.js`), [], import.meta.url)),
  (I.bulgarian = () =>
    l(() => import(`./chunk~60a6416bff.js`), [], import.meta.url)),
  (I.czech = () =>
    l(() => import(`./chunk~397e5aa350.js`), [], import.meta.url)),
  (I.danish = () =>
    l(() => import(`./chunk~3038f2ee3a.js`), [], import.meta.url)),
  (I.dutch = () =>
    l(() => import(`./chunk~051efbfe8a.js`), [], import.meta.url)),
  (I.english = () =>
    l(() => import(`./chunk~90a480260a.js`), [], import.meta.url)),
  (I.finnish = () =>
    l(() => import(`./chunk~8f90f077e1.js`), [], import.meta.url)),
  (I.french = () =>
    l(() => import(`./chunk~8158e9cf52.js`), [], import.meta.url)),
  (I.german = () =>
    l(() => import(`./chunk~c321b5141a.js`), [], import.meta.url)),
  (I.greek = () =>
    l(() => import(`./chunk~9fd324cce6.js`), [], import.meta.url)),
  (I.hungarian = () =>
    l(() => import(`./chunk~1d37c78470.js`), [], import.meta.url)),
  (I.indonesian = () =>
    l(() => import(`./chunk~5eed5fbc7f.js`), [], import.meta.url)),
  (I.italian = () =>
    l(() => import(`./chunk~22aad033e0.js`), [], import.meta.url)),
  (I.japanese = () =>
    l(() => import(`./chunk~bed95db604.js`), [], import.meta.url)),
  (I.koreana = () =>
    l(() => import(`./chunk~75a7ca2a2e.js`), [], import.meta.url)),
  (I.latam = () =>
    l(() => import(`./chunk~fee28b25a6.js`), [], import.meta.url)),
  (I.malay = () =>
    l(() => import(`./chunk~83a784670f.js`), [], import.meta.url)),
  (I.norwegian = () =>
    l(() => import(`./chunk~fd1096cee3.js`), [], import.meta.url)),
  (I.polish = () =>
    l(() => import(`./chunk~6e3b9a672c.js`), [], import.meta.url)),
  (I.portuguese = () =>
    l(() => import(`./chunk~318dae3fe6.js`), [], import.meta.url)),
  (I.romanian = () =>
    l(() => import(`./chunk~0de08257b0.js`), [], import.meta.url)),
  (I.russian = () =>
    l(() => import(`./chunk~fe927517ec.js`), [], import.meta.url)),
  (I.sc_schinese = () =>
    l(() => import(`./chunk~50832146d6.js`), [], import.meta.url)),
  (I.schinese = () =>
    l(() => import(`./chunk~b219f92e58.js`), [], import.meta.url)),
  (I.spanish = () =>
    l(() => import(`./chunk~b33733d5be.js`), [], import.meta.url)),
  (I.swedish = () =>
    l(() => import(`./chunk~cbeab5ab8d.js`), [], import.meta.url)),
  (I.tchinese = () =>
    l(() => import(`./chunk~f7b8df505d.js`), [], import.meta.url)),
  (I.thai = () =>
    l(() => import(`./chunk~6012a5669f.js`), [], import.meta.url)),
  (I.turkish = () =>
    l(() => import(`./chunk~7203a98d7e.js`), [], import.meta.url)),
  (I.ukrainian = () =>
    l(() => import(`./chunk~5f378b6a71.js`), [], import.meta.url)),
  (I.vietnamese = () =>
    l(() => import(`./chunk~5b229078d9.js`), [], import.meta.url)));
async function L(e) {
  if (I[e]) return await I[e]();
}
var R = u(L),
  z = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.elanguage || p(e.M()),
        w.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            elanguage: { n: 1, br: v.readInt32, bw: S.writeInt32 },
            text: { n: 2, br: v.readString, bw: S.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `ContentSurveyLocalizedText`;
    }
  },
  B = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.customer_notes || p(e.M()),
        w.Message.initialize(this, t, 0, -1, [1, 2, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            customer_notes: { n: 1, c: z, r: !0, q: !0 },
            customer_notes_ai: { n: 2, c: z, r: !0, q: !0 },
            mature_tags: {
              n: 3,
              r: !0,
              q: !0,
              br: v.readEnum,
              pbr: v.readPackedEnum,
              bw: S.writeRepeatedEnum,
            },
            has_mature_content: { n: 4, br: v.readBool, bw: S.writeBool },
            ai_external_service_name: {
              n: 5,
              br: v.readString,
              bw: S.writeString,
            },
            ai_external_service_url: {
              n: 6,
              br: v.readString,
              bw: S.writeString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `ContentSurveyDisclosure`;
    }
  },
  V = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.survey_section || p(e.M()),
        w.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            survey_section: { n: 1, br: v.readEnum, bw: S.writeEnum },
            time_reviewed: { n: 2, br: v.readUint32, bw: S.writeUint32 },
            accountid_reviewer: { n: 3, br: v.readUint32, bw: S.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `SurveySectionReviewed`;
    }
  },
  H = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.content_category || p(e.M()),
        w.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            content_category: { n: 1, br: v.readEnum, bw: S.writeEnum },
            questionaire_categories: {
              n: 2,
              r: !0,
              q: !0,
              br: v.readEnum,
              pbr: v.readPackedEnum,
              bw: S.writeRepeatedEnum,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `GeneratedGameContent`;
    }
  },
  U = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rating_agency || p(e.M()),
        w.Message.initialize(this, t, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rating_agency: { n: 1, br: v.readString, bw: S.writeString },
            rating: { n: 2, br: v.readString, bw: S.writeString },
            required_age: { n: 3, br: v.readUint32, bw: S.writeUint32 },
            descriptors: {
              n: 4,
              r: !0,
              q: !0,
              br: v.readString,
              bw: S.writeRepeatedString,
            },
            banned: { n: 5, br: v.readBool, bw: S.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `GeneratedGameRating`;
    }
  },
  W = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.timestamp_generated || p(e.M()),
        w.Message.initialize(this, t, 0, -1, [3, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            timestamp_generated: { n: 1, br: v.readUint32, bw: S.writeUint32 },
            generated_version: { n: 2, br: v.readUint32, bw: S.writeUint32 },
            ratings: { n: 3, c: U, r: !0, q: !0 },
            content_categories: { n: 4, c: H, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `GeneratedGameRatings`;
    }
  },
  G = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.desc_code_generated || p(e.M()),
        w.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            desc_code_generated: { n: 1, br: v.readString, bw: S.writeString },
            desc_copyright_infringement_guarantee: {
              n: 2,
              br: v.readString,
              bw: S.writeString,
            },
            desc_content_moderation_strategy: {
              n: 3,
              br: v.readString,
              bw: S.writeString,
            },
            external_service_name: {
              n: 4,
              br: v.readString,
              bw: S.writeString,
            },
            external_service_url: { n: 5, br: v.readString, bw: S.writeString },
            desc_external_service_how_content_available_to_players: {
              n: 6,
              br: v.readString,
              bw: S.writeString,
            },
            desc_external_service_monetization: {
              n: 7,
              br: v.readString,
              bw: S.writeString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `AIContentSurvey`;
    }
  },
  K = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.disclosure || p(e.M()),
        w.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            disclosure: { n: 1, c: B },
            interactive_elements: {
              n: 2,
              r: !0,
              q: !0,
              br: v.readEnum,
              pbr: v.readPackedEnum,
              bw: S.writeRepeatedEnum,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `ContentSurveyAuxData`;
    }
  },
  q = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.id || p(e.M()),
        w.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { id: { n: 1, br: v.readUint32, bw: S.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `ContentDescriptor`;
    }
  },
  J = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.surveyid || p(e.M()),
        w.Message.initialize(this, t, 0, -1, [3, 11, 14, 15], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            surveyid: { n: 1, br: v.readUint64String, bw: S.writeUint64String },
            state: { n: 2, br: v.readEnum, bw: S.writeEnum },
            descriptors: { n: 3, c: q, r: !0, q: !0 },
            timestamp_started: { n: 4, br: v.readUint32, bw: S.writeUint32 },
            timestamp_updated: { n: 5, br: v.readUint32, bw: S.writeUint32 },
            timestamp_finished: { n: 6, br: v.readUint32, bw: S.writeUint32 },
            accountid: { n: 7, br: v.readUint32, bw: S.writeUint32 },
            developer_notes: { n: 8, br: v.readString, bw: S.writeString },
            keyvalues: { n: 9, br: v.readString, bw: S.writeString },
            ratings: { n: 10, c: W },
            categories: {
              n: 11,
              r: !0,
              q: !0,
              br: v.readEnum,
              pbr: v.readPackedEnum,
              bw: S.writeRepeatedEnum,
            },
            ai_survey: { n: 12, c: G },
            internal_notes: { n: 13, br: v.readString, bw: S.writeString },
            all_ratings: { n: 14, c: E, r: !0, q: !0 },
            sections_reviewed: { n: 15, c: V, r: !0, q: !0 },
            disclosure: { n: 16, c: B },
            inherited_surveyid: {
              n: 17,
              br: v.readUint64String,
              bw: S.writeUint64String,
            },
            started_from_scratch: { n: 18, br: v.readBool, bw: S.writeBool },
            survey_aux_data: { n: 19, c: K },
            source: { n: 20, br: v.readEnum, bw: S.writeEnum },
            flags: { n: 21, br: v.readUint64String, bw: S.writeUint64String },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `ContentDescriptorSurvey`;
    }
  },
  Y = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || p(e.M()),
        w.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: v.readUint32, bw: S.writeUint32 },
            include_descriptors: { n: 2, br: v.readBool, bw: S.writeBool },
            include_keyvalues: { n: 3, br: v.readBool, bw: S.writeBool },
            include_categories: { n: 4, br: v.readBool, bw: S.writeBool },
            include_ai_survey: { n: 5, br: v.readBool, bw: S.writeBool },
            include_all_ratings: { n: 6, br: v.readBool, bw: S.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAppContentDescriptors_GetActiveSurvey_Request`;
    }
  },
  ie = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || p(e.M()),
        w.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: v.readUint32, bw: S.writeUint32 },
            include_descriptors: { n: 2, br: v.readBool, bw: S.writeBool },
            include_keyvalues: { n: 3, br: v.readBool, bw: S.writeBool },
            include_categories: { n: 4, br: v.readBool, bw: S.writeBool },
            include_ai_survey: { n: 5, br: v.readBool, bw: S.writeBool },
            include_all_ratings: { n: 6, br: v.readBool, bw: S.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAppContentDescriptors_GetWorkingSurvey_Request`;
    }
  },
  X = class e extends w.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.surveyid || p(e.M()),
        w.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            surveyid: { n: 1, br: v.readUint64String, bw: S.writeUint64String },
            survey: { n: 2, c: J },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= g(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return d(e.M(), t, n);
    }
    static fromObject(t) {
      return y(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new w.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return m(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new w.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAppContentDescriptors_GetSurvey_Response`;
    }
  },
  ae;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`AppContentDescriptor.GetActiveSurvey#1`, i(Y, t, n), X, {
      bConstMethod: !0,
      ePrivilege: 7,
    });
  }
  e.GetActiveSurvey = t;
  function n(e, t, n) {
    return e.SendMsg(
      `AppContentDescriptor.GetWorkingSurvey#1`,
      i(ie, t, n),
      X,
      { bConstMethod: !0, ePrivilege: 7 },
    );
  }
  e.GetWorkingSurvey = n;
})((ae ||= {}));
var oe = new Map([
  [1, `esrb`],
  [2, `pegi`],
  [3, `bbfc`],
  [4, `usk`],
  [5, `oflc`],
  [6, `nzoflc`],
  [7, `cero`],
  [8, `kgrb`],
  [9, `gmedia`],
  [10, `dejus`],
  [11, `mda`],
  [12, `fpb`],
  [13, `csrr`],
  [14, `crl`],
  [15, `agcom`],
  [16, `igrs`],
  [17, `steam_germany`],
  [18, `steam_australia`],
  [19, `cadpa`],
]);
function se(e) {
  return oe.get(e) ?? ``;
}
function ce(e) {
  return e ? R.Localize(`#GameRating_Agency_` + e.toUpperCase()) : ``;
}
function le(e, t) {
  return !e || !t ? `` : R.Localize(`#GameRating_Rating_` + e + `_` + t);
}
function ue(e) {
  return R.Localize(`#GameRating_RARSText_` + e);
}
var de = new Map([
  [1, { strFile: `love`, strToken: `#GameRating_DescriptorImage_CERO_Love` }],
  [
    2,
    {
      strFile: `sexual_content`,
      strToken: `#GameRating_DescriptorImage_CERO_SexualContent`,
    },
  ],
  [
    3,
    {
      strFile: `violence`,
      strToken: `#GameRating_DescriptorImage_CERO_Violence`,
    },
  ],
  [
    4,
    { strFile: `horror`, strToken: `#GameRating_DescriptorImage_CERO_Horror` },
  ],
  [
    5,
    {
      strFile: `drinking_smoking`,
      strToken: `#GameRating_DescriptorImage_CERO_DrinkingSmoking`,
    },
  ],
  [
    6,
    {
      strFile: `gambling`,
      strToken: `#GameRating_DescriptorImage_CERO_Gambling`,
    },
  ],
  [7, { strFile: `crime`, strToken: `#GameRating_DescriptorImage_CERO_Crime` }],
  [8, { strFile: `drugs`, strToken: `#GameRating_DescriptorImage_CERO_Drugs` }],
  [
    9,
    {
      strFile: `language`,
      strToken: `#GameRating_DescriptorImage_CERO_Language`,
    },
  ],
]);
function fe(e) {
  let t = de.get(e);
  if (t)
    return {
      strURL: `${x.STORE_CDN_URL}public/shared/images/game_ratings/CERO/descriptors/${t.strFile}.png`,
      strAlt: R.Localize(t.strToken),
    };
}
var pe = new Map([
  [1, `#GameRating_ContentCategoryDescriptor_60`],
  [2, `#GameRating_ContentCategoryDescriptor_61`],
  [4, `#GameRating_ContentCategoryDescriptor_62`],
  [3, `#GameRating_ContentCategoryDescriptor_63`],
]);
function Z(e) {
  return e
    .map((e) => pe.get(e))
    .filter((e) => e !== void 0)
    .map((e) => R.Localize(e));
}
function me(e) {
  let t = [];
  for (let n of e) {
    let e = n.trim();
    e && !t.includes(e) && t.push(e);
  }
  return t;
}
function he(e) {
  let { rating: t } = e,
    { eAgency: n, strType: r, strRating: i } = t;
  if (i === `pending`)
    return (0, k.jsxs)(`div`, {
      className: s(j, `GameRating`),
      children: [
        (0, k.jsx)(o, {
          direction: `row`,
          justify: `between`,
          className: M,
          children: R.Localize(`#GameRating_Pending`),
        }),
        (0, k.jsx)($, { strType: r }),
      ],
    });
  let a = n === 14 ? [ue(i)] : t.rgDescriptors,
    c = t.bOnlineMusicNotRated || t.bOnlineInteractionsNotRated;
  return (0, k.jsxs)(o, {
    direction: `column`,
    gap: `3`,
    className: j,
    children: [
      n === 10
        ? t.nRequiredAge > 0 &&
          (0, k.jsx)(C, {
            size: `3`,
            contrast: `title`,
            className: s(`_1kmdTIqP7cQ-`, `RequiredAge`),
            children: R.Localize(`#GameRating_Age_DEJUS`, t.nRequiredAge),
          })
        : t.bBanned && (0, k.jsx)(ge, {}),
      !t.bBanned &&
        (0, k.jsxs)(o, {
          direction: `row`,
          gap: `3`,
          className: void 0,
          children: [
            (0, k.jsx)(`div`, {
              className: `qmtMFf1NAzU-`,
              children: (0, k.jsx)(_e, { rating: t }),
            }),
            (0, k.jsxs)(o, {
              direction: `column`,
              gap: `2`,
              children: [
                a.length > 0 &&
                  (0, k.jsx)(C, {
                    as: `p`,
                    contrast: `body`,
                    className: `TBhKaBJLEZo-`,
                    children: a.join(`
`),
                  }),
                (0, k.jsx)(ve, { rating: t }),
                c &&
                  (0, k.jsxs)(k.Fragment, {
                    children: [
                      t.bOnlineMusicNotRated &&
                        (0, k.jsx)(C, {
                          as: `p`,
                          contrast: `body`,
                          className: `TBhKaBJLEZo-`,
                          children: R.Localize(`#GameRating_OnlineMusicNotice`),
                        }),
                      t.bOnlineInteractionsNotRated &&
                        (0, k.jsx)(C, {
                          as: `p`,
                          contrast: `body`,
                          className: `TBhKaBJLEZo-`,
                          children: R.Localize(
                            `#GameRating_OnlineInteractionsNotice`,
                          ),
                        }),
                    ],
                  }),
                (0, k.jsx)(ye, { rating: t }),
              ],
            }),
          ],
        }),
      (0, k.jsx)($, { strType: r }),
    ],
  });
}
function ge() {
  return (0, k.jsx)(o, {
    direction: `row`,
    justify: `between`,
    className: M,
    children: R.LocalizeReact(
      `#GameRating_ContentClassification`,
      (0, k.jsx)(`span`, {
        className: N,
        children: R.Localize(`#GameRating_Banned`),
      }),
    ),
  });
}
function _e(e) {
  let {
    strType: t,
    strRating: n,
    strImageURL: r,
    strImageTarget: i,
  } = e.rating;
  if (n === `0` && r?.includes(`/default/`))
    return (0, k.jsx)(`div`, {
      className: F,
      children: R.Localize(`#GameRating_AllAges`),
    });
  if (!r) return null;
  let a = le(t, n);
  return i
    ? (0, k.jsx)(f, {
        href: i,
        onOKActionDescription: a,
        children: (0, k.jsx)(A, { src: r, alt: a }),
      })
    : (0, k.jsx)(A, { src: r, alt: a });
}
function ve(e) {
  let t = (e.rating.rgDescriptorImages ?? [])
    .map((e) => fe(e))
    .filter((e) => e !== void 0);
  return t.length === 0
    ? null
    : (0, k.jsx)(o, {
        direction: `row`,
        wrap: `wrap`,
        align: `start`,
        gap: `1`,
        children: t.map((e, t) =>
          (0, k.jsx)(A, { src: e.strURL, alt: e.strAlt, title: e.strAlt }, t),
        ),
      });
}
function ye(e) {
  let {
      eAgency: t,
      rgRatingInteractiveElements: n,
      rgSurveyInteractiveElements: r,
    } = e.rating,
    i = t === 1,
    a = i ? n : r;
  return a.length === 0
    ? null
    : (0, k.jsx)(Q, {
        strTitle: R.Localize(
          i
            ? `#GameRating_InteractiveElements_Title`
            : `#GameRating_ContentCategory_InteractiveElements`,
        ),
        rgElements: a,
      });
}
function be(e) {
  return (0, k.jsxs)(`div`, {
    className: j,
    children: [
      (0, k.jsx)(`div`, {
        className: M,
        children: R.Localize(`#GameRating_ContentCategories_Title`),
      }),
      (0, k.jsx)(Q, {
        strTitle: R.Localize(`#GameRating_ContentCategory_InteractiveElements`),
        rgElements: e.rgInteractiveElements,
      }),
    ],
  });
}
function Q(e) {
  return (0, k.jsxs)(a, {
    children: [
      (0, k.jsx)(C, { as: `p`, contrast: `note`, children: e.strTitle }),
      (0, k.jsx)(C, {
        as: `p`,
        contrast: `body`,
        className: P,
        children: e.rgElements.join(R.Localize(`#GameRating_ListDelimiter`)),
      }),
    ],
  });
}
function $(e) {
  let t = ce(e.strType);
  return t
    ? (0, k.jsx)(C, {
        contrast: `body`,
        size: `2`,
        className: `Agency`,
        children: R.Localize(`#GameRating_RatingBy`, t),
      })
    : null;
}
function xe(e) {
  let t = e.type || (e.agency === void 0 ? `` : se(e.agency));
  return {
    eAgency: e.agency ?? 0,
    strType: t,
    strRating: e.rating ?? ``,
    bBanned: !!e.banned,
    nRequiredAge: e.required_age ?? 0,
    rgDescriptors: e.descriptors ?? [],
    rgDescriptorImages: e.descriptor_images ?? [],
    bOnlineMusicNotRated: !!e.esrb_online_music_not_rated,
    bOnlineInteractionsNotRated: !!e.esrb_online_interactions_not_rated,
    rgRatingInteractiveElements: me(
      (e.interactive_elements ?? ``).split(/[\r\n,]+/),
    ),
    rgSurveyInteractiveElements: Z(e.survey_interactive_elements ?? []),
    strImageURL: Se(e),
    strImageTarget: e.image_target || void 0,
  };
}
function Se(e) {
  if (e.image_url)
    return `${x.STORE_CDN_URL}${e.image_url}?${e.image_target ? `v=3` : `v=2`}`;
}
function Ce(e) {
  let {
      id: t,
      eLayout: n = `rightcolumn`,
      bRatingAllowed: r,
      bHideRatingTitle: i,
    } = e,
    a = we(t, r),
    o = te();
  if ((ne.use(R.Ready()), !a)) return null;
  let s = n === `details`,
    c = o ? `block app_ratings_block` : `block`;
  return (
    s && (c = `game_rating_area details_block`),
    `rating` in a
      ? (0, k.jsxs)(`div`, {
          className: c,
          children: [
            !s &&
              (0, k.jsx)(`div`, {
                className: `responsive_block_header ratings_title`,
                style: i ? { display: `none` } : void 0,
                children: R.Localize(`#GameRating_Ratings_Title`),
              }),
            (0, k.jsx)(he, { rating: a.rating }),
          ],
        })
      : (0, k.jsx)(`div`, {
          className: c,
          children: (0, k.jsx)(be, {
            rgInteractiveElements: a.rgInteractiveElements,
          }),
        })
  );
}
function we(e, t) {
  let { data: n, isPending: r } = b(t ? e : void 0),
    i = t && r,
    a = t && !!n?.rating,
    o = Te(i || a ? void 0 : e);
  return i
    ? null
    : a && n
      ? { rating: xe(n) }
      : o.length === 0
        ? null
        : { rgInteractiveElements: o };
}
function Te(e) {
  let { data: t } = c(e);
  return Z(t?.interactive_elements ?? []);
}
export { Ce as GameRatingBlock, A as t };
