/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  $ as e,
  At as t,
  Gt as n,
  Jt as r,
  Kt as i,
  Q as a,
  Qt as o,
  W as s,
  Wt as c,
  X as l,
  Xt as u,
  Yt as d,
  Zt as f,
  bt as p,
  cn as m,
  it as h,
  j as g,
  lt as _,
  pt as ee,
  qt as v,
  rt as y,
  vt as b,
  yt as x,
} from "./chunk~de7f2df91c.js";
import { O as S, t as C } from "./chunk~25a6634263.js";
import { a as te } from "./chunk~68b7e78d68.js";
import {
  Bt as w,
  Ft as ne,
  Gt as T,
  Kt as E,
  l as D,
  mn as O,
  nn as k,
  on as re,
  sn as ie,
} from "./chunk~1fa4b8f2ff.js";
import { _ as ae } from "./chunk~0a99e05c44.js";
import { Q as oe, Sn as se, xn as ce } from "./chunk~6b8ddcaac8.js";
import { t as le } from "./chunk~c0bc1e08f9.js";
import { i as A } from "./chunk~8fb30ea08b.js";
import { t as j } from "./chunk~ede3e357a2.js";
import { t as ue } from "./chunk~9aa05d2c7d.js";
import { t as de } from "./chunk~4406a7b793.js";
import {
  C as M,
  H as fe,
  I as pe,
  L as me,
  W as he,
  g as N,
  k as ge,
  z as _e,
} from "./chunk~31ad425656.js";
import { r as ve } from "./chunk~b390ee0f78.js";
import { i as ye, r as be, t as xe } from "./chunk~9fc22a4638.js";
import { t as P } from "./chunk~bd90a5fce7.js";
import { a as Se, r as F, u as Ce } from "./chunk~44f252525d.js";
import { n as we, o as Te, s as Ee } from "./chunk~fc8a9e4879.js";
import { t as De } from "./chunk~e29b7ee76a.js";
import { t as I } from "./chunk~726542bc75.js";
import { r as L } from "./chunk~8681f5c764.js";
import { l as Oe } from "./chunk~2201b8cb3d.js";
import { t as ke } from "./chunk~f4e4ed5c17.js";
import { t as R } from "./chunk~c55709d290.js";
import { r as Ae } from "./chunk~af36c62e9f.js";
import { t as z } from "./chunk~eefd71512b.js";
import "./chunk~a6b9ae1345.js";
import { r as je, t as Me } from "./chunk~70c16cc80c.js";
import { r as Ne } from "./chunk~2f8c67b4de.js";
import { a as Pe, r as Fe } from "./chunk~0111fcd096.js";
import "./chunk~739842ca30.js";
import { t as Ie } from "./chunk~93fc7377c2.js";
import { t as Le } from "./chunk~3ee5188744.js";
import { i as Re, r as ze, t as Be } from "./chunk~d382bdf2cf.js";
import { t as Ve } from "./chunk~59af5622dd.js";
import { t as He } from "./chunk~58c6c52d52.js";
import {
  A as Ue,
  N as B,
  T as We,
  f as Ge,
  r as Ke,
  t as qe,
  x as Je,
} from "./chunk~6110f63e8e.js";
import { t as V } from "./chunk~f8f9713b0c.js";
import { t as Ye } from "./chunk~9b35b2d482.js";
import { i as Xe } from "./chunk~de7a25f8e2.js";
import { i as Ze, n as Qe, r as $e, t as et } from "./chunk~8c0cff8a60.js";
import { n as tt } from "./chunk~91ae5e1167.js";
import {
  _ as nt,
  a as rt,
  c as it,
  d as at,
  f as ot,
  g as st,
  l as ct,
  n as lt,
  o as ut,
  s as dt,
  t as ft,
  u as pt,
} from "./chunk~87cd89c815.js";
import { a as H, r as U, t as mt } from "./chunk~8255136f90.js";
import { a as ht, i as gt, r as _t, s as vt } from "./chunk~ec644f97c6.js";
import { a as yt, n as bt, o as xt, t as W } from "./chunk~4f3a47e991.js";
var G = m(t(), 1),
  St = new Set();
function Ct() {
  for (let e of St) e(location.search);
}
function wt() {
  let [e, t] = (0, G.useState)(location.search);
  return (
    (0, G.useEffect)(() => {
      function e() {
        t(location.search);
      }
      return (
        St.add(t),
        window.addEventListener(`popstate`, e),
        t(location.search),
        () => {
          (St.delete(t), window.removeEventListener(`popstate`, e));
        }
      );
    }, []),
    e
  );
}
function Tt(e, t) {
  let n = wt();
  return [
    (0, G.useMemo)(() => {
      let r = new URLSearchParams(n.substring(1)).get(e);
      return r == null
        ? t
        : t == null
          ? r
          : typeof t == `boolean`
            ? t.constructor(r !== `false`)
            : t.constructor(r);
    }, [e, t, n]),
    G.useCallback(
      (t, n = !1) => {
        let r = new URLSearchParams(location.search.substring(1));
        if (t != null) {
          if (r.get(e) == t) return;
          r.set(e, String(t));
        } else {
          if (!r.has(e)) return;
          r.delete(e);
        }
        (n
          ? history.replaceState(
              history.state,
              ``,
              decodeURIComponent(`${window.location.pathname}?${r}`),
            )
          : history.pushState(
              history.state,
              ``,
              decodeURIComponent(`${window.location.pathname}?${r}`),
            ),
          (0, G.startTransition)(Ct));
      },
      [e],
    ),
  ];
}
var K = m(o(), 1),
  Et = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_event_gid || c(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_event_gid: {
              n: 1,
              br: v.readFixed64String,
              bw: f.writeFixed64String,
            },
            steamid: {
              n: 2,
              br: v.readFixed64String,
              bw: f.writeFixed64String,
            },
            registration_group_id: {
              n: 3,
              br: v.readUint32,
              bw: f.writeUint32,
            },
            registration_session_id: {
              n: 4,
              br: v.readUint32,
              bw: f.writeUint32,
            },
            guest_count: { n: 5, br: v.readUint32, bw: f.writeUint32 },
            jsondata: { n: 7, br: v.readString, bw: f.writeString },
            skip_email: { n: 8, br: v.readBool, bw: f.writeBool },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_UpdateRegistration_Request`;
    }
  },
  Dt = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), K.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_UpdateRegistration_Response`;
    }
  },
  Ot = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_event_gid || c(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_event_gid: {
              n: 1,
              br: v.readFixed64String,
              bw: f.writeFixed64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_GetAvailability_Request`;
    }
  },
  kt = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.availability || c(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { availability: { n: 1, c: At, r: !0, q: !0 } },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_GetAvailability_Response`;
    }
  },
  At = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.group_id || c(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            group_id: { n: 1, br: v.readUint32, bw: f.writeUint32 },
            session_id: { n: 2, br: v.readUint32, bw: f.writeUint32 },
            guest_count: { n: 3, br: v.readUint32, bw: f.writeUint32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_GetAvailability_Response_Session`;
    }
  },
  jt = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_event_gid || c(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_event_gid: {
              n: 1,
              br: v.readFixed64String,
              bw: f.writeFixed64String,
            },
            steamid: {
              n: 2,
              br: v.readFixed64String,
              bw: f.writeFixed64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_GetRegistrations_Request`;
    }
  },
  Mt = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.registrations || c(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { registrations: { n: 1, c: Nt, r: !0, q: !0 } },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_GetRegistrations_Response`;
    }
  },
  Nt = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.group_id || c(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            group_id: { n: 1, br: v.readUint32, bw: f.writeUint32 },
            session_id: { n: 2, br: v.readUint32, bw: f.writeUint32 },
            steamid: {
              n: 3,
              br: v.readFixed64String,
              bw: f.writeFixed64String,
            },
            guests_registered: { n: 4, br: v.readUint32, bw: f.writeUint32 },
            jsondata: { n: 5, br: v.readString, bw: f.writeString },
            rt_attendance_marked: { n: 6, br: v.readUint32, bw: f.writeUint32 },
            attendance_count: { n: 7, br: v.readUint32, bw: f.writeUint32 },
            guests_attendance: { n: 8, br: v.readString, bw: f.writeString },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_GetRegistrations_Response_Registration`;
    }
  },
  Pt = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_event_gid || c(e.M()),
        K.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_event_gid: {
              n: 1,
              br: v.readFixed64String,
              bw: f.writeFixed64String,
            },
            steamid: {
              n: 2,
              br: v.readFixed64String,
              bw: f.writeFixed64String,
            },
            accountids: {
              n: 3,
              r: !0,
              q: !0,
              br: v.readUint32,
              pbr: v.readPackedUint32,
              bw: f.writeRepeatedUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_EmailInvitees_Request`;
    }
  },
  Ft = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.num_emailed || c(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            num_emailed: { n: 1, br: v.readUint32, bw: f.writeUint32 },
            num_skipped: { n: 2, br: v.readUint32, bw: f.writeUint32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_EmailInvitees_Response`;
    }
  },
  It = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_event_gid || c(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_event_gid: {
              n: 1,
              br: v.readFixed64String,
              bw: f.writeFixed64String,
            },
            steamid: {
              n: 2,
              br: v.readFixed64String,
              bw: f.writeFixed64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CParterMeetSteam_TestFireEmails_Request`;
    }
  },
  Lt = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sessionids || c(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            sessionids: {
              n: 1,
              r: !0,
              q: !0,
              br: v.readUint32,
              pbr: v.readPackedUint32,
              bw: f.writeRepeatedUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CParterMeetSteam_TestFireEmails_Response`;
    }
  },
  Rt = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rt_oldest_date || c(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rt_oldest_date: { n: 1, br: v.readUint32, bw: f.writeUint32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_GetSaleEventOrganizers_Request`;
    }
  },
  zt = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid || c(e.M()),
        K.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid: { n: 1, br: v.readUint32, bw: f.writeUint32 },
            clan_event_gids: {
              n: 2,
              r: !0,
              q: !0,
              br: v.readFixed64String,
              pbr: v.readPackedFixed64String,
              bw: f.writeRepeatedFixed64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleEventOrganizerInfo`;
    }
  },
  Bt = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.info || c(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { info: { n: 1, c: zt, r: !0, q: !0 } },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_GetSaleEventOrganizers_Response`;
    }
  },
  Vt = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountids || c(e.M()),
        K.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountids: {
              n: 1,
              r: !0,
              q: !0,
              br: v.readUint32,
              pbr: v.readPackedUint32,
              bw: f.writeRepeatedUint32,
            },
            partnerids: {
              n: 2,
              r: !0,
              q: !0,
              br: v.readUint32,
              pbr: v.readPackedUint32,
              bw: f.writeRepeatedUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_GetBatchPartnerEmailAndName_Request`;
    }
  },
  Ht = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid || c(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid: { n: 1, br: v.readUint32, bw: f.writeUint32 },
            partnerid: { n: 2, br: v.readUint32, bw: f.writeUint32 },
            realname: { n: 3, br: v.readString, bw: f.writeString },
            email: { n: 4, br: v.readString, bw: f.writeString },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerEmailAndName`;
    }
  },
  Ut = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.info || c(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { info: { n: 1, c: Ht, r: !0, q: !0 } },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return i(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, r) {
      return n(e.MBF(), t, r);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPartnerMeetSteam_GetBatchPartnerEmailAndName_Response`;
    }
  },
  q;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`PartnerMeetSteam.UpdateRegistration#1`, p(Et, t, n), Dt, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.UpdateRegistration = t;
  function n(e, t, n) {
    return e.SendMsg(`PartnerMeetSteam.GetAvailability#1`, p(Ot, t, n), kt, {
      bConstMethod: !0,
      ePrivilege: 0,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.GetAvailability = n;
  function r(e, t, n) {
    return e.SendMsg(`PartnerMeetSteam.GetRegistrations#1`, p(jt, t, n), Mt, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.GetRegistrations = r;
  function i(e, t, n) {
    return e.SendMsg(`PartnerMeetSteam.EmailInvitees#1`, p(Pt, t, n), Ft, {
      ePrivilege: 4,
    });
  }
  e.EmailInvitees = i;
  function a(e, t, n) {
    return e.SendMsg(`PartnerMeetSteam.TestFireEmails#1`, p(It, t, n), Lt, {
      ePrivilege: 4,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.TestFireEmails = a;
  function o(e, t, n) {
    return e.SendMsg(
      `PartnerMeetSteam.GetSaleEventOrganizers#1`,
      p(Rt, t, n),
      Bt,
      { bConstMethod: !0, ePrivilege: 4, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetSaleEventOrganizers = o;
  function s(e, t, n) {
    return e.SendMsg(
      `PartnerMeetSteam.GetBatchPartnerEmailAndName#1`,
      p(Vt, t, n),
      Ut,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetBatchPartnerEmailAndName = s;
})((q ||= {}));
var J = m(ke());
function Wt(e, t = !1) {
  let [n, r = `00:00:00`] = e.trim().split(/\s+/),
    [i, a, o] = n.split(`-`).map(Number),
    [s, c, l] = r.split(`:`).map(Number),
    u = t
      ? Date.UTC(i, a - 1, o, s, c, l ?? 0)
      : new Date(i, a - 1, o, s, c, l ?? 0).getTime();
  return Math.floor(u / 1e3);
}
function Gt() {
  let [e] = G.useState(() => a(`events_list`, `application_config`)),
    [t] = Ae(`filter`),
    n = Fe(),
    [r, i] = G.useMemo(() => {
      let t = [],
        r = [];
      return (
        e.forEach((e) => {
          e.endtime && Wt(e.endtime) < n ? r.push(e) : t.push(e);
        }),
        [r, t]
      );
    }, [e, n]);
  return {
    rgOldEvents: r,
    rgEvents: i,
    selectConference: (0, G.useMemo)(
      () => e.find((e) => e.id === t?.toLocaleLowerCase()),
      [e, t],
    ),
  };
}
function Kt(e) {
  return [`usePartnerRevAndBestAppSlow`, e];
}
async function qt(e) {
  let t = `${y.PARTNER_BASE_URL}/meetsteam/ajaxfetchpartnerdetails`,
    n = { sessionid: l(), partnerid: e };
  return (await J.default.get(t, { params: n }))?.data?.data;
}
function Jt(e) {
  let t = j({ queryKey: Kt(e), queryFn: async () => qt(e), enabled: !!e });
  return t.isLoading ? null : t.data;
}
function Yt(e, t) {
  return e.getQueryData([`usePartnerRevAndBestAppSlow`, t]);
}
function Xt(e, t, n) {
  return j({
    queryKey: [`useMeetSteamGetAllRegistration`, t, n],
    queryFn: async () => {
      let n = x.Init(jt);
      n.Body().set_clan_event_gid(t);
      let r = await q.GetRegistrations(e, n);
      return r.BSuccess()
        ? r
            .Body()
            .registrations()
            .map((e) => e.toObject())
        : [];
    },
    enabled: t != null && n != 0,
  });
}
function Zt(e) {
  let t = j({
    queryKey: [`useMeetSteamSaleOperators`],
    queryFn: async () => {
      let t = x.Init(Rt),
        n = new Date();
      (n.setFullYear(n.getFullYear() - 2), t.Body().set_rt_oldest_date(0));
      let r = await q.GetSaleEventOrganizers(e, t);
      return r.BSuccess()
        ? r
            .Body()
            .info()
            .map((e) => e.toObject())
        : [];
    },
  });
  return t.isLoading ? null : t.data;
}
function Qt(e) {
  let [t, n] = (0, G.useState)(!1),
    [r, i] = (0, G.useState)(0),
    a = A();
  return (
    (0, G.useEffect)(() => {
      (async () => {
        let t = 0;
        for (let n of e) {
          let e = n.results.partner_id;
          (new C(n.steamid).GetAccountID(),
            await Promise.all([
              bt(e),
              a.prefetchQuery({ queryKey: Kt(e), queryFn: async () => qt(e) }),
              it(a, e),
            ]),
            ++t,
            i(t));
        }
        n(!0);
      })();
    }, [a, e]),
    { bComplete: t, nCount: r }
  );
}
var $t = m(Pe()),
  en = `ANKJ3z6hmzE-`,
  tn = `Wqwr2wBU5l4-`,
  nn = `qjW9VuTG-ok-`,
  rn = `BKpSlMPxT2U-`,
  an = `zCTRiSHH0GY-`,
  on = `iEL3fKaVlyw-`,
  sn = `OW-hVnCR7gA-`,
  cn = `Ct0fFffDoxk-`,
  ln = `eQA2L6b-b-s-`,
  un = `KurbwRHiVjM-`,
  dn = `ZjfFKCtIfsE-`,
  fn = `mkPZr6a6FgQ-`,
  pn = `GPfndBivMVM-`,
  mn = `N4NsybcgJ9c-`,
  hn = `JE--rcF4UwQ-`,
  Y = b();
function gn(e) {
  let t = _n();
  return (0, Y.jsx)(`div`, {
    children: (0, Y.jsx)(`ol`, {
      children: Array.from(t.entries()).map(([e, t]) =>
        (0, Y.jsx)(
          `li`,
          {
            children: (0, Y.jsx)(`a`, {
              href: `${y.PARTNER_BASE_URL}meetsteam/surveyresults/${e}`,
              target: `_blank`,
              children: t,
            }),
          },
          e,
        ),
      ),
    }),
  });
}
function _n() {
  let [e] = (0, G.useState)(() => {
    let e = a(`survey_list`, `application_config`) || {},
      t = new Map();
    for (let n of Object.keys(e)) t.set(n, e[n]);
    return t;
  });
  return e;
}
var vn = G.createContext(void 0);
function yn(e) {
  let { children: t } = e,
    [n, r] = Tt(`showpastevents`, !1);
  return (0, Y.jsx)(vn.Provider, {
    value: { bShowArchived: n, setShowArchived: r },
    children: t,
  });
}
var bn = () => {
    let e = (0, G.useContext)(vn);
    if (!e)
      throw Error(
        `useMeetSteamArchived must be used within MeetSteamArchivedProvider`,
      );
    return e;
  },
  xn = `YH1NKi9pxv8-`,
  Sn = `NA245EcdHK8-`,
  Cn = `mGaVwRTYiGU-`,
  wn = `mV7eMKSof-E-`,
  Tn = `_57Jpn4Iw0WA-`,
  En = `hEpVF2SPtdY-`,
  Dn = `sUZ3T3HpmCo-`,
  On = `QtPZ-KRM8jg-`,
  kn = class e {
    m_steamInterface;
    GetSaleFeatureTransport() {
      return this.m_steamInterface;
    }
    static s_Singleton;
    static Get() {
      return ((e.s_Singleton ||= new e()), e.s_Singleton);
    }
    constructor() {
      this.m_steamInterface = Me(new je(y.WEBAPI_BASE_URL));
    }
  };
function An() {
  return kn.Get().GetSaleFeatureTransport().GetServiceTransport();
}
async function jn(e) {
  let t = { sessionid: l(), gids: e },
    n = `${s.PARTNER_BASE_URL}meetsteam/admin/ajaxgetregistrations`,
    r = await fetch(n, {
      method: `POST`,
      headers: { "Content-Type": `application/json` },
      body: JSON.stringify(t),
    });
  if (!r.ok)
    throw Error(`Failed to read registrations for gids ${e.join(`,`)}`);
  let i = await r.json();
  if (i.success != 1)
    throw Error(
      `Failed to read registrations for gids ${e.join(`,`)}: ${i.msg}`,
    );
  return i.lists ?? [];
}
function Mn(e) {
  return j({
    queryKey: [],
    queryFn: async () => await jn(e),
    enabled: e && e.length > 0,
  });
}
async function Nn(e) {
  let t = `${s.PARTNER_BASE_URL}meetsteam/admin/ajaxgetpartnersforaccount?accountid=${e}`,
    n = await fetch(t);
  if (!n.ok) throw Error(`Failed to read the partner list for account ${e}`);
  let r = await n.json();
  if (r.success != 1)
    throw Error(`Failed to read the partner list for account ${e}: ${r.msg}`);
  return r.partners ?? [];
}
function Pn(e) {
  return j({
    queryKey: [`MeetSteamPartnersForAccount`, e],
    queryFn: () => Nn(e),
    enabled: e > 0,
  });
}
function Fn(e) {
  let t = e.trim();
  if (!/^\d+$/.test(t)) return 0;
  if (Number(t) > 4294967295) {
    let e = new C(t);
    return e.BIsValid() && e.BIsIndividualAccount() ? e.GetAccountID() : 0;
  }
  return Number(t);
}
function In(e) {
  let { hideModal: t, gid: n } = e,
    [r, i] = (0, G.useState)(!1),
    [a, o] = (0, G.useState)(null),
    [s, c] = G.useState(``),
    [l, u] = G.useState(``),
    [d, f] = G.useState(``),
    [p, m] = G.useState(!1),
    h = at(s),
    g = Fn(h),
    _ = !!h.trim() && !g,
    ee = An(),
    v = Pn(g),
    b = v.data,
    x = j({
      queryKey: [`MeetSteamInviteDirectDialog`, n, g],
      queryFn: async () => {
        let e = {
            steamid: C.InitFromAccountID(g, y.EUNIVERSE).ConvertTo64BitString(),
            gid: n,
            type: 6,
          },
          t = await Ze.GetUserActionData(ee, e);
        return t.BSuccess() && t.Body().jsondata()
          ? JSON.parse(t.Body().jsondata())
          : {};
      },
      enabled: !!n && g > 0,
    });
  return (
    G.useEffect(() => {
      if (!x.isLoading && x.isSuccess) {
        let e = b?.length == 1 ? b[0].partnerid.toString() : ``;
        (u(x.data.partner_id ? x.data.partner_id.toString() : e),
          f(x.data.email_override ?? ``),
          m(x.data.allow_registration_if_full ?? !1));
      }
    }, [x.isLoading, x.isSuccess, x.data, b]),
    (0, Y.jsxs)(D, {
      strTitle: `Invite User`,
      bOKDisabled: !g || r || x.isLoading,
      onOK: async () => {
        i(!0);
        let e = await Hn(
            n,
            [
              {
                nAccountID: g,
                nPartnerID: Number.parseInt(l) > 0 ? Number.parseInt(l) : 0,
                strEmailOverride: d,
                bAllowRegistrationIfFull: p,
              },
            ],
            !0,
          ),
          r = e && e.success == 1;
        (r || o(`We hit error during invite, check console: ` + e?.msg),
          i(!1),
          x.refetch(),
          r && t());
      },
      onCancel: t,
      children: [
        !!a && (0, Y.jsx)(`div`, { className: void 0, children: a }),
        !r &&
          (0, Y.jsxs)(Y.Fragment, {
            children: [
              (0, Y.jsx)(`div`, {
                children: `Saving sends an invitation email to this account only, and only if it has not been sent one for this event already. It does not send the invitation emails queued for anyone else. Use the Invitation And Registration Status dialog for those.`,
              }),
              (0, Y.jsx)(w, {
                type: `text`,
                label: `Account ID or Steam ID`,
                description: `Accepts either the 32-bit account id or the 64-bit steam id`,
                onChange: (e) => c(e.currentTarget.value),
                value: s,
              }),
              _ &&
                (0, Y.jsx)(`div`, {
                  className: void 0,
                  children: `That is not a valid account id or steam id.`,
                }),
              g != 0 && (0, Y.jsx)(Ln, { nAccountID: g }),
              g != 0 &&
                !x.isLoading &&
                (0, Y.jsxs)(Y.Fragment, {
                  children: [
                    (0, Y.jsx)(w, {
                      type: `number`,
                      label: `Partner ID (optional)`,
                      onChange: (e) => u(e.currentTarget.value),
                      value: l,
                    }),
                    (0, Y.jsx)(Rn, {
                      rgPartners: b,
                      bLoading: v.isLoading,
                      bFailed: v.isError,
                      strPartnerID: l,
                      SetPartnerID: u,
                    }),
                    (0, Y.jsx)(w, {
                      type: `text`,
                      label: `Email override (optional)`,
                      onChange: (e) => f(e.currentTarget.value.trim()),
                      value: d,
                    }),
                    (0, Y.jsx)(E, {
                      controlled: !0,
                      checked: p,
                      onChange: m,
                      label: `Allow if registration is full`,
                    }),
                  ],
                }),
            ],
          }),
        r &&
          (0, Y.jsx)(z, {
            size: `small`,
            position: `center`,
            string: M(`#Saving`),
          }),
        x.isLoading &&
          (0, Y.jsx)(z, {
            size: `small`,
            position: `center`,
            string: M(`#Loading`),
          }),
      ],
    })
  );
}
function Ln(e) {
  let { nAccountID: t } = e,
    [n, r] = ht(t);
  if (r)
    return (0, Y.jsx)(z, {
      size: `small`,
      position: `center`,
      string: M(`#Loading`),
    });
  if (!n)
    return (0, Y.jsx)(`div`, {
      className: void 0,
      children: `We could not find an account for ${t}.`,
    });
  let i = C.InitFromAccountID(t, y.EUNIVERSE).ConvertTo64BitString();
  return (0, Y.jsxs)(`div`, {
    className: Sn,
    children: [
      (0, Y.jsx)(`img`, {
        className: Cn,
        src: n.avatar_url?.replace(/\.jpg$/, `_medium.jpg`),
      }),
      (0, Y.jsxs)(`div`, {
        children: [
          (0, Y.jsx)(`div`, { className: wn, children: n.persona_name }),
          (0, Y.jsx)(`a`, {
            href: `${y.SUPPORT_BASE_URL}account/overview/${i}`,
            target: `_blank`,
            rel: `noopener noreferrer`,
            children: `Account ${t} / SteamID ${i}`,
          }),
        ],
      }),
    ],
  });
}
function Rn(e) {
  let {
    rgPartners: t,
    bLoading: n,
    bFailed: r,
    strPartnerID: i,
    SetPartnerID: a,
  } = e;
  return n
    ? (0, Y.jsx)(z, {
        size: `small`,
        position: `center`,
        string: `Looking up partner membership`,
      })
    : r
      ? (0, Y.jsx)(`div`, {
          className: En,
          children: `We could not look up partner membership, enter the partner id above.`,
        })
      : !t || t.length == 0
        ? (0, Y.jsx)(`div`, {
            className: En,
            children: `This account is not a member of any partner.`,
          })
        : (0, Y.jsxs)(`div`, {
            className: Tn,
            children: [
              (0, Y.jsx)(`div`, {
                className: En,
                children: `Member of, click to use:`,
              }),
              t.map((e) =>
                (0, Y.jsxs)(
                  `a`,
                  {
                    href: `#`,
                    className: g(Dn, e.partnerid.toString() == i ? On : ``),
                    onClick: (t) => {
                      (t.preventDefault(), a(e.partnerid.toString()));
                    },
                    children: [e.partner_name, ` (`, e.partnerid, `)`],
                  },
                  e.partnerid,
                ),
              ),
            ],
          });
}
function zn(e) {
  let { hideModal: t, gid: n } = e,
    [r, i] = (0, G.useState)(null),
    [a, o] = (0, G.useState)(!1),
    [s, c] = (0, G.useState)(null),
    [l, u] = (0, G.useState)(null),
    [d, f] = (0, G.useState)(null);
  return (0, Y.jsxs)(D, {
    strTitle: `Invite Users`,
    bOKDisabled: !r || r.length == 0 || l != null,
    strCancelButtonText: l === null ? `Cancel` : `Close`,
    onOK: async () => {
      o(!0);
      let e = await Hn(n, r, !1);
      (e?.success == 1
        ? (u(e.rgInvitedAccounts.length), f(e.rgSkippedAccounts.length))
        : c(`We hit error during invite, check console: ` + e?.msg),
        o(!1));
    },
    onCancel: () => {
      (u(null), f(null), o(!1), i(null), t());
    },
    children: [
      !!s && (0, Y.jsx)(`div`, { className: void 0, children: s }),
      l != null &&
        (0, Y.jsxs)(`div`, {
          children: [
            `Invited `,
            I(l),
            ` accounts, skipped previously invited `,
            I(d),
          ],
        }),
      a &&
        (0, Y.jsx)(z, {
          size: `small`,
          position: `center`,
          string: M(`#Saving`),
        }),
      (0, Y.jsx)(`div`, {
        children: `Saving sends an invitation email to the accounts imported here that have not been sent one for this event already. It does not send the invitation emails queued for anyone else on the event.`,
      }),
      r == null
        ? (0, Y.jsx)(Vn, { setInvites: i })
        : (0, Y.jsx)(Bn, { rgInvites: r }),
    ],
  });
}
function Bn(e) {
  let { rgInvites: t } = e;
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsxs)(`div`, {
        children: [`Total Invites Parsed: `, t.length, ` `],
      }),
      (0, Y.jsxs)(`table`, {
        children: [
          (0, Y.jsx)(`thead`, {
            children: (0, Y.jsxs)(`tr`, {
              children: [
                (0, Y.jsx)(`th`, { children: `AccountID` }),
                (0, Y.jsx)(`th`, { children: `PartnerID` }),
                (0, Y.jsx)(`th`, { children: `Email Override` }),
              ],
            }),
          }),
          (0, Y.jsx)(`tbody`, {
            children: t.map((e, t) =>
              (0, Y.jsxs)(
                `tr`,
                {
                  children: [
                    (0, Y.jsx)(`td`, { children: e.nAccountID }),
                    (0, Y.jsx)(`td`, { children: e.nPartnerID }),
                    (0, Y.jsx)(`td`, { children: e.strEmailOverride }),
                  ],
                },
                `invite` + e.nAccountID + `_` + t,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function Vn(e) {
  let { setInvites: t } = e;
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(`div`, {
        children: `Format for CSV File, please use the template below:`,
      }),
      (0, Y.jsxs)(`ul`, {
        children: [
          (0, Y.jsxs)(`li`, {
            children: [
              (0, Y.jsx)(`b`, { children: `nAccountID` }),
              ` - required, 32-bit integer value, not the 64-bit steam id`,
            ],
          }),
          (0, Y.jsxs)(`li`, {
            children: [
              (0, Y.jsx)(`b`, { children: `nPartnerID` }),
              ` - (preferred for biz contact)`,
            ],
          }),
          (0, Y.jsxs)(`li`, {
            children: [
              (0, Y.jsx)(`b`, { children: `strOverrideEmail` }),
              ` - (optional, we wil use the email associated with the account and partner or the steamid itself)`,
            ],
          }),
        ],
      }),
      (0, Y.jsx)(`br`, {}),
      (0, Y.jsx)(`a`, {
        href: `#`,
        onClick: async (e) => {
          (e.preventDefault(), e.stopPropagation());
          let t = [];
          (t.push([`nAccountID`, `nPartnerID`, `strEmailOverride`]),
            t.push([`388445686`, `1`, `adils@valvesoftware.com`]),
            V.WriteCSVToFile(t, `invite_template.csv`));
        },
        children: `Download Template Example`,
      }),
      (0, Y.jsx)(`br`, {}),
      (0, Y.jsx)(`br`, {}),
      (0, Y.jsx)(T, {
        children: (0, Y.jsxs)(`label`, {
          className: xn,
          htmlFor: `import-discount-input`,
          children: [
            `Choose CSV File`,
            (0, Y.jsx)(`input`, {
              id: `import-discount-input`,
              type: `file`,
              style: { display: `none` },
              onChange: async (e) => {
                if (e.target.files.length >= 1) {
                  let n = e.target.files[0],
                    r = await V.ParseCSVFile(n);
                  if (r?.data) {
                    let e = [];
                    (r.data.forEach((t) => {
                      if (t.nAccountID) {
                        let n = { nAccountID: Number.parseInt(t.nAccountID) };
                        (t.nPartnerID &&
                          (n.nPartnerID = Number.parseInt(t.nPartnerID)),
                          t.strEmailOverride &&
                            (n.strEmailOverride = t.strEmailOverride),
                          e.push(n));
                      }
                    }),
                      t(e));
                  }
                }
              },
            }),
          ],
        }),
      }),
    ],
  });
}
async function Hn(e, t, n) {
  let r = t.map((e) => e.nAccountID).join(`,`),
    i = t.map((e) => e.nPartnerID).join(`,`),
    a = t.map((e) => e.strEmailOverride).join(`,`),
    o = t.map((e) => (e.bAllowRegistrationIfFull ? `1` : `0`)).join(`,`),
    s = new FormData();
  (s.append(`sessionid`, l()),
    s.append(`gid`, e),
    s.append(`accounts`, r),
    s.append(`partnerids`, i),
    s.append(`emailoverride`, a),
    s.append(`allowregistrationiffull`, o),
    s.append(`forceupdate`, n ? `1` : `0`));
  let c = `${y.PARTNER_BASE_URL}/meetsteam/ajaxinviteusers`;
  try {
    let e = await J.default.post(c, s, { withCredentials: !0 });
    if (e?.data?.success != 1) {
      let t = R(e);
      console.error(`DisplayPartnerEventRow error: ` + t.strErrorMsg, t);
    }
    return e?.data;
  } catch (e) {
    let t = R(e);
    console.error(`DisplayPartnerEventRow error: ` + t.strErrorMsg, t);
  }
  return null;
}
var Un = m(de());
function Wn(e) {
  let t = An(),
    n = G.useContext(Kn),
    r = j(qn(n, t, e));
  return r.isLoading ? null : r.data;
}
function Gn(e) {
  let t = An(),
    n = G.useContext(Kn);
  return te({ queries: e.map((e) => qn(n, t, e)) });
}
var Kn = G.createContext({
  loadMeetSteamAllRegistration: async (e, t) => await Yn(e).load(t),
});
function qn(e, t, n) {
  return {
    queryKey: [`MeetSteamAllRegistrationStatus`, n],
    queryFn: () => e.loadMeetSteamAllRegistration(t, n),
    enabled: !!n,
  };
}
var Jn;
function Yn(e) {
  return (
    (Jn ||= new Un.default(
      async (t) => {
        let n = x.Init($e);
        (n.Body().set_gids([...t]), n.Body().set_type(6));
        let r = await Ze.GetMultipleUserActionData(e, n);
        if (!r.BSuccess())
          throw `Failed to call GetMultipleUserActionData with details: ${r.GetErrorMessage()}`;
        let i = new Map();
        return (
          r
            .Body()
            .entries()
            .forEach((e) => {
              try {
                let t = JSON.parse(e.jsondata());
                (`steamid` in t && t.steamid) ||
                  ((t.steamid = e.steamid()),
                  (t.accountid = new C(t.steamid).GetAccountID()));
                let n = e.gid();
                return (i.has(n) ? i.get(n).push(t) : i.set(n, [t]), [t]);
              } catch {
                throw `Failed to parse GetMultipleUserActionData with details: ${e.steamid()}`;
              }
            }),
          t.map((e) => i.get(e) ?? null)
        );
      },
      { maxBatchSize: 5 },
    )),
    Jn
  );
}
function Xn(e, t) {
  let n = H(),
    r = G.useContext($n),
    i = j(er(r, n, e, t));
  return i.isLoading ? null : i.data;
}
function Zn(e, t) {
  let n = H(),
    r = G.useContext($n);
  return te({ queries: e.map((e, i) => er(r, n, e, t[i])) });
}
function Qn(e, t) {
  return ue.getQueryData([`PartnerEmailAndName`, e, t]);
}
var $n = G.createContext({
  loadPartnerEmailAndName: async (e, t, n) =>
    await nr(e).load({ accountID: t, partnerID: n }),
});
function er(e, t, n, r) {
  return {
    queryKey: [`PartnerEmailAndName`, n, r],
    queryFn: () => e.loadPartnerEmailAndName(t, n, r),
    enabled: !!n || !!r,
  };
}
var tr;
function nr(e) {
  return (
    (tr ||= new Un.default(
      async (t) => {
        let n = x.Init(Vt);
        (n.Body().set_accountids(t.map((e) => e.accountID)),
          n.Body().set_partnerids(t.map((e) => e.partnerID)));
        let r = await q.GetBatchPartnerEmailAndName(e, n);
        if (!r.BSuccess())
          throw `Failed to call GetBatchPartnerEmailAndName with details: ${r.GetErrorMessage()}`;
        let i = new Map();
        return (
          r
            .Body()
            .info()
            .forEach((e) => {
              i.set(`` + e.accountid() + `_` + e.partnerid(), e.toObject());
            }),
          t.map((e) => i.get(`` + e.accountID + `_` + e.partnerID) ?? null)
        );
      },
      { maxBatchSize: 100 },
    )),
    tr
  );
}
function rr(e) {
  let { rgEventGIDs: t } = e,
    [n, r, i] = S(),
    [a, o] = (0, G.useState)(null);
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(`span`, { children: ` | ` }),
      (0, Y.jsx)(`a`, {
        href: `#`,
        onClick: (e) => {
          (e.preventDefault(), e.stopPropagation(), r());
        },
        children: `Analyse Top Partner Coverage`,
      }),
      (0, Y.jsx)(L, {
        active: n,
        children: (0, Y.jsx)(P, {
          children: (0, Y.jsx)(D, {
            closeModal: i,
            bAllowFullSize: !0,
            bDisableBackgroundDismiss: !0,
            children:
              a == null
                ? (0, Y.jsx)(cr, { rgEventGIDs: t, fnSelectedEvents: o })
                : (0, Y.jsxs)(Y.Fragment, {
                    children: [
                      (0, Y.jsx)(sr, { rgGidMeetSteamEvents: a }),
                      (0, Y.jsx)(T, {
                        onClick: () => o(null),
                        children: `Reset Selection`,
                      }),
                    ],
                  }),
          }),
        }),
      }),
    ],
  });
}
var X = Qe();
function ir(e) {
  return (
    (e = e?.filter(
      (t, n) =>
        n == 0 || !e.slice(0, n).some((e) => e.accountid == t.accountid),
    )),
    e
      ?.map(
        (e) => e.name || Qn(e.accountid, e.partner_id)?.realname || e.accountid,
      )
      .join(`,`) || ``
  );
}
function ar(e) {
  return ir(e.cell.getValue());
}
function or(e, t) {
  let n = Gn(t),
    [r, i, a] = (0, G.useMemo)(() => {
      if (n.filter((e) => !e.isLoading).length != n.length)
        return [null, [], []];
      let t = new Map(),
        r = new Set(e),
        i = new Map();
      n.forEach((e) =>
        e.data.forEach((e) => {
          if (
            r.has(e.partner_id) &&
            (i.has(e.partner_id)
              ? i.get(e.partner_id).push(e)
              : i.set(e.partner_id, [e]),
            !e.name)
          ) {
            let n = e.accountid;
            t.set(`${n}_${e.partner_id}`, {
              accountID: n,
              partnerID: e.partner_id,
            });
          }
        }),
      );
      let a = Array.from(t.values());
      return [i, a.map((e) => e.accountID), a.map((e) => e.partnerID)];
    }, [n, e]),
    o = Zn(i, a);
  return o.filter((e) => !e.isLoading).length == o.length ? r : null;
}
function sr(e) {
  let { rgGidMeetSteamEvents: t } = e,
    n = ur(),
    r = xt(n),
    i = or(n, t),
    a = (0, G.useMemo)(() => {
      if (!r || !i) return null;
      let e = [];
      return (
        n.forEach((t) => {
          let n = i.get(t);
          e.push({
            partner_id: t,
            partner_name: W(t)?.name || `Unknown`,
            invitations:
              n?.filter(
                (e) =>
                  e.invited &&
                  !Object.keys(e).some((e) =>
                    e.startsWith(`registration_emailed`),
                  ),
              ) || [],
            registrations:
              n?.filter((e) =>
                Object.keys(e).some((e) =>
                  e.startsWith(`registration_emailed`),
                ),
              ) || [],
          });
        }),
        e
      );
    }, [r, i, n]),
    o = (0, G.useMemo)(
      () => [
        X.accessor(`partner_id`, { header: `Partner ID`, size: 100 }),
        X.accessor(`partner_name`, { header: `Partner Name`, size: 300 }),
        X.accessor(`invitations`, {
          header: `Invitations`,
          cell: ar,
          size: 300,
        }),
        X.accessor(`registrations`, {
          header: `Registered to Attend`,
          cell: ar,
          size: 300,
        }),
      ],
      [],
    );
  function s() {
    let e = [],
      t = [];
    for (let e of o) t.push(e.header);
    e.push(t);
    for (let t of a) {
      let n = [];
      for (let e of o) {
        let r = t[e.accessorKey];
        n.push(
          e.accessorKey == `invitations` || e.accessorKey == `registrations`
            ? ir(r)
            : r.toString(),
        );
      }
      e.push(n);
    }
    V.WriteCSVToFile(e, `partneranalysis.csv`);
  }
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(k, { children: `Partner Analysis` }),
      a
        ? (0, Y.jsxs)(P, {
            children: [
              (0, Y.jsx)(T, {
                id: `download-csv`,
                onClick: s,
                style: { width: `120px` },
                children: `Download CSV`,
              }),
              (0, Y.jsx)(et, {
                columns: o,
                data: a,
                getRowKey: (e) => e,
                stickyHeader: !0,
                nItemHeight: 28,
                overscan: n.length,
              }),
              (0, Y.jsx)(`br`, {}),
              (0, Y.jsx)(T, {
                id: `download-csv`,
                onClick: s,
                style: { width: `120px` },
                children: `Download CSV`,
              }),
            ],
          })
        : (0, Y.jsx)(z, { string: M(`#Loading`), position: `center` }),
    ],
  });
}
function cr(e) {
  let { rgEventGIDs: t, fnSelectedEvents: n } = e,
    [r, i] = (0, G.useState)([]),
    { bShowArchived: a, setShowArchived: o } = bn(),
    { bIsLoading: s, events: c } = Ee(t),
    l = (0, G.useMemo)(() => {
      let e = Math.floor(new Date().getTime() / 1e3);
      return a && c ? [...c] : c?.filter((t) => t.endTime >= e);
    }, [c, a]);
  return s
    ? (0, Y.jsx)(z, { string: `Loading...` })
    : (0, Y.jsxs)(Y.Fragment, {
        children: [
          (0, Y.jsx)(E, { checked: a, onChange: o, label: `Show Past Events` }),
          (0, Y.jsx)(k, { children: `Choose Events` }),
          l.map((e) =>
            (0, Y.jsx)(
              lr,
              { gidClanEvent: e.GID, rgSelected: r, fnSetSelected: i },
              e.GID,
            ),
          ),
          (0, Y.jsx)(T, {
            disabled: r.length == 0,
            onClick: () => n(r),
            children: `Continue`,
          }),
        ],
      });
}
function lr(e) {
  let { gidClanEvent: t, rgSelected: n, fnSetSelected: r } = e,
    i = Te(t).GetNameWithFallback(0);
  return (0, Y.jsx)(E, {
    label: i,
    checked: n.includes(t),
    onChange: (e) => {
      let i = n.indexOf(t),
        a = i >= 0;
      e && !a
        ? r([...n, t])
        : !e && a && r([...n.slice(0, i), ...n.slice(i + 1)]);
    },
  });
}
function ur() {
  let [e] = (0, G.useState)(() =>
    a(`partners_to_verify`, `application_config`),
  );
  return e;
}
var dr = `_8ooyF9fBMl4-`,
  fr = `x9OVF3IVNDY-`;
function pr(e) {
  let { hideModal: t, gid: n } = e,
    r = Wn(n),
    i = A(),
    [a, o] = (0, G.useMemo)(
      () =>
        r
          ? [
              r.length,
              r.filter(
                (e) =>
                  !e.invitation_emailed && !e.invite_registration_auto_create,
              ).length,
            ]
          : [0, 0],
      [r],
    );
  return (0, Y.jsxs)(D, {
    bAlertDialog: !0,
    bAllowFullSize: !0,
    bDisableBackgroundDismiss: !0,
    closeModal: t,
    strDescription: `Every account with an invitation or a registration on this event, and where each one is. Rows with no invite are people who registered themselves from the registration link; they are never sent an invitation email.`,
    strTitle: `Invitation And Registration Status`,
    children: [
      !r &&
        (0, Y.jsx)(z, {
          size: `medium`,
          position: `center`,
          string: M(`#Loading`),
        }),
      r &&
        (0, Y.jsxs)(Y.Fragment, {
          children: [
            (0, Y.jsxs)(`div`, {
              children: [`There are `, a, ` invitation/registration records.`],
            }),
            o > 0 &&
              (0, Y.jsxs)(T, {
                onClick: async () => {
                  await br(i, n);
                },
                children: [
                  o,
                  ` invitation emails are queued for this event. Send them all now?`,
                ],
              }),
            (0, Y.jsxs)(`table`, {
              children: [
                (0, Y.jsx)(`thead`, {
                  children: (0, Y.jsxs)(`tr`, {
                    children: [
                      (0, Y.jsx)(`th`, { children: `SteamID` }),
                      (0, Y.jsx)(`th`, { children: `Name` }),
                      (0, Y.jsx)(`th`, { children: `invited` }),
                      (0, Y.jsx)(`th`, { children: `Invite Emailed` }),
                      (0, Y.jsx)(`th`, { children: `Partner` }),
                      (0, Y.jsx)(`th`, { children: `Email Override` }),
                    ],
                  }),
                }),
                (0, Y.jsx)(`tbody`, {
                  children: r?.map((e) =>
                    (0, Y.jsx)(mr, { reg: e }, `regentry_` + e.steamid),
                  ),
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
function mr(e) {
  let { reg: t } = e,
    [n] = yt(t.partner_id);
  return (0, Y.jsxs)(`tr`, {
    children: [
      (0, Y.jsx)(`td`, { children: t.steamid }),
      (0, Y.jsx)(`td`, { children: t.name }),
      (0, Y.jsx)(`td`, { children: t.invited ? `YES` : `` }),
      (0, Y.jsx)(`td`, { children: t.invitation_emailed ? `YES` : `` }),
      (0, Y.jsxs)(`td`, { children: [n?.name, ` (`, t.partner_id, `)`] }),
      (0, Y.jsx)(`td`, { children: t.email_override }),
    ],
  });
}
function hr(e) {
  let { hideModal: t, gid: n, title: r, group: i, session: a } = e,
    o = H(),
    s = Wn(n),
    c = Xt(o, n, i?.group_id),
    [l, u] = (0, G.useMemo)(() => {
      let e = c?.data?.filter((e) => e.session_id == a.id),
        t = new Map(),
        n = new Map();
      return (
        e?.forEach((e) => {
          let r = new C(e.steamid).GetAccountID();
          if ((t.set(r, e), e.jsondata)) {
            let t = JSON.parse(e.jsondata);
            t.pre_event_partner_questions &&
              n.set(r, t.pre_event_partner_questions);
          }
        }),
        [t, n]
      );
    }, [a, c]),
    d = s?.filter((e) => l.has(new C(e.steamid).GetAccountID()));
  return (0, Y.jsxs)(D, {
    bAlertDialog: !0,
    bAllowFullSize: !0,
    bDisableBackgroundDismiss: !0,
    closeModal: t,
    strDescription: `Show who is registered for this session`,
    strTitle: `Session Registration`,
    children: [
      (0, Y.jsx)(`div`, {
        className: dr,
        children: (0, Y.jsx)(`a`, {
          onClick: () => gr(i, a, r, d, l, u),
          children: `Export to CSV`,
        }),
      }),
      (0, Y.jsxs)(`table`, {
        className: fr,
        children: [
          (0, Y.jsx)(`thead`, {
            children: (0, Y.jsxs)(`tr`, {
              children: [
                (0, Y.jsx)(`th`, { children: `SteamID` }),
                (0, Y.jsx)(`th`, { children: `Name` }),
                (0, Y.jsx)(`th`, { children: `Invited` }),
                (0, Y.jsx)(`th`, { children: `Partner` }),
                (0, Y.jsx)(`th`, { children: `Game` }),
                (0, Y.jsx)(`th`, { children: `Email Override` }),
                (0, Y.jsxs)(`th`, {
                  children: [
                    `Guest Count `,
                    (0, Y.jsx)(O, {
                      tooltip: `Additional guests, doesn't include main registrant`,
                    }),
                  ],
                }),
                (0, Y.jsx)(`th`, { children: `Reg Confirm Email Sent` }),
                i.ask_registration_question &&
                  (0, Y.jsx)(`th`, { children: `Answer` }),
              ],
            }),
          }),
          (0, Y.jsx)(`tbody`, {
            children: d?.flatMap((e) => {
              let t = new C(e.steamid).GetAccountID(),
                n = [
                  (0, Y.jsx)(
                    vr,
                    {
                      group: i,
                      regInfo: l.get(t),
                      inviteInfo: e,
                      preRegQuestions: u.get(t),
                    },
                    `regrow` + e.steamid,
                  ),
                ];
              for (let t = 0; t < e.guest_names?.length; t++)
                n.push(
                  (0, Y.jsx)(
                    yr,
                    { guestName: e.guest_names[t] },
                    `regguestrow` + e.steamid + `_` + t,
                  ),
                );
              return n;
            }),
          }),
        ],
      }),
    ],
  });
}
function gr(e, t, n, r, i, a) {
  let o = [],
    s = [
      `SteamID`,
      `Name`,
      `Invited`,
      `Partner`,
      `Game`,
      `Email Override`,
      `Guest Count`,
      `Reg Confirmation Email Sent`,
    ];
  (e.ask_registration_question && s.push(`Pre Reg Answer`),
    o.push(s),
    r.forEach((t) => {
      let n = [],
        r = t.partner_id ? W(t.partner_id) : void 0;
      (n.push(`` + t.steamid),
        n.push(t.name),
        n.push(t.invited ? `YES` : ``),
        n.push(r ? `${r?.name} (${t.partner_id})` : ``),
        n.push(t.game ? `Game: ${t.game}` : ``),
        n.push(t.email_override),
        n.push(`` + (t.guests_registered ? t.guests_registered - 1 : 0)));
      let s = new C(t.steamid);
      if (i.has(s.GetAccountID())) {
        let e = _r(i.get(s.GetAccountID()), t);
        if (e) {
          let t = new Date(e * 1e3)
            .toISOString()
            .replace(`T`, ` `)
            .split(`.`)[0];
          n.push(t);
        } else n.push(``);
      } else n.push(``);
      if (e.ask_registration_question) {
        let t = a.get(s.GetAccountID())?.find((t) => t.group_id == e.group_id);
        t && n.push(t.question);
      }
      o.push(n);
      for (let e = 0; e < t.guest_names?.length; e++) {
        let n = [];
        (n.push(`(guest)`), n.push(t.guest_names[e]), o.push(n));
      }
    }));
  let c =
    `meetsteam_${n}_${_e(t.rtime_start)}_at_${se(t.rtime_start)}.csv`.replace(
      /[ <>:"/\\|?*\x00-\x1F]/g,
      `_`,
    );
  V.WriteCSVToFile(o, c);
}
function _r(e, t) {
  let n = `registration_emailed_${e.group_id}_${e.session_id}`,
    r = null;
  return (n in t && (r = t[n]), r);
}
function vr(e) {
  let { inviteInfo: t, regInfo: n, group: r, preRegQuestions: i } = e,
    [a] = yt(t.partner_id),
    o = _r(n, t);
  return (0, Y.jsxs)(`tr`, {
    children: [
      (0, Y.jsx)(`td`, { children: t.steamid }),
      (0, Y.jsx)(`td`, { children: t.name }),
      (0, Y.jsx)(`td`, { children: t.invited ? `YES` : `` }),
      (0, Y.jsx)(`td`, { children: a?.name ?? `(${t.partner_id})` }),
      (0, Y.jsx)(`td`, { children: t.game ? `Game: ${t.game}` : `` }),
      (0, Y.jsx)(`td`, { children: t.email_override }),
      (0, Y.jsx)(`td`, {
        children: n.guests_registered ? n.guests_registered - 1 : 0,
      }),
      (0, Y.jsx)(`td`, { children: o ? _e(o) : `` }),
      r.ask_registration_question &&
        (0, Y.jsx)(`td`, {
          children: i?.find((e) => e.group_id == r.group_id)?.question || ``,
        }),
    ],
  });
}
function yr(e) {
  let { guestName: t } = e;
  return (0, Y.jsxs)(`tr`, {
    children: [
      (0, Y.jsx)(`td`, { children: `(guest)` }),
      (0, Y.jsx)(`td`, { children: t }),
    ],
  });
}
async function br(e, t) {
  let n = new FormData();
  (n.append(`sessionid`, l()), n.append(`gid`, t));
  let r = `${y.PARTNER_BASE_URL}/meetsteam/ajaxsendinviteemails`;
  try {
    let i = await J.default.post(r, n, { withCredentials: !0 });
    if (i?.data?.success != 1) {
      let e = R(i);
      console.error(`AsyncSendInviteEmails error: ` + e.strErrorMsg, e);
    }
    return (
      e.invalidateQueries({
        queryKey: [`useMeetSteamAllRegistrationStatus`, t],
      }),
      i?.data
    );
  } catch (e) {
    let t = R(e);
    console.error(`AsyncSendInviteEmails error: ` + t.strErrorMsg, t);
  }
  return null;
}
function xr(e) {
  let { rgEventGIDs: t } = e,
    [n, r, i] = S(),
    [a, o] = (0, G.useState)(null);
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(`span`, { children: ` | ` }),
      (0, Y.jsx)(`a`, {
        href: `#`,
        onClick: (e) => {
          (e.preventDefault(), e.stopPropagation(), r());
        },
        children: `Show Registration Across Events`,
      }),
      (0, Y.jsx)(L, {
        active: n,
        children: (0, Y.jsx)(P, {
          children: (0, Y.jsx)(D, {
            closeModal: i,
            bAllowFullSize: !0,
            bDisableBackgroundDismiss: !0,
            children:
              a == null
                ? (0, Y.jsx)(cr, { rgEventGIDs: t, fnSelectedEvents: o })
                : (0, Y.jsxs)(Y.Fragment, {
                    children: [
                      (0, Y.jsx)(Cr, { rgGidMeetSteamEvents: a }),
                      (0, Y.jsx)(T, {
                        onClick: () => o(null),
                        children: `Reset Selection`,
                      }),
                    ],
                  }),
          }),
        }),
      }),
    ],
  });
}
function Sr(e) {
  let t = Gn(e),
    n = U(),
    { bIsLoading: r, events: i } = Ee(e),
    { data: a } = Mn(e),
    [o, s, c] = (0, G.useMemo)(() => {
      if (
        r ||
        !a ||
        a.length == 0 ||
        t.filter((e) => !e.isLoading).length != t.length
      )
        return [null, null, null];
      let e = [],
        n = new Set(),
        o = new Map();
      t.forEach((t) => {
        t.data.forEach((t) => {
          t.guests_registered > 0 &&
            (e.push(t), t.partner_id && n.add(t.partner_id));
        });
      });
      let s = new Map();
      return (
        i.forEach((e) => {
          e.jsondata.meet_steam_groups?.forEach((t) => {
            t.sessions?.forEach((n) => {
              s.set(
                `${e.GID}_${t.group_id}_${n.id}`,
                `${t.localized_session_title[0]}@${ce(n.rtime_start)} ${se(n.rtime_start)}`,
              );
            });
          });
        }),
        a.forEach((e) => {
          e.rgRegistrations.forEach((t) => {
            let n = new C(t.steamid).GetAccountID(),
              r =
                s.get(`${e.gid}_${t.group_id}_${t.session_id}`) ||
                `${t.group_id}:${t.session_id}`;
            o.has(n) ? o.set(n, o.get(n) + `,${r}`) : o.set(n, r);
          });
        }),
        [Array.from(n), e, o]
      );
    }, [t, r, a, i]);
  return ct(o)
    ? {
        rgAllRegistrations: s,
        rgPartnerIDs: o,
        rgValveAccounts: n,
        rgMapAccountToSessionTimes: c,
      }
    : {
        rgAllRegistrations: void 0,
        rgPartnerIDs: void 0,
        rgValveAccounts: void 0,
        rgMapAccountToSessionTimes: void 0,
      };
}
var Z = Qe();
function Cr(e) {
  let { rgGidMeetSteamEvents: t } = e,
    {
      rgAllRegistrations: n,
      rgPartnerIDs: r,
      rgValveAccounts: i,
      rgMapAccountToSessionTimes: a,
    } = Sr(t),
    o = xt(r),
    s = (0, G.useMemo)(() => {
      if (!o || !n || !i || !a) return null;
      let e = new Map();
      i.forEach((t) => e.set(t.id, t));
      let t = [];
      return (
        n.forEach((n) => {
          let r = W(n.partner_id),
            i = ut(n.partner_id);
          t.push({
            partner_id: n.partner_id ? `` + n.partner_id : ``,
            partner_name: r?.name || `Unknown`,
            name: n.name,
            game: n.game || ``,
            accountid: n.accountid,
            email: n.email_override,
            guest_registrated: n.guests_registered - 1,
            guest_names:
              n.guest_names?.length > 0 ? n.guest_names.join(`,`) : ``,
            business_contact:
              i && i.length > 0
                ? i
                    .filter((e) => e.is_business_contact)
                    .map((t) => {
                      let n = new C(t.steamid);
                      return e.get(n.GetAccountID())?.displayName || t.steamid;
                    })
                    .join(`,`)
                : ``,
            sessions: a.get(n.accountid) || `missing data`,
          });
        }),
        t
      );
    }, [o, n, i, a]),
    c = wr();
  return !o || !r || !s
    ? (0, Y.jsx)(z, { string: M(`#Loading`) })
    : (0, Y.jsxs)(Y.Fragment, {
        children: [
          (0, Y.jsx)(k, { children: `Registations` }),
          s
            ? (0, Y.jsxs)(P, {
                children: [
                  (0, Y.jsx)(Tr, { rgData: s }),
                  (0, Y.jsx)(et, {
                    columns: c,
                    data: s,
                    getRowKey: (e) => e,
                    stickyHeader: !0,
                    nItemHeight: 28,
                    overscan: r.length,
                  }),
                  (0, Y.jsx)(`br`, {}),
                  (0, Y.jsx)(Tr, { rgData: s }),
                ],
              })
            : (0, Y.jsx)(z, { string: M(`#Loading`), position: `center` }),
        ],
      });
}
function wr() {
  return (0, G.useMemo)(
    () => [
      Z.accessor(`name`, { header: `Name`, size: 200 }),
      Z.accessor(`accountid`, { header: `Account ID`, size: 150 }),
      Z.accessor(`email`, { header: `Email`, size: 150 }),
      Z.accessor(`guest_registrated`, { header: `Guest Count`, size: 100 }),
      Z.accessor(`guest_names`, { header: `Guest's Names`, size: 100 }),
      Z.accessor(`partner_id`, { header: `Partner ID`, size: 100 }),
      Z.accessor(`partner_name`, { header: `Partner Name`, size: 300 }),
      Z.accessor(`game`, { header: `Game Name`, size: 150 }),
      Z.accessor(`business_contact`, { header: `Business Contact`, size: 150 }),
      Z.accessor(`sessions`, { header: `Sessions`, size: 150 }),
    ],
    [],
  );
}
function Tr(e) {
  let { rgData: t } = e,
    n = wr();
  return (0, Y.jsx)(T, {
    id: `download-csv`,
    onClick: () =>
      ft(
        `registrationdump.csv`,
        t,
        n.map((e) => ({
          accessorKey: e.accessorKey,
          header:
            typeof e.header == `string` ? e.header : (e.accessorKey ?? ``),
        })),
      ),
    style: { width: `120px` },
    children: `Download CSV`,
  });
}
var Er = G.createContext(void 0);
function Dr(e) {
  let { children: t } = e,
    [n, r] = Tt(`search`, ``),
    [i, a] = (0, G.useState)(() => n || ``),
    o = (0, G.useCallback)(
      (e) => {
        (a(e), r(e || void 0, !0));
      },
      [r],
    ),
    s = (0, G.useMemo)(() => ({ strSearch: i, setSearch: o }), [i, o]);
  return (0, Y.jsx)(Er.Provider, { value: s, children: t });
}
var Or = () => {
  let e = (0, G.useContext)(Er);
  if (!e)
    throw Error(
      `useMeetSteamSearch must be used within MeetSteamSearchProvider`,
    );
  return e;
};
function kr(e, t) {
  let n = t?.trim().toLowerCase();
  return !n || (!!e && e.toLowerCase().includes(n));
}
function Ar(e, t) {
  let n = t?.trim().toLowerCase();
  if (!e || !n) return [{ strText: e || ``, bMatch: !1 }];
  let r = [],
    i = e.toLowerCase(),
    a = 0;
  for (let t = i.indexOf(n); t >= 0; t = i.indexOf(n, a))
    (t > a && r.push({ strText: e.slice(a, t), bMatch: !1 }),
      r.push({ strText: e.slice(t, t + n.length), bMatch: !0 }),
      (a = t + n.length));
  return (a < e.length && r.push({ strText: e.slice(a), bMatch: !1 }), r);
}
function jr(e) {
  let { text: t } = e,
    { strSearch: n } = Or(),
    r = (0, G.useMemo)(() => Ar(t, n), [t, n]);
  return (0, Y.jsx)(Y.Fragment, {
    children: r.map((e, t) =>
      e.bMatch
        ? (0, Y.jsx)(`span`, { className: un, children: e.strText }, t)
        : (0, Y.jsx)(G.Fragment, { children: e.strText }, t),
    ),
  });
}
function Mr(e) {
  let t = C.InitFromClanID(Ie(), y.EUNIVERSE),
    n = Wr(),
    { bShowArchived: r, setShowArchived: i } = bn(),
    { strSearch: a, setSearch: o } = Or(),
    { bIsLoading: s, events: c } = Ee(n),
    {
      rgEventsByMonth: l,
      cEvents: u,
      cMatchingEvents: d,
    } = G.useMemo(() => {
      if (!c) return { rgEventsByMonth: null, cEvents: 0, cMatchingEvents: 0 };
      let e =
          r && c
            ? [...c]
            : c?.filter((e) => e.endTime >= new Date().getTime() / 1e3),
        t = e.filter((e) => Nr(e, a)),
        n = Array.from(nt(t, (e) => st(new Date(e.startTime * 1e3))));
      return (
        n?.sort((e) => -e[0]),
        { rgEventsByMonth: n, cEvents: e.length, cMatchingEvents: t.length }
      );
    }, [c, r, a]);
  return s
    ? (0, Y.jsx)(z, {})
    : l
      ? (0, Y.jsxs)(`div`, {
          children: [
            (0, Y.jsxs)(`div`, {
              children: [
                (0, Y.jsx)(`a`, {
                  href: `${y.COMMUNITY_BASE_URL}gid/${t.ConvertTo64BitString()}/partnerevents/`,
                  children: `Open Meet Steam Event Dashboard`,
                }),
                (0, Y.jsx)(rr, { rgEventGIDs: n }),
                (0, Y.jsx)(xr, { rgEventGIDs: n }),
              ],
            }),
            (0, Y.jsx)(E, {
              checked: r,
              onChange: i,
              label: `Show Past Events`,
            }),
            (0, Y.jsxs)(`div`, {
              className: ln,
              children: [
                (0, Y.jsx)(w, {
                  type: `text`,
                  placeholder: `Search events`,
                  tooltip: `In-memory search of the event id, title and description, and of the session group titles, descriptions and intended audience`,
                  value: a,
                  onChange: (e) => o(e?.currentTarget?.value || ``),
                }),
                !!a.trim() &&
                  (0, Y.jsxs)(`div`, {
                    className: `efAd4UEv8Tw-`,
                    children: [
                      `Showing `,
                      d,
                      ` of `,
                      u,
                      ` events \xA0`,
                      (0, Y.jsx)(`a`, {
                        href: `#`,
                        onClick: (e) => {
                          (e.preventDefault(), o(``));
                        },
                        children: `Clear`,
                      }),
                    ],
                  }),
              ],
            }),
            (0, Y.jsx)(`hr`, {}),
            l.map((e) =>
              (0, Y.jsx)(
                Pr,
                { month: new Date(e[0] * 1e3), events: e[1] },
                e[0],
              ),
            ),
          ],
        })
      : null;
}
function Nr(e, t) {
  if (!t?.trim()) return !0;
  let n = [e.GID, e.GetNameWithFallback(0), e.GetDescriptionWithFallback(0)];
  return (
    e.jsondata.meet_steam_groups?.forEach((e) => {
      (n.push(N.GetWithFallback(e.localized_session_title, 0)),
        n.push(N.GetWithFallback(e.localized_session_description, 0)),
        n.push(N.GetWithFallback(e.localized_intended_audience, 0)),
        n.push(N.GetWithFallback(e.localized_sesssion_faq, 0)));
    }),
    n.some((e) => kr(e, t))
  );
}
function Pr(e) {
  let { month: t, events: n } = e,
    r = G.useMemo(() => [...n].sort((e) => -e.startTime), [n]),
    i = new Intl.DateTimeFormat(navigator.language, {
      year: `numeric`,
      month: `long`,
    }).format(t);
  return (0, Y.jsxs)(`div`, {
    children: [
      (0, Y.jsx)(`div`, { className: mn, children: i }),
      (0, Y.jsx)(`div`, {
        className: hn,
        children: r.map((e) => (0, Y.jsx)(Fr, { oEvent: e }, e.GID)),
      }),
    ],
  });
}
function Fr(e) {
  let { oEvent: t } = e,
    n = t.GID,
    r = C.InitFromClanID(Ie(), y.EUNIVERSE),
    i = Xe(Ie(), n),
    a = i.isSuccess ? i.data : null,
    o = t.GetNameWithFallback(0),
    s = (0, G.useMemo)(() => {
      let e = [];
      return (
        t.jsondata.meet_steam_groups?.forEach((t) => {
          t.sessions.forEach((n, r) => {
            e.push({ group: t, session: n, firstSession: r == 0 });
          });
        }),
        e
      );
    }, [t.jsondata.meet_steam_groups]);
  return (0, Y.jsxs)(`div`, {
    className: nn,
    children: [
      (0, Y.jsxs)(`div`, {
        className: rn,
        children: [
          (0, Y.jsxs)(`div`, {
            className: sn,
            children: [
              (0, Y.jsx)(`div`, {
                className: an,
                children: (0, Y.jsx)(jr, { text: o }),
              }),
              (0, Y.jsx)(`div`, { className: on, children: _e(t?.startTime) }),
            ],
          }),
          (0, Y.jsxs)(`div`, {
            className: cn,
            children: [
              (0, Y.jsx)(`div`, {
                children: (0, Y.jsx)(`a`, {
                  href: `${y.COMMUNITY_BASE_URL}gid/${r.ConvertTo64BitString()}/partnerevents/edit/${n}`,
                  children: `Edit`,
                }),
              }),
              (0, Y.jsxs)(`div`, {
                children: [
                  `\xA0|\xA0`,
                  (0, Y.jsx)(`a`, {
                    href: `${y.STORE_BASE_URL}meetsteam/${n}`,
                    children: `View`,
                  }),
                ],
              }),
              !!(
                t.BIsUnlistedEvent() && t.jsondata.meet_steam_groups?.length > 0
              ) &&
                (0, Y.jsxs)(Y.Fragment, {
                  children: [
                    (0, Y.jsx)(Br, { gid: n }),
                    `\xA0|\xA0`,
                    (0, Y.jsx)(`a`, {
                      href: `${y.STORE_BASE_URL}meetsteam/attendance?gid=${n}&accountid=${h.accountid}`,
                      children: `QR Page`,
                    }),
                    `\xA0|\xA0`,
                    (0, Y.jsx)(`a`, {
                      href: `${y.STORE_BASE_URL}meetsteam/attendeelist?gid=${n}`,
                      children: `Attendance List`,
                    }),
                    (0, Y.jsx)(Ir, { gid: n }),
                    (0, Y.jsx)(Rr, { gid: n }),
                    (0, Y.jsx)(Lr, { gid: n }),
                    (0, Y.jsx)(zr, { gid: n }),
                  ],
                }),
            ],
          }),
        ],
      }),
      (0, Y.jsx)(`div`, {
        children: (0, Y.jsxs)(`table`, {
          className: `landingTable`,
          children: [
            (0, Y.jsx)(`thead`, {
              children: (0, Y.jsxs)(`tr`, {
                children: [
                  (0, Y.jsx)(`th`, { children: `Group` }),
                  (0, Y.jsx)(`th`, { children: `Session Start` }),
                  (0, Y.jsx)(`th`, { children: `Session Duration` }),
                  (0, Y.jsx)(`th`, { children: `Seats` }),
                  (0, Y.jsx)(`th`, {
                    style: { width: `50px` },
                    children: `Registered`,
                  }),
                  (0, Y.jsx)(`th`, {
                    style: { width: `50px` },
                    children: `Guests`,
                  }),
                  (0, Y.jsx)(`th`, {
                    style: { width: `100px` },
                    children: `Details`,
                  }),
                ],
              }),
            }),
            (0, Y.jsxs)(`tbody`, {
              children: [
                (0, Y.jsxs)(`tr`, {
                  children: [
                    s.length > 0
                      ? (0, Y.jsx)(
                          Ur,
                          {
                            gid: n,
                            group: s[0].group,
                            session: s[0].session,
                            rgAvailability: a,
                          },
                          s[0].session.id,
                        )
                      : (0, Y.jsxs)(Y.Fragment, {
                          children: [
                            (0, Y.jsx)(`td`, { children: `None` }),
                            (0, Y.jsx)(`td`, {}),
                            (0, Y.jsx)(`td`, {}),
                            (0, Y.jsx)(`td`, {}),
                            (0, Y.jsx)(`td`, {}),
                            (0, Y.jsx)(`td`, {}),
                          ],
                        }),
                    (0, Y.jsx)(`td`, {
                      children:
                        !(
                          t?.BIsUnlistedEvent() &&
                          t.jsondata.meet_steam_groups?.length > 0
                        ) &&
                        (0, Y.jsx)(`div`, {
                          children: `Invite Disabled. Event need to publish into Unlisted State`,
                        }),
                    }),
                  ],
                }),
                s
                  .filter((e, t) => t > 0)
                  .map((e) =>
                    (0, Y.jsx)(
                      `tr`,
                      {
                        children: (0, Y.jsx)(Ur, {
                          group: e.group,
                          gid: n,
                          session: e.session,
                          rgAvailability: a,
                          firstSession: e.firstSession,
                        }),
                      },
                      e.session.id,
                    ),
                  ),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
function Ir(e) {
  let { gid: t } = e,
    n = _n();
  return Array.from(n.keys()).includes(t)
    ? (0, Y.jsxs)(Y.Fragment, {
        children: [
          `\xA0|\xA0`,
          (0, Y.jsx)(`a`, {
            href: `${y.PARTNER_BASE_URL}meetsteam/survey/${t}`,
            children: `Survey`,
          }),
        ],
      })
    : null;
}
function Lr(e) {
  let { gid: t } = e,
    [n, r, i] = S();
  return (0, Y.jsxs)(`div`, {
    children: [
      `\xA0|\xA0`,
      (0, Y.jsxs)(`a`, {
        href: `#`,
        onClick: (e) => {
          (e.preventDefault(), e.stopPropagation(), r());
        },
        children: [
          `Invite via CSV`,
          (0, Y.jsx)(O, {
            tooltip: `This will email invitee and show the users on the dashboard (if not already invited).  We need csv with accountid,partnerid,email_override (optional)`,
          }),
        ],
      }),
      (0, Y.jsx)(P, {
        children: (0, Y.jsx)(L, {
          active: n,
          children: (0, Y.jsx)(zn, { hideModal: i, gid: t }),
        }),
      }),
    ],
  });
}
function Rr(e) {
  let { gid: t } = e,
    [n, r, i] = S();
  return (0, Y.jsxs)(`div`, {
    children: [
      `\xA0|\xA0`,
      (0, Y.jsx)(`a`, {
        href: `#`,
        onClick: (e) => {
          (e.preventDefault(), e.stopPropagation(), r());
        },
        children: `Invite`,
      }),
      (0, Y.jsx)(P, {
        children: (0, Y.jsx)(L, {
          active: n,
          children: (0, Y.jsx)(In, { hideModal: i, gid: t }),
        }),
      }),
    ],
  });
}
function zr(e) {
  let { gid: t } = e,
    [n, r, i] = S();
  return (0, Y.jsxs)(`div`, {
    children: [
      `\xA0|\xA0`,
      (0, Y.jsx)(`a`, {
        href: `#`,
        onClick: (e) => {
          (e.preventDefault(), e.stopPropagation(), r());
        },
        children: `Show Invites`,
      }),
      (0, Y.jsx)(P, {
        children: (0, Y.jsx)(L, {
          active: n,
          children: (0, Y.jsx)(pr, { hideModal: i, gid: t }),
        }),
      }),
    ],
  });
}
function Br(e) {
  let { gid: t } = e,
    n = H(),
    [r, i] = (0, G.useState)(!1),
    [a, o] = (0, G.useState)(null);
  return (0, Y.jsxs)(`div`, {
    children: [
      (0, Y.jsx)(`a`, {
        href: `#`,
        onClick: async (e) => {
          (e.preventDefault(), e.stopPropagation(), i(!0));
          let r = await Vr(n, t);
          o(r);
        },
        children: `Email Self`,
      }),
      (0, Y.jsx)(L, {
        active: r,
        children: (0, Y.jsxs)(D, {
          bAlertDialog: !0,
          strTitle: `Test Emails`,
          closeModal: () => {
            (i(!1), o(null));
          },
          onOK: () => {},
          children: [
            (0, Y.jsx)(`div`, {
              children: `This will temporarily register and then de-register you from the event as a way to test the email sending code.`,
            }),
            a == null && (0, Y.jsx)(z, { string: M(`#Loading`) }),
            a == 1 && (0, Y.jsx)(`div`, { children: `Test Emails Sent` }),
            !!(a && a != 1) &&
              (0, Y.jsx)(`div`, {
                children: `Email Failed to Send. Check console`,
              }),
          ],
        }),
      }),
    ],
  });
}
async function Vr(e, t) {
  let n = x.Init(It),
    r = C.InitFromClanID(Ie(), y.EUNIVERSE);
  (n.Body().set_clan_event_gid(t),
    n.Body().set_steamid(r.ConvertTo64BitString()));
  let i = await q.TestFireEmails(e, n);
  return (console.log(`test fire`, i), i.GetEResult());
}
function Hr(e, t) {
  let n = $t.default.unix(e),
    r = $t.default.unix(e).tz(t),
    i = r.utcOffset() - n.utcOffset(),
    a = new Date((e + i * 60) * 1e3),
    o = new Date();
  return `${a.getFullYear() == o.getFullYear() ? pe(a, !1, !1) : me(a, !1, !1)} ${fe(e + i * 60)} ${r.format(`z`)}`;
}
function Ur(e) {
  let {
      gid: t,
      group: n,
      rgAvailability: r,
      session: i,
      firstSession: a = !0,
    } = e,
    o = N.GetWithFallback(n?.localized_session_title, 0),
    s = N.GetWithFallback(n?.localized_session_description, 0),
    c = N.GetWithFallback(n?.localized_intended_audience, 0),
    l = r?.find((e) => e.group_id == n.group_id && e.session_id == i.id),
    [u, d, f] = S(),
    p = Xt(H(), t, n?.group_id),
    m = Math.min((l?.guest_count / i.max_capacity) * 100, 100),
    h = l?.guest_count > 0 ? `${m}%` : `0%`,
    _ = l?.guest_count >= i.max_capacity,
    ee = Intl.DateTimeFormat().resolvedOptions().timeZone,
    v =
      i.location_type === `in_person`
        ? (i.in_person_time_zone ?? `America/Los_Angeles`)
        : ee;
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      a && n
        ? (0, Y.jsxs)(`td`, {
            children: [
              (0, Y.jsx)(jr, { text: o }),
              (0, Y.jsx)(O, { tooltip: s }),
              !!c &&
                (0, Y.jsx)(`div`, { children: (0, Y.jsx)(jr, { text: c }) }),
            ],
          })
        : (0, Y.jsx)(`td`, {}),
      (0, Y.jsx)(`td`, {
        children: (0, Y.jsx)(`span`, { children: Hr(i.rtime_start, v) }),
      }),
      (0, Y.jsx)(`td`, { children: he(i.rtime_end - i.rtime_start) }),
      (0, Y.jsxs)(`td`, {
        children: [
          l?.guest_count || 0,
          ` / `,
          i.max_capacity,
          (0, Y.jsx)(`br`, {}),
          (0, Y.jsx)(`div`, {
            className: dn,
            children: (0, Y.jsx)(`div`, {
              className: g(fn, _ ? pn : ``),
              style: { width: h },
            }),
          }),
        ],
      }),
      (0, Y.jsx)(`td`, {
        children:
          p.isSuccess &&
          (0, Y.jsx)(Y.Fragment, {
            children: p.data?.filter((e) => e.session_id == i.id).length,
          }),
      }),
      (0, Y.jsx)(`td`, {
        children:
          p.isSuccess &&
          (0, Y.jsx)(Y.Fragment, {
            children: p.data
              ?.filter((e) => e.session_id == i.id)
              .reduce((e, t) => e + t.guests_registered - 1, 0),
          }),
      }),
      (0, Y.jsxs)(`td`, {
        children: [
          (0, Y.jsx)(T, { onClick: d, children: `Details` }),
          (0, Y.jsx)(P, {
            children: (0, Y.jsx)(L, {
              active: u,
              children: (0, Y.jsx)(hr, {
                gid: t,
                title: o,
                group: n,
                session: i,
                hideModal: f,
              }),
            }),
          }),
        ],
      }),
    ],
  });
}
function Wr() {
  let [e] = (0, G.useState)(() => a(`event_gids`, `application_config`));
  return e;
}
function Gr(e) {
  let { rgEvents: t, rgOldEvents: n } = Gt(),
    r = ei(),
    [i, a] = (0, G.useState)(``),
    [o, s] = (0, G.useState)(() => t.length == 0),
    c = o ? [...t, ...n] : t,
    l = y.PARTNER_BASE_URL + `meetsteam`,
    u = (0, G.useMemo)(() => {
      let e = new Map();
      return (
        r.forEach((t) => {
          t.results?.attending?.forEach((t) => {
            e.has(t) ? e.set(t, e.get(t) + 1) : e.set(t, 1);
          });
        }),
        e
      );
    }, [r]);
  return (0, Y.jsxs)(`div`, {
    className: en,
    children: [
      (0, Y.jsx)(w, {
        type: `text`,
        value: i,
        onChange: (e) => a(e.currentTarget.value.trim()),
        label: `Filter`,
      }),
      (0, Y.jsxs)(`div`, {
        children: [`Total Survey Responses: `, I(r?.length || 0)],
      }),
      (0, Y.jsxs)(`div`, {
        children: [
          `Link to partner-facing survey: `,
          (0, Y.jsx)(`a`, { href: l, children: l }),
        ],
      }),
      (0, Y.jsx)(E, {
        label: `Show past events (${I(n.length)})`,
        checked: o,
        onChange: s,
      }),
      c
        .filter((e) => i.length == 0 || e.name.includes(i) || e.id.includes(i))
        .map((e, t) =>
          (0, Y.jsx)(
            Kr,
            {
              conf: e,
              bAlternateRow: t % 2 == 1,
              nInterestCount: u.get(e.id) ?? 0,
              rgSurveyInterest: r,
            },
            e.id,
          ),
        ),
      (0, Y.jsx)(ti, { rgSurveyInterest: r }),
    ],
  });
}
function Kr(e) {
  let { conf: t, bAlternateRow: n, nInterestCount: r, rgSurveyInterest: i } = e;
  return (0, Y.jsx)(_t, {
    title: `${t.name} in ${t.place} around ${t.time}: Interest: ${I(r)}`,
    className: g(tn, n && `MAol-1tDrvE-`),
    bStartMinimized: !0,
    children: (0, Y.jsx)(Jr, { conf: t, rgSurveyInterest: i }),
  });
}
function qr(e) {
  if (typeof e == `number`) return e;
  let t = e.slice(-1).toUpperCase(),
    n = parseFloat(e.slice(0, -1));
  switch (t) {
    case `K`:
      return n * 1e3;
    case `M`:
      return n * 1e6;
    case `B`:
      return n * 1e9;
    default:
      return parseFloat(e);
  }
}
function Jr(e) {
  let { conf: t, rgSurveyInterest: n } = e,
    r = (0, G.useMemo)(
      () => n.filter((e) => e.results?.attending?.includes(t.id)),
      [t, n],
    ),
    i = U(),
    { bComplete: a, nCount: o } = Qt(r);
  return a
    ? i?.length
      ? !r || r.length == 0
        ? (0, Y.jsx)(`div`, { children: `No users with interest` })
        : (0, Y.jsx)(Yr, { conf: t, rgSurveyInterest: r })
      : (0, Y.jsx)(z, {
          position: `center`,
          string: `Loading Valve Account info (this shouldn't take long)`,
        })
    : (0, Y.jsx)(z, {
        position: `center`,
        string: `Loading ${o} of ${r.length}`,
      });
}
function Yr(e) {
  let { conf: t, rgSurveyInterest: n } = e,
    r = A();
  return (0, Y.jsxs)(`div`, {
    children: [
      (0, Y.jsx)(T, {
        onClick: () => {
          let e = [];
          (e.push([
            `AccountID`,
            `Partner ID`,
            `Valve Partner Contacts`,
            `Email Override`,
            `Account Name`,
            `Name`,
            `Have you met steam`,
            `Survey Time`,
            `Attending Other Event Count`,
            `Country`,
            `Alt Language`,
            `Partner Name`,
            `Gross USD`,
            `Best AppID`,
            `Best AppID Name`,
            `Long Term Sales Rank`,
            `Wishlists`,
            `Best App By Wishlists`,
          ]),
            n.forEach((t) => {
              let n = [],
                i = new C(t.steamid);
              n.push(`` + i.GetAccountID());
              let a = Be(i.GetAccountID()),
                o = t.results.partner_id;
              n.push(`` + o);
              let s = dt(o).map((e) => mt(r, e)?.displayName || `` + e);
              n.push(s.join(`|`));
              let c = t.results.email_override || ``;
              (n.push(`` + c),
                n.push(a?.m_strPlayerName ? a.m_strPlayerName : ``));
              let l = Qn(i.GetAccountID(), o);
              if (
                (n.push(l ? l.realname : ``),
                n.push(t.results.have_you_met_steam ? `yes` : `no`),
                t.results.submit_time)
              ) {
                let e = t.results.submit_time,
                  r = new Date(e * 1e3)
                    .toISOString()
                    .replace(`T`, ` `)
                    .split(`.`)[0];
                n.push(r);
              } else n.push(``);
              (n.push(`` + t.results.attending?.length),
                n.push(t.results.country_code),
                n.push(
                  t.results.preferred_language
                    ? _(t.results.preferred_language)
                    : ``,
                ));
              let u = W(o);
              n.push(u ? u.name : ``);
              let d = Yt(r, o);
              (d
                ? (n.push(`` + qr(d.strGrossUSD)),
                  n.push(`` + d.nBestAppID),
                  n.push(Le.Get().GetApp(d.nBestAppID)?.GetName()),
                  n.push(`` + d.nBestAppLongTermSalesRank),
                  n.push(
                    d.nBestAppWishlists >= 0 ? `` + d.nBestAppWishlists : ``,
                  ),
                  n.push(d.bBestAppByWishlists ? `yes` : `no`))
                : (n.push(``),
                  n.push(``),
                  n.push(``),
                  n.push(``),
                  n.push(``),
                  n.push(``)),
                e.push(n));
            }));
          let i = t.name.replace(` `, `_`) + `_conference_interest.csv`;
          V.WriteCSVToFile(e, i);
        },
        children: `Export to CSV`,
      }),
      (0, Y.jsxs)(`table`, {
        className: `landingTable`,
        children: [
          (0, Y.jsx)(`thead`, {
            children: (0, Y.jsxs)(`tr`, {
              children: [
                (0, Y.jsx)(`th`, { children: `Name and Email` }),
                (0, Y.jsx)(`th`, { children: `Account ID` }),
                (0, Y.jsx)(`th`, { children: `Have you met steam?` }),
                (0, Y.jsx)(`th`, { children: `Partner` }),
                (0, Y.jsx)(`th`, { children: `Valve Contacts` }),
                (0, Y.jsx)(`th`, { children: `Partner Revenue` }),
                (0, Y.jsx)(`th`, { children: `Biggest Game` }),
                (0, Y.jsx)(`th`, { children: `Long Term Sales Rank` }),
                (0, Y.jsx)(`th`, { children: `Wishlists` }),
                (0, Y.jsx)(`th`, { children: `Attending count?` }),
                (0, Y.jsx)(`th`, { children: `Alt Language` }),
                (0, Y.jsx)(`th`, { children: `Country` }),
                (0, Y.jsx)(`th`, { children: `Submit Survey Time` }),
              ],
            }),
          }),
          (0, Y.jsx)(`tbody`, {
            children: n.map((e) =>
              (0, Y.jsx)(
                Xr,
                {
                  strsteamid: e.steamid,
                  partnerID: e.results.partner_id,
                  registration: e.results,
                },
                t.id + `_` + e.steamid,
              ),
            ),
          }),
        ],
      }),
    ],
  });
}
function Xr(e) {
  let { partnerID: t, registration: n } = e;
  return (0, Y.jsxs)(`tr`, {
    children: [
      (0, Y.jsx)(`td`, { children: (0, Y.jsx)(Zr, { ...e }) }),
      (0, Y.jsx)(`td`, { children: new C(e.strsteamid).GetAccountID() }),
      (0, Y.jsx)(`td`, { children: n.have_you_met_steam ? `` : `NO` }),
      (0, Y.jsx)(Qr, { nPartnerID: t }),
      (0, Y.jsx)(`td`, { children: n.attending.length }),
      (0, Y.jsx)(`td`, {
        children:
          n.english_not_good && n.preferred_language
            ? _(n.preferred_language)
            : ``,
      }),
      (0, Y.jsx)(`td`, { children: n.country_code }),
      (0, Y.jsx)(`td`, { children: _e(n.submit_time) }),
    ],
  });
}
function Zr(e) {
  let { strsteamid: t, partnerID: n, registration: r } = e,
    i = Re(t),
    a = Xn(new C(t).GetAccountID(), n),
    o = a?.realname || i.data?.m_strPlayerName;
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(`span`, { children: o }),
      (0, Y.jsx)(`br`, {}),
      (0, Y.jsx)(`span`, { children: r.email_override || a?.email }),
    ],
  });
}
function Qr(e) {
  let { nPartnerID: t } = e,
    [n] = yt(t),
    r = Jt(t),
    i = pt(t),
    a = A();
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(`td`, { children: n ? n?.name + ` (${t})` : t }),
      (0, Y.jsx)(`td`, {
        children: i?.map((e) => mt(a, e)?.displayName || `` + e).join(`,`),
      }),
      (0, Y.jsxs)(`td`, { children: [`$`, r?.strGrossUSD] }),
      (0, Y.jsxs)(`td`, {
        children: [
          r?.nBestAppID > 0 ? (0, Y.jsx)($r, { appid: r?.nBestAppID }) : `N/A`,
          r?.bBestAppByWishlists &&
            (0, Y.jsxs)(Y.Fragment, {
              children: [
                (0, Y.jsx)(`br`, {}),
                (0, Y.jsx)(`span`, {
                  children: `(no sales rank, picked by wishlists)`,
                }),
              ],
            }),
        ],
      }),
      (0, Y.jsx)(`td`, {
        children:
          r?.nBestAppLongTermSalesRank >= 0 ? r.nBestAppLongTermSalesRank : ``,
      }),
      (0, Y.jsx)(`td`, {
        children: r?.nBestAppWishlists >= 0 ? I(r.nBestAppWishlists) : ``,
      }),
    ],
  });
}
function $r(e) {
  let { appid: t } = e,
    n = ve(t),
    { data: r } = ae(n);
  return (0, Y.jsx)(oe, {
    id: n,
    children: (0, Y.jsx)(`span`, { children: r?.name || t }),
  });
}
function ei() {
  let [e] = (0, G.useState)(() => a(`interest_results`, `application_config`));
  return (0, G.useMemo)(
    () => e.map((e) => ((e.results = JSON.parse(e.jsondata)), e)),
    [e],
  );
}
function ti(e) {
  let { rgSurveyInterest: t } = e,
    n = A();
  U();
  let r = (0, G.useMemo)(
    () => t.filter((e) => e.results?.suggestion?.trim().length > 0),
    [t],
  );
  return (0, Y.jsxs)(_t, {
    title: `Alternative Suggestions (${r.length})`,
    bStartMinimized: !0,
    children: [
      (0, Y.jsx)(T, {
        onClick: () => {
          let e = [];
          (e.push([
            `AccountID`,
            `Partner ID`,
            `Email Override`,
            `Account Name`,
            `name`,
            `Attending Other Event Count`,
            `Country`,
            `Alt Language`,
            `Partner Name`,
            `Gross USD`,
            `Best AppID`,
            `Long Term Sales Rank`,
            `Wishlists`,
            `Suggestion`,
          ]),
            r.forEach((t) => {
              let r = [],
                i = new C(t.steamid);
              r.push(`` + i.GetAccountID());
              let a = Be(i.GetAccountID()),
                o = t.results.partner_id;
              r.push(`` + o);
              let s = t.results.email_override || ``;
              (r.push(`` + s),
                r.push(a?.m_strPlayerName ? a.m_strPlayerName : ``));
              let c = Qn(i.GetAccountID(), o);
              (r.push(c ? c.realname : ``),
                r.push(`` + t.results.attending?.length),
                r.push(t.results.country_code),
                r.push(
                  t.results.preferred_language
                    ? _(t.results.preferred_language)
                    : ``,
                ));
              let l = W(o);
              r.push(l ? l.name : ``);
              let u = Yt(n, o);
              (u
                ? (r.push(`` + qr(u.strGrossUSD)),
                  r.push(`` + u.nBestAppID),
                  r.push(`` + u.nBestAppLongTermSalesRank),
                  r.push(
                    u.nBestAppWishlists >= 0 ? `` + u.nBestAppWishlists : ``,
                  ))
                : (r.push(``), r.push(``), r.push(``), r.push(``)),
                r.push(t.results.suggestion),
                e.push(r));
            }),
            V.WriteCSVToFile(e, `suggestsion.csv`));
        },
        children: `Export to CSV (wait until the table populates fully)`,
      }),
      (0, Y.jsxs)(`table`, {
        className: `landingTable`,
        children: [
          (0, Y.jsx)(`thead`, {
            children: (0, Y.jsxs)(`tr`, {
              children: [
                (0, Y.jsx)(`th`, { children: `Name and Email` }),
                (0, Y.jsx)(`th`, { children: `Account ID` }),
                (0, Y.jsx)(`th`, { children: `Partner` }),
                (0, Y.jsx)(`th`, { children: `Valve Contacts` }),
                (0, Y.jsx)(`th`, { children: `Partner Revenue` }),
                (0, Y.jsx)(`th`, { children: `Biggest Game` }),
                (0, Y.jsx)(`th`, { children: `Long Term Sales Rank` }),
                (0, Y.jsx)(`th`, { children: `Wishlists` }),
                (0, Y.jsx)(`th`, { children: `Suggestions` }),
              ],
            }),
          }),
          (0, Y.jsx)(`tbody`, {
            children: r.map((e) =>
              (0, Y.jsx)(ni, { survey: e }, `suggested` + e.steamid),
            ),
          }),
        ],
      }),
    ],
  });
}
function ni(e) {
  let { survey: t } = e,
    n = new C(t.steamid);
  return (0, Y.jsxs)(`tr`, {
    children: [
      (0, Y.jsx)(`td`, {
        children: (0, Y.jsx)(Zr, {
          strsteamid: t.steamid,
          partnerID: t.results.partner_id,
          registration: t.results,
        }),
      }),
      (0, Y.jsx)(`td`, { children: n.GetAccountID() }),
      (0, Y.jsx)(Qr, { nPartnerID: t.results.partner_id }),
      (0, Y.jsx)(`td`, { children: t.results.suggestion.trim() }),
    ],
  });
}
function ri(e) {
  let t = G.useContext(ai);
  return j(oi(t, e));
}
function ii(e) {
  return ue.getQueryData([`UserEmailAndLangs`, e]);
}
var ai = G.createContext({
  loadUserEmailAndLangs: async (e) => await ci().load(e),
});
function oi(e, t) {
  return {
    queryKey: [`UserEmailAndLangs`, t],
    queryFn: () => e.loadUserEmailAndLangs(t),
    enabled: !!t,
  };
}
var si;
function ci() {
  return (
    (si ||= new Un.default(
      async (e) => {
        let t = `${y.PARTNER_BASE_URL}meetsteam/ajaxbatchgetuseremails`,
          n = { sessionid: l(), strAccountIDs: e.join(`,`) },
          r = await J.default.get(t, { params: n, withCredentials: !0 });
        if (!r || r?.status != 200 || r?.data?.success != 1)
          throw `Failed to load app to user email and langs: ${R(r).strErrorMsg}`;
        let i = new Map();
        return (
          r.data.users.forEach((e) => {
            let t = new C(e.steamid);
            i.set(t.GetAccountID(), e);
          }),
          e.map((e) => i.get(e) ?? null)
        );
      },
      { maxBatchSize: 100 },
    )),
    si
  );
}
function li(e) {
  let t = H(),
    n = U(),
    r = Zt(t),
    i = (0, G.useMemo)(() => {
      if (!r || !n) return null;
      let e = new Set(n.map((e) => e.id));
      return r
        .filter((t) => !e.has(t.accountid))
        .sort((e, t) => t.clan_event_gids?.length - e.clan_event_gids.length);
    }, [r, n]);
  return i
    ? (0, Y.jsxs)(`div`, {
        children: [
          (0, Y.jsxs)(T, {
            onClick: () => {
              let e = [];
              (e.push([`User Name`, `account id`, `Email`, `Event Count`]),
                i.forEach((t) => {
                  let n = Be(t.accountid),
                    r = ii(t.accountid);
                  e.push([
                    n?.m_strPlayerName || ``,
                    `` + t.accountid,
                    r?.email_address || ``,
                    t.clan_event_gids?.length.toLocaleString(De()),
                  ]);
                }),
                V.WriteCSVToFile(e, `sale_operators.csv`));
            },
            children: [
              `CSV Export`,
              (0, Y.jsx)(O, {
                tooltip: `Wait until the page finishes loading before export`,
              }),
            ],
          }),
          (0, Y.jsxs)(`table`, {
            children: [
              (0, Y.jsx)(`thead`, {
                children: (0, Y.jsxs)(`tr`, {
                  children: [
                    (0, Y.jsx)(`th`, { children: `User` }),
                    (0, Y.jsx)(`th`, { children: `Email` }),
                    (0, Y.jsx)(`th`, { children: `Events` }),
                  ],
                }),
              }),
              (0, Y.jsx)(`tbody`, {
                children: i.map((e) =>
                  (0, Y.jsx)(ui, { organizer: e }, e.accountid),
                ),
              }),
            ],
          }),
        ],
      })
    : (0, Y.jsx)(z, { string: M(`#Loading`), size: `medium` });
}
function ui(e) {
  let { organizer: t } = e,
    n = (0, G.useMemo)(
      () =>
        C.InitFromAccountID(t.accountid, y.EUNIVERSE).ConvertTo64BitString(),
      [t],
    ),
    r = Re(n),
    i = ri(t.accountid),
    a = r.data?.m_strPlayerName || ``;
  return (0, Y.jsxs)(`tr`, {
    children: [
      (0, Y.jsxs)(`td`, { children: [a, ` (`, t.accountid, `)`] }),
      (0, Y.jsx)(`td`, { children: i?.data?.email_address }),
      (0, Y.jsx)(`td`, {
        children: (0, Y.jsx)(di, {
          name: a,
          rgClanEventGIDs: t.clan_event_gids,
        }),
      }),
    ],
  });
}
function di(e) {
  let { name: t, rgClanEventGIDs: n } = e,
    [r, i, a] = S();
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsxs)(T, {
        onClick: i,
        children: [`See `, I(n.length), ` Events`],
      }),
      (0, Y.jsx)(L, {
        active: r,
        children: (0, Y.jsx)(D, {
          bAlertDialog: !0,
          closeModal: a,
          strTitle: `${t}'s Events`,
          children: n.map((e) => (0, Y.jsx)(fi, { gid: e }, e)),
        }),
      }),
    ],
  });
}
function fi(e) {
  let { gid: t } = e,
    n = Te(t);
  return n
    ? (0, Y.jsxs)(`a`, {
        href: `${y.COMMUNITY_BASE_URL}gid/${n.clanSteamID.ConvertTo64BitString()}/partnerevents/edit/${t}`,
        target: `_blank`,
        children: [
          (0, Y.jsx)(`div`, { children: n.GetNameWithFallback(0) }),
          (0, Y.jsx)(`img`, { src: n.GetImageURL(`capsule`, 0) }),
        ],
      })
    : (0, Y.jsxs)(`div`, { children: [`Loading `, t] });
}
function pi(t) {
  let n = (e) =>
      window.sessionStorage.setItem(`meetsteamadmin`, `?tab=${e.key}`),
    r = [
      {
        name: `Interest Survey Results`,
        key: `survey`,
        contents: (0, Y.jsx)(P, { children: (0, Y.jsx)(Gr, {}) }),
        onClick: n,
      },
      {
        name: `Event Management`,
        key: `event`,
        contents: (0, Y.jsx)(P, { children: (0, Y.jsx)(Mr, {}) }),
        onClick: n,
      },
      {
        name: `Sale Operators`,
        key: `saleops`,
        contents: (0, Y.jsx)(P, { children: (0, Y.jsx)(li, {}) }),
        onClick: n,
      },
      {
        name: `Post Event Surveys`,
        key: `postsurvey`,
        contents: (0, Y.jsx)(P, { children: (0, Y.jsx)(gn, {}) }),
        onClick: n,
      },
    ];
  return (0, Y.jsx)(yn, {
    children: (0, Y.jsx)(Dr, {
      children: (0, Y.jsxs)(`div`, {
        className: Ke,
        children: [
          (0, Y.jsxs)(`div`, {
            className: Ue,
            children: [
              `Meet Steam Admin Dashboard `,
              e(`current_year`, `application_config`),
            ],
          }),
          (0, Y.jsx)(`hr`, {}),
          (0, Y.jsx)(Oe, { tabs: r }),
          (0, Y.jsx)(`div`, { className: Ne }),
          (0, Y.jsx)(`br`, {}),
        ],
      }),
    }),
  });
}
var mi = `OWsSTDls0Wo-`,
  hi = `BDO9Kc-Jdxg-`,
  gi = `BWfLdodjbVc-`,
  _i = `_0K3Nkv4AwdI-`,
  vi = `_9TzuTTBiLVk-`,
  yi = `bdhpyzX5mZU-`;
function bi(e) {
  let t = Ei(),
    n = Di(),
    { data: r } = ze(h.accountid),
    [i, a] = (0, G.useState)(!1),
    [o, s] = (0, G.useState)(!1),
    [c, u] = (0, G.useState)(!1),
    [d, f] = (0, G.useState)(() => JSON.parse(JSON.stringify(n)));
  return t
    ? !r || r.m_bPlayerNamePending
      ? (0, Y.jsx)(z, {
          size: `medium`,
          position: `center`,
          string: M(`#Loading`),
        })
      : (0, Y.jsxs)(`div`, {
          className: g(Ke, mi),
          children: [
            (0, Y.jsx)(`div`, {
              className: Ue,
              children: M(`#MeetSteam_MainTitle`),
            }),
            (0, Y.jsx)(`hr`, {}),
            (0, Y.jsx)(`div`, {
              className: Ge,
              children: (0, Y.jsxs)(`div`, {
                className: We,
                children: [
                  (0, Y.jsxs)(`div`, {
                    className: B,
                    children: [
                      (0, Y.jsxs)(`h1`, {
                        children: [
                          ` `,
                          ge(
                            `#MeetSteam_Intro`,
                            r.m_strPlayerName,
                            (0, Y.jsx)(`br`, {}),
                          ),
                        ],
                      }),
                      (0, Y.jsx)(`p`, {
                        className: Je,
                        children: M(`#MeetSteam_Desc1`),
                      }),
                    ],
                  }),
                  (0, Y.jsx)(`div`, {
                    className: B,
                    children: (0, Y.jsx)(wi, {
                      oRegistration: d,
                      fnSetRegistration: f,
                    }),
                  }),
                  (0, Y.jsx)(`div`, {
                    className: B,
                    children: (0, Y.jsx)(xi, {
                      oRegistration: d,
                      fnSetRegistration: f,
                    }),
                  }),
                  (0, Y.jsxs)(`div`, {
                    className: g(B, qe),
                    children: [
                      (0, Y.jsx)(re, {
                        onClick: async () => {
                          (s(!0), a(!1), u(!1));
                          let e = `${y.PARTNER_BASE_URL}meetsteam/ajaxregisterinterest`,
                            t = new FormData();
                          (t.append(`sessionid`, l()),
                            t.append(`registrationJson`, JSON.stringify(d)));
                          try {
                            let n = await J.default.post(e, t, {
                              withCredentials: !0,
                            });
                            n.data.success == 1
                              ? u(!0)
                              : (console.error(
                                  `MeetSteamLanding failed ` + n.data.success,
                                ),
                                a(!0));
                          } catch (e) {
                            console.error(`MeetSteamLanding failed caught`, e);
                          }
                          s(!1);
                        },
                        children: M(`#Button_Submit`),
                      }),
                      o &&
                        (0, Y.jsx)(z, {
                          size: `medium`,
                          position: `center`,
                          string: M(`#Saving`),
                        }),
                      c && (0, Y.jsx)(`div`, { children: M(`#Button_Saved`) }),
                      i &&
                        (0, Y.jsx)(`div`, {
                          className: `wizbFzhGtBc-`,
                          children: M(`#Error_ErrorCommunicatingWithNetwork`),
                        }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        })
    : (0, Y.jsx)(`div`, { className: mi, children: M(`#MeetSteam_closed`) });
}
function xi(e) {
  let { oRegistration: t, fnSetRegistration: n } = e,
    { rgEvents: r, rgOldEvents: i, selectConference: o } = Gt();
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(`h1`, { children: M(`#MeetSteam_Events_Interest`) }),
      (0, Y.jsxs)(`p`, {
        children: [
          ge(
            `#MeetSteam_Events_title`,
            a(`meet_steam_year`, `application_config`) || `2025`,
          ),
          ` `,
          M(`#MeetSteam_Events_DatesNote`),
        ],
      }),
      (0, Y.jsxs)(`p`, {
        children: [
          (0, Y.jsx)(`span`, { className: hi, children: `*` }),
          ` `,
          ge(`#MeetSteam_Events_desc`),
        ],
      }),
      !!o &&
        (0, Y.jsxs)(Y.Fragment, {
          children: [
            (0, Y.jsx)(`hr`, {}),
            (0, Y.jsx)(`p`, { children: M(`#MeetSteam_ConferenceOrg`) }),
            (0, Y.jsx)(Si, { ...e, rgConference: [o] }),
            (0, Y.jsx)(`br`, {}),
            (0, Y.jsx)(`br`, {}),
            (0, Y.jsx)(`hr`, {}),
            (0, Y.jsx)(`h2`, { children: M(`#MeetSteam_OtherConference`) }),
          ],
        }),
      (0, Y.jsx)(Si, { ...e, rgConference: r }),
      (0, Y.jsx)(`br`, {}),
      (0, Y.jsx)(w, {
        type: `text`,
        value: t.suggestion || ``,
        onChange: (e) => n({ ...t, suggestion: e.currentTarget.value }),
        label: M(`#MeetSteam_others`),
      }),
      i?.length > 0 &&
        (0, Y.jsx)(_t, {
          bStartMinimized: !0,
          title: M(`#MeetSteam_PastEvents`, i.length),
          children: (0, Y.jsx)(Si, { ...e, rgConference: i }),
        }),
    ],
  });
}
function Si(e) {
  let { rgConference: t } = e;
  return (0, Y.jsxs)(`table`, {
    children: [
      (0, Y.jsx)(`thead`, {
        children: (0, Y.jsxs)(`tr`, {
          children: [
            (0, Y.jsx)(`th`, {}),
            (0, Y.jsx)(`th`, {}),
            (0, Y.jsx)(`th`, {}),
            (0, Y.jsx)(`th`, {}),
          ],
        }),
      }),
      (0, Y.jsx)(`tbody`, {
        children: t.map((t) =>
          (0, Y.jsxs)(
            `tr`,
            {
              children: [
                (0, Y.jsx)(`td`, {
                  children: t.attending
                    ? (0, Y.jsx)(`span`, { className: hi, children: `*` })
                    : ``,
                }),
                (0, Y.jsxs)(`td`, {
                  children: [
                    (0, Y.jsx)(`div`, { children: t.name }),
                    (0, Y.jsx)(`div`, { children: t.place }),
                  ],
                }),
                (0, Y.jsx)(`td`, {
                  children: (0, Y.jsx)(`div`, { children: t.time }),
                }),
                (0, Y.jsx)(`td`, {
                  children: (0, Y.jsx)(Ci, { ...e, conf: t }),
                }),
              ],
            },
            t.id,
          ),
        ),
      }),
    ],
  });
}
function Ci(e) {
  let { oRegistration: t, fnSetRegistration: n, conf: r } = e;
  return (0, Y.jsx)(E, {
    checked: t.attending?.includes(r.id),
    onChange: (e) => {
      let i = t.attending ? [...t.attending] : [];
      e && !i.includes(r.id)
        ? (i.push(r.id), n({ ...t, attending: i }))
        : !e &&
          i.includes(r.id) &&
          (i.splice(i.indexOf(r.id), 1), n({ ...t, attending: i }));
    },
    tooltip: M(`#MeetSteam_attend_ttip`),
  });
}
function wi(e) {
  let { oRegistration: t, fnSetRegistration: n } = e,
    r = ze(h.accountid),
    i = Ai(t?.partner_id),
    [a, o] = (0, G.useState)(
      () => !!((t.email_override && t.email_override != i) || !i),
    ),
    [s, c, l] = le(() => [
      !t.have_you_met_steam,
      !!t.english_not_good,
      t.preferred_language,
    ]);
  return r.data
    ? (0, Y.jsxs)(`div`, {
        children: [
          (0, Y.jsx)(`h1`, { children: M(`#MeetSteam_You`) }),
          (0, Y.jsx)(`p`, { children: M(`#MeetSteam_You_Desc`) }),
          (0, Y.jsx)(Ti, {
            nPartnerID: t.partner_id,
            label: M(`#MeetSteam_You_Company`),
            setPartnerID: (e) => n({ ...t, partner_id: e }),
          }),
          (0, Y.jsxs)(`div`, {
            className: gi,
            children: [
              (0, Y.jsx)(`div`, {
                className: _i,
                children: (0, Y.jsx)(w, {
                  type: `string`,
                  label: M(`#MeetSteam_You_Email`),
                  disabled: !a,
                  value: t.email_override || i || ``,
                  placeholder: M(`#MeetSteam_You_EmailMissing`),
                  mustBeEmail: !0,
                  onChange: (e) =>
                    n({ ...t, email_override: e.currentTarget.value }),
                }),
              }),
              !a &&
                (0, Y.jsx)(E, {
                  checked: a,
                  onChange: o,
                  label: M(`#MeetSteam_You_Update`),
                  tooltip: M(`#MeetSteam_You_Update_ttip`),
                }),
            ],
          }),
          (0, Y.jsx)(k, { children: M(`#MeetSteam_NeverMet`) }),
          (0, Y.jsx)(E, {
            label: M(`#MeetSteam_NeverMetNo`),
            checked: s,
            onChange: (e) => n({ ...t, have_you_met_steam: !e }),
          }),
          (0, Y.jsx)(k, { children: M(`#MeetSteam_CapabableEnglish`) }),
          (0, Y.jsxs)(`div`, {
            className: yi,
            children: [
              (0, Y.jsx)(ie, {
                className: vi,
                checked: !c,
                onChange: (e) =>
                  e &&
                  n({
                    ...t,
                    english_not_good: void 0,
                    preferred_language: void 0,
                  }),
                label: M(`#MeetSteam_CapabableEnglish_Yes`),
              }),
              (0, Y.jsx)(ie, {
                className: vi,
                checked: c,
                onChange: (e) =>
                  e &&
                  n({
                    ...t,
                    english_not_good: !0,
                    preferred_language: ee(y.LANGUAGE),
                  }),
                label: M(`#MeetSteam_CapabableEnglish_No`),
              }),
            ],
          }),
          c &&
            (0, Y.jsxs)(Y.Fragment, {
              children: [
                (0, Y.jsx)(`br`, {}),
                (0, Y.jsx)(k, { children: M(`#MeetSteam_LanguagePref`) }),
                (0, Y.jsx)(tt, {
                  selectedLang: l,
                  bAllowUnsetOption: !1,
                  strTooltip: M(`#MeetSteam_LanguagePref_ttip`),
                  fnOnLanguageChanged: (e) =>
                    n({ ...t, preferred_language: e }),
                }),
              ],
            }),
        ],
      })
    : (0, Y.jsx)(z, {
        size: `medium`,
        position: `center`,
        string: M(`#Loading`),
      });
}
function Ti(e) {
  let { nPartnerID: t, setPartnerID: n, label: r } = e,
    i = ot(h.accountid);
  if (!i)
    return (0, Y.jsx)(z, {
      size: `small`,
      position: `center`,
      string: M(`#Loading`),
    });
  if (i.length == 1) return null;
  let a = [];
  return (
    i.forEach((e) => a.push({ label: e?.partner_name, data: e.partnerid })),
    (0, Y.jsx)(ne, {
      layout: `inline`,
      label: r,
      rgOptions: a,
      selectedOption: t,
      onChange: (e) => {
        n(e.data);
      },
    })
  );
}
function Ei() {
  let [e] = (0, G.useState)(() => a(`registration_open`, `application_config`));
  return e;
}
function Di() {
  let [e] = (0, G.useState)(() => a(`user_reg`, `application_config`) || {});
  return e;
}
function Oi() {
  let [e] = (0, G.useState)(
    () => a(`partner_user_email`, `application_config`) || ``,
  );
  return e;
}
function ki() {
  let [e] = (0, G.useState)(() =>
    a(`primary_partner_id`, `application_config`),
  );
  return e;
}
function Ai(e) {
  let t = Oi(),
    n = ki(),
    r = Xn(h.accountid, e == n ? null : e);
  return e == n ? t : r?.email;
}
var ji = `LmRMNslicbg-`;
function Mi(e) {
  let { data: t } = ze(h.accountid),
    n = Ni(),
    r = Pi(),
    [i, a] = (0, G.useState)(() => r || ``),
    { surveyGID: o } = Ce(),
    [s, c] = (0, G.useState)(!1),
    [u, d] = (0, G.useState)(!1),
    [f, p] = (0, G.useState)(!1);
  return !t || t.m_bPlayerNamePending
    ? (0, Y.jsx)(z, {
        size: `medium`,
        position: `center`,
        string: M(`#Loading`),
      })
    : (0, Y.jsxs)(`div`, {
        className: g(Ke, ji),
        children: [
          (0, Y.jsx)(`div`, {
            className: Ue,
            children: M(`#MeetSteam_PostSurvey_Title`, n),
          }),
          (0, Y.jsx)(`hr`, {}),
          (0, Y.jsx)(`div`, {
            className: Ge,
            children: (0, Y.jsxs)(`div`, {
              className: We,
              children: [
                (0, Y.jsxs)(`div`, {
                  className: B,
                  children: [
                    (0, Y.jsx)(`div`, {
                      children: M(`#MeetSteam_PostSurvey_Question`),
                    }),
                    (0, Y.jsx)(`textarea`, {
                      rows: 10,
                      onChange: (e) => a(e.currentTarget.value),
                      value: i,
                      autoFocus: !0,
                    }),
                  ],
                }),
                (0, Y.jsxs)(`div`, {
                  className: g(B, qe),
                  children: [
                    (0, Y.jsx)(re, {
                      onClick: async () => {
                        (d(!0), c(!1), p(!1));
                        let e = `${y.PARTNER_BASE_URL}meetsteam/ajaxsubmitsurvey/${o}`,
                          t = new FormData();
                        (t.append(`gid`, o), t.append(`sessionid`, l()));
                        let n = {
                          gid: o,
                          simple_response: i,
                          submit_time: Math.floor(new Date().getTime() / 1e3),
                        };
                        t.append(`surveyjson`, JSON.stringify(n));
                        try {
                          let n = await J.default.post(e, t, {
                            withCredentials: !0,
                          });
                          n.data.success == 1
                            ? p(!0)
                            : (console.error(
                                `MeetSteamLanding failed ` + n.data.success,
                              ),
                              c(!0));
                        } catch (e) {
                          console.error(`MeetSteamLanding failed caught`, e);
                        }
                        d(!1);
                      },
                      children: M(`#Button_Submit`),
                    }),
                    u &&
                      (0, Y.jsx)(z, {
                        size: `medium`,
                        position: `center`,
                        string: M(`#Saving`),
                      }),
                    f && (0, Y.jsx)(`div`, { children: M(`#Button_Saved`) }),
                    s &&
                      (0, Y.jsx)(`div`, {
                        className: `wizbFzhGtBc-`,
                        children: M(`#Error_ErrorCommunicatingWithNetwork`),
                      }),
                  ],
                }),
              ],
            }),
          }),
        ],
      });
}
function Ni() {
  let [e] = (0, G.useState)(
    () => a(`survey_event_name`, `application_config`) || ``,
  );
  return e;
}
function Pi() {
  let [e] = (0, G.useState)(() => a(`survey_data`, `application_config`) || ``);
  return e;
}
function Fi(e) {
  let t = Bi(),
    n = Vi(),
    r = Ri(),
    { surveyGID: i } = Ce(),
    { bIsLoading: a, events: o } = Ee(t),
    [s, c] = (0, G.useMemo)(
      () => [
        n
          .map((e) => {
            let t = new C(e.steamid);
            if (r.has(t.GetAccountID())) {
              let e = r.get(t.GetAccountID());
              return JSON.parse(e[0].jsondata).partner_id;
            }
            return null;
          })
          .filter(Boolean),
        n.map((e) => new C(e.steamid).GetAccountID()),
      ],
      [r, n],
    ),
    l = xt(s),
    u = vt(c);
  return a || !l || !u
    ? (0, Y.jsx)(z, { string: `Loading Event, Partner and User Info` })
    : (0, Y.jsx)(Ii, {
        rgSurveyResults: n,
        mapAccountsToReg: r,
        meetSteamEvents: o,
      });
}
var Q = Qe();
function Ii(e) {
  let { rgSurveyResults: t, mapAccountsToReg: n, meetSteamEvents: r } = e,
    i = (0, G.useMemo)(() => {
      if (!t) return null;
      let e = new Map();
      r.forEach((t) => e.set(t.GID, t));
      let i = [];
      return (
        t.forEach((t) => {
          let r = JSON.parse(t.jsondata),
            a = new C(t.steamid),
            o = { feedback: r.simple_response, accountid: a.GetAccountID() };
          if (n.has(a.GetAccountID())) {
            let t = n.get(a.GetAccountID()),
              r = JSON.parse(t[0].jsondata);
            ((o.partner_id = r.partner_id),
              (o.email = r.email_override),
              (o.name = r.name),
              (o.registrations = ``));
            let i = W(r.partner_id);
            (i && (o.partner_name = i.name),
              t.forEach((t) => {
                let n = e.get(t.gidEvent);
                if (n) {
                  let e = n.jsondata.meet_steam_groups.find(
                    (e) => e.group_id === t.group_id,
                  ).localized_session_title[0];
                  (o.registrations.length > 0 && (o.registrations += `|`),
                    (o.registrations += e));
                }
              }));
          } else {
            let e = gt(a.GetAccountID());
            e && (o.name = e.persona_name);
          }
          i.push(o);
        }),
        i
      );
    }, [n, r, t]),
    a = (0, G.useMemo)(
      () => [
        Q.accessor(`name`, { header: `Name`, size: 150 }),
        Q.accessor(`feedback`, { header: `Feedback`, size: 500, cell: lt }),
        Q.accessor(`registrations`, {
          header: `Sessions`,
          size: 200,
          cell: Li,
        }),
        Q.accessor(`accountid`, { header: `Account ID`, size: 150 }),
        Q.accessor(`email`, { header: `Email`, size: 150 }),
        Q.accessor(`partner_name`, { header: `Partner Name`, size: 200 }),
      ],
      [],
    );
  return i
    ? (0, Y.jsx)(P, {
        children: (0, Y.jsxs)(`div`, {
          className: Ke,
          children: [
            (0, Y.jsx)(`div`, { className: Ue, children: `Survey Results` }),
            (0, Y.jsx)(`hr`, {}),
            (0, Y.jsx)(T, {
              id: `download-csv`,
              onClick: () =>
                ft(
                  `meetsteam_survey_results.csv`,
                  i,
                  a.map((e) => ({
                    accessorKey: e.accessorKey,
                    header:
                      typeof e.header == `string`
                        ? e.header
                        : (e.accessorKey ?? ``),
                  })),
                ),
              style: { width: `120px` },
              children: `Download CSV`,
            }),
            (0, Y.jsx)(`br`, {}),
            (0, Y.jsx)(et, {
              columns: a,
              data: i,
              getRowKey: (e) => e,
              stickyHeader: !0,
              nItemHeight: 28,
              overscan: i.length,
            }),
          ],
        }),
      })
    : (0, Y.jsx)(z, { string: M(`#Loading`) });
}
function Li(e) {
  return e.getValue()?.length > 0
    ? (0, Y.jsx)(rt, { text: e.getValue(), regExp: /\|/ })
    : ``;
}
function Ri() {
  let e = zi();
  return (0, G.useMemo)(() => {
    let t = new Map();
    return (
      e.forEach((e, n) => {
        e.forEach((e) => {
          let r = new C(e.steamid);
          (t.has(r.GetAccountID()) || t.set(r.GetAccountID(), []),
            (e.gidEvent = n),
            t.get(r.GetAccountID()).push(e));
        });
      }),
      t
    );
  }, [e]);
}
function zi() {
  let [e] = (0, G.useState)(() => {
    let e = new Map(),
      t = a(`registration_by_gid`, `application_config`) || {};
    for (let n in t) {
      let r = t[n];
      e.set(n, r);
    }
    return e;
  });
  return e;
}
function Bi() {
  let [e] = (0, G.useState)(() => a(`event_gids`, `application_config`) || []);
  return e;
}
function Vi() {
  let [e] = (0, G.useState)(
    () => a(`survey_results`, `application_config`) || [],
  );
  return e;
}
var $ = {
  YearlySurvery: (e = `:year`) => `/${e}`,
  PostEventSurvey: (e = `:surveyGID`) => `/survey/${e}`,
  AdminDashboard: (e = `:year`) => `/admin/${e}`,
  PostEventSurveyResults: (e = `:surveyGID`) => `/surveyresults/${e}`,
};
function Hi(e) {
  return (
    (0, G.useEffect)(() => {
      we.Init();
    }, []),
    (0, Y.jsx)(Ye, {
      children: (0, Y.jsx)(xe, {
        basename: be() + `meetsteam/`,
        children: (0, Y.jsxs)(Se, {
          children: [
            (0, Y.jsx)(F, {
              exact: !0,
              path: ye.DiagData(),
              render: (e) =>
                (0, Y.jsx)(Ve, { ...e, strConfigID: `application_config` }),
            }),
            (0, Y.jsx)(F, {
              exact: !0,
              path: $.AdminDashboard(`:year(\\d+)`),
              component: pi,
            }),
            (0, Y.jsx)(F, {
              exact: !0,
              path: $.YearlySurvery(`:year(\\d+)`),
              component: bi,
            }),
            (0, Y.jsx)(F, {
              exact: !0,
              path: $.PostEventSurvey(`:surveyGID(\\d+)`),
              component: Mi,
            }),
            (0, Y.jsx)(F, {
              exact: !0,
              path: $.PostEventSurveyResults(`:surveyGID(\\d+)`),
              component: Fi,
            }),
            (0, Y.jsx)(F, { component: He }),
          ],
        }),
      }),
    })
  );
}
export { $ as MeetSteamRoutes, Hi as default };
