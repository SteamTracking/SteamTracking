/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  A as e,
  At as t,
  C as n,
  E as r,
  Gt as i,
  Jt as a,
  Kt as o,
  P as s,
  Qt as c,
  S as l,
  U as u,
  W as d,
  Wt as f,
  X as p,
  Xt as m,
  Yt as h,
  Zt as g,
  _t as _,
  bt as v,
  cn as y,
  et as b,
  ft as x,
  it as S,
  j as C,
  kt as w,
  lt as T,
  mt as E,
  nn as ee,
  pt as D,
  q as O,
  qt as k,
  rt as A,
  tn as te,
  ut as ne,
  vt as re,
  wt as ie,
  yt as j,
  z as ae,
  zt as oe,
} from "./chunk~de7f2df91c.js";
import {
  Et as se,
  I as ce,
  It as le,
  N as ue,
  Ot as de,
  P as fe,
  Pt as pe,
  Vt as M,
  c as me,
  ct as he,
  ht as ge,
  l as _e,
  r as ve,
  s as ye,
  t as N,
} from "./chunk~25a6634263.js";
import { a as be, i as xe, r as Se, t as Ce } from "./chunk~68b7e78d68.js";
import { i as we, o as Te, u as Ee } from "./chunk~b4171a8747.js";
import {
  A as De,
  Bn as Oe,
  En as ke,
  Er as Ae,
  Fr as je,
  Gi as Me,
  Ha as P,
  Ht as Ne,
  Jt as Pe,
  Pi as Fe,
  Rr as Ie,
  Ua as Le,
  Wn as Re,
  Wt as ze,
  Xa as F,
  Xi as Be,
  Yi as Ve,
  Yn as He,
  Zi as Ue,
  _a as We,
  _n as Ge,
  aa as I,
  cn as Ke,
  da as L,
  eo as qe,
  g as Je,
  gn as Ye,
  gr as Xe,
  ia as R,
  l as Ze,
  mn as Qe,
  oa as $e,
  p as et,
  ro as tt,
  tn as nt,
  tr as rt,
  xn as it,
  z as at,
} from "./chunk~1fa4b8f2ff.js";
import {
  A as ot,
  C as st,
  E as ct,
  S as lt,
  T as ut,
  _ as z,
  a as dt,
  d as ft,
  g as pt,
  h as mt,
  i as ht,
  l as gt,
  m as _t,
  n as vt,
  p as yt,
  s as bt,
  w as xt,
  x as St,
  y as Ct,
} from "./chunk~0a99e05c44.js";
import {
  a as wt,
  c as Tt,
  i as Et,
  o as Dt,
  r as Ot,
  s as kt,
} from "./chunk~9a06851bec.js";
import {
  C as At,
  E as jt,
  F as Mt,
  I as Nt,
  L as Pt,
  R as Ft,
  j as It,
  z as B,
} from "./chunk~44f252525d.js";
import { a as Lt, i as Rt, n as V } from "./chunk~f8b6a4beb3.js";
import { i as H } from "./chunk~8fb30ea08b.js";
import { t as U } from "./chunk~ede3e357a2.js";
import { t as zt } from "./chunk~9aa05d2c7d.js";
import { t as Bt } from "./chunk~6257ebd2d4.js";
import { t as Vt } from "./chunk~4406a7b793.js";
import { i as Ht, l as Ut, r as Wt } from "./chunk~428594b857.js";
import { i as Gt, t as Kt } from "./chunk~d9c3dab17a.js";
import {
  F as qt,
  G as Jt,
  H as Yt,
  J as Xt,
  K as Zt,
  W as Qt,
  r as $t,
  z as en,
} from "./chunk~a825a84845.js";
import { r as tn, t as nn } from "./chunk~b390ee0f78.js";
import { t as rn } from "./chunk~90b9831ad2.js";
import { t as W } from "./chunk~e29b7ee76a.js";
import { r as an } from "./chunk~8681f5c764.js";
import { n as on, t as sn } from "./chunk~2201b8cb3d.js";
import { t as cn } from "./chunk~f4e4ed5c17.js";
import { t as ln } from "./chunk~92931c6310.js";
import { t as un } from "./chunk~c55709d290.js";
import { t as dn } from "./chunk~eefd71512b.js";
import { a as fn, i as pn } from "./chunk~e867464c75.js";
import { r as mn } from "./chunk~38a44beba7.js";
import {
  c as hn,
  i as gn,
  l as _n,
  s as vn,
  t as yn,
} from "./chunk~8ceeb46076.js";
import "./chunk~a6b9ae1345.js";
import { a as bn, i as xn, n as Sn, t as Cn } from "./chunk~7b4b9eb713.js";
import "./chunk~ca0c999570.js";
import { n as wn } from "./chunk~521597d5f9.js";
import { C as Tn, t as En, w as Dn } from "./chunk~2f8c67b4de.js";
import { t as On } from "./chunk~0278ae6236.js";
import { t as kn } from "./chunk~ada233e34d.js";
function An(e) {
  return !!e;
}
var G = y(t(), 1),
  jn = (0, G.createContext)(void 0);
jn.Provider;
function Mn() {
  let e = (0, G.useContext)(jn);
  if (!e)
    throw Error(`called useActiveAccount outside of ActiveAccountProvider`);
  return e.useActiveAccount();
}
function Nn() {
  let e = V(),
    t = O.accountid,
    n = O.country_code;
  return U(Pn(e, t, n));
}
function Pn(e, t, n) {
  return {
    queryKey: Ln(t),
    queryFn: async () => {
      if (!t) return In();
      let r = j.Init(Wt);
      r.Body().set_country_code(n);
      let i = await Ut.GetStorePreferences(e, r);
      if (!i.BSuccess())
        throw `Error loading store preferences: ${i.GetErrorMessage()}`;
      return i.Body().toObject();
    },
    staleTime: 36e5,
  };
}
var Fn = [4, 3];
function In() {
  return {
    preferences: { primary_language: D(d.LANGUAGE) },
    content_descriptor_preferences: {
      content_descriptors_to_exclude: Fn.map((e) => ({
        content_descriptorid: e,
      })),
    },
  };
}
function Ln(e) {
  return [`StorePreferencesQueryKey`, e ?? 0];
}
var Rn = `unUserdataVersion`;
function zn() {
  return Number.parseInt(window.localStorage.getItem(Rn) || `0`);
}
function Bn(e, t, n) {
  let r = zn(),
    i = `${e}dynamicstore/userdata/?id=${t}&cc=${n}&origin=${self.origin}`;
  return (r && (i += `&v=${r}`), i);
}
function Vn() {
  window.localStorage.setItem(
    Rn,
    (Number.parseInt(window.localStorage.getItem(Rn) || `0`) + 1).toString(),
  );
}
var K = y(c(), 1),
  q = re();
async function Hn(e, t) {
  let n = Bn(A.STORE_BASE_URL, t, S.country_code);
  return (await (await fetch(n)).json()).rgOwnedApps || [];
}
async function Un(e, t, n) {
  return (await Hn(e, t)).includes(n);
}
function Wn() {
  let e = V(),
    t = O.accountid;
  return U(Gn(e, t));
}
function Gn(e, t) {
  return {
    queryKey: Yn(t),
    queryFn: async () => {
      if (!t) return new Set();
      let n = await Hn(e, t);
      return new Set(n);
    },
    staleTime: 6e5,
  };
}
function Kn(e, t, n) {
  return {
    queryKey: [`AccountOwnsApp`, t, n],
    queryFn: async () => (t ? await Un(e, t, n) : !1),
    staleTime: 6e5,
  };
}
function qn(e) {
  let t = V(),
    n = O.accountid,
    { data: r } = U(Kn(t, n, e));
  return r === void 0 ? void 0 : r;
}
function Jn(e) {
  let t = H(),
    n = O.accountid;
  return G.useCallback(
    (r) => {
      t.setQueryData(Yn(n), (t) =>
        t ? new Set([...t.values(), ...r]) : e ? new Set(r) : void 0,
      );
    },
    [t, n, e],
  );
}
function Yn(e) {
  return [`AccountOwnedApps`, e ?? 0];
}
function Xn(e) {
  let { data: t } = z(e && `appid` in e ? void 0 : e),
    { data: n } = Wn(),
    r;
  return (
    e && `appid` in e ? (r = [e.appid]) : t && (r = t.included_appids),
    r === void 0 || n === void 0 || r.length == 0
      ? { bIsOwned: void 0, unAppID: void 0 }
      : { bIsOwned: !r.some((e) => !n.has(e)), unAppID: r[0] }
  );
}
var Zn = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clanid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clanid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            listid: { n: 2, br: k.readUint64String, bw: g.writeUint64String },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserInterface_CuratorData`;
    }
  },
  Qn = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.domain || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            domain: { n: 1, br: k.readString, bw: g.writeString },
            controller: { n: 2, br: k.readString, bw: g.writeString },
            method: { n: 3, br: k.readString, bw: g.writeString },
            submethod: { n: 4, br: k.readString, bw: g.writeString },
            feature: { n: 5, br: k.readString, bw: g.writeString },
            depth: { n: 6, br: k.readUint32, bw: g.writeUint32 },
            countrycode: { n: 7, br: k.readString, bw: g.writeString },
            webkey: { n: 8, br: k.readUint64String, bw: g.writeUint64String },
            is_client: { n: 9, br: k.readBool, bw: g.writeBool },
            curator_data: { n: 10, c: Zn },
            is_likely_bot: { n: 11, br: k.readBool, bw: g.writeBool },
            is_utm: { n: 12, br: k.readBool, bw: g.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserInterface_NavData`;
    }
  },
  $n = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            clanid: { n: 2, br: k.readUint32, bw: g.writeUint32 },
            link_url: { n: 3, br: k.readString, bw: g.writeString },
            link_text: { n: 4, br: k.readString, bw: g.writeString },
            blurb: { n: 5, br: k.readString, bw: g.writeString },
            time_recommended: { n: 6, br: k.readUint32, bw: g.writeUint32 },
            comment_count: { n: 7, br: k.readInt32, bw: g.writeInt32 },
            upvote_count: { n: 8, br: k.readInt32, bw: g.writeInt32 },
            accountid_creator: { n: 9, br: k.readUint32, bw: g.writeUint32 },
            recommendation_state: { n: 10, br: k.readEnum, bw: g.writeEnum },
            received_compensation: { n: 11, br: k.readBool, bw: g.writeBool },
            received_for_free: { n: 12, br: k.readBool, bw: g.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreCuration_RecommendedApp`;
    }
  },
  er = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.listid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [10, 12, 13, 14], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            listid: { n: 1, br: k.readUint64String, bw: g.writeUint64String },
            title: { n: 2, br: k.readString, bw: g.writeString },
            blurb: { n: 3, br: k.readString, bw: g.writeString },
            link: { n: 4, br: k.readString, bw: g.writeString },
            list_state: { n: 5, br: k.readEnum, bw: g.writeEnum },
            sort_order: { n: 6, br: k.readUint32, bw: g.writeUint32 },
            time_created: { n: 7, br: k.readUint32, bw: g.writeUint32 },
            time_updated: { n: 8, br: k.readUint32, bw: g.writeUint32 },
            accountid: { n: 9, br: k.readUint32, bw: g.writeUint32 },
            apps: { n: 10, c: tr, r: !0, q: !0 },
            list_type: { n: 11, br: k.readEnum, bw: g.writeEnum },
            title_localization: { n: 12, c: oe, r: !0, q: !0 },
            blurb_localization: { n: 13, c: oe, r: !0, q: !0 },
            link_localization: { n: 14, c: oe, r: !0, q: !0 },
            sale_clan_steamid: {
              n: 15,
              br: k.readFixed64String,
              bw: g.writeFixed64String,
            },
            sale_clan_event_gid: {
              n: 16,
              br: k.readFixed64String,
              bw: g.writeFixed64String,
            },
            list_jsondata: { n: 17, br: k.readString, bw: g.writeString },
            clan_account_id: { n: 18, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreCuration_ListDetails`;
    }
  },
  tr = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommended_app || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            recommended_app: { n: 1, c: $n },
            blurb: { n: 2, br: k.readString, bw: g.writeString },
            sort_order: { n: 3, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreCuration_ListDetails_ListItem`;
    }
  },
  nr = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: k.readFixed64String,
              bw: g.writeFixed64String,
            },
            list_state: { n: 2, br: k.readEnum, bw: g.writeEnum },
            start: { n: 3, br: k.readUint32, bw: g.writeUint32 },
            count: { n: 4, br: k.readUint32, bw: g.writeUint32 },
            return_total_only: { n: 5, br: k.readBool, bw: g.writeBool },
            return_metadata_only: { n: 6, br: k.readBool, bw: g.writeBool },
            max_apps: { n: 7, br: k.readInt32, bw: g.writeInt32 },
            sale_clan_event_gid: {
              n: 8,
              br: k.readFixed64String,
              bw: g.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreCuration_GetLists_Request`;
    }
  },
  rr = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.list_details || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            list_details: { n: 1, c: er, r: !0, q: !0 },
            total: { n: 2, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreCuration_GetLists_Response`;
    }
  },
  ir = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: k.readFixed64String,
              bw: g.writeFixed64String,
            },
            listid: { n: 2, br: k.readUint64String, bw: g.writeUint64String },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreCuration_GetListDetails_Request`;
    }
  },
  ar = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.list_details || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { list_details: { n: 1, c: er } } }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreCuration_GetListDetails_Response`;
    }
  },
  or;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`StoreCuration.GetLists#1`, v(nr, t, n), rr, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetLists = t;
  function n(e, t, n) {
    return e.SendMsg(`StoreCuration.GetListDetails#1`, v(ir, t, n), ar, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetListDetails = n;
})((or ||= {}));
var sr = {
  any_controller: 0,
  xbox_controller: 1,
  ps3_controller: 2,
  ps4_controller: 3,
  ps5_controller: 4,
  switch_controller: 5,
  steam_controller: 6,
  steam_deck_neptune: 7,
  steam_deck_galileo: 8,
  switch2_controller: 9,
  steam_controller_triton: 10,
};
function cr() {
  let e = [...O.excluded_content_descriptors];
  return {
    bLoaded: !1,
    setWishlist: new Set(),
    rgWishlistInOrder: [],
    setOwnedApps: new Set(),
    setOwnedPackages: new Set(),
    setExcludedTagIDs: new Set(),
    rgExcludedTagIDsSorted: [],
    setExcludedContentDescriptors: new Set(e),
    rgExcludedContentDescriptors: e,
    setRecommendedApps: new Set(),
    rgRecommendedAppsInOrder: [],
    mapIgnoredApps: new Map(),
    mapIgnoredPackages: new Map(),
    setCuratorsFollowed: new Set(),
    rgCuratorsFollowed: [],
    setCuratorsIgnored: new Set(),
    mapRecommendingCuratorsForApp: new Map(),
    setPreferredPlatforms: new Set(),
    setHardwareUsed: new Set(),
    rgRecommendedTags: [],
    ePrimaryLanguage: -1,
    setSecondaryLanguages: new Set(),
    bShowFilteredUserReviewScores: !0,
    bAllowAppImpressions: !1,
  };
}
var lr;
function ur() {
  return (lr ??= cr());
}
function dr() {
  return !!b(`wants_mature_content`);
}
function fr(e) {
  let t = cr();
  if (
    ((t.bLoaded = !0),
    e.rgCurators &&
      ((t.rgCuratorsFollowed = Object.keys(e.rgCurators).map(Number)),
      (t.setCuratorsFollowed = new Set(t.rgCuratorsFollowed))),
    e.rgCuratorsIgnored &&
      (t.setCuratorsIgnored = new Set(e.rgCuratorsIgnored.map(Number))),
    e.rgWishlist &&
      ((t.rgWishlistInOrder = e.rgWishlist.map(Number)),
      (t.setWishlist = new Set(t.rgWishlistInOrder))),
    e.rgOwnedApps && (t.setOwnedApps = new Set(e.rgOwnedApps.map(Number))),
    e.rgOwnedPackages &&
      (t.setOwnedPackages = new Set(e.rgOwnedPackages.map(Number))),
    e.rgIgnoredApps && (t.mapIgnoredApps = pr(e.rgIgnoredApps)),
    e.rgIgnoredPackages && (t.mapIgnoredPackages = pr(e.rgIgnoredPackages)),
    e.rgExcludedTags &&
      ((t.setExcludedTagIDs = new Set(
        e.rgExcludedTags.map((e) => Number(e.tagid)),
      )),
      (t.rgExcludedTagIDsSorted = Array.from(t.setExcludedTagIDs).sort())),
    dr()
      ? ((t.setExcludedContentDescriptors = new Set()),
        (t.rgExcludedContentDescriptors = []))
      : e.rgExcludedContentDescriptorIDs &&
        ((t.rgExcludedContentDescriptors = e.rgExcludedContentDescriptorIDs.map(
          (e) => Number(e),
        )),
        (t.setExcludedContentDescriptors = new Set(
          t.rgExcludedContentDescriptors,
        ))),
    e.rgRecommendedApps &&
      ((t.rgRecommendedAppsInOrder = e.rgRecommendedApps.map(Number)),
      (t.setRecommendedApps = new Set(t.rgRecommendedAppsInOrder))),
    e.rgPreferredPlatforms &&
      (t.setPreferredPlatforms = new Set(e.rgPreferredPlatforms)),
    e.bAllowAppImpressions && (t.bAllowAppImpressions = e.bAllowAppImpressions),
    (t.bShowFilteredUserReviewScores = !!e.bShowFilteredUserReviewScores),
    e.rgPrimaryLanguage !== void 0 &&
      (t.ePrimaryLanguage = e.rgPrimaryLanguage),
    e.rgSecondaryLanguages &&
      (t.setSecondaryLanguages = new Set(e.rgSecondaryLanguages)),
    e.rgRecommendedTags &&
      (t.rgRecommendedTags = e.rgRecommendedTags.map((e) => e.tagid)),
    e.rgCurations)
  )
    for (let n of Object.keys(e.rgCurations)) {
      let r = [];
      for (let t of Object.keys(e.rgCurations[n]))
        e.rgCurations[n][t] === 0 && r.push(Number(t));
      t.mapRecommendingCuratorsForApp.set(Number(n), r);
    }
  if (e.rgHardwareUsed)
    for (let n of e.rgHardwareUsed) {
      let e = sr[n];
      e !== void 0 && t.setHardwareUsed.add(e);
    }
  return t;
}
function pr(e) {
  let t = new Map();
  for (let [n, r] of Object.entries(e)) {
    let e = Number(n);
    e && t.set(e, Number(r));
  }
  return t;
}
var mr = `dynamicuserdata`;
function hr(e) {
  return [mr, e];
}
function gr(e) {
  return e?.[0] == mr;
}
async function _r(e) {
  let t;
  try {
    t = await fetch(Bn(d.STORE_BASE_URL, e, O.country_code), {
      credentials: `include`,
    });
  } catch (e) {
    return (console.warn(`LoadDynamicUserData`, e), cr());
  }
  try {
    if (!t.ok) throw Error(`Server returned ${t.status}`);
    return fr(await t.json());
  } catch (e) {
    return (
      console.warn(`LoadDynamicUserData`, e),
      w().ReportError(Error(`LoadDynamicUserData ${e}`), {
        bIncludeMessageInIdentifier: !0,
      }),
      cr()
    );
  }
}
var vr = 6e4;
function yr() {
  let e = O.accountid;
  return {
    queryKey: hr(e),
    queryFn: () => _r(e),
    staleTime: (e) => (e.state.data?.bLoaded === !1 ? vr : 1 / 0),
    gcTime: 1 / 0,
    retry: !1,
    enabled: !0,
  };
}
function br() {
  return U(yr());
}
function xr(e) {
  let t = e.getQueryData(hr(O.accountid));
  return (t && !t.bLoaded && Sr(e), t ?? ur());
}
function Sr(e) {
  let t = e.getQueryState(hr(O.accountid));
  t?.fetchStatus == `idle` &&
    Date.now() - t.dataUpdatedAt >= vr &&
    e.prefetchQuery(yr());
}
async function Cr(e) {
  return e.fetchQuery(yr());
}
function wr(e, t) {
  e.setQueryData(hr(O.accountid), (e) => {
    if (!e) return;
    let n = t(e);
    return n ? { ...e, ...n } : e;
  });
}
function Tr(e) {
  let t = Rt(),
    n = Lt();
  return U(Or(t.GetAnonymousServiceTransport(), n, e));
}
function Er(e) {
  return `LocalizedTagNames2_${e}`;
}
function Dr(e) {
  let t = {};
  return ((e?.tags || []).forEach(({ tagid: e, name: n }) => (t[e] = n)), t);
}
function Or(e, t, n) {
  return {
    queryKey: [`LocalizedTagNames`, n],
    queryFn: async () => {
      let r = Er(n),
        i = await t.GetObject(r),
        a = j.Init(Ht);
      (a.Body().set_language(n),
        i?.version_hash && a.Body().set_have_version_hash(i.version_hash));
      let o = await Ut.GetTagList(e, a),
        s;
      if (o.GetEResult() == 1)
        ((s = o.Body().toObject()), t && t.StoreObject(r, s));
      else if (o.GetEResult() == 29) s = i || void 0;
      else if (i)
        (console.warn(
          `Couldn't load updated tag localization, will continue with what we have from storage.`,
        ),
          (s = i));
      else throw o.GetErrorMessage();
      return Dr(s);
    },
    staleTime: 36e5,
  };
}
function kr(e, t) {
  let { data: n } = Tr(t);
  return n && n[e];
}
var J = {};
((J.arabic = () =>
  F(() => import(`./chunk~d5ba2f56ae.js`), [], import.meta.url)),
  (J.brazilian = () =>
    F(() => import(`./chunk~39c120e92a.js`), [], import.meta.url)),
  (J.bulgarian = () =>
    F(() => import(`./chunk~78cb7e4228.js`), [], import.meta.url)),
  (J.czech = () =>
    F(() => import(`./chunk~d8eff1052f.js`), [], import.meta.url)),
  (J.danish = () =>
    F(() => import(`./chunk~86d0580964.js`), [], import.meta.url)),
  (J.dutch = () =>
    F(() => import(`./chunk~005813ba41.js`), [], import.meta.url)),
  (J.english = () =>
    F(() => import(`./chunk~452b18c286.js`), [], import.meta.url)),
  (J.finnish = () =>
    F(() => import(`./chunk~acbdc00a18.js`), [], import.meta.url)),
  (J.french = () =>
    F(() => import(`./chunk~17125a4191.js`), [], import.meta.url)),
  (J.german = () =>
    F(() => import(`./chunk~52ab00b62c.js`), [], import.meta.url)),
  (J.greek = () =>
    F(() => import(`./chunk~cded0e728a.js`), [], import.meta.url)),
  (J.hungarian = () =>
    F(() => import(`./chunk~95e95aa3e8.js`), [], import.meta.url)),
  (J.indonesian = () =>
    F(() => import(`./chunk~1bf0266f4e.js`), [], import.meta.url)),
  (J.italian = () =>
    F(() => import(`./chunk~0080cf5344.js`), [], import.meta.url)),
  (J.japanese = () =>
    F(() => import(`./chunk~8b3750bb52.js`), [], import.meta.url)),
  (J.koreana = () =>
    F(() => import(`./chunk~2724a6c2c8.js`), [], import.meta.url)),
  (J.latam = () =>
    F(() => import(`./chunk~ef055f68a2.js`), [], import.meta.url)),
  (J.malay = () =>
    F(() => import(`./chunk~ca69d45f89.js`), [], import.meta.url)),
  (J.norwegian = () =>
    F(() => import(`./chunk~65c6814551.js`), [], import.meta.url)),
  (J.polish = () =>
    F(() => import(`./chunk~76a251fdd1.js`), [], import.meta.url)),
  (J.portuguese = () =>
    F(() => import(`./chunk~2483e21f7e.js`), [], import.meta.url)),
  (J.romanian = () =>
    F(() => import(`./chunk~9a3fef5eb3.js`), [], import.meta.url)),
  (J.russian = () =>
    F(() => import(`./chunk~e56e1e47d1.js`), [], import.meta.url)),
  (J.sc_schinese = () =>
    F(() => import(`./chunk~da6504af84.js`), [], import.meta.url)),
  (J.schinese = () =>
    F(() => import(`./chunk~ff125744c0.js`), [], import.meta.url)),
  (J.spanish = () =>
    F(() => import(`./chunk~e2f1f1b489.js`), [], import.meta.url)),
  (J.swedish = () =>
    F(() => import(`./chunk~190fdb38ac.js`), [], import.meta.url)),
  (J.tchinese = () =>
    F(() => import(`./chunk~643cb0252e.js`), [], import.meta.url)),
  (J.thai = () =>
    F(() => import(`./chunk~80a1517842.js`), [], import.meta.url)),
  (J.turkish = () =>
    F(() => import(`./chunk~7c426f534c.js`), [], import.meta.url)),
  (J.ukrainian = () =>
    F(() => import(`./chunk~170b3740ac.js`), [], import.meta.url)),
  (J.vietnamese = () =>
    F(() => import(`./chunk~57cbf4b218.js`), [], import.meta.url)));
async function Ar(e) {
  if (J[e]) return await J[e]();
}
var jr = jt(Ar),
  Y = {
    PerYear: 31536e3,
    PerMonth: 2628e3,
    PerWeek: 604800,
    PerDay: 86400,
    PerHour: 3600,
    PerMinute: 60,
  };
function Mr(e, t, n) {
  let r;
  r =
    t === void 0 || t === !0 || t === !1
      ? { weekday: n ? `long` : `short`, year: t ? void 0 : `numeric` }
      : t;
  let i = new Date(e * 1e3),
    a = {
      weekday: `short`,
      month: `long`,
      day: `numeric`,
      year: `numeric`,
      ...r,
    };
  return i.toLocaleDateString(W(), a);
}
function Nr(e, t) {
  let n = new Date(e * 1e3),
    r = { year: `numeric`, month: `short`, day: `numeric`, ...t };
  return n.toLocaleDateString(W(), r);
}
function Pr(e) {
  let t = new Date();
  return (
    t.setHours(15),
    t.toLocaleTimeString(e, { hour: `numeric` }) ==
      t.toLocaleTimeString(e, { hour: `numeric`, hour12: !1 })
  );
}
function Fr(e, t, n) {
  let r = new Date(e * 1e3),
    i = { hour: `numeric`, minute: `2-digit`, hourCycle: `h23` },
    a = { hour: `numeric`, minute: `2-digit` },
    o = W(),
    s = { ...(t?.bForce24HourClock || Pr(o[0]) ? i : a), ...n };
  return r.toLocaleTimeString(o, s);
}
function Ir(e) {
  return e.toLocaleDateString(W(), { month: `long`, year: `numeric` });
}
function Lr(e) {
  let t = Math.floor(e / Y.PerYear),
    n = Math.floor(e / Y.PerMonth),
    r = Math.floor((e % Y.PerMonth) / Y.PerDay),
    i = Math.floor((e % Y.PerDay) / Y.PerHour),
    a = Math.floor((e % Y.PerHour) / Y.PerMinute);
  return (
    (e %= Y.PerMinute),
    t > 0
      ? jr.Localize(`#TimeRemaining_MoreThanOneYear`)
      : n > 0
        ? jr.Localize(`#TimeRemaining_MonthsDays`, n, r)
        : r > 0
          ? jr.Localize(
              `#TimeRemaining_DaysHoursMinutes`,
              r,
              i.toString().padStart(2, `0`),
              a.toString().padStart(2, `0`),
            )
          : i > 0
            ? jr.Localize(
                `#TimeRemaining_HoursMinutesSeconds`,
                i.toString().padStart(2, `0`),
                a.toString().padStart(2, `0`),
                e.toString().padStart(2, `0`),
              )
            : jr.Localize(
                `#TimeRemaining_MinutesSeconds`,
                a.toString().padStart(2, `0`),
                e.toString().padStart(2, `0`),
              )
  );
}
function Rr(e, t) {
  if (e[t]) {
    if (t == `community_icon`) {
      let n = e.asset_url_format
        .replace(/^steam\//, `images/`)
        .replace("${FILENAME}", `${e[t]}.jpg`)
        .replace(/\?.*$/, ``);
      return `${d.MEDIA_CDN_COMMUNITY_URL}${n}`;
    }
    if (typeof e[t] == `string`) {
      let n = e.asset_url_format.replace("${FILENAME}", e[t]);
      return `${d.STORE_ITEM_BASE_URL}${n}`;
    }
  }
}
function zr(e, t = `full`) {
  let n = ``;
  switch (t) {
    case `thumb`:
      n = `.116x65`;
      break;
    case `600x338`:
      n = `.600x338`;
      break;
    case `1920x1080`:
      n = `.1920x1080`;
      break;
    case `full`:
      n = ``;
      break;
    default:
      ee(t, `Invalid size: ${t}`);
  }
  return (
    d.STORE_ITEM_BASE_URL + e.filename.replace(/\.([^.]+)(\?.*)?$/, `${n}.$1$2`)
  );
}
function Br(e) {
  let { data: t } = st(e),
    n = Xt();
  if (t)
    return [
      ...(t.all_ages_screenshots || []),
      ...(!n && t.mature_content_screenshots
        ? t.mature_content_screenshots
        : []),
    ].sort((e, t) => e.ordinal - t.ordinal);
}
function Vr(e, ...t) {
  let { data: n } = yt(e);
  return Hr(n, ...t);
}
function Hr(e, ...t) {
  if (!e?.asset_url_format) return;
  let n = t.find((t) => {
    let n = e[t];
    return typeof n == `string` && n.trim() !== ``;
  });
  return n && Rr(e, n);
}
var Ur = `qkhMGgZoiEA-`,
  Wr = `dR7N9Ozyb6k-`,
  Gr = `_8j-XyEfRwfE-`;
function Kr(e) {
  let { children: t, ...n } = e;
  return (0, q.jsx)(me, {
    className: Ur,
    type: `button`,
    ...n,
    children: (0, q.jsx)(`span`, { children: t }),
  });
}
function qr(e) {
  let { children: t, ...n } = e;
  return (0, q.jsx)(me, {
    className: Gr,
    type: `button`,
    ...n,
    children: (0, q.jsx)(`span`, { children: t }),
  });
}
function Jr(e) {
  let { children: t, ...n } = e;
  return (0, q.jsx)(me, {
    className: Wr,
    type: `button`,
    ...n,
    children: (0, q.jsx)(`span`, { children: t }),
  });
}
var Yr = y(Vt(), 1),
  Xr = y(pe(), 1),
  Zr = `700px`;
function Qr() {
  return window.innerWidth < parseInt(Zr);
}
function $r() {
  let e = ue();
  return (
    G.useEffect(
      () => (
        window.addEventListener(`resize`, e),
        () => window.removeEventListener(`resize`, e)
      ),
      [e],
    ),
    window.innerWidth < parseInt(Zr)
  );
}
var ei = `_8Wp5WbqAbJA-`,
  ti = `UYfcYZDtfbs-`,
  ni = `O-TsWDon65A-`,
  ri = `E8DrK8oV4Hs-`,
  ii = `XTfMA1ObAn4-`,
  ai = `-Rv33oXsbT0-`,
  oi = `MN6Xv-pm6i8-`,
  si = `uvLRAREPa4E-`,
  ci = `UFAsjplGzxc-`,
  li = `vL-XYGsLedM-`,
  ui = `aCttqIa8NC4-`,
  di = `ncKEDk26SHQ-`,
  fi = `fNtXEMzHz58-`,
  pi = `jrHvWWIOlw4-`,
  mi = `FOKKfGVYUDk-`,
  hi = `OClIuwfiMKQ-`,
  gi = `ZLlm68-AqhM-`,
  _i = `raYV6Y-MQ7I-`,
  vi = `IWFCYfhR05U-`,
  yi = `KtOQKgU1W5w-`,
  bi = `jXpKqo3-cWA-`,
  xi = `QwN0eH2k0O0-`,
  Si = `sgCiKk3DUeg-`,
  Ci = `A8oyzoRvWQ8-`,
  wi = `V7rq-SSC9xQ-`,
  Ti = `pNXxwljIaD8-`,
  Ei = `lsjYiHotCwA-`,
  Di = `iVV26V5rbpU-`,
  Oi = `XosTQwEOBO0-`,
  ki = `ITE-CUK3U10-`,
  Ai = `BZ9dZKOmXqE-`,
  ji = `zMMJGDB8n-o-`,
  Mi = `XPrPiD27WdE-`,
  Ni = `R0sGSaFdUWo-`,
  Pi = `PON8X0ze5G8-`,
  Fi = `rfhpla0PGMA-`,
  Ii = `OySWwOLLxFc-`,
  Li = `tkR3-aHpyI4-`,
  Ri = `yyrI0Nka69I-`,
  zi = `D3fuhd6kG6I-`,
  Bi = `Xk-QP-zS-18-`,
  Vi = `I9cM1cZTYqc-`,
  Hi = `LkW8eRLttsM-`,
  Ui = `_4KL8m0wDedE-`,
  Wi = `E3GBmOK5lMc-`,
  Gi = `lOHW8g-YyoY-`,
  Ki = `Ybt9EqGhaaU-`,
  qi = `RQzfcqJK1Eg-`,
  Ji = `_0MLgqm-W-nA-`,
  Yi = `iwrzh-mg8hE-`,
  Xi = `-G-r65tUoo0-`,
  Zi = `qVhohSfcErA-`,
  Qi = `GqNlebj1uds-`,
  $i = `oqhyMK1Krt0-`,
  ea = `GRw4r5TpD5s-`,
  ta = `mspnwaz0EAg-`,
  na = `_06Z7Ej-J6OU-`,
  ra = `lO9B4Ti6gBk-`,
  ia = `lkVpo86MFuI-`,
  aa = `chTH6btujQ0-`,
  oa = `_96v5CHkkJJY-`,
  sa = `GxypNLhVZWE-`,
  ca = `BD3vXqZ-6yI-`,
  la = `l9by-6sJDpM-`,
  ua = `LCYi5cxHqgI-`,
  da = `ZuMhm9DQqbw-`,
  fa = `eASrfjoxe3o-`,
  pa = `ppO76q5Y-Zg-`,
  ma = `WWolAsqP274-`,
  ha = `RIck6AI1vX8-`,
  ga = `Sndyr6iqn8g-`,
  _a = `qUsoY9s6daM-`,
  va = `tUIs-i3NWoU-`,
  ya = `_8o-dkC5O1co-`,
  ba = `v7ul8g8zqHs-`,
  xa = `-cW4bgqyLAo-`,
  Sa = `aN31caRmRcQ-`,
  Ca = `tobj1evrU4w-`,
  wa = `RAahmG4F6sc-`,
  Ta = `GL0tHV4bOk8-`,
  Ea = `LPcYz6LIoNo-`,
  Da = `IPcip0GPG-I-`,
  Oa = `GCeo-xmfx1A-`,
  ka = 6,
  Aa = 1e3,
  ja = (function (e) {
    return (
      (e[(e.k_ETrailerGrowAmount_None = 0)] = `k_ETrailerGrowAmount_None`),
      (e[(e.k_ETrailerGrowAmount_Implicit = 1)] =
        `k_ETrailerGrowAmount_Implicit`),
      (e[(e.k_ETrailerGrowAmount_Medium = 2)] = `k_ETrailerGrowAmount_Medium`),
      e
    );
  })({});
function Ma(e) {
  let { id: t, active: n, bIsHoverMode: r, eGrowOnActivate: i } = e,
    { data: a } = z(t),
    o = G.useRef(0),
    s = G.useRef(null);
  G.useLayoutEffect(() => {
    n && s.current && (s.current.currentTime = o.current);
  }, [n]);
  let c = (e) => {
      o.current = e.currentTarget.currentTime;
    },
    l = Zt(t),
    u = n && !l ? t : void 0,
    f = Jt(u),
    p = Jt(u, !0);
  if ((r && d.IN_MOBILE) || !n || !a || !a.visible) return null;
  if (l) return (0, q.jsx)(Pa, { id: t });
  if (!f) return null;
  let m = f.filter(Na);
  if (m.length === 0)
    return p?.some(Na)
      ? (0, q.jsx)(Pa, { id: t })
      : a && a.related_items?.parent_appid && (a.type == 1 || a.type == 12)
        ? (0, q.jsx)(Ma, { ...e, id: { appid: a.related_items.parent_appid } })
        : null;
  let h;
  switch (i) {
    case 1:
      h = Ea;
      break;
    case 2:
      h = Da;
  }
  let g = m[0];
  return (0, q.jsx)(`video`, {
    className: (0, Xr.default)(Ta, h),
    loop: !0,
    muted: !0,
    controls: !1,
    autoPlay: !0,
    ref: s,
    playsInline: !0,
    onTimeUpdate: c,
    children: (0, q.jsx)(Fa, { trailer: g }),
  });
}
function Na(e) {
  return !!e.microtrailer && e.microtrailer.length > 0;
}
function Pa(e) {
  let { id: t } = e,
    { data: n } = st(t),
    [r, i] = G.useState(0),
    a = G.useMemo(
      () =>
        [...(n?.all_ages_screenshots || [])]
          .sort((e, t) => e.ordinal - t.ordinal)
          .slice(0, ka),
      [n],
    );
  return (
    fe(() => {
      a.length > 0 && i((e) => (e + 1) % a.length);
    }, Aa),
    a.length == 0
      ? null
      : (0, q.jsx)(`div`, {
          className: Ta,
          children: a.map((e, t) =>
            (0, q.jsx)(
              `img`,
              {
                className: (0, Xr.default)(Oa, t == r && `_8Ek7qtVBxvk-`),
                src: zr(e, `600x338`),
                alt: ``,
              },
              e.filename,
            ),
          ),
        })
  );
}
function Fa(e) {
  let { trailer: t } = e;
  return !t || !t.microtrailer
    ? null
    : (0, q.jsx)(q.Fragment, {
        children: t.microtrailer?.map((e) =>
          d.IN_CLIENT && e.type == `video/mp4`
            ? null
            : (0, q.jsx)(
                `source`,
                { src: Yt(t, e.filename || ``), type: e.type },
                e.filename,
              ),
        ),
      });
}
function Ia(e) {
  return e
    ? !!(
        e.related_items &&
        e.related_items.standalone_demo_appid &&
        e.related_items.standalone_demo_appid.length > 0 &&
        e.related_items.standalone_demo_appid[0]
      )
    : !1;
}
function La(e) {
  return !e || !e.related_items?.standalone_demo_appid
    ? []
    : e.related_items?.standalone_demo_appid;
}
function Ra(e) {
  if (!e) return ``;
  if (e && e.is_coming_soon) {
    if (e.coming_soon_display) return en(e);
    if (e.custom_release_date_message) return e.custom_release_date_message;
    let t = e.steam_release_date;
    return t
      ? e.is_abridged_release_date
        ? Ir(new Date(t * 1e3))
        : Nr(t)
      : ``;
  }
  let t = e.steam_release_date;
  return ((t ||= e.original_release_date), t ? Nr(t) : ``);
}
function za(e, t = !1) {
  if (e.is_coming_soon && !t) return 0;
  let n = e.steam_release_date;
  return ((n ||= e.original_release_date), n);
}
var Ba = 7;
function Va(e, t) {
  if (!e) return !1;
  let n = za(e);
  return n ? !e.is_coming_soon && n + Ba * Y.PerDay > t : !1;
}
function Ha(e, t) {
  return !!(e && e.is_coming_soon && t && t.packageid);
}
var X = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid_giftee || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid_giftee: { n: 1, br: k.readInt32, bw: g.writeInt32 },
            gift_message: { n: 2, c: Ua },
            time_scheduled_send: { n: 3, br: k.readInt32, bw: g.writeInt32 },
            email_giftee: { n: 4, br: k.readString, bw: g.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CartGiftInfo`;
    }
  },
  Ua = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gifteename || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gifteename: { n: 1, br: k.readString, bw: g.writeString },
            message: { n: 2, br: k.readString, bw: g.writeString },
            sentiment: { n: 3, br: k.readString, bw: g.writeString },
            signature: { n: 4, br: k.readString, bw: g.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CartGiftMessage`;
    }
  },
  Z = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.amount_in_cents || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            amount_in_cents: {
              n: 1,
              br: k.readInt64String,
              bw: g.writeInt64String,
            },
            currency_code: { n: 2, br: k.readInt32, bw: g.writeInt32 },
            formatted_amount: { n: 3, br: k.readString, bw: g.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CartAmount`;
    }
  },
  Wa = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.couponid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            couponid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            gidcoupon: {
              n: 2,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            title: { n: 5, br: k.readString, bw: g.writeString },
            coupon_description: { n: 6, br: k.readString, bw: g.writeString },
            large_icon_url: { n: 7, br: k.readString, bw: g.writeString },
            discount_pct: { n: 8, br: k.readInt32, bw: g.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CartCoupon`;
    }
  },
  Ga = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.context || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            context: { n: 2, c: Mt },
            data_request: { n: 3, c: Nt },
            gift_info: { n: 4, c: X },
            gidshoppingcart: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            gidreplayoftransid: {
              n: 5,
              br: k.readFixed64String,
              bw: g.writeFixed64String,
            },
            for_init_purchase: { n: 6, br: k.readBool, bw: g.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Request`;
    }
  },
  Ka = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.cart_items || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            cart_items: { n: 1, c: qa, r: !0, q: !0 },
            estimated_totals: { n: 5, c: Za },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Response`;
    }
  },
  qa = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_item_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [15], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            line_item_id: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            item_id: { n: 2, c: B },
            store_item: { n: 3, c: Ft },
            gift_info: { n: 4, c: X },
            errors: { n: 5, c: Ja },
            warnings: { n: 6, c: Ya },
            subtotal: { n: 7, c: Z },
            price_when_added: { n: 8, c: Z },
            original_price: { n: 9, c: Z },
            coupon_applied: { n: 10, c: Wa },
            coupon_discount: { n: 11, c: Z },
            can_purchase_as_gift: { n: 12, br: k.readBool, bw: g.writeBool },
            restrict_add_additional_to_cart: {
              n: 13,
              br: k.readBool,
              bw: g.writeBool,
            },
            quantity: { n: 14, br: k.readUint32, bw: g.writeUint32 },
            included_packageids: {
              n: 15,
              r: !0,
              q: !0,
              br: k.readUint32,
              pbr: k.readPackedUint32,
              bw: g.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Response_CartItem`;
    }
  },
  Ja = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.owned_appids || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1, 2, 11], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            owned_appids: {
              n: 1,
              r: !0,
              q: !0,
              br: k.readInt32,
              pbr: k.readPackedInt32,
              bw: g.writeRepeatedInt32,
            },
            duplicate_appids_in_cart: {
              n: 2,
              r: !0,
              q: !0,
              br: k.readInt32,
              pbr: k.readPackedInt32,
              bw: g.writeRepeatedInt32,
            },
            unavailable_in_country: { n: 3, br: k.readBool, bw: g.writeBool },
            invalid_coupon: { n: 4, br: k.readBool, bw: g.writeBool },
            invalid_coupon_for_item: { n: 5, br: k.readBool, bw: g.writeBool },
            coupon_exclusive_promo: { n: 6, br: k.readBool, bw: g.writeBool },
            cannot_purchase_as_gift: { n: 7, br: k.readBool, bw: g.writeBool },
            invalid_item: { n: 8, br: k.readBool, bw: g.writeBool },
            too_many_in_cart: { n: 9, br: k.readBool, bw: g.writeBool },
            has_existing_billing_agreement: {
              n: 10,
              br: k.readBool,
              bw: g.writeBool,
            },
            missing_must_own_appids: {
              n: 11,
              r: !0,
              q: !0,
              br: k.readInt32,
              pbr: k.readPackedInt32,
              bw: g.writeRepeatedInt32,
            },
            adult_content_restricted: {
              n: 12,
              br: k.readBool,
              bw: g.writeBool,
            },
            commercial_license_restricted: {
              n: 13,
              br: k.readBool,
              bw: g.writeBool,
            },
            gift_not_valid_for_recipient_region: {
              n: 14,
              br: k.readBool,
              bw: g.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Response_CartItem_Errors`;
    }
  },
  Ya = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.owned_appids || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1, 2, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            owned_appids: {
              n: 1,
              r: !0,
              q: !0,
              br: k.readInt32,
              pbr: k.readPackedInt32,
              bw: g.writeRepeatedInt32,
            },
            owned_appids_extra_copy: {
              n: 2,
              r: !0,
              q: !0,
              br: k.readInt32,
              pbr: k.readPackedInt32,
              bw: g.writeRepeatedInt32,
            },
            appids_in_mastersub: { n: 3, c: Xa, r: !0, q: !0 },
            price_has_changed: { n: 4, br: k.readBool, bw: g.writeBool },
            non_refundable: { n: 5, br: k.readBool, bw: g.writeBool },
            gift_recipient_higher_price: {
              n: 6,
              br: k.readBool,
              bw: g.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Response_CartItem_Warnings`;
    }
  },
  Xa = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.cart_appid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            cart_appid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            mastersub_appid: { n: 2, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Response_CartItem_Warnings_AppInMasterSub`;
    }
  },
  Za = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.subtotal || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            subtotal: { n: 1, c: Z },
            wallet_balance: { n: 2, c: Z },
            exceeding_wallet_balance: { n: 3, c: Z },
            remaining_wallet_balance: { n: 4, c: Z },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Response_EstimatedTotals`;
    }
  },
  Qa = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.item_ids || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { item_ids: { n: 1, c: B, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_GetFriendOwnershipForGifting_Request`;
    }
  },
  $a = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.ownership_info || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { ownership_info: { n: 1, c: to, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_GetFriendOwnershipForGifting_Response`;
    }
  },
  eo = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [4, 5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            already_owns: { n: 2, br: k.readBool, bw: g.writeBool },
            wishes_for: { n: 3, br: k.readBool, bw: g.writeBool },
            partial_owns_appids: {
              n: 4,
              r: !0,
              q: !0,
              br: k.readUint32,
              pbr: k.readPackedUint32,
              bw: g.writeRepeatedUint32,
            },
            partial_wishes_for: {
              n: 5,
              r: !0,
              q: !0,
              br: k.readUint32,
              pbr: k.readPackedUint32,
              bw: g.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_GetFriendOwnershipForGifting_Response_FriendOwnership`;
    }
  },
  to = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.item_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            item_id: { n: 1, c: B },
            friend_ownership: { n: 2, c: eo, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_GetFriendOwnershipForGifting_Response_OwnershipInfo`;
    }
  },
  no = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.item_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { item_id: { n: 1, c: B } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_AddFreeLicense_Request`;
    }
  },
  ro = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.packageids_added || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            packageids_added: {
              n: 1,
              r: !0,
              q: !0,
              br: k.readUint32,
              pbr: k.readPackedUint32,
              bw: g.writeRepeatedUint32,
            },
            appids_added: {
              n: 2,
              r: !0,
              q: !0,
              br: k.readUint32,
              pbr: k.readPackedUint32,
              bw: g.writeRepeatedUint32,
            },
            purchase_result_detail: {
              n: 3,
              br: k.readUint32,
              bw: g.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_AddFreeLicense_Response`;
    }
  },
  io;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`Checkout.ValidateCart#1`, v(Ga, t, n), Ka, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`community`, `store`, `checkout`],
    });
  }
  e.ValidateCart = t;
  function n(e, t, n) {
    return e.SendMsg(
      `Checkout.GetFriendOwnershipForGifting#1`,
      v(Qa, t, n),
      $a,
      {
        bConstMethod: !0,
        ePrivilege: 1,
        rgBrowserAPISites: [`store`, `checkout`],
      },
    );
  }
  e.GetFriendOwnershipForGifting = n;
  function r(e, t, n) {
    return e.SendMsg(`Checkout.AddFreeLicense#1`, v(no, t, n), ro, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`, `store`, `checkout`],
    });
  }
  e.AddFreeLicense = r;
})((io ||= {}));
function ao(e) {
  let t = H(),
    n = O.accountid;
  return G.useCallback(
    (r) => {
      t.setQueryData(oo(n), (t) =>
        t ? new Set([...t.values(), ...r]) : e ? new Set(r) : void 0,
      );
    },
    [t, n, e],
  );
}
function oo(e) {
  return [`AccountOwnedPackages`, e ?? 0];
}
function so(e) {
  let t = V(),
    n = Jn(),
    r = ao();
  return Bt({
    mutationFn: () => co(t, e),
    onSuccess(e) {
      let [
        t,
        { packageids_added: i, appids_added: a, purchase_result_detail: o },
      ] = e;
      (a && n(a), i && r(i));
    },
  });
}
async function co(e, t) {
  let n = j.Init(no);
  n.Body().set_item_id(B.fromObject(t));
  let r = await io.AddFreeLicense(e, n);
  return [r.GetEResult(), r.Body().toObject()];
}
var lo = `PFP2RDjCi0w-`,
  uo = `Cbfoq6WaXq4-`,
  fo = `_4lcICEhYuQw-`,
  po = `unoV6P6DXbM-`,
  mo = `p8d03I0RAAs-`,
  ho = `brHZRAeRCnw-`,
  go = `hATzo-Hjaaw-`,
  _o = `_7vEy4qHpqHo-`,
  vo = `KoUJweWUwjY-`,
  yo = `XAGO1LWGig0-`,
  bo = `uN9-XHR7odQ-`,
  xo = `CnbkzZzYDxs-`,
  So = `_8UjVVV-S-j8-`,
  Co = `k0yt-Gxhbs4-`,
  wo = `io6uTUtzW-A-`,
  To = `_58-zzK2uRws-`,
  Eo = `mGygcOFcFcQ-`,
  Do = `mW8gl4NPYGg-`,
  Oo = `X9907eDQcow-`,
  ko = `GwjmtMACpAo-`,
  Ao = `S8JsHzHuIMA-`,
  jo = `_4nNWbL6J2cI-`,
  Mo = `Djw7Ta0NL0Q-`,
  No = `u-mW6oZelJ4-`,
  Po = `j0BUhYRjGwM-`,
  Fo = `I-L7P5K0HUM-`,
  Io = `VYzpavMEA5M-`,
  Lo = `iXn31HpcmTo-`;
function Ro(e) {
  let { id: t, bTruncateTotalReviews: n, bShowTooltip: r } = e,
    { data: i } = lt(t),
    { data: a } = z(t),
    o = nn(t),
    { data: s } = z(o),
    { data: c } = Nn();
  if (!i || !a || (a.type == 1 && !Ia(s))) return null;
  let l = i.summary_unfiltered || i.summary_filtered,
    u = `#ReviewScore_UserReviewScoreAria`,
    f = !1,
    p = P.Localize(`#Language_` + d.LANGUAGE);
  if (
    (zo(c?.preferences?.review_score_preference) &&
      (i.summary_language_specific
        ? ((f = !0),
          (u = `#ReviewScore_UserReviewScoreAria_LanguageSpecific`),
          (l = i.summary_language_specific))
        : (l = i.summary_filtered)),
    !l || !l.review_score)
  )
    return null;
  let m = Mo;
  m =
    l.review_score > 0 && l.review_score < 5
      ? No
      : l.review_score == 5
        ? Po
        : Fo;
  let h = `${d.STORE_BASE_URL}app/${a.appid}/#app_reviews_hash`,
    g = (0, q.jsxs)(`div`, {
      className: C(jo, m),
      children: [
        (0, q.jsx)(`div`, {
          className: Io,
          "aria-label": P.Localize(u, l.review_score_label, p),
          children: l.review_score_label,
        }),
        (0, q.jsxs)(`div`, {
          className: Ao,
          "aria-label": P.Localize(
            `#GameHover_UserReviewCount`,
            l.review_count.toLocaleString(W()),
          ),
          children: [
            `(`,
            n
              ? `(` + l.review_count.toLocaleString(W()) + `)`
              : f
                ? P.Localize(
                    `#GameHover_UserReviewCount_Lang`,
                    l.review_count.toLocaleString(W()),
                    p,
                  )
                : P.Localize(
                    `#GameHover_UserReviewCount`,
                    l.review_count.toLocaleString(W()),
                  ),
            `)`,
          ],
        }),
        !n &&
          (0, q.jsxs)(`div`, {
            className: `ZBPprMOYoMs-`,
            children: [` `, P.Localize(`#GameHover_UserReviewsHeader`)],
          }),
      ],
    }),
    _ = `#ReviewScore_PercentPositive`;
  if (a.item_type === 2) _ = `#ReviewScore_PercentPositive_bundle`;
  else if (a.item_type === 0)
    switch (a.type) {
      case 6:
        _ = `#ReviewScore_PercentPositive_software`;
        break;
      case 7:
        _ = `#ReviewScore_PercentPositive_video`;
        break;
      case 10:
        _ = `#ReviewScore_PercentPositive_hardware`;
        break;
      case 8:
        _ = `#ReviewScore_PercentPositive_series`;
    }
  return (0, q.jsx)(em, {
    url: h,
    className: C(ko, `ReviewScore`),
    children:
      r && l.percent_positive != null && l.review_count != null && _
        ? (0, q.jsx)(Ge, {
            bTopmost: !0,
            toolTipContent: P.Localize(_, l.percent_positive, l.review_count),
            children: g,
          })
        : g,
  });
}
function zo(e) {
  return e === void 0 || e === 0 || e === 2;
}
async function Bo(e, t) {
  let n = Bn(A.STORE_BASE_URL, t, S.country_code);
  return (await (await fetch(n)).json()).rgWishlist || [];
}
function Vo() {
  let e = V(),
    t = O.accountid;
  return U(Ho(e, t));
}
function Ho(e, t) {
  return {
    queryKey: Go(t),
    queryFn: async () => {
      if (!t) return new Set();
      let n = await Bo(e, t);
      return new Set(n);
    },
    staleTime: 6e5,
  };
}
function Uo(e) {
  let { data: t } = Vo();
  return t === void 0 || e == null ? void 0 : t.has(e);
}
function Wo() {
  let e = H(),
    t = O.accountid;
  return (n, r) => {
    e.setQueryData(Go(t), (e) => {
      if (!e) return;
      let t = new Set(e);
      if (r) for (let e of r) t.delete(e);
      if (n) for (let e of n) t.add(e);
      return t;
    });
  };
}
function Go(e) {
  return [`AccountWishlistApps`, e ?? 0];
}
function Ko(e, t, n) {
  let r = Wo(),
    i = S.accountid;
  return Bt({
    mutationKey: [`useUpdateWishlist`, e, i, t],
    mutationFn: async () => {
      if (e == null) return;
      let r =
          A.STORE_BASE_URL +
          `api/` +
          (t ? `addtowishlist` : `removefromwishlist`),
        i = new FormData();
      (i.append(`appid`, `` + e),
        i.append(`sessionid`, p()),
        n && i.append(`snr`, n));
      let a = await fetch(r, {
        method: `POST`,
        body: i,
        credentials: `include`,
      });
      if (!a.ok)
        throw Error(
          `Wishlist ${t ? `add` : `remove`} of appid ${e} failed (${a.status})`,
        );
    },
    onMutate: () => {
      e != null && r(t ? [e] : void 0, t ? void 0 : [e]);
    },
    onError: () => {
      e != null && r(t ? void 0 : [e], t ? [e] : void 0);
    },
    onSuccess: () => {
      Vn();
    },
  });
}
function qo(e) {
  let {
      id: t,
      snr: n,
      classOverride: r,
      styleOverride: i,
      bShowInGamepadUI: a,
    } = e,
    { data: o } = z(t),
    { elDialogElement: s, fnShowLogonDialog: c } = Vd(),
    [l, u] = (0, G.useState)(() => {
      if (o && (o.type == 1 || o.type == 12) && o.related_items?.parent_appid)
        return o.related_items?.parent_appid;
      if (t && `appid` in t) return t.appid;
    }),
    d = tn(l),
    f = Uo(l),
    { bIsOwned: p } = Xn(d),
    [m, h] = (0, G.useState)(!1),
    g = ln(`GameHoverWishlistButton`),
    { mutateAsync: _ } = Ko(l, !f, n);
  (0, G.useEffect)(() => {
    t &&
      `appid` in t &&
      (o?.type == 1 || o?.type == 12) &&
      u(o.related_items?.parent_appid || t.appid);
  }, [o, t]);
  let v = (0, G.useCallback)(
    async (e) => {
      S.logged_in
        ? (e.preventDefault(),
          e.stopPropagation(),
          h(!0),
          await _(),
          g.token.reason || h(!1))
        : c();
    },
    [g.token.reason, c, _],
  );
  return p && o?.type != 10
    ? null
    : (0, q.jsxs)(Le, {
        className: C(vo, a && `B7tWNVp-vns-`, r),
        onActivate: v,
        style: i,
        children: [
          f ? (0, q.jsx)(Be, {}) : (0, q.jsx)(Ue, {}),
          (0, q.jsx)(`div`, {
            className: C(yo, m && `u8yceEMO9LM-`, `WishlistButtonText`),
            children: P.Localize(
              f ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`,
            ),
          }),
          s,
        ],
      });
}
var Jo = G.createContext({
  AddImpression: () => {
    console.log(`Impression Tracking not enabled`);
  },
  BIsValid: () => !1,
});
function Yo() {
  return G.useContext(Jo);
}
function Xo(e) {
  let { appID: t, feature: n, depth: r, children: i } = e,
    a = Dt(n, r),
    o = Yo(),
    [s, c] = G.useState(void 0),
    l = G.useCallback(
      (e) => {
        e.isIntersecting &&
          c((e) => (e?.appID == t && e?.snr == a ? e : { appID: t, snr: a }));
      },
      [t, a],
    );
  (0, G.useEffect)(() => {
    s && s.appID != null && o.AddImpression(s.appID, s.snr);
  }, [o, s]);
  let u = He(l),
    d = t && (!s || (s.appID != t && s.snr != a)),
    f = de(i.props.ref, d ? u : void 0);
  return G.cloneElement(i, { ref: f });
}
function Zo(e) {
  return e == 2 ? `bundle` : e == 1 ? `sub` : `app`;
}
function Qo(e, t) {
  let n = t || +!!e;
  return [!!n, n];
}
var $o = (e) => {
  let { appid: t } = e,
    n = (0, q.jsx)(`div`, {
      className: `ImpressionTrackedElement`,
      children: e.children,
    });
  return t ? (0, q.jsx)(Xo, { appID: t, children: n }) : n;
};
function es(e) {
  let { id: t } = e,
    { data: n } = ut(t);
  return n
    ? (0, q.jsx)(`div`, {
        className: To,
        children: (0, q.jsx)(`div`, {
          className: Eo,
          children: n
            .slice(0, 10)
            .filter((e) => e.tagid)
            .map((e) =>
              (0, q.jsx)(
                hg,
                { tagid: e.tagid, className: Do },
                `tag_` + e.tagid,
              ),
            ),
        }),
      })
    : null;
}
function ts(e) {
  let {
      id: t,
      displayID: n,
      name: r,
      strStoreUrl: i,
      elElementToAppend: a,
      bShowDemoButton: o,
      bHideBottomHalf: s,
      bHidePrice: c,
      bShowDeckCompatibilityDialog: l,
      eHardwareCompatibilityDisplay: u,
      onShowDeckCompatibilityDialog: d,
      bUseSubscriptionLayout: f,
      nCreatorAccountID: p,
      bPreventNavigation: m,
      bShowDescription: h,
    } = e,
    g = wp(),
    _ =
      d &&
      (() => {
        (g?.(), d());
      }),
    [v, y] = (0, G.useState)(!1),
    [b, x] = (0, G.useState)(``),
    S = (e) => x(`translateY( -${e?.clientHeight || 0}px )`),
    { data: w } = z(t),
    { data: T } = yt(n),
    E = !f && !o && !a,
    ee = w && w.item_type == 0,
    [D, O] = Qo(l, u);
  return (0, q.jsxs)(`div`, {
    className: bo,
    style: { transform: s && v ? b : `` },
    onMouseEnter: () => y(!0),
    onFocus: () => y(!0),
    onMouseLeave: () => y(!1),
    onBlur: () => y(!1),
    children: [
      (0, q.jsxs)(`a`, {
        href: i,
        className: ho,
        onClick: (e) => {
          m && e.preventDefault();
        },
        "aria-disabled": m,
        children: [
          T &&
            (0, q.jsx)(`div`, {
              className: `JsLUT-ZChQQ-`,
              children: (0, q.jsx)(`div`, {
                className: C(`-G728TP4qEc-`, `AWrycDVaY80-`),
                children: (0, q.jsx)(`img`, {
                  loading: `lazy`,
                  src: Rr(T, `header`),
                  alt: w?.name,
                }),
              }),
            }),
          !c &&
            !f &&
            (0, q.jsx)(`div`, {
              className: `Er5Gw2jrA3A-`,
              children: (0, q.jsx)(ls, { id: t, onlyOneDiscountPct: !0 }),
            }),
        ],
      }),
      (0, q.jsx)(`div`, {
        className: xo,
        ref: S,
        children: (0, q.jsxs)(`div`, {
          className: Co,
          children: [
            (0, q.jsx)(`a`, {
              href: i,
              onClick: (e) => {
                m && e.preventDefault();
              },
              "aria-disabled": m,
              children: (0, q.jsx)(`div`, {
                className: wo,
                children: w?.name || r,
              }),
            }),
            h && (0, q.jsx)(rs, { id: t }),
            (0, q.jsx)(es, { id: t }),
            !D && (0, q.jsx)(Ro, { id: t }),
            !(D || !E) &&
              (0, q.jsxs)(`div`, {
                className: `N6R56w3oY8s-`,
                children: [
                  (0, q.jsx)(os, { id: t, strClassName: `aRGldfNGEPM-` }),
                  (0, q.jsx)(ns, { id: t }),
                ],
              }),
            o && (0, q.jsx)(nl, { id: t, className: `mVkwv5PYwMg-` }),
            !!(D && ee) &&
              (0, q.jsx)(on, { id: t, compatibility: O, onShowDialog: _ }),
            !!a && a,
            f &&
              ee &&
              t &&
              `appid` in t &&
              t.appid &&
              (0, q.jsx)(Ts, { appid: t.appid, bIsMuted: !1 }),
            p && (0, q.jsx)(ep, { nCreatorAccountID: p }),
          ],
        }),
      }),
    ],
  });
}
function ns(e) {
  let { id: t } = e,
    { data: n } = St(t);
  if (!n) return null;
  let r = Ra(n);
  return (0, q.jsx)(`div`, { className: Oo, children: r });
}
function rs(e) {
  let { id: t } = e,
    { data: n } = _t(t);
  return n
    ? (0, q.jsx)(`div`, { className: So, children: n?.short_description })
    : null;
}
function is(e) {
  let {
      id: t,
      displayID: n,
      strStoreUrl: r,
      bHideBottomHalf: i,
      bShowDeckCompatibilityDialog: a,
      eHardwareCompatibilityDisplay: o,
      bShowWishlistButton: s = !0,
      bShowIgnoreButton: c = !1,
    } = e,
    { data: l } = ct(t),
    { data: u } = st(t),
    d = l === void 0 && u === void 0,
    [f] = Qo(!!a, o);
  return (0, q.jsxs)(`div`, {
    className: C(lo, d && `dNo27dzDPfI-`, Ui, i && `djLCJl8FKv8-`),
    children: [
      (0, q.jsxs)(`a`, {
        href: r,
        className: uo,
        children: [
          !(!s || f) && (0, q.jsx)(qo, { id: n, snr: e.strSNR }),
          !(!c || f) && (0, q.jsx)(_f, { id: n, snr: e.strSNR }),
          t && (0, q.jsx)(fp, { id: t }),
        ],
      }),
      (0, q.jsx)(ts, { ...e }),
    ],
  });
}
function as(e) {
  let {
      id: t,
      name: n,
      bPreventNavigation: r,
      elElementToAppend: i,
      bShowDemoButton: a,
      bPreferDemoStorePage: o,
      bHidePrice: s,
      bUseSubscriptionLayout: c,
      strExtraParams: l,
      children: u,
      nCreatorAccountID: d,
      nWidthMultiplier: f,
      bShowDeckCompatibilityDialog: p,
      eHardwareCompatibilityDisplay: m,
      bShowWishlistButton: h = !0,
      bShowIgnoreButton: g = !1,
      bShowDescription: _ = !1,
      strChildLinkURL: v,
      ...y
    } = e,
    { data: b } = z(t),
    x = ae(),
    [S, C, w] = ce(),
    { strStoreURL: T, snr: E } = As(b, o);
  if ((!b && !n) || x) return (0, q.jsx)(q.Fragment, { children: u });
  let ee = t;
  b &&
    b.item_type == 1 &&
    b.included_appids?.length == 1 &&
    (ee = { appid: b.included_appids[0] });
  let D = Op() == `hiding`,
    O;
  r || (O = v ?? (b ? T : void 0));
  let [, k] = Qo(p, m),
    A;
  k != 0 && b?.appid && b?.item_type == 0 && (A = b.appid);
  let te = (0, q.jsx)(is, {
      id: t,
      displayID: ee,
      name: n,
      bPreventNavigation: r,
      strStoreUrl: O,
      elElementToAppend: i,
      bShowDemoButton: a,
      bShowDeckCompatibilityDialog: p,
      eHardwareCompatibilityDisplay: m,
      bHideBottomHalf: D,
      bHidePrice: s,
      bUseSubscriptionLayout: c,
      strSNR: E,
      nCreatorAccountID: d,
      bShowWishlistButton: h,
      bShowIgnoreButton: g,
      bShowDescription: _,
      onShowDeckCompatibilityDialog: A ? C : void 0,
    }),
    ne = O && !v ? (0, q.jsx)(`a`, { href: O, children: u }) : u;
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsx)(Tp, {
        hoverContent: te,
        nWidthMultiplier: f,
        ...y,
        children: ne,
      }),
      A &&
        (0, q.jsx)(sn, {
          nAppID: A,
          appName: b?.name || n,
          startingTab: k,
          active: S,
          closeModal: w,
        }),
    ],
  });
}
function os(e) {
  let { id: t, strClassName: n, bMinimizePlatforms: r, bHideWindows: i } = e,
    { data: a } = xt(t);
  if (!a) return null;
  if (r) {
    let e = i
      ? null
      : a?.windows &&
        (0, q.jsx)(`span`, {
          title: P.Localize(`#Platform_Windows`),
          children: (0, q.jsx)(Ve, {
            "aria-label": P.Localize(`#Platform_Windows`),
          }),
        });
    return (
      d.PLATFORM === `linux` && a?.steamos_linux
        ? (e = (0, q.jsx)(`span`, {
            title: P.Localize(`#Platform_Linux`),
            children: (0, q.jsx)(Fe, {
              "aria-label": P.Localize(`#Platform_Linux`),
            }),
          }))
        : d.PLATFORM === `macos` && a?.mac
          ? (e = (0, q.jsx)(`span`, {
              title: P.Localize(`#Platform_Mac`),
              children: (0, q.jsx)(rt, {
                "aria-label": P.Localize(`#Platform_Mac`),
              }),
            }))
          : a.vr_support?.vrhmd &&
            (e = (0, q.jsx)(`span`, {
              title: P.Localize(`#Platform_VR`),
              children: (0, q.jsx)(Me, {
                "aria-label": P.Localize(`#Platform_VR`),
              }),
            })),
      e ? (0, q.jsx)(`span`, { className: C(ui, n), children: e }) : null
    );
  }
  return (0, q.jsxs)(`span`, {
    className: C(ui, n),
    children: [
      !i &&
        a.windows &&
        (0, q.jsx)(`span`, {
          title: P.Localize(`#Platform_Windows`),
          children: (0, q.jsx)(Ve, {
            "aria-label": P.Localize(`#Platform_Windows`),
          }),
        }),
      a.mac &&
        (0, q.jsx)(`span`, {
          title: P.Localize(`#Platform_Mac`),
          children: (0, q.jsx)(rt, {
            "aria-label": P.Localize(`#Platform_Mac`),
          }),
        }),
      a.steamos_linux &&
        (0, q.jsx)(`span`, {
          title: P.Localize(`#Platform_Linux`),
          children: (0, q.jsx)(Fe, {
            "aria-label": P.Localize(`#Platform_Linux`),
          }),
        }),
      a.vr_support?.vrhmd &&
        (0, q.jsx)(`span`, {
          title: P.Localize(`#Platform_VR`),
          children: (0, q.jsx)(Me, {
            "aria-label": P.Localize(`#Platform_VR`),
          }),
        }),
    ],
  });
}
function ss(e) {
  let {
      bundle_discount_pct: t = 0,
      discount_pct: n = 0,
      price_before_bundle_discount: r,
      formatted_price_before_bundle_discount: i,
      final_price_in_cents: a,
    } = e,
    o = Number.parseInt(r || `0`);
  if (!(t <= 0 || o <= 0 || !i))
    return n <= 0
      ? { nDiscountPct: t, strOriginalPrice: i, nSupersededBundlePct: 0 }
      : {
          nDiscountPct: Math.min(
            Math.floor(((o - Number.parseInt(a || `0`)) / o) * 100 + 0.5),
            99,
          ),
          strOriginalPrice: i,
          nSupersededBundlePct: t,
        };
}
function cs(e, t, n) {
  return e
    ? n
      ? t
        ? `#Sale_Bundle_Discount_Limited_ttip`
        : `#Sale_Bundle_Discount_ttip`
      : t
        ? `#Sale_CompleteTheSet_Discount_Limited_ttip`
        : `#Sale_CompleteTheSet_Discount_ttip`
    : `#Sale_Discount_ttip`;
}
function ls(e) {
  let { id: t, bSelfPurchaseOption: n } = e,
    { data: r } = mt(t),
    { data: i } = z(t);
  if (!i) return null;
  let a = n && i.item_type == 1 ? i.self_purchase_option : r;
  return (0, q.jsx)(us, { purchaseOption: a, ...e });
}
function us(e) {
  let {
      bSingleLineMode: t,
      onlyOneDiscountPct: n,
      id: r,
      purchaseOption: i,
      bHidePrePurchase: a,
      bHideReleaseDate: o,
      bHideIfDemo: s,
      bPurchaseOptionDisplay: c,
      bCapsuleRowDisplay: l,
      strContainerClassName: u,
      strDiscountAndPriceClassName: f,
      strPriceFormattedClassName: p,
      bPreferWholeNumbers: m,
      bSelfPurchaseOption: h,
      bHideNewTag: g,
      bPrePurchaseBesidePrice: _,
    } = e,
    v = d.NOW,
    { data: y } = St(r),
    { data: b } = z(r);
  if (!b) return null;
  let x = i,
    S = !g && Va(y, v),
    w = C({
      [gi]: !0,
      [Li]: t,
      StoreSalePriceWidgetContainer: !0,
      [Vi]: S,
      [ci]: c,
      [Ki]: l,
      [u ?? ``]: !!u,
    });
  if (e.bShowInLibrary)
    return (0, q.jsx)(`div`, {
      className: w,
      children: (0, q.jsx)(`div`, {
        className: Ii,
        children: P.Localize(`#EventDisplay_CallToAction_InLibrary`),
      }),
    });
  if (y && y.is_coming_soon && (!x || (!x.packageid && !x.bundleid))) {
    if (o) return null;
    let e =
      y.coming_soon_display &&
      [`text_comingsoon`, `text_tba`].includes(y.coming_soon_display)
        ? en(y)
        : P.Localize(`#EventDisplay_CallToAction_ComingSoon_Date`, Ra(y));
    return (0, q.jsx)(`div`, {
      className: w,
      children: (0, q.jsx)(`div`, { className: Ii, children: e }),
    });
  }
  if (b.is_free) {
    if (!b.is_free_temporarily)
      return b.item_type == 0 && b.type == 1
        ? s
          ? null
          : (0, q.jsxs)(`div`, {
              className: w,
              children: [
                S &&
                  (0, q.jsx)(`div`, {
                    className: `eNdjZ1XB-fk-`,
                    children: P.Localize(`#Flag_New`),
                  }),
                (0, q.jsx)(`div`, {
                  className: Ii,
                  children: P.Localize(`#EventDisplay_CallToAction_FreeDemo`),
                }),
              ],
            })
        : (0, q.jsxs)(`div`, {
            className: w,
            children: [
              S &&
                (0, q.jsx)(`div`, {
                  className: `eNdjZ1XB-fk-`,
                  children: P.Localize(`#Flag_New`),
                }),
              (0, q.jsx)(`div`, {
                className: Ii,
                children: P.Localize(`#EventDisplay_CallToAction_FreeToPlay`),
              }),
            ],
          });
    if (x && x.is_free_to_keep && !x.formatted_original_price)
      return (0, q.jsx)(`div`, {
        className: w,
        children: (0, q.jsx)(`div`, {
          className: Ii,
          children: P.Localize(`#EventDisplay_CallToAction_Free`),
        }),
      });
  }
  if (!x || !x.formatted_final_price) return null;
  let T = b.item_type == 2,
    E = ss(x),
    ee = !!E && !E.nSupersededBundlePct,
    D = E?.nSupersededBundlePct ? E.nDiscountPct : x.discount_pct || 0,
    k = ((E || T) && (!n || ee || (E && !t)) && x.bundle_discount_pct) || 0,
    A = x.formatted_final_price;
  if (m) {
    let e = mn(O.country_code.toUpperCase()),
      t = { ...xe(e), bWholeUnitsOnly: !0 };
    A = Se(Number.parseInt(x.final_price_in_cents || `0`), t);
  }
  let te = Ha(y, x);
  return (0, q.jsx)(ds, {
    bSingleLineMode: !!t,
    bBundleItem: T,
    nBaseDiscountPercentage: k,
    nDiscountPercentage: D,
    bIsPrePurchase: te,
    strBestPurchaseOriginalPriceFormatted:
      E?.strOriginalPrice || x.formatted_original_price || ``,
    strBestPurchasePriceFormatted: A,
    bHideDiscountPercentForCompliance: !!x.hide_discount_pct_for_compliance,
    bShowNewFlag: S,
    bHidePrePurchase: !!a,
    bPrePurchaseBesidePrice: _,
    strDiscountAndPriceClassName: f,
    strPriceFormattedClassName: p,
    bPurchaseOptionDisplay: c,
    bCapsuleRowDisplay: l,
  });
}
function ds(e) {
  let {
      bSingleLineMode: t,
      nDiscountPercentage: n,
      bIsPrePurchase: r,
      nBaseDiscountPercentage: i,
      strBestPurchaseOriginalPriceFormatted: a,
      strBestPurchasePriceFormatted: o,
      bHideDiscountPercentForCompliance: s,
      bShowNewFlag: c,
      bHidePrePurchase: l,
      bPrePurchaseBesidePrice: u,
      strDiscountAndPriceClassName: d,
      strPriceFormattedClassName: f,
      bPurchaseOptionDisplay: p,
      bCapsuleRowDisplay: m,
      bBundleItem: h,
    } = e,
    g = s,
    _;
  n &&
    (_ = g
      ? P.Localize(`#Discount_ARIA_Label_SpecialPrice`, a)
      : P.Localize(`#Discount_ARIA_Label`, n, a, o));
  let v = !((!n && !i) || g) && !!a,
    y = !(!i || !n || g || t),
    b = P.Localize(cs(!!i, !!n, !!h));
  return (0, q.jsxs)(`div`, {
    className: C({
      [gi]: !0,
      [Li]: t,
      StoreSalePriceWidgetContainer: !0,
      [Pi]: !!n,
      Discounted: !!n,
      [Bi]: !!r,
      [Gi]: !!u,
      [Vi]: !!c,
      [ci]: p,
      [Ki]: m,
      [d ?? ``]: !!d,
    }),
    "aria-label": _,
    children: [
      !(!r || l) &&
        (0, q.jsx)(`div`, {
          className: C(`DfwzMU92EL4-`, `StoreSalePrepurchaseLabel`),
          children: (0, q.jsxs)(`span`, {
            children: [
              (0, q.jsx)(at, {}),
              P.Localize(`#EventDisplay_CallToAction_Prepurchase_Short`),
            ],
          }),
        }),
      !(r || !c) &&
        (0, q.jsx)(`div`, {
          className: `eNdjZ1XB-fk-`,
          children: P.Localize(`#Flag_New`),
        }),
      y &&
        (0, q.jsx)(Ye, {
          toolTipContent: b,
          children: (0, q.jsxs)(`span`, {
            className: C(`kjiBcsaqA8o-`, `_3jMC2e33p3s-`),
            children: [
              (0, q.jsx)(`span`, {
                className: `cCmCiA6FCMc-`,
                children: `-${i}%`,
              }),
              `-${n}%`,
            ],
          }),
        }),
      !(!i || g || y) &&
        (0, q.jsxs)(q.Fragment, {
          children: [
            (0, q.jsx)(Ye, {
              toolTipContent: b,
              children: (0, q.jsx)(`span`, {
                className: C(`_-1f811oo4iw-`),
                children: `-${i}%`,
              }),
            }),
            !!n &&
              (0, q.jsx)(Ye, {
                toolTipContent: b,
                children: (0, q.jsx)(`span`, {
                  className: C(`kjiBcsaqA8o-`),
                  children: `-${n}%`,
                }),
              }),
          ],
        }),
      !(i || !n || g) &&
        (0, q.jsx)(Ye, {
          toolTipContent: b,
          children: (0, q.jsx)(`div`, {
            className: C(`kjiBcsaqA8o-`, `StoreSaleDiscountBox`),
            children: `-${n}%`,
          }),
        }),
      !!(n && g) &&
        (0, q.jsx)(`div`, {
          className: `NqZ9uMSo13A-`,
          children: (0, q.jsx)(je, {}),
        }),
      v
        ? (0, q.jsxs)(`div`, {
            className: C(Ri),
            children: [
              (0, q.jsx)(`div`, {
                className: C({ [Wi]: t, [zi]: !t }),
                children: a,
              }),
              (0, q.jsx)(`div`, {
                className: C({ [Ii]: !0, [Li]: t, [f ?? ``]: !!f }),
                children: o,
              }),
            ],
          })
        : (0, q.jsx)(`div`, {
            className: C({ [Ii]: !0, [f ?? ``]: !!f }),
            children: o,
          }),
    ],
  });
}
var fs = `pE3kiYj-T9c-`,
  ps = `bXqn3-4kGc8-`,
  ms = `bNGFzJt9CmI-`,
  hs = `vE1beFyJ7fE-`,
  gs = `jLH2MgXW2QA-`,
  _s = `dGNTZWr-al8-`,
  vs = `_8aFotqvmohI-`,
  ys = `sjibpkgu4sc-`,
  bs = `I09IQjtbMSg-`,
  xs = `C4-YRfvAL7Q-`;
async function Ss(e, t) {
  let n = `steam://run/` + e;
  A.IN_CLIENT
    ? (console.log(`Running game ${e} locally.`), (window.location.href = n))
    : (console.log(
        `Cannot identify local client. Prompting user to launch ${e}.`,
      ),
      Cs(e, n, t));
}
async function Cs(e, t, n) {
  console.log(`prompting for`, n);
  let r = A.STORE_BASE_URL + `about/`;
  et(
    (0, q.jsx)(ws, {
      appid: e,
      strGameName: n || ``,
      strOnOKUrl: t,
      strDownloadSteamUrl: r,
    }),
    window,
  );
}
var ws = (e) => {
  let t = () => e.closeModal && e.closeModal();
  return (0, q.jsx)(Je, {
    onEscKeypress: t,
    className: fs,
    children: (0, q.jsxs)(Pe, {
      children: [
        (0, q.jsxs)(nt, { children: [` `, L(`#GotSteam_Title`), ` `] }),
        (0, q.jsxs)(Ne, {
          children: [
            (0, q.jsx)(ze, {
              children: We(
                `#GotSteam_PromptWithDownloadLink`,
                (0, q.jsx)(`a`, {
                  href: e.strDownloadSteamUrl,
                  className: ps,
                  children: L(`#GotSteam_DownloadLinkText`),
                }),
                (0, q.jsx)(`span`, { className: ms, children: e.strGameName }),
              ),
            }),
            (0, q.jsxs)(`div`, {
              className: hs,
              children: [
                (0, q.jsxs)(`a`, {
                  href: e.strOnOKUrl,
                  onClick: t,
                  className: C(gs, _s),
                  children: [
                    (0, q.jsxs)(`div`, {
                      className: vs,
                      children: [` `, L(`#GotSteam_Yes`), ` `],
                    }),
                    (0, q.jsxs)(`div`, {
                      className: ys,
                      children: [` `, L(`#GotSteam_Yes_Play`), ` `],
                    }),
                  ],
                }),
                (0, q.jsxs)(`a`, {
                  href: e.strDownloadSteamUrl,
                  onClick: t,
                  className: gs,
                  children: [
                    (0, q.jsxs)(`div`, {
                      className: vs,
                      children: [` `, L(`#GotSteam_No`), ` `],
                    }),
                    (0, q.jsxs)(`div`, {
                      className: ys,
                      children: [` `, L(`#GotSteam_No_Download`), ` `],
                    }),
                  ],
                }),
              ],
            }),
            (0, q.jsxs)(`div`, {
              className: bs,
              children: [
                (0, q.jsx)(Fe, { className: xs }),
                L(`#GotSteam_Blurb`),
              ],
            }),
          ],
        }),
      ],
    }),
  });
};
function Ts(e) {
  let { appid: t, bIsMuted: n } = e,
    r = tn(t),
    i = qn(t),
    { data: a } = z(r),
    { mutate: o } = so(r),
    s = (e) => {
      (e.preventDefault(), i ? Ss(t, a?.name) : o());
    },
    c = C(fi, n && void 0, i ? pi : mi);
  return (0, q.jsx)(`div`, {
    role: `button`,
    tabIndex: 0,
    onClick: s,
    className: c,
    onKeyDown: (e) => {
      (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), s(e));
    },
    children: L(i ? `#Sale_PlayNow` : `#Sale_AddToLibrary`),
  });
}
function Es(e, t = !1) {
  if (e)
    return t && Ia(e)
      ? `${d.STORE_BASE_URL}app/${La(e)[0]}`
      : `${d.STORE_BASE_URL}${e.store_url_path}`;
}
function Ds() {
  window.location.href = `${d.STORE_BASE_URL}login/?redir=${encodeURIComponent(window.location.href)}`;
}
var Os = G.createContext({});
function ks() {
  return G.useContext(Os);
}
function As(e, t, n) {
  let r = Ot(),
    i = ks(),
    a = gn(js(Es(e, t), n));
  return { snr: _n(r), strStoreURL: hn(a, r, i) };
}
function js(e, t) {
  if (!e || !t) return e;
  let n = new URL(e);
  for (let [e, r] of Object.entries(t)) n.searchParams.set(e, r);
  return n.toString();
}
function Ms(e) {
  return e
    ? { type: `replay`, gid: e }
    : O.logged_in
      ? { type: `account` }
      : { type: `anonymous`, gid: Kt(Gt) };
}
var Ns = G.createContext({ cartID: void 0 });
function Ps() {
  return G.useContext(Ns).cartID || Ms();
}
function Fs(e) {
  return e.type === `account`;
}
function Is(e) {
  return e.type === `anonymous`;
}
var Ls = {
  bCanAddItems: !0,
  bCanModify: !0,
  bCanPurchase: !0,
  bShowValidationNotices: !0,
  bShowPurchaseOptionPicker: !0,
  bShowPageFooter: !0,
  bCanChangeCountry: !0,
};
({ ...Ls }, { ...Ls });
var Rs = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.validation_failure || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            validation_failure: { n: 1, d: 0, br: k.readEnum, bw: g.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `AccountCartValidationDetails`;
    }
  },
  zs = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.is_gift || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            is_gift: { n: 1, br: k.readBool, bw: g.writeBool },
            is_private: { n: 2, br: k.readBool, bw: g.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `AccountCartLineItemFlags`;
    }
  },
  Bs = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_item_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            line_item_id: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            type: { n: 2, br: k.readEnum, bw: g.writeEnum },
            packageid: { n: 3, br: k.readUint32, bw: g.writeUint32 },
            bundleid: { n: 4, br: k.readUint32, bw: g.writeUint32 },
            is_valid: { n: 8, br: k.readBool, bw: g.writeBool },
            validation_details: { n: 9, c: Rs },
            time_added: { n: 10, br: k.readUint32, bw: g.writeUint32 },
            price_when_added: { n: 11, c: Z },
            gift_info: { n: 12, c: X },
            flags: { n: 13, c: zs },
            gidcoupon_applied: {
              n: 14,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `AccountCartLineItem`;
    }
  },
  Vs = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_items || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            line_items: { n: 1, c: Bs, r: !0, q: !0 },
            subtotal: { n: 2, c: Z },
            is_valid: { n: 3, br: k.readBool, bw: g.writeBool },
            validation_details: { n: 4, c: Rs },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `AccountCartContents`;
    }
  },
  Hs = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.user_country || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            user_country: { n: 1, br: k.readString, bw: g.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_GetCart_Request`;
    }
  },
  Us = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.cart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { cart: { n: 1, c: Vs } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_GetCart_Response`;
    }
  },
  Ws = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.user_country || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            user_country: { n: 1, br: k.readString, bw: g.writeString },
            items: { n: 2, c: Gs, r: !0, q: !0 },
            navdata: { n: 3, c: Qn },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_AddItemsToCart_Request`;
    }
  },
  Gs = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.packageid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            packageid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            bundleid: { n: 2, br: k.readUint32, bw: g.writeUint32 },
            gift_info: { n: 10, c: X },
            flags: { n: 11, c: zs },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_AddItemsToCart_Request_ItemToAdd`;
    }
  },
  Ks = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_item_ids || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            line_item_ids: {
              n: 1,
              r: !0,
              q: !0,
              br: k.readUint64String,
              pbr: k.readPackedUint64String,
              bw: g.writeRepeatedUint64String,
            },
            cart: { n: 2, c: Vs },
            replaced_packages: {
              n: 3,
              r: !0,
              q: !0,
              br: k.readUint32,
              pbr: k.readPackedUint32,
              bw: g.writeRepeatedUint32,
            },
            existing_billing_agreementid: {
              n: 4,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            new_billing_agreement_recurring_packageid: {
              n: 5,
              br: k.readUint32,
              bw: g.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_AddItemsToCart_Response`;
    }
  },
  qs = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_item_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            line_item_id: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            user_country: { n: 2, br: k.readString, bw: g.writeString },
            gift_info: { n: 10, c: X },
            flags: { n: 11, c: zs },
            apply_gidcoupon: {
              n: 12,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_ModifyLineItem_Request`;
    }
  },
  Js = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.cart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { cart: { n: 1, c: Vs } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_ModifyLineItem_Response`;
    }
  },
  Ys = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_item_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            line_item_id: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            user_country: { n: 2, br: k.readString, bw: g.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_RemoveItemFromCart_Request`;
    }
  },
  Xs = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.cart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { cart: { n: 1, c: Vs } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_RemoveItemFromCart_Response`;
    }
  },
  Zs = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gidshoppingcart: {
              n: 1,
              br: k.readFixed64String,
              bw: g.writeFixed64String,
            },
            user_country: { n: 2, br: k.readString, bw: g.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_MergeShoppingCartContents_Request`;
    }
  },
  Qs = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.cart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { cart: { n: 1, c: Vs } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_MergeShoppingCartContents_Response`;
    }
  },
  $s = class e extends K.Message {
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
      return `CAccountCart_DeleteCart_Request`;
    }
  },
  ec = class e extends K.Message {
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
      return `CAccountCart_DeleteCart_Response`;
    }
  },
  tc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.language || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { language: { n: 1, br: k.readUint32, bw: g.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_GetRelevantCoupons_Request`;
    }
  },
  nc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_items || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { line_items: { n: 1, c: rc, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_GetRelevantCoupons_Response`;
    }
  },
  rc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_item_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            line_item_id: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            coupons: { n: 2, c: Wa, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_GetRelevantCoupons_Response_LineItemCoupons`;
    }
  },
  ic;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`AccountCart.GetCart#1`, v(Hs, t, n), Us, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetCart = t;
  function n(e, t, n) {
    return e.SendMsg(`AccountCart.AddItemsToCart#1`, v(Ws, t, n), Ks, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`, `store`, `checkout`],
    });
  }
  e.AddItemsToCart = n;
  function r(e, t, n) {
    return e.SendMsg(`AccountCart.ModifyLineItem#1`, v(qs, t, n), Js, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`, `checkout`],
    });
  }
  e.ModifyLineItem = r;
  function i(e, t, n) {
    return e.SendMsg(`AccountCart.RemoveItemFromCart#1`, v(Ys, t, n), Xs, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`, `checkout`],
    });
  }
  e.RemoveItemFromCart = i;
  function a(e, t, n) {
    return e.SendMsg(
      `AccountCart.MergeShoppingCartContents#1`,
      v(Zs, t, n),
      Qs,
      { ePrivilege: 1 },
    );
  }
  e.MergeShoppingCartContents = a;
  function o(e, t, n) {
    return e.SendMsg(`AccountCart.DeleteCart#1`, v($s, t, n), ec, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`, `checkout`],
    });
  }
  e.DeleteCart = o;
  function s(e, t, n) {
    return e.SendMsg(`AccountCart.GetRelevantCoupons#1`, v(tc, t, n), nc, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`, `checkout`],
    });
  }
  e.GetRelevantCoupons = s;
})((ic ||= {}));
var ac = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid_requester || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid_requester: {
              n: 1,
              br: k.readFixed64String,
              bw: g.writeFixed64String,
            },
            purchase_request_id: {
              n: 2,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_CreateNew_Request`;
    }
  },
  oc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gidshoppingcart: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_CreateNew_Response`;
    }
  },
  sc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.amount || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            amount: { n: 1, br: k.readInt64String, bw: g.writeInt64String },
            currencycode: { n: 2, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_Amount`;
    }
  },
  cc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.packageid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            packageid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            costwhenadded: { n: 2, c: sc },
            is_gift: { n: 3, br: k.readBool, bw: g.writeBool },
            gidbundle: {
              n: 4,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            quantity: { n: 5, br: k.readUint32, bw: g.writeUint32 },
            gift_info: { n: 6, c: X },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_PackageItem`;
    }
  },
  lc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.walletcredit || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { walletcredit: { n: 1, c: sc } } }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_WalletCreditItem`;
    }
  },
  uc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.couponid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            couponid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            gidcoupontarget: {
              n: 2,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            packageid: { n: 3, br: k.readUint32, bw: g.writeUint32 },
            gidcoupon: {
              n: 4,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_CouponItem`;
    }
  },
  dc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.microtxnappid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            microtxnappid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            microtxnassetclassid: {
              n: 2,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_MicroTxnAsset`;
    }
  },
  fc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.bundleid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            bundleid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            quantity: { n: 2, br: k.readUint32, bw: g.writeUint32 },
            is_gift: { n: 3, br: k.readBool, bw: g.writeBool },
            gift_info: { n: 4, c: X },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_BundleItem`;
    }
  },
  pc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.reward_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { reward_id: { n: 1, br: k.readInt32, bw: g.writeInt32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_LoyaltyRewardItem`;
    }
  },
  mc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidparent || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gidparent: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            children: { n: 2, c: e, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_RelationShip`;
    }
  },
  hc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.couponid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            couponid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            gidcoupon: {
              n: 2,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            gidlineitem: {
              n: 3,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_AvailableCoupon`;
    }
  },
  gc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidlineitem || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gidlineitem: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            package_item: { n: 2, c: cc },
            wallet_credit_item: { n: 3, c: lc },
            coupon_item: { n: 4, c: uc },
            micro_item: { n: 5, c: dc },
            bundle_item: { n: 7, c: fc },
            loyalty_item: { n: 8, c: pc },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_Item`;
    }
  },
  _c = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.coupons || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { coupons: { n: 1, c: hc, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_Potentials`;
    }
  },
  vc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gidshoppingcart: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_GetContents_Request`;
    }
  },
  yc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.lineitems || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            lineitems: { n: 1, c: gc, r: !0, q: !0 },
            treeview: { n: 2, c: mc, r: !0, q: !0 },
            potentials: { n: 3, c: _c },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_Contents`;
    }
  },
  bc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gidshoppingcart: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            contents: { n: 2, c: yc },
            time_created: { n: 3, br: k.readUint32, bw: g.writeUint32 },
            merged_into_account_cart: { n: 4, br: k.readBool, bw: g.writeBool },
            steamid_requester: {
              n: 5,
              br: k.readFixed64String,
              bw: g.writeFixed64String,
            },
            purchase_request_id: {
              n: 6,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_GetContents_Response`;
    }
  },
  xc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gidshoppingcart: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            browserid: {
              n: 2,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            cart_items: { n: 4, c: cc, r: !0, q: !0 },
            store_country_code: { n: 5, br: k.readString, bw: g.writeString },
            beta_mode: { n: 6, d: !1, br: k.readBool, bw: g.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_AddPackages_Request`;
    }
  },
  Sc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gidshoppingcart: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            contents: { n: 2, c: yc },
            result_details: {
              n: 3,
              r: !0,
              q: !0,
              br: k.readUint32,
              pbr: k.readPackedUint32,
              bw: g.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_AddPackages_Response`;
    }
  },
  Cc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gidshoppingcart: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            gidlineitem: {
              n: 2,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            quantity: { n: 3, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_UpdatePackageQuantity_Request`;
    }
  },
  wc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gidshoppingcart: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            contents: { n: 2, c: yc },
            result_details: {
              n: 3,
              r: !0,
              q: !0,
              br: k.readUint32,
              pbr: k.readPackedUint32,
              bw: g.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_UpdatePackageQuantity_Response`;
    }
  },
  Tc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gidshoppingcart: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            bundleid: { n: 2, br: k.readUint32, bw: g.writeUint32 },
            browserid: {
              n: 3,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            store_country: { n: 5, br: k.readString, bw: g.writeString },
            quantity: { n: 6, br: k.readUint32, bw: g.writeUint32 },
            beta_mode: { n: 7, d: !1, br: k.readBool, bw: g.writeBool },
            gift_info: { n: 8, c: X },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_AddBundle_Request`;
    }
  },
  Ec = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.contents || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            contents: { n: 1, c: yc },
            result_details: {
              n: 2,
              r: !0,
              q: !0,
              br: k.readUint32,
              pbr: k.readPackedUint32,
              bw: g.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_AddBundle_Response`;
    }
  },
  Dc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gidshoppingcart: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            gidlineitem: {
              n: 2,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            gift_info: { n: 3, c: X },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_ModifyLineItem_Request`;
    }
  },
  Oc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.contents || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { contents: { n: 1, c: yc } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_ModifyLineItem_Response`;
    }
  },
  kc = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gidshoppingcart: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            gidlineitems: {
              n: 2,
              r: !0,
              q: !0,
              br: k.readUint64String,
              pbr: k.readPackedUint64String,
              bw: g.writeRepeatedUint64String,
            },
            browserid: {
              n: 3,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_RemoveLineItems_Request`;
    }
  },
  Ac = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.contents || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            contents: { n: 1, c: yc },
            result_details: {
              n: 2,
              r: !0,
              q: !0,
              br: k.readUint32,
              pbr: k.readPackedUint32,
              bw: g.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_RemoveLineItems_Response`;
    }
  },
  jc;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`ShoppingCart.CreateNewShoppingCart#1`, v(ac, t, n), oc, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.CreateNewShoppingCart = t;
  function n(e, t, n) {
    return e.SendMsg(
      `ShoppingCart.GetShoppingCartContents#1`,
      v(vc, t, n),
      bc,
      {
        bConstMethod: !0,
        ePrivilege: 1,
        eWebAPIKeyRequirement: 1,
        rgBrowserAPISites: [`all`],
      },
    );
  }
  e.GetShoppingCartContents = n;
  function r(e, t, n) {
    return e.SendMsg(`ShoppingCart.AddPackages#1`, v(xc, t, n), Sc, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.AddPackages = r;
  function i(e, t, n) {
    return e.SendMsg(`ShoppingCart.UpdatePackageQuantity#1`, v(Cc, t, n), wc, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.UpdatePackageQuantity = i;
  function a(e, t, n) {
    return e.SendMsg(`ShoppingCart.AddBundle#1`, v(Tc, t, n), Ec, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.AddBundle = a;
  function o(e, t, n) {
    return e.SendMsg(`ShoppingCart.ModifyLineItem#1`, v(Dc, t, n), Oc, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`store`, `checkout`],
    });
  }
  e.ModifyLineItem = o;
  function s(e, t, n) {
    return e.SendMsg(`ShoppingCart.RemoveLineItems#1`, v(kc, t, n), Ac, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`partner`, `store`, `checkout`],
    });
  }
  e.RemoveLineItems = s;
})((jc ||= {}));
function Mc(e) {
  return Fs(e) ? e.type : e.gid;
}
function Nc(e) {
  return [`shopping_cart`, Mc(e), O.accountid];
}
function Pc(e) {
  e.invalidateQueries({ queryKey: [`validate_checkout`], exact: !1 });
}
function Fc(e, t, n) {
  (e.setQueryData(Nc(t), n), Pc(e));
}
async function Ic(e, t, n, r, i) {
  let a = new FormData();
  (t &&
    (t.length === 1
      ? a.set(`subid`, t[0].toString())
      : t.forEach((e) => a.append(`subid[]`, e.toString()))),
    n && a.set(`bundleid`, n.toString()),
    (r || i) &&
      (a.set(`isgift`, `1`), i && a.set(`gifteeaccountid`, i.toString())),
    a.set(`action`, `add_to_cart`));
  let o = await fetch(`${d.STORE_BASE_URL}cart/addtocart`, {
    method: `post`,
    body: a,
  });
  if (!o.ok) throw Error(`Failed to fetch /cart/addtocart`);
  let s = await o.json();
  return [s?.success ? 1 : 2, s?.contents];
}
async function Lc(e, t, n, r) {
  let i = j.Init(Ws);
  if (!n || n.length === 0)
    return (
      console.error(`No valid Package or Bundle provided to add to cart`),
      [8, null]
    );
  (n.forEach((e) => {
    let t = i.Body().add_items();
    (e.packageid
      ? t.set_packageid(e.packageid)
      : e.bundleid
        ? t.set_bundleid(e.bundleid)
        : console.error(
            `Neither a package nor bundle ID were provided with an item in AddItemsToAccountCart`,
          ),
      e.bIsGift &&
        (t.flags(!0).set_is_gift(!0),
        e.nAccountIDGiftee &&
          t.gift_info(!0).set_accountid_giftee(e.nAccountIDGiftee)));
  }),
    r && i.Body().set_navdata(Qn.fromObject(Tt(r))),
    i.Body().set_user_country(t));
  let a = await ic.AddItemsToCart(e, i);
  return (
    a.BSuccess() ||
      console.warn(`Failed to add item to account cart: ${a.GetEResult()}`),
    [a.GetEResult(), a.Body().toObject()]
  );
}
function Rc(e) {
  let t = { line_items: [] };
  return (
    e?.lineitems?.length &&
      (t.line_items = e.lineitems
        .map((e) => (e.package_item?.gidbundle ? null : zc(e)))
        .filter(An)),
    t
  );
}
function zc(e) {
  let t = { price_when_added: {}, flags: {} };
  return (
    (t.line_item_id = e.gidlineitem),
    e.bundle_item?.bundleid
      ? ((t.bundleid = e.bundle_item.bundleid),
        (t.type = 2),
        e.bundle_item.is_gift &&
          ((t.flags.is_gift = e.bundle_item.is_gift),
          (t.gift_info = e.bundle_item.gift_info)))
      : e.package_item &&
        ((t.packageid = e.package_item.packageid),
        (t.price_when_added.amount_in_cents =
          e.package_item.costwhenadded?.amount ?? ``),
        (t.price_when_added.currency_code =
          e.package_item.costwhenadded?.currencycode ?? 0),
        (t.type = 1),
        e.package_item.is_gift &&
          ((t.flags.is_gift = e.package_item.is_gift),
          (t.gift_info = e.package_item.gift_info))),
    t
  );
}
function Bc(e, t, n, r, i) {
  return Vc(
    [{ packageid: e, bundleid: t, bIsGift: n, nAccountIDGiftee: r }],
    i,
  );
}
function Vc(e, t) {
  let n = Ps(),
    r = V(),
    i = H(),
    { storeBrowseContext: a, dataLoader: o } = vt(),
    { country: s } = a,
    c = Et(t);
  return Bt({
    mutationFn: async () => {
      if (e.length == 0 || !e.every((e) => e.packageid || e.bundleid))
        throw `Every item must have a valid package or bundle id`;
      let t;
      if (Fs(n)) {
        let [a, o] = await Lc(r, s, e, c);
        if (a == 1) ((t = o.line_item_ids), Fc(i, n, o.cart));
        else throw `AddItemsToAccountCart failed with ${a}`;
      } else if (Is(n)) {
        let a = e.map((e) => e.packageid).filter(An),
          o = e.map((e) => e.bundleid).filter(An);
        if (o.length > 1)
          throw `The anonymous cart can only take one bundle per call`;
        let [s, c] = await Ic(
          r,
          a.length > 0 ? a : void 0,
          o[0],
          e.some((e) => e.bIsGift),
          e.find((e) => e.nAccountIDGiftee)?.nAccountIDGiftee,
        );
        if (s == 1 && c) {
          let e = new Set(a),
            r = new Set(o);
          ((t =
            c.lineitems
              ?.filter(
                (t) =>
                  (t.package_item &&
                    !t.package_item.gidbundle &&
                    e.has(t.package_item.packageid)) ||
                  (t.bundle_item && r.has(t.bundle_item.bundleid)),
              )
              ?.map((e) => e.gidlineitem) || []),
            Fc(i, n, Rc(c)));
        } else throw `AddItemsToAnonymousCart failed with ${s}`;
      } else throw `Invalid cart type`;
      return t;
    },
    onMutate: () => {
      (async () => {
        let t = e.map((e) =>
          e.packageid ? { packageid: e.packageid } : { bundleid: e.bundleid },
        );
        (await Promise.all(t.map((e) => i.fetchQuery(bt(o, e))))).forEach(
          (e, n) => {
            let r =
              e?.included_appids?.length == 1
                ? { appid: e.included_appids[0] }
                : t[n];
            (i.prefetchQuery(dt(o, r)), i.prefetchQuery(gt(o, r)));
          },
        );
      })();
    },
  });
}
function Hc(e, t, n) {
  return wt(e ? `${d.STORE_BASE_URL}${e.store_url_path}` : void 0, t, n);
}
async function Uc(e, t) {
  let n = j.Init(It);
  (n.Body().set_context(qt(!1)), t.forEach((e) => n.Body().add_packageid(e)));
  let r = await Pt.GetHardwareItems(e, n);
  return r.BSuccess()
    ? r
        .Body()
        .details()
        .map((e) => e.toObject())
    : (console.error(`GetHardareDetails failed on packages: ${t.join(`,`)}`),
      null);
}
function Wc(e) {
  let t = qc(V());
  return U(Gc(t, e));
}
function Gc(e, t) {
  return { queryKey: Kc(t), queryFn: async () => e.load(t), enabled: !!t };
}
function Kc(e) {
  return [`hardwaredetail`, e];
}
function qc(e) {
  return Ce(`HardwareDetailLoader`, () => Jc(e));
}
function Jc(e) {
  return new Yr.default(async (t) => {
    let n = await Uc(e, t),
      r = new Map();
    return (
      n &&
        n.forEach((e) => {
          e.packageid && r.set(e.packageid, e);
        }),
      t.map((e) => r.get(e) || null)
    );
  });
}
var Yc = { high_pending_orders: !1, inventory_available: !0 };
function Xc(e) {
  let { data: t } = z(e),
    n = t?.item_type === 1 && t.type === 10,
    { data: r } = Wc(n ? t.id : void 0);
  return t ? (n ? (r ?? null) : Yc) : null;
}
var Zc = `wvEYeGaFmt0-`,
  Qc = `GW1050ijiP0-`;
function $c(e) {
  let { id: t, className: n } = e,
    r = Ot(),
    { data: i } = z(t),
    { data: a } = St(t),
    { data: o } = pt(t),
    c = Xc(t),
    { bIsOwned: l } = Xn(t),
    u = Hc(i),
    d = (0, G.useCallback)(() => {
      if (i) {
        let e = i.appid;
        (i.related_items?.parent_appid &&
          i.type != 11 &&
          (e = i.related_items.parent_appid),
          ke(window, `steam://run/${e}`));
      }
    }, [i]);
  if (!i || !a || !o || i.type == 8) return null;
  let f =
    i.is_free ||
    (o.final_price_in_cents != null && o.final_price_in_cents == `0`) ||
    (o.discount_pct && o.discount_pct >= 100);
  if (i.item_type == 1) {
    if (i.type == 10) {
      if (!c) return (0, q.jsx)(dn, { size: `small`, position: `center` });
      if (!c.inventory_available)
        return (0, q.jsx)(`div`, {
          className: C(Qc, n),
          children: (0, q.jsxs)(`span`, {
            children: [` `, P.Localize(`#Sale_ReserveExhausted`)],
          }),
        });
    } else if (f && i.included_appids && i.included_appids.length > 1)
      return null;
  }
  if (i.item_type == 0) {
    if ((a.is_coming_soon && !o.packageid) || (l && i.type === 10)) return null;
    if (!l && o.is_free_to_keep) {
      if (A.IN_CLIENT || s() != `store`) {
        let e = `${A.IN_CLIENT ? `steam://openurl/` : ``}${u}`;
        return (0, q.jsx)(`div`, {
          onClick: (t) => ke(t, e),
          className: C(Zc, n),
          children: (0, q.jsx)(`span`, {
            children: P.Localize(`#EventDisplay_CallToAction_VisitStore`),
          }),
        });
      }
      {
        let e = vn(`${A.STORE_BASE_URL}freelicense/addfreelicense`, r);
        return (0, q.jsxs)(`form`, {
          action: e,
          method: `POST`,
          children: [
            (0, q.jsx)(`input`, {
              type: `hidden`,
              name: `subid`,
              value: o.packageid,
            }),
            (0, q.jsx)(`input`, {
              type: `hidden`,
              name: `sessionid`,
              value: p(),
            }),
            (0, q.jsx)(`button`, {
              className: C(Zc, n),
              type: `submit`,
              children: P.Localize(`#EventDisplay_CallToAction_AddToAccount`),
            }),
          ],
        });
      }
    }
    if ((l || f) && !i.is_coming_soon) {
      let e = P.Localize(`#EventDisplay_CallToAction_PlayNowForFree`);
      return (
        l
          ? (e = P.Localize(`#EventDisplay_CallToAction_PlayNow`))
          : i.is_free_temporarily &&
            (e = P.Localize(`#EventDisplay_CallToAction_AddToAccount`)),
        (0, q.jsx)(`div`, {
          className: C(Zc, n),
          onClick: d,
          children: (0, q.jsx)(`span`, { children: e }),
        })
      );
    }
    if (o.formatted_final_price == ``)
      return (0, q.jsx)(`a`, {
        href: u,
        className: C(Zc, n),
        children: P.Localize(`#EventDisplay_CallToAction_VisitStore`),
      });
  }
  return (0, q.jsx)(el, {
    className: n,
    storeItemBestPurchaseOption: o,
    storeItemDefaultData: i,
  });
}
function el(e) {
  let {
      className: t,
      storeItemBestPurchaseOption: n,
      storeItemDefaultData: r,
    } = e,
    i = Ot(),
    { mutate: a } = Bc(n?.packageid, n?.bundleid, !1, void 0, i.feature);
  return (0, q.jsx)(`div`, {
    className: C(Zc, t),
    onClick: () => a(),
    children: (0, q.jsx)(`span`, { children: P.Localize(`#Store_AddToCart`) }),
  });
}
var tl = `_8xhMURZRDBY-`;
function nl(e) {
  let { id: t, className: n } = e,
    { data: r } = z(t);
  if (!r) return null;
  let i =
      r.related_items?.demo_appid && r.related_items.demo_appid
        ? r.related_items.demo_appid
        : [],
    a = i.length > 0,
    o = a || r.type === 1,
    s = o
      ? P.Localize(`#Sale_InstallDemo_ttip`, r.name || ``)
      : a
        ? P.Localize(`#Sale_CannotInstallDemo_ttip`, r.name || ``)
        : P.Localize(`#Loading`);
  if (d.IN_MOBILE_WEBVIEW) {
    if (o && a) {
      let e = r.type === 1 ? r.appid : i[0];
      return (0, q.jsx)(`div`, {
        className: n,
        children: (0, q.jsx)(lg, { appid: e }),
      });
    }
    return null;
  }
  return !o && a && r.is_free
    ? (0, q.jsx)($c, { id: t, className: n })
    : (0, q.jsx)(Ge, {
        toolTipContent: s,
        onClick: (e) => {
          (e.preventDefault(),
            e.stopPropagation(),
            o && Ss(r.type === 1 ? r.appid : i[0], r.name));
        },
        className: C(n, tl, !o && `gpIFsnR2ZGs-`),
        children: o
          ? P.Localize(`#Sale_InstallDemo`)
          : P.Localize(`#Sale_DemoNotFound`),
      });
}
var rl =
    `p.h1.h2.h3.h4.h5.smalltext.b.u.hr.i.emoticon.dynamiclink.img.strike.spoiler.noparse.url.list.olist.*.quote.pullquote.code.table.tr.td.th.carousel.previewyoutube.looping_media.roomeffect.sticker.price.pricesavings.trailer.speaker.doclink.video.vod.youtubeorvideo.giveawayeligible.claimitem.packagepurchaseable.actiondialog.uploadfilebutton.docimg.meetsteamsessiongroup.meetsteamscheduleview.center.c.expand.remindme.calendarevent.color.bgcolor.userpolls`.split(
      `.`,
    ),
  il = [`h1`, `h2`, `h3`, `b`, `u`, `i`, `strike`, `spoiler`, `noparse`, `url`],
  al = [
    `img`,
    `carousel`,
    `previewyoutube`,
    `looping_media`,
    `roomeffect`,
    `video`,
    `vod`,
    `trailer`,
    `youtubeorvideo`,
    `docimg`,
  ];
rl.filter((e) => !al.includes(e));
var ol = void 0;
function sl(e) {
  return e
    ? e.map((e) => (e == `*` ? `\\*` : e)).join(`|`)
    : ((ol ||= sl(rl)), ol);
}
function cl(e, t = null, n = ` `) {
  let r = RegExp(`\\[(` + sl(t) + `)\\b[^\\]]*\\].*?\\[/\\1\\]`, `gi`);
  return e.replace(r, n);
}
function ll(e, t = null, n = ``) {
  let r = `\\[\\/?(?:` + sl(t) + `){1,}.*?]`;
  return e.replace(new RegExp(r, `gi`), n);
}
async function ul(e) {
  return ml(
    `${d.COMMUNITY_BASE_URL}ogg/${e}/ajaxgetvanityandclanid/?origin=${location.origin}`,
  );
}
async function dl(e) {
  let t = N.InitFromClanID(e, d.EUNIVERSE);
  return ml(
    `${d.COMMUNITY_BASE_URL}gid/${t.ConvertTo64BitString()}/ajaxgetvanityandclanid/?origin=${location.origin}`,
  );
}
async function fl(e) {
  return ml(
    `${d.COMMUNITY_BASE_URL}groups/${e}/ajaxgetvanityandclanid/?origin=${location.origin}`,
  );
}
async function pl(e) {
  return ml(
    `${d.COMMUNITY_BASE_URL}games/${e}/ajaxgetvanityandclanid/?origin=${location.origin}`,
  );
}
async function ml(e) {
  let t = await fetch(e, { method: `GET` });
  if (t.status == 404) return null;
  if (!t.ok) throw Error(`Server returned ${t.status}`);
  let n = await t.json();
  return n.success == 1 ? n : null;
}
function hl(e) {
  return [`clantoclaninfo`, e];
}
function gl(e) {
  return [`apptoclanid`, e];
}
function _l(e, t = `group`) {
  return [`vanitytoclanid`, t, e?.toLocaleLowerCase()];
}
function vl(e) {
  let t = e?.[0];
  return t == `clantoclaninfo` || t == `apptoclanid` || t == `vanitytoclanid`;
}
var yl = new WeakSet();
function bl(e) {
  if (!yl.has(e)) {
    yl.add(e);
    for (let t of [[`clantoclaninfo`], [`apptoclanid`], [`vanitytoclanid`]])
      e.setQueryDefaults(t, { staleTime: 1 / 0, gcTime: 1 / 0, retry: !1 });
  }
}
var xl = new WeakMap();
function Sl(e) {
  if (!e) return null;
  let t = xl.get(e);
  return (
    t ||
      ((t = {
        ...e,
        clanSteamID: e.clanSteamIDString
          ? new N(e.clanSteamIDString)
          : N.InitFromClanID(e.clanAccountID, d.EUNIVERSE),
      }),
      xl.set(e, t)),
    t
  );
}
function Cl(e) {
  let { msg: t, success: n, ...r } = e;
  return { ...r, rss_language: e.rss_language ? e.rss_language : 0 };
}
function wl(e, t) {
  if (!t) return null;
  bl(e);
  let n = Cl(t);
  return (
    e.setQueryData(hl(n.clanAccountID), n),
    n.appid && e.setQueryData(gl(n.appid), n.clanAccountID),
    n.vanity_url && e.setQueryData(_l(n.vanity_url, `group`), n.clanAccountID),
    n
  );
}
function Tl(e, t) {
  for (let n of t) wl(e, n);
}
function El(e) {
  let t = H();
  return U(Dl(e, t));
}
function Dl(e, t) {
  return (
    bl(t),
    {
      queryKey: hl(e ?? null),
      queryFn: async () => (e ? wl(t, await dl(e)) : null),
      enabled: e !== void 0,
      select: Sl,
    }
  );
}
function Ol(e, t) {
  return (
    bl(t),
    {
      queryKey: gl(e),
      queryFn: async () => wl(t, await ul(e))?.clanAccountID ?? null,
      enabled: !!e,
    }
  );
}
function kl(e, t, n = `group`) {
  return (
    bl(t),
    {
      queryKey: _l(e, n),
      queryFn: async () => {
        if (n == `store`) {
          let n = t.getQueryData(_l(e, `group`));
          if (n) return n;
        }
        return (
          wl(t, n == `store` ? await pl(e) : await fl(e))?.clanAccountID ?? null
        );
      },
      enabled: !!e,
    }
  );
}
function Al(e) {
  return e.isPending ? void 0 : (e.data ?? null);
}
function jl(e) {
  let t = H(),
    n = U(Ol(e, t));
  return El(e ? Al(n) : void 0);
}
function Ml(e, t = `group`) {
  let n = H(),
    r = U(kl(e, n, t));
  return El(e ? Al(r) : void 0);
}
function Nl(e, t) {
  if (e) return Sl(t.getQueryData(hl(e))) ?? void 0;
}
function Pl(e, t) {
  if (e) return Nl(t.getQueryData(gl(e)), t);
}
function Fl(e, t, n) {
  if (!e) return;
  let r = n ? [n] : [`store`, `group`];
  for (let n of r) {
    let r = Nl(t.getQueryData(_l(e, n)), t);
    if (r) return r;
  }
}
async function Il(e, t) {
  return e ? Sl(await t.fetchQuery(Dl(e, t))) : null;
}
async function Ll(e, t) {
  return e ? Il(await t.fetchQuery(Ol(e, t)), t) : null;
}
async function Rl(e, t, n = `group`) {
  return e ? Il(await t.fetchQuery(kl(e, t, n)), t) : null;
}
async function zl(e) {
  let t = { get_appids: !0, l: d.LANGUAGE },
    n = new URLSearchParams(t).toString(),
    r = `${d.STORE_BASE_URL}curator/${e}/ajaxgetcreatorhomeinfo/?${n}`,
    i = await fetch(r, { method: `GET` });
  if (!i.ok) throw Error(`Server returned ${i.status}`);
  let a = await i.json();
  return a.success == 1 ? a : null;
}
function Bl(e) {
  return U(Vl(e));
}
function Vl(e) {
  return {
    queryKey: Hl(e),
    queryFn: async () => {
      let t = await zl(e);
      if (t) {
        let { success: e, err_msg: n, warning: r, warning_msg: i, ...a } = t;
        return a;
      }
      return null;
    },
    enabled: !!e,
  };
}
function Hl(e) {
  return [`creatorhomebyaccount`, e];
}
function Ul(e, t) {
  if (e.vanity) {
    switch (t) {
      case `publisher`:
        return `${d.STORE_BASE_URL}publisher/${e.vanity}/`;
      case `franchise`:
        return `${d.STORE_BASE_URL}franchise/${e.vanity}/`;
    }
    return `${d.STORE_BASE_URL}developer/${e.vanity}/`;
  }
  return `${d.STORE_BASE_URL}curator/${e.creator_clan_id}/`;
}
var Wl = `{STEAM_CLAN_IMAGE}`,
  Gl = `{STEAM_CLAN_LOC_IMAGE}`;
function Kl(e, t) {
  return `${e}/${t}`;
}
var ql = G.createContext({});
function Jl() {
  return G.useContext(ql);
}
RegExp(`${Gl.replace(/[{}]/g, `\\$&`)}/(\\d+)/([0-9a-f]+\\.[a-z0-9]+)`, `gi`);
function Yl(e, t, n = 0) {
  return Xl(e, t, n, Jl());
}
function Xl(e, t, n = 0, r) {
  if (!e || e.length == 0) return null;
  if (e?.startsWith(`{STEAM_CLAN_IMAGE}`))
    return Zl.ReplacementTokenToClanImageURL(e);
  if (e?.startsWith(`{STEAM_CLAN_LOC_IMAGE}`)) {
    let i = Zl.GetBaseURL(),
      a = e.substring(Gl.length + 1),
      o = parseInt(a.substring(0, a.indexOf(`/`))),
      s = a.substring(a.indexOf(`/`) + 1),
      c = Zl.GenerateURLFromHashAndExt(o, s);
    if (r?.[Kl(o, s)] === !1) return c;
    let l = Zl.GetLocalizedClanImageFileNames(s, t).map(
      (e) => i + o + `/` + e + `?t=` + n,
    );
    return (l.push(c), l);
  }
  return e;
}
var Zl = {
    GetBaseURL() {
      return `${d.CLAN_CDN_ASSET_URL}images/`;
    },
    GetPageImageURL(e, t) {
      return `${this.GetBaseURL()}${e}/${encodeURIComponent(t)}`;
    },
    GetBaseURLV2() {
      return `${d.CLAN_CDN_ASSET_URL}locimages/`;
    },
    ReplacementTokenToClanImageURL(e) {
      return (
        (e = e.replace(Wl, this.GetBaseURL())), e.replace(`http://`, `https://`)
      );
    },
    ExtractHashFromBBCodeURL(e) {
      let t =
        /\/(?<clanid>[0-9]+)\/(?<filename>[0-9a-f]*)(?<extension>\.[^.]*)$/.exec(
          e,
        );
      return t?.groups
        ? [t.groups.filename, parseInt(t.groups.clanid)]
        : [void 0, void 0];
    },
    GetExtensionString(e) {
      return (e.file_type == null ? null : Te(e.file_type)) ?? `.jpg`;
    },
    GetHashAndExt(e) {
      return e ? e.image_hash + this.GetExtensionString(e) : null;
    },
    GetThumbHashAndExt(e) {
      return e ? e.thumbnail_hash + this.GetExtensionString(e) : null;
    },
    GetHashFromHashAndExt(e) {
      let t = e.substring(e.lastIndexOf(`.`));
      return e.substring(0, e.length - t.length);
    },
    GetExtStringFromHashAndExt(e) {
      return e.substring(e.lastIndexOf(`.`));
    },
    GetLocalizedClanImageFileNames(e, t) {
      if (t == null) return [];
      let n = this.GetHashFromHashAndExt(e),
        r = this.GetExtStringFromHashAndExt(e),
        i = [n + `/` + T(t) + r];
      return (t == 4 && i.push(n + `/` + x(T(t)) + r), i);
    },
    GenerateURLFromHashAndExt(e, t, n = Ql.full) {
      return this.GenerateURLFromHashAndExtAndLang(e, t, n, -1, void 0);
    },
    GenerateURLFromHashAndExtAndLang(e, t, n = Ql.full, r, i) {
      e instanceof N && (e = e.GetAccountID());
      let a = this.GetBaseURL(),
        o = r != null && r != -1;
      if (n == Ql.full && !o) return a + e + `/` + t;
      {
        let s = t.substring(t.lastIndexOf(`.`)),
          c = t.substring(0, t.length - s.length);
        return !o || r == 0 || i != `localized_image_group`
          ? a + e + `/` + c + n + s
          : a + e + `/` + c + `/` + x(T(r)) + s;
      }
    },
    GetHashAndExtFromURL(e) {
      let t = this.GetBaseURL();
      return !e?.startsWith(t) ||
        ((e = e.substring(t.length)), e.indexOf(`/`) == -1)
        ? null
        : ((e = e.substring(e.indexOf(`/`) + 1)), e);
    },
    GenerateEditableURLFromHashAndExt(e, t, n) {
      let r =
        d.COMMUNITY_BASE_URL +
        `gid/` +
        e.ConvertTo64BitString() +
        `/showclanimage/?image_hash_and_ext=` +
        t;
      return (n && (r += `&lang=` + n), r);
    },
    GetMimeType(e) {
      return we(e);
    },
    async AsyncGetImageResolution(e, t, n, r, i) {
      let a = t + this.GetExtensionString({ file_type: n }),
        o = this.GenerateEditableURLFromHashAndExt(e, a);
      return await this.AsyncGetImageResolutionInternal(o, r, i);
    },
    async AsyncGetImageResolutionInternal(e, t, n) {
      let r = Ee(),
        i = new Image();
      ((i.crossOrigin = `anonymous`),
        (i.onerror = (t) => {
          let i = { success: 2 };
          (n ||
            ((i.err_msg =
              `Load fail on url ` + e + ` with error: ` + un(t).strErrorMsg),
            console.error(i.err_msg)),
            (i.success = 2),
            r.resolve(i));
        }),
        (i.onload = () => {
          let t = { success: 2 };
          ((t.width = i.width),
            (t.height = i.height),
            !(i.width > 0) || !(i.height > 0)
              ? (te(
                  !1,
                  `unexpected image resolution discovered for strURL: ` + e,
                ),
                (t.err_msg = `No resolution reported for url ` + e),
                r.resolve(t))
              : ((t.success = 1), r.resolve(t)));
        }),
        (i.src = e),
        t.token.promise.catch(() => {
          ((i.onload = () => {}),
            (i.onerror = () => {}),
            r.resolve({ success: 52 }));
        }));
      let a,
        o = new Promise((e, t) => {
          a = setTimeout(() => t(), 1e4);
        }),
        s;
      try {
        s = await Promise.race([o, r.promise]);
      } catch {
        s = { success: 16, err_msg: `We timed out processing images` };
      } finally {
        clearTimeout(a);
      }
      return s;
    },
    BIsClanImageVideo(e) {
      return e.file_type == 4 || e.file_type == 5;
    },
  },
  Ql = (function (e) {
    return (
      (e.full = ``),
      (e.background_main = `_960x311`),
      (e.background_mini = `_480x156`),
      (e.capsule_main = `_400x225`),
      (e.spotlight_main = `_1054x230`),
      e
    );
  })({}),
  $l = [
    `localized_image_group`,
    `link_capsule`,
    `product_mobile_banner_override`,
    `product_banner_override`,
    `sale_section_title`,
    `schedule_track_art`,
    `localized_background_art`,
  ],
  eu = 39049601,
  tu = 45479024,
  nu = 41316928;
function ru(e, t, n) {
  return e == 45559995
    ? `charts/topnewreleases/${t}`
    : e == 45902273
      ? `charts/bestofyear/${t}`
      : n
        ? `sale/${t}`
        : `curator/${e}/sale/${t}`;
}
function iu(e, t) {
  return ru(e, ``, t).startsWith(`curator/`);
}
var au = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.voteid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [5, 7], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            voteid: { n: 1, br: k.readInt32, bw: g.writeInt32 },
            active: { n: 2, br: k.readBool, bw: g.writeBool },
            start_time: { n: 3, br: k.readUint32, bw: g.writeUint32 },
            end_time: { n: 4, br: k.readUint32, bw: g.writeUint32 },
            app_discounts: { n: 5, c: ou, r: !0, q: !0 },
            grouped_vote_options: { n: 6, br: k.readUint32, bw: g.writeUint32 },
            groups: { n: 7, c: su, r: !0, q: !0 },
            internal_name: { n: 8, br: k.readString, bw: g.writeString },
            localization: { n: 9, c: cu },
            reveal_time: { n: 10, br: k.readUint32, bw: g.writeUint32 },
            release_date_min: { n: 11, br: k.readUint32, bw: g.writeUint32 },
            winner_appid: { n: 12, br: k.readUint32, bw: g.writeUint32 },
            flag: { n: 13, br: k.readEnum, bw: g.writeEnum },
            release_date_max: { n: 14, br: k.readUint32, bw: g.writeUint32 },
            item_type: { n: 15, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_VoteDefinition`;
    }
  },
  ou = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            discount: { n: 2, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_VoteDefinition_AppDefinition`;
    }
  },
  su = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.groupid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            groupid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            group_name: { n: 2, br: k.readString, bw: g.writeString },
            app_discounts: { n: 3, c: ou, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_VoteDefinition_GroupDefinition`;
    }
  },
  cu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.title || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            title: { n: 1, br: k.readString, bw: g.writeString },
            title_linebreak: { n: 2, br: k.readString, bw: g.writeString },
            title_award: { n: 3, br: k.readString, bw: g.writeString },
            award_description: { n: 4, br: k.readString, bw: g.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_VoteDefinition_Localization`;
    }
  },
  lu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.language || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            language: { n: 1, br: k.readString, bw: g.writeString },
            sale_appid: { n: 2, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetVoteDefinitions_Request`;
    }
  },
  uu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.votes || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            votes: { n: 1, c: au, r: !0, q: !0 },
            labor_of_love_winners: {
              n: 2,
              r: !0,
              q: !0,
              br: k.readUint32,
              pbr: k.readPackedUint32,
              bw: g.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetVoteDefinitions_Response`;
    }
  },
  du = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.voteid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            voteid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            appid: { n: 2, br: k.readUint32, bw: g.writeUint32 },
            communityitemid: {
              n: 3,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `SteamAwardsUserVote`;
    }
  },
  fu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sale_appid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { sale_appid: { n: 1, br: k.readUint32, bw: g.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetUserVotes_Request`;
    }
  },
  pu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.user_votes || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { user_votes: { n: 1, c: du, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_GetUserVotes_Response`;
    }
  },
  mu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.voteid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            voteid: { n: 1, br: k.readInt32, bw: g.writeInt32 },
            appid: { n: 2, br: k.readUint32, bw: g.writeUint32 },
            sale_appid: { n: 3, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_SetVote_Request`;
    }
  },
  hu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.user_votes || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { user_votes: { n: 1, c: du, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStore_SetVote_Response`;
    }
  },
  gu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.category_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            category_id: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            appid: { n: 2, br: k.readUint32, bw: g.writeUint32 },
            last_updated: { n: 3, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSteamAwardsNomination`;
    }
  },
  _u = class e extends K.Message {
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
      return `CSteamAwards_GetUserNominations_Request`;
    }
  },
  vu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.nominations || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { nominations: { n: 1, c: gu, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSteamAwards_GetUserNominations_Response`;
    }
  },
  yu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: k.readFixed64String,
              bw: g.writeFixed64String,
            },
            code: { n: 2, br: k.readFixed64String, bw: g.writeFixed64String },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSteamAwards_GetOtherUserNominations_Request`;
    }
  },
  bu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.category_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            category_id: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            nominated_id: { n: 2, br: k.readUint32, bw: g.writeUint32 },
            source: { n: 3, br: k.readEnum, bw: g.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSteamAwards_Nominate_Request`;
    }
  },
  xu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.nominations || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { nominations: { n: 1, c: gu, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSteamAwards_Nominate_Response`;
    }
  },
  Su = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.category_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            category_id: { n: 1, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSteamAwards_GetNominationRecommendations_Request`;
    }
  },
  Cu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.played_app || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1, 2, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            played_app: { n: 1, c: wu, r: !0, q: !0 },
            suggested_events: { n: 2, c: Tu, r: !0, q: !0 },
            suggested_apps: { n: 3, c: Eu, r: !0, q: !0 },
            debug_query: { n: 4, br: k.readString, bw: g.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSteamAwards_GetNominationRecommendations_Response`;
    }
  },
  wu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            playtime: { n: 2, br: k.readInt32, bw: g.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSteamAwards_GetNominationRecommendations_Response_PlayedApps`;
    }
  },
  Tu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clanid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clanid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            event_gid: {
              n: 2,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            appid: { n: 3, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSteamAwards_GetNominationRecommendations_Response_SuggestedEvent`;
    }
  },
  Eu = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { appid: { n: 1, br: k.readUint32, bw: g.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSteamAwards_GetNominationRecommendations_Response_SuggestedApp`;
    }
  },
  Du = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.generate_new || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { generate_new: { n: 1, br: k.readBool, bw: g.writeBool } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSteamAwards_GetNominationShareLink_Request`;
    }
  },
  Ou = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.code || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            code: { n: 1, br: k.readFixed64String, bw: g.writeFixed64String },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSteamAwards_GetNominationShareLink_Response`;
    }
  },
  ku;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`StoreSales.GetVoteDefinitions#1`, v(lu, t, n), uu, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetVoteDefinitions = t;
  function n(e, t, n) {
    return e.SendMsg(`StoreSales.SetVote#1`, v(mu, t, n), hu, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.SetVote = n;
  function r(e, t, n) {
    return e.SendMsg(`StoreSales.GetUserVotes#1`, v(fu, t, n), pu, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetUserVotes = r;
})((ku ||= {}));
var Au;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`SteamAwards.GetUserNominations#1`, v(_u, t, n), vu, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetUserNominations = t;
  function n(e, t, n) {
    return e.SendMsg(`SteamAwards.GetOtherUserNominations#1`, v(yu, t, n), vu, {
      bConstMethod: !0,
      ePrivilege: 2,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetOtherUserNominations = n;
  function r(e, t, n) {
    return e.SendMsg(`SteamAwards.Nominate#1`, v(bu, t, n), xu, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.Nominate = r;
  function i(e, t, n) {
    return e.SendMsg(
      `SteamAwards.GetNominationRecommendations#1`,
      v(Su, t, n),
      Cu,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`all`] },
    );
  }
  e.GetNominationRecommendations = i;
  function a(e, t, n) {
    return e.SendMsg(`SteamAwards.GetNominationShareLink#1`, v(Du, t, n), Ou, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetNominationShareLink = a;
})((Au ||= {}));
var ju = {
  bBroadcastEnabled: !1,
  broadcastChatSetting: `hide`,
  default_broadcast_title: `#Broadcast_default_title_dev`,
  localized_broadcast_title: Array(32),
  localized_broadcast_left_image: Array(32),
  localized_broadcast_right_image: Array(32),
  broadcast_whitelist: [],
};
function Mu(e) {
  switch (e) {
    case 29:
    case 27:
    case 2:
    case 4:
    case 5:
    case 6:
    case 8:
    case 7:
    case 9:
    case 11:
    case 17:
    case 18:
    case 19:
    case 20:
    case 21:
    case 22:
    case 23:
    case 24:
    case 35:
    case 25:
    case 26:
    case 31:
    case 32:
    case 1:
    case 34:
      return !0;
  }
  return !1;
}
function Nu(e) {
  let t = `#PartnerEvent_` + e,
    n = P.Localize(t);
  return n == t ? P.Localize(`#PartnerEvent_Other`) : n;
}
var Pu = { bScheduleEnabled: !1, scheduleEntries: [] };
e(
  [le],
  class {
    m_eventModel;
    m_entry;
    constructor(e, t) {
      ((this.m_eventModel = e), (this.m_entry = t));
    }
    GetEventStartTime() {
      return this.m_entry.rtime_start_specific
        ? this.m_entry.rtime_start_specific
        : (this.m_eventModel.startTime ?? 0) +
            (this.m_entry.delta_from_event_start_seconds ?? 0);
    }
  }.prototype,
  `GetEventStartTime`,
  null,
);
var Fu = 99999,
  Iu = 593110,
  Lu = (function (e) {
    return (
      (e[(e.k_EEventStateUnpublished = 0)] = `k_EEventStateUnpublished`),
      (e[(e.k_EEventStateStaged = 1)] = `k_EEventStateStaged`),
      (e[(e.k_EEventStateVisible = 2)] = `k_EEventStateVisible`),
      (e[(e.k_EEventStateUnlisted = 3)] = `k_EEventStateUnlisted`),
      e
    );
  })({});
function Ru(e) {
  e.section_type === `crosspromotesalepage` &&
    !e.sale_page_cross_promo_sales &&
    (e.sale_page_cross_promo_event_gid ||
      e.sale_page_cross_promo_clan_account_id ||
      e.sale_page_cross_promo_featured_app_tagid) &&
    ((e.sale_page_cross_promo_sales = [
      {
        event_gid: e.sale_page_cross_promo_event_gid,
        clan_account_id: e.sale_page_cross_promo_clan_account_id,
        featured_app_tagid: e.sale_page_cross_promo_featured_app_tagid,
      },
    ]),
    delete e.sale_page_cross_promo_event_gid,
    delete e.sale_page_cross_promo_clan_account_id,
    delete e.sale_page_cross_promo_featured_app_tagid);
}
var zu = {
  enable_search: !0,
  tabs: [`all_released`, `popularpurchased`, `all_upcoming`, `discounted`],
  prefer_assets_without_overrides: !1,
};
function Bu(e) {
  switch (e) {
    case `items`:
    case `trailercarousel`:
    case `crosspromotesalepage`:
    case `creator_list`:
    case `calendar`:
      return !0;
  }
  return !1;
}
function Vu(e) {
  switch (e) {
    case `items`:
    case `trailercarousel`:
    case `crosspromotesalepage`:
    case `creator_list`:
    case `calendar`:
    case `events`:
    case `sale_events`:
    case `contenthubspecials`:
      return !0;
  }
  return !1;
}
function Hu(e, t = !1) {
  return !e || !Vu(e.section_type)
    ? !1
    : t
      ? e.sale_tag_filter?.clauses?.length
        ? !0
        : !!e.smart_section
      : !!e.smart_section && e.smart_section_type != null;
}
function Uu(e) {
  return Hu(e) ? e?.smart_section_type : void 0;
}
var Wu = {
  capsules: [],
  events: [],
  links: [],
  localized_label: Array(32),
  localized_label_image: Array(32),
  default_label: `#Sale_default_label`,
  section_type: `unselected_empty`,
};
function Gu(e) {
  e.sale_sections?.forEach((t, n) => {
    ((t.localized_label &&= M(t.localized_label, 32, null)),
      t.section_type === `trailercarousel` && (t.show_as_carousel = !1),
      Ru(t),
      (e.sale_sections[n] = { ...Wu, ...t }));
  });
}
var Ku = {
    localized_subtitle: Array(32),
    localized_summary: Array(32),
    localized_title_image: Array(32),
    localized_capsule_image: Array(32),
    bSaleEnabled: !1,
    sale_show_creator: !1,
    sale_sections: [],
    sale_browsemore_text: ``,
    sale_browsemore_url: ``,
    sale_browsemore_color: ``,
    sale_browsemore_bgcolor: ``,
    localized_sale_header: Array(32),
    localized_sale_overlay: Array(32),
    localized_sale_product_banner: Array(32),
    localized_sale_product_mobile_banner: Array(32),
    localized_sale_logo: Array(32),
    sale_font: ``,
    sale_background_color: ``,
    sale_header_offset: 530,
    referenced_appids: [],
    ...ju,
    ...Pu,
  },
  qu = `old_announce_`;
function Ju(e, t, n) {
  let r = (e) => t.includes(e);
  return r(`steam_award_nomination_request`)
    ? L(`#PartnerEvent_SteamAwardNominations`)
    : r(`steam_award_vote_request`)
      ? L(`#PartnerEvent_SteamAwardVoteRequest`)
      : r(`steam_game_festival_artist_statement`)
        ? L(`#PartnerEvent_SteamGameFestival_ArtistState`)
        : r(`steam_game_festival_office_hour`)
          ? L(`#PartnerEvent_SteamGameFestival_OfficeHour`)
          : r(`steam_game_festival_broadcast`) ||
              (t.some((e) => e?.startsWith(`sale_nextfest_`)) && e == 11)
            ? L(`#PartnerEvent_SteamGameFestival_Broadcast`)
            : r(`vo_marketing_message`) && n
              ? L(`#PartnerEvent_MM_MajorUpdate`)
              : Nu(e);
}
var Yu = [
    `workshop`,
    `patchnotes`,
    `contenthub`,
    `skip_megaphone`,
    `curator`,
    `curator_group_members`,
    `curator_public`,
    `audience_followers`,
    `enable_steam_china`,
    `disable_steam_global`,
    `adult_only_content`,
    `stablechannel`,
    `betachannel`,
    `previewchannel`,
  ],
  Xu = [20, 31, 34],
  Zu = [9, 11, 20, 21, 22, 23, 24, 25, 26, 27, 31, 35],
  Qu = [_.k_ESteamRealmGlobal],
  $u = [_.k_ESteamRealmChina],
  ed = [_.k_ESteamRealmGlobal, _.k_ESteamRealmChina],
  td = [],
  Q = class e {
    constructor() {
      l(this);
    }
    GID = void 0;
    AnnouncementGID = void 0;
    clanSteamID = new N();
    forumTopicGID = void 0;
    clanSteamIDOriginal = void 0;
    type = 1;
    appid = 0;
    name = new Map();
    description = new Map();
    timestamp_loc_updated = new Map();
    createTime = void 0;
    startTime = void 0;
    endTime = void 0;
    visibilityStartTime = void 0;
    visibilityEndTime = void 0;
    m_nBuildID = void 0;
    m_strBuildBranch = void 0;
    postTime = void 0;
    visibility_state = 0;
    broadcaster = void 0;
    jsondata = structuredClone(Ku);
    nCommentCount = 0;
    nVotesUp = 0;
    nVotesDown = 0;
    comment_type;
    gidfeature;
    gidfeature2;
    featured_app_tagid;
    bOldAnnouncement = !1;
    announcementClanSteamID = void 0;
    loadedAllLanguages = !1;
    bLoaded = !1;
    deleteInProgress = !1;
    vecTags = [];
    creator_steamid;
    last_update_steamid = void 0;
    rtime32_last_modified = void 0;
    rtime32_last_solr_search_col_updated = void 0;
    rtime32_last_local_modification = void 0;
    rtime32_moderator_reviewed = void 0;
    video_preview_type = void 0;
    video_preview_id = void 0;
    has_live_stream;
    live_stream_viewer_count;
    m_overrideCurrentDay = void 0;
    fnGetLocalizedGroupImages;
    BIsPartnerEvent() {
      return !this.bOldAnnouncement && !!this.GID;
    }
    static FromJSON(t) {
      let n = new e(),
        r = JSON.parse(t);
      return (
        Object.assign(n, r),
        (n.name = new Map(r.name)),
        (n.description = new Map(r.description)),
        (n.vecTags = [...(r.vecTags ?? r.tags ?? [])]),
        (n.clanSteamID = new N(r.clanSteamID)),
        te(
          n.clanSteamID && n.clanSteamID.BIsValid(),
          `Invalid Clan SteamID: ` + n.clanSteamID.ConvertTo64BitString(),
        ),
        r.broadcaster &&
          ((n.broadcaster = new N(r.broadcaster)),
          te(
            n.broadcaster && n.broadcaster.BIsValid(),
            `Invalid Broadcast SteamID: ` +
              n.broadcaster.ConvertTo64BitString(),
          )),
        Gu(n.jsondata),
        n
      );
    }
    static FromCClanEventData(t, n) {
      let r = new e();
      ((r.GID = t.gid),
        (r.clanSteamID = new N(t.clan_steamid)),
        r.name.set(n, t.event_name ?? ``),
        (r.type = t.event_type),
        (r.appid = t.appid ?? 0),
        (r.startTime = t.rtime32_start_time),
        (r.endTime = t.rtime32_end_time),
        (r.nCommentCount = t.comment_count ?? 0),
        (r.creator_steamid = t.creator_steamid),
        (r.last_update_steamid = t.last_update_steamid),
        (r.jsondata = JSON.parse(t.jsondata ?? `{}`)),
        Gu(r.jsondata),
        (r.rtime32_last_local_modification = t.rtime32_last_modified),
        (r.visibility_state = t.published
          ? t.hidden
            ? t.unlisted
              ? 3
              : 1
            : 2
          : 0),
        (r.createTime = t.rtime_created),
        (r.m_nBuildID = t.build_id),
        (r.m_strBuildBranch = t.build_branch),
        (r.visibilityStartTime = t.rtime32_visibility_start),
        (r.visibilityEndTime = t.rtime32_visibility_end),
        (r.rtime32_moderator_reviewed = t.rtime_mod_reviewed),
        (r.featured_app_tagid = t.featured_app_tagid),
        t.broadcaster_accountid &&
          (r.broadcaster = N.InitFromAccountID(
            t.broadcaster_accountid,
            d.EUNIVERSE,
          )),
        (r.AnnouncementGID = t.announcement_body?.gid ?? `0`));
      let i = t.clan_steamid_original;
      return (
        i
          ? (r.clanSteamIDOriginal = new N(i))
          : t.announcement_body?.clanid &&
            (r.clanSteamIDOriginal = N.InitFromClanID(
              Number(t.announcement_body.clanid),
              d.EUNIVERSE,
            )),
        (r.postTime = t.announcement_body?.posttime),
        (r.forumTopicGID = t.forum_topic_id),
        r.name.set(n, t.announcement_body?.headline ?? ``),
        r.description.set(n, t.announcement_body?.body ?? ``),
        (r.nCommentCount = t.comment_count ?? 0),
        (r.vecTags = [...(t.announcement_body?.tags ?? [])]),
        (r.forumTopicGID = t.announcement_body?.forum_topic_id),
        (r.nVotesUp = t.announcement_body?.voteupcount ?? 0),
        (r.nVotesDown = t.announcement_body?.votedowncount ?? 0),
        r
      );
    }
    toJSON(e) {
      let t = {};
      return (
        Object.assign(t, this),
        (t.name = Array.from(this.name)),
        (t.description = Array.from(this.description)),
        (t.vecTags = Array.from(this.vecTags)),
        (t.tags = t.vecTags),
        (t.clanSteamID = this.clanSteamID.ConvertTo64BitString()),
        this.broadcaster &&
          (t.broadcaster = this.broadcaster.ConvertTo64BitString()),
        t
      );
    }
    clone(t = !1) {
      let n = new e();
      if (
        ((n.GID = this.GID),
        (n.AnnouncementGID = this.AnnouncementGID),
        (n.clanSteamID = this.clanSteamID),
        (n.clanSteamIDOriginal = this.clanSteamIDOriginal),
        (n.bOldAnnouncement = this.bOldAnnouncement),
        (n.nCommentCount = this.nCommentCount),
        (n.nVotesUp = this.nVotesUp),
        (n.nVotesDown = this.nVotesDown),
        (n.forumTopicGID = this.forumTopicGID),
        (n.comment_type = this.comment_type),
        (n.gidfeature = this.gidfeature),
        (n.gidfeature2 = this.gidfeature2),
        (n.featured_app_tagid = this.featured_app_tagid),
        (n.creator_steamid = this.creator_steamid),
        (n.last_update_steamid = this.last_update_steamid),
        (n.rtime32_last_modified = this.rtime32_last_modified),
        (n.rtime32_last_solr_search_col_updated =
          this.rtime32_last_solr_search_col_updated),
        (n.rtime32_moderator_reviewed = this.rtime32_moderator_reviewed),
        (n.type = this.type),
        (n.appid = this.appid),
        (n.name = new Map()),
        this.name.forEach((e, t) => {
          n.name.set(t, e);
        }),
        (n.description = new Map()),
        this.description.forEach((e, t) => {
          n.description.set(t, e);
        }),
        (n.timestamp_loc_updated = new Map()),
        this.timestamp_loc_updated.forEach((e, t) => {
          n.timestamp_loc_updated.set(t, e);
        }),
        (n.createTime = this.createTime ?? 0),
        (n.startTime = this.startTime),
        (n.endTime = this.endTime),
        (n.visibilityStartTime = this.visibilityStartTime),
        (n.visibilityEndTime = this.visibilityEndTime),
        (n.postTime = this.postTime),
        (n.visibility_state = this.visibility_state),
        (n.loadedAllLanguages = this.loadedAllLanguages),
        (n.bLoaded = this.bLoaded),
        (n.broadcaster = this.broadcaster
          ? new N(this.broadcaster.ConvertTo64BitString())
          : void 0),
        (n.jsondata = JSON.parse(JSON.stringify(this.jsondata))),
        (n.vecTags = []),
        t
          ? ((n.m_nBuildID = this.m_nBuildID),
            (n.m_strBuildBranch = this.m_strBuildBranch),
            this.vecTags.forEach((e) => n.vecTags.push(e)))
          : this.vecTags.forEach((e) => {
              Yu.includes(e) && n.vecTags.push(e);
            }),
        n.jsondata.email_setting)
      ) {
        let e = 100;
        for (let t of n.jsondata.email_setting.sections)
          t.unique_id || ((t.unique_id = `email_section_${e}`), e++);
      }
      return n;
    }
    GetLastReferencedSaleDayFromCapsules(e, t) {
      let n = t;
      return (
        e?.forEach((e) => {
          e.visibility_index !== void 0 &&
            (n =
              n === void 0
                ? e.visibility_index
                : Math.max(n, e.visibility_index));
        }),
        n
      );
    }
    GetLastReferencedSaleDay() {
      let e;
      for (let t of this.GetSaleSections())
        if (t.section_type === `tabs`) {
          if ((t.tabs?.length ?? 0) > 0)
            for (let n of t.tabs ?? [])
              e = this.GetLastReferencedSaleDayFromCapsules(n.capsules, e);
        } else e = this.GetLastReferencedSaleDayFromCapsules(t.capsules, e);
      return (
        (this.jsondata.sale_num_headers ?? 0) > 1 &&
          (e == null || e < (this.jsondata.sale_num_headers ?? 0)) &&
          (e = this.jsondata.sale_num_headers),
        e
      );
    }
    GetDayIndexFromEventStart(e = wn()) {
      let t = 0;
      (this.startTime !== void 0 &&
        e >= this.startTime &&
        (t = Math.floor((e - this.startTime) / 86400)),
        this.m_overrideCurrentDay !== void 0 &&
          this.m_overrideCurrentDay >= 0 &&
          (t = this.m_overrideCurrentDay));
      let n = this.GetLastReferencedSaleDay() || 0;
      return Math.min(t, n);
    }
    GetNameWithFallback(e) {
      let t = I.GetELanguageFallback(e);
      return this.name.get(e) || this.name.get(t);
    }
    BInRealmGlobal() {
      return !this.BHasTag(`disable_steam_global`);
    }
    BInRealmChina() {
      return this.BHasTag(`enable_steam_china`);
    }
    BIsLanguageValidForRealms(e) {
      return !!(
        (this.BInRealmGlobal() &&
          I.IsELanguageValidInRealm(e, _.k_ESteamRealmGlobal)) ||
        (this.BInRealmChina() &&
          I.IsELanguageValidInRealm(e, _.k_ESteamRealmChina))
      );
    }
    GetImgArray(e) {
      let t = [];
      if (
        ((e === `background` || e == `localized_title_image`) &&
          (t = this.jsondata.localized_title_image),
        e === `capsule`)
      )
        t = this.jsondata.localized_capsule_image;
      else if (e === `spotlight`) t = this.jsondata.localized_spotlight_image;
      else if (e === `email_full` || e === `email_centered`)
        t = this.jsondata.email_setting
          ? this.jsondata.email_setting.sections[0].localized_image
          : [];
      else if (e === `broadcast_left`)
        t = this.jsondata.localized_broadcast_left_image;
      else if (e === `broadcast_right`)
        t = this.jsondata.localized_broadcast_right_image;
      else if (e === `sale_header`) {
        if ((this.jsondata.sale_num_headers ?? 0) > 1) {
          let e = Math.min(
            (this.jsondata.sale_num_headers ?? 0) - 1,
            this.GetDayIndexFromEventStart(),
          );
          t = this.jsondata.localized_per_day_sales_header?.[e];
        } else t = this.jsondata.localized_sale_header;
      } else
        e === `sale_logo`
          ? (t = this.jsondata.localized_sale_logo)
          : e === `sale_overlay`
            ? (t = this.jsondata.localized_sale_overlay)
            : e === `sale_cross_promo_logo`
              ? (t = this.jsondata.localized_sale_cross_promo_logo_image)
              : e === `sale_secondary_background`
                ? (t = this.jsondata.localized_sale_secondary_background_image)
                : $l.includes(e)
                  ? (t = this.fnGetLocalizedGroupImages?.())
                  : e === `product_banner`
                    ? (t = this.jsondata.localized_sale_product_banner)
                    : e === `product_mobile_banner`
                      ? (t = this.jsondata.localized_sale_product_mobile_banner)
                      : e === `bestofyear_banner`
                        ? (t = this.jsondata.localized_bestofyear_banner)
                        : e === `bestofyear_banner_mobile`
                          ? (t =
                              this.jsondata.localized_bestofyear_banner_mobile)
                          : e === `localized_store_app_spotlight`
                            ? (t = this.jsondata.localized_store_app_spotlight)
                            : e === `localized_store_app_spotlight_mobile` &&
                              (t =
                                this.jsondata
                                  .localized_store_app_spotlight_mobile);
      return t;
    }
    GetImageURL(e, t = 0, n = Ql.full) {
      let r = this.GetImgArray(e),
        i = r && r.length > t && r[t] != null;
      return i && r[t]?.startsWith(`http`)
        ? r[t]
        : i
          ? Zl.GenerateURLFromHashAndExt(this.clanSteamID, r[t] ?? ``, n)
          : void 0;
    }
    GetImageHash(e, t = 0) {
      let n = this.GetImgArray(e);
      return n && n.length > t && n[t] != null
        ? n[t].substr(0, n[t].length - 4)
        : null;
    }
    GetImageHashAndExt(e, t = 0) {
      let n = this.GetImgArray(e);
      return n && n.length > t && n[t] != null ? n[t] : null;
    }
    BHasSomeImage(e) {
      let t = this.GetImgArray(e);
      return !!t && t.some((e) => e != null && e.length > 0);
    }
    BHasImage(e, t) {
      let n = this.GetImgArray(e);
      return !!n && n.length > t && n[t] != null;
    }
    BHasAnnouncementGID() {
      return (
        this.AnnouncementGID !== null &&
        this.AnnouncementGID !== void 0 &&
        this.AnnouncementGID.length > 1
      );
    }
    GetAnnouncementGID() {
      return this.AnnouncementGID;
    }
    BHasForumTopicGID() {
      return (
        this.forumTopicGID !== null &&
        this.forumTopicGID !== void 0 &&
        this.forumTopicGID.length > 1
      );
    }
    GetForumTopicURL(e) {
      return this.BHasForumTopicGID()
        ? this.appid
          ? d.COMMUNITY_BASE_URL +
            `app/` +
            this.appid +
            `/eventcomments/` +
            this.forumTopicGID
          : e
            ? d.COMMUNITY_BASE_URL +
              `groups/` +
              e +
              `/eventcomments/` +
              this.forumTopicGID
            : d.COMMUNITY_BASE_URL +
              `gid/` +
              this.clanSteamID.ConvertTo64BitString() +
              `/eventcomments/` +
              this.forumTopicGID
        : ``;
    }
    GetDiscussionURL(e) {
      return this.BHasForumTopicGID()
        ? this.GetForumTopicURL(e)
        : this.GetLegacyAnnouncementCommentsURL();
    }
    GetLegacyAnnouncementCommentsURL() {
      let e = this.clanSteamIDOriginal ?? this.clanSteamID;
      return !this.BHasAnnouncementGID() || !e || !e.BIsValid()
        ? ``
        : d.COMMUNITY_BASE_URL +
            `gid/` +
            e.ConvertTo64BitString() +
            `/announcements/old_detail/` +
            this.AnnouncementGID;
    }
    BIsEventInFuture(e = wn()) {
      return e < (this.startTime ?? 0);
    }
    BHasEventEnded(e = wn()) {
      return (this.endTime ?? 0) < e;
    }
    UpdateVoteCount(e, t) {
      e == `up`
        ? (this.nVotesUp = ie(this.nVotesUp + t, 0, 2 ** 53 - 1))
        : e == `down` &&
          (this.nVotesDown = ie(this.nVotesDown + t, 0, 2 ** 53 - 1));
    }
    GetImageFromBeginningOfDescription(e, t) {
      let n = this.GetDescriptionWithFallback(e);
      if (n) {
        let e = n.indexOf(`[img]`);
        if (e !== -1 && e < t) {
          e += 5;
          let t = n.indexOf(`[/img]`, e);
          if (t != -1) {
            let r = n.substring(e, t).trim();
            if (r.length != 0) return Zl.ReplacementTokenToClanImageURL(r);
          }
        }
      }
      return null;
    }
    GetAppIDOrReferenceAppID() {
      return this.appid ? this.appid : this.jsondata?.referenced_appids?.[0];
    }
    BImageNeedScreenshotFallback(e, t) {
      let n = this.GetImageURL(e, t);
      if (!n || n.length == 0) {
        let r = I.GetELanguageFallback(t);
        t != r && (n = this.GetImageURL(e, r));
      }
      return !n || n.length == 0;
    }
    GetDescriptionWithFallback(e) {
      let t = I.GetELanguageFallback(e);
      return this.description.get(e) || this.description.get(t);
    }
    BIsImageSafeForAllAges(e, t, n = {}) {
      let r = I.GetELanguageFallback(t);
      return (
        this.GetImageURL(e, t) != null ||
        (t != r && this.GetImageURL(e, r) != null) ||
        (this.appid && n.bAppHasAgeSafeScreenshots) ||
        (!this.appid &&
          n.clanInfo &&
          ((n.clanInfo.is_creator_home && !n.clanInfo.is_ogg) ||
            n.clanInfo.is_curator))
      );
    }
    BIsVisibleEvent(e = wn()) {
      let t = Math.floor(e);
      return (
        this.visibility_state == 3 ||
        (this.visibility_state == 2 &&
          t > (this.visibilityStartTime ?? 0) &&
          ((this.visibilityEndTime ?? 0) < 10 ||
            t < (this.visibilityEndTime ?? 0)))
      );
    }
    BIsStagedEvent() {
      return this.visibility_state == 1;
    }
    BIsUnlistedEvent() {
      return this.visibility_state == 3;
    }
    GetStartTimeAndDateUnixSeconds() {
      return this.startTime ?? 0;
    }
    GetEndTimeAndDateUnixSeconds() {
      return this.endTime ?? 0;
    }
    GetPostTimeAndDateUnixSeconds() {
      return this.postTime ?? 0;
    }
    GetVisibilityStartTimeAndDateUnixSeconds() {
      return this.visibilityStartTime ?? 0;
    }
    BIsEventActionEnabled(e = wn()) {
      return (
        !!this.jsondata.action_end_time &&
        (this.jsondata.action_end_time > e ||
          (this.jsondata.action_end_time == 1575396e3 && 1606845600 > e))
      );
    }
    BHasSubTitle(e) {
      if (
        !this.jsondata ||
        !this.jsondata.localized_subtitle ||
        e >= this.jsondata.localized_subtitle.length
      )
        return !1;
      let t = this.jsondata.localized_subtitle[e];
      return t != null && t != ``;
    }
    GetSubTitle(e) {
      return !this.jsondata ||
        !this.jsondata.localized_subtitle ||
        e >= this.jsondata.localized_subtitle.length
        ? ``
        : this.jsondata.localized_subtitle[e] || ``;
    }
    GetSubTitleWithLanguageFallback(e) {
      return this.jsondata
        ? R.GetWithFallback(this.jsondata.localized_subtitle, e)
        : ``;
    }
    GetSubTitleWithSummaryFallback(t) {
      return (
        R.GetWithFallback(this.jsondata?.localized_subtitle, t) ||
        e.GenerateSummaryFromText(this.GetDescriptionWithFallback(t))
      );
    }
    GetSummaryWithFallback(t, n) {
      return (
        R.GetWithFallback(this.jsondata?.localized_summary, t) ||
        e.GenerateSummaryFromText(this.GetDescriptionWithFallback(t), n)
      );
    }
    GetSummary(e) {
      return R.Get(this.jsondata?.localized_summary ?? [], e);
    }
    BHasSummary(e) {
      return !!this.GetSummary(e);
    }
    static GenerateSummaryFromText(e, t) {
      return !e || e.trim().length == 0
        ? ``
        : ((e = cl(e, [
            `img`,
            `h1`,
            `h2`,
            `h3`,
            `spoiler`,
            `table`,
            `previewyoutube`,
            `looping_media`,
            `roomeffect`,
            `sticker`,
          ])),
          (e = ll(e, [`p`], ` `)),
          (e = ll(e)),
          (e = pn(e)),
          fn(e, t || 180));
    }
    BHasTag(e) {
      return this.vecTags.indexOf(e) != -1;
    }
    BHasTagStartingWith(e) {
      return this.vecTags.some((t) => t?.startsWith(e));
    }
    BIsOGGEvent() {
      return !!this.appid && this.appid > 0;
    }
    BShowLibrarySpotlight(e) {
      if (!e) return !!this.jsondata.library_spotlight;
      if (!this.jsondata.library_spotlight || Xu.includes(this.type)) return !1;
      let t = new Date().getTime() / 1e3;
      return !(
        (Zu.includes(this.type) && this.endTime && t > this.endTime) ||
        (this.startTime && t > this.startTime + qe.PerDay * 60)
      );
    }
    BShowLibrarySpotlightText() {
      return !!this.jsondata.library_spotlight_text;
    }
    BHasBroadcastEnabled() {
      return !!this.jsondata.bBroadcastEnabled;
    }
    BEventCanShowBroadcastWidget(e, t = wn()) {
      if (this.jsondata.bSaleEnabled) return this.BHasBroadcastEnabled();
      let n = this.endTime ? this.endTime : t + 3600;
      return (
        this.BHasBroadcastEnabled() &&
        !!this.jsondata.broadcast_whitelist &&
        this.jsondata.broadcast_whitelist.length > 0 &&
        (e || ((this.startTime ?? 0) - 600 <= t && t < n))
      );
    }
    BHasBroadcastForceBanner() {
      return !!this.jsondata.broadcast_force_banner;
    }
    BSaleShowBroadcastAtTopOfPage() {
      return !(
        this.jsondata.sale_sections &&
        this.jsondata.sale_sections.some((e) => e.section_type == `broadcast`)
      );
    }
    BSaleShowCuratorRecommendationAtBottomOfPage() {
      return !(
        this.jsondata.sale_sections &&
        this.jsondata.sale_sections.some(
          (e) => e.section_type == `curator_recommendation`,
        )
      );
    }
    GetBroadcastChatVisibility() {
      return this.jsondata.broadcastChatSetting || `hide`;
    }
    GetBroadcastTitle(e) {
      return (
        R.GetWithFallback(this.jsondata.localized_broadcast_title, e) ||
        L(
          this.jsondata.default_broadcast_title ??
            `#Broadcast_default_title_dev`,
        )
      );
    }
    GetBroadcastWhitelist() {
      return this.jsondata.broadcast_whitelist ?? [];
    }
    GetBroadcastWhitelistAsSteamIDs() {
      return (
        this.jsondata.broadcast_whitelist?.map((e) =>
          N.InitFromAccountID(e, d.EUNIVERSE).ConvertTo64BitString(),
        ) ?? []
      );
    }
    BIsBroadcastAccountIDWhiteListed(e) {
      return (this.jsondata.broadcast_whitelist || []).includes(Number(e));
    }
    BHasSaleEnabled() {
      return !!this.jsondata.bSaleEnabled;
    }
    BIsCreatorHomeSaleLanding() {
      return !!this.jsondata.creator_home_sale_landing;
    }
    GetCreatorHomeFilterListIDs() {
      return this.jsondata.sale_creator_home_filter_listids
        ? this.jsondata.sale_creator_home_filter_listids
        : this.jsondata.sale_creator_home_filter_listid
          ? [this.jsondata.sale_creator_home_filter_listid]
          : [];
    }
    BHasSaleVanity() {
      return !!this.jsondata.bSaleEnabled && !!this.jsondata.sale_vanity_id;
    }
    GetSaleVanity() {
      return this.jsondata.sale_vanity_id ?? ``;
    }
    BHasSaleUpdateLandingPageVanity() {
      return (
        !!this.jsondata.bSaleEnabled &&
        !!this.jsondata.sale_update_landing_page_vanity_id
      );
    }
    GetSaleUpdateLandingPageVanity() {
      return this.jsondata.sale_update_landing_page_vanity_id ?? ``;
    }
    GetSaleURL(e) {
      if (!this.jsondata.bSaleEnabled) return null;
      if (this.jsondata.creator_home_sale_landing)
        return (
          e ?? `${d.STORE_BASE_URL}curator/${this.clanSteamID.GetAccountID()}/`
        );
      if (this.jsondata.sale_update_landing_page_vanity_id)
        return (
          d.STORE_BASE_URL +
          `app${this.appid}/landing/${this.jsondata.sale_update_landing_page_vanity_id}`
        );
      if (!this.jsondata.sale_vanity_id)
        return (
          d.STORE_BASE_URL +
          `newshub/` +
          (this.appid
            ? `app/` + this.appid
            : `group/` + this.clanSteamID.GetAccountID()) +
          `/view/` +
          this.GID
        );
      if (this.BUsesContentHubForItemSource()) {
        let e = this.jsondata.source_content_hub;
        return e
          ? typeof e == `string`
            ? d.STORE_BASE_URL + `category/` + e
            : e.type == `category`
              ? d.STORE_BASE_URL + `category/` + e.category
              : e.type == `tags`
                ? d.STORE_BASE_URL + `tags/` + ($e() || `en`) + `/` + e.tagid
                : e.type == `freetoplay`
                  ? d.STORE_BASE_URL + `genre/Free%20to%20Play/`
                  : e.type == `earlyaccess`
                    ? d.STORE_BASE_URL + `genre/Early%20Access/`
                    : d.STORE_BASE_URL + e.type
          : d.STORE_BASE_URL + `sale/` + this.jsondata.sale_vanity_id;
      }
      let t = this.clanSteamID.GetAccountID(),
        n = !!this.jsondata.sale_vanity_id_valve_approved_for_sale_subpath,
        r = this.GetSaleVanity();
      return e && iu(t, n) ? e + `sale/` + r : d.STORE_BASE_URL + ru(t, r, n);
    }
    BHasEmailEnabled() {
      return (
        !!this.jsondata.email_setting && this.jsondata.email_setting.bEnable
      );
    }
    GetSaleSections() {
      return this.jsondata.sale_sections ?? [];
    }
    GenerateDynamicSaleSections(e, t, n, r, i, a) {
      let o = [],
        s = {
          section_type: `unselected_empty`,
          capsules: [],
          events: [],
          links: [],
          localized_label: [],
          default_label: ``,
        },
        c = Fu + 10;
      return (
        e &&
          o.push({
            ...s,
            section_type: `footer_self_creator_home`,
            unique_id: c++,
            curator_clan_id: this.clanSteamID.GetAccountID(),
          }),
        t &&
          o.push({ ...s, section_type: `footer_browse_more`, unique_id: c++ }),
        r &&
          o.push(this.GenerateDynamicCreatorHomeItemBrowserSection(c++, s, a)),
        n &&
          o.push({
            ...s,
            section_type: `footer_default_social_share`,
            unique_id: c++,
          }),
        i && o.push({ ...s, section_type: `nextfest_header`, unique_id: c++ }),
        o
      );
    }
    GetSaleSectionIncludingFooterSections(e = 0) {
      let t = this.jsondata?.sale_show_creator,
        n = this.jsondata.sale_browse_more_button,
        r =
          this.GetSaleSectionsByType(`social_share`).length == 0 &&
          !this.jsondata.sale_default_social_media_disabled,
        i = this.GetEventType() == 36,
        a = this.BShowNextFestHeader(!0);
      return t || n || r || i || a
        ? [
            ...this.GenerateDynamicSaleSections(!1, !1, !1, !1, a, e),
            ...this.GetSaleSections(),
            ...this.GenerateDynamicSaleSections(!!t, !!n, r, i, !1, e),
          ]
        : this.GetSaleSections();
    }
    GetSaleSectionByID(e, t = 0) {
      return e > 99999
        ? this.GenerateDynamicSaleSections(!0, !0, !0, !0, !0, t).find(
            (t) => t.unique_id == e,
          )
        : this.jsondata.sale_sections?.find((t) => t.unique_id == e);
    }
    GetSaleSectionCount() {
      return this.jsondata.sale_sections?.length ?? 0;
    }
    GetSaleSectionsByType(e) {
      return (
        this.jsondata.sale_sections?.filter((t) => t.section_type == e) ?? []
      );
    }
    GetLastUpdateTime() {
      return this.rtime32_last_modified ?? 0;
    }
    GetLastUpdaterSteamIDStr() {
      return this.last_update_steamid ?? ``;
    }
    GetSaleSectionFirstMatchByType(e) {
      let t = this.jsondata.sale_sections?.length ?? 0;
      if (t != 0) {
        for (let n = 0; n < t; ++n)
          if (this.jsondata.sale_sections[n].section_type === e)
            return this.jsondata.sale_sections[n];
      }
    }
    static AccumulateCapsuleListIDs(e, t, n, r) {
      e &&
        e.forEach((e) => {
          e && e.type && t.has(e.type) && (!r || r(e.id)) && n.add(e.id);
        });
    }
    GetSaleItemOfType(t, n) {
      if (!this.jsondata.sale_sections) return new Set();
      let r = new Set(t),
        i = new Set();
      return (
        te(
          !this.jsondata.bOptimizedForSize,
          `Cannot find all items in optimized json`,
        ),
        this.jsondata.bOptimizedForSize,
        this.jsondata.tagged_items?.forEach((t) => {
          e.AccumulateCapsuleListIDs([t.capsule], r, i, n);
        }),
        this.jsondata.sale_sections.forEach((t) => {
          if (Bu(t.section_type))
            e.AccumulateCapsuleListIDs(t.capsules, r, i, n);
          else if (t.section_type === `tabs` && t.tabs)
            for (let a of t.tabs)
              e.AccumulateCapsuleListIDs(a.capsules, r, i, n);
        }),
        i
      );
    }
    GetSaleItemCountOfType(e, t) {
      return this.GetSaleItemOfType(e, t).size;
    }
    GetSaleFeaturedAppsCount(e) {
      return this.GetSaleItemCountOfType(
        [`game`, `application`, `software`, `dlc`, `music`],
        e,
      );
    }
    GetSaleFeaturedAppsAndDemosCount(e) {
      return this.GetSaleItemCountOfType(
        [`game`, `application`, `software`, `dlc`, `music`, `demo`],
        e,
      );
    }
    GetSaleFeaturedBundlesCount(e) {
      return this.GetSaleItemCountOfType([`bundle`], e);
    }
    GetSaleFeaturedPackagesCount(e) {
      return this.GetSaleItemCountOfType([`sub`], e);
    }
    GetSaleFeaturedApps(e) {
      return this.GetSaleItemOfType(
        [`game`, `application`, `software`, `dlc`, `music`],
        e,
      );
    }
    GetSaleFeaturedAppsAndDemos(e) {
      return this.GetSaleItemOfType(
        [`game`, `application`, `software`, `dlc`, `music`, `demo`],
        e,
      );
    }
    GetSaleFeaturedBundles(e) {
      return this.GetSaleItemOfType([`bundle`], e);
    }
    GetSaleFeaturedPackages(e) {
      return this.GetSaleItemOfType([`sub`], e);
    }
    GetTaggedItems() {
      return this.jsondata.tagged_items || [];
    }
    BHasScheduleEnabled() {
      return this.jsondata.bScheduleEnabled;
    }
    GetEventType() {
      return this.type;
    }
    GetEventTypeAsString() {
      return Nu(this.type);
    }
    GetCategoryAsString(e) {
      return Ju(this.type, this.vecTags, e);
    }
    GetAllTags() {
      return this.vecTags;
    }
    BMatchesAllTags(e) {
      let t = !0;
      return (
        e?.forEach((e) => {
          this.vecTags.includes(e) || (t = !1);
        }),
        t
      );
    }
    BAllowedSteamStoreSpotlight() {
      return !!this.jsondata.store_spotlight;
    }
    BHasLibaryHomeSpotlight() {
      return !!this.jsondata.library_home_spotlight;
    }
    GetSteamAwardCategory() {
      return this.jsondata.steam_award_category_suggestion ?? 0;
    }
    GetSteamAwardNomineeCategories() {
      return this.jsondata.steam_award_category_voteids ?? [];
    }
    BIsLockedToGameOwners() {
      return !!this.jsondata.ownership_requirement_info?.bLockedToAppOwners;
    }
    GetRequiredAppIDs() {
      return this.jsondata.ownership_requirement_info
        ? this.jsondata.ownership_requirement_info.rgRequiredAppIDs
        : [];
    }
    GetRequiredPackageIDs() {
      return this.jsondata.ownership_requirement_info
        ? this.jsondata.ownership_requirement_info.rgRequiredPackageIDs
        : [];
    }
    BUseSubscriptionLayout() {
      return !!this.jsondata.sale_use_subscription_layout;
    }
    BIsLockedToPartnerAppRights() {
      return !!this.jsondata.app_right_requirement_info
        ?.bLockedToPartnerAppRights;
    }
    GetRequiredPartnerAppRights() {
      return this.jsondata.app_right_requirement_info;
    }
    GetValveAccessLog() {
      return Array.isArray(this.jsondata.valve_access_log)
        ? this.jsondata.valve_access_log
        : [];
    }
    BUsesContentHubForItemSource() {
      return (
        this.jsondata.item_source_type === 1 &&
        !!this.jsondata.source_content_hub
      );
    }
    GetContentHubType() {
      if (this.BUsesContentHubForItemSource())
        return this.jsondata.source_content_hub == null
          ? `games`
          : typeof this.jsondata.source_content_hub == `string`
            ? `category`
            : this.jsondata.source_content_hub.type;
    }
    GetContentHubCategory() {
      if (this.jsondata.source_content_hub != null)
        return typeof this.jsondata.source_content_hub == `string`
          ? this.jsondata.source_content_hub
          : this.jsondata.source_content_hub.category;
    }
    GetContentHubTag() {
      if (this.jsondata.source_content_hub != null)
        return typeof this.jsondata.source_content_hub == `string`
          ? 0
          : this.jsondata.source_content_hub.tagid;
    }
    GetContentHub() {
      return typeof this.jsondata.source_content_hub == `string`
        ? { type: `category`, category: this.jsondata.source_content_hub }
        : this.jsondata.source_content_hub;
    }
    BContentHubDiscountedOnly() {
      return !!this.jsondata.content_hub_discounted_only;
    }
    BIsBackgroundImageGroupingEnabled() {
      return !!this.jsondata.sale_background_img_groups?.enabled;
    }
    GetSalePageGroupDefinition() {
      return this.jsondata.sale_background_img_groups;
    }
    GetSalePageBackgroundImageGroupCount() {
      return this.jsondata.sale_background_img_groups?.enabled
        ? (this.jsondata.sale_background_img_groups.groups?.length ?? 0)
        : 0;
    }
    GetAllSalePageGroups() {
      return this.jsondata.sale_background_img_groups?.enabled
        ? this.jsondata.sale_background_img_groups.groups
        : [];
    }
    GetSalePageBackgroundGroup(e) {
      return this.jsondata.sale_background_img_groups?.enabled
        ? this.jsondata.sale_background_img_groups.groups?.[e]
        : void 0;
    }
    GetIncludedRealmList() {
      let e = this.BInRealmGlobal(),
        t = this.BInRealmChina();
      return (
        te(
          e || t,
          `Event ${this.GID} is currently configured so that no realms are valid for display. Either enable Steam China or Global to address this issue`,
        ),
        e && t ? ed : e ? Qu : t ? $u : td
      );
    }
    BIsValidForRealm(e) {
      return this.GetIncludedRealmList().includes(e);
    }
    BIsNextFest(e = !1) {
      let t = this.jsondata.sale_vanity_id?.toLowerCase(),
        n = new N(this.clanSteamID).GetAccountID();
      return !(
        !t ||
        n != 39049601 ||
        !t.startsWith(`nextfest`) ||
        (e && (t.endsWith(`preview`) || t.endsWith(`press`)))
      );
    }
    BShowNextFestHeader(e) {
      return e && O.is_valve_email
        ? this.BIsNextFest(!1)
        : this.BIsNextFest(!0) &&
            !!this.startTime &&
            this.startTime > new Date(`2026-03-01`).getTime() / 1e3;
    }
    GenerateDynamicCreatorHomeItemBrowserSection(e, t, n) {
      let r = n >= 7;
      return {
        ...t,
        section_type: `sale_item_browser`,
        unique_id: e,
        item_browse_section_data: { ...zu },
        prefer_assets_without_overrides: !1,
        enable_faceted_browsing: r,
        min_capsule_matches_for_facet_values: 5,
        max_facet_values_for_facet: 5,
        background_gradient_top: `#0000006b`,
        background_gradient_bottom: `#0000006b`,
        facet_sort_order: 1,
        cap_item_count: 24,
        show_more_count: 48,
        facet_auto_generate_options: {
          only_facets: [
            { loc_token: `#App_Taxonomy_Survey_QSuperGenreTitle` },
            {
              loc_token: `#AppTypeLabelTitle`,
              only_values: [
                `#AppTypeLabel_game`,
                `#AppTypeLabel_dlc`,
                `#AppTypeLabel_demo`,
                `#AppTypeLabel_music`,
              ],
              initially_selected_values: [`#AppTypeLabel_game`],
            },
            { loc_token: `#Sale_Preferences` },
          ],
          initially_expanded_facets: [
            `#AppTypeLabelTitle`,
            `#App_Taxonomy_Survey_QSuperGenreTitle`,
          ],
          prioritized_facets: [
            `#AppTypeLabelTitle`,
            `#App_Taxonomy_Survey_QSuperGenreTitle`,
          ],
        },
      };
    }
  };
(e([n], Q.prototype, `GID`, void 0),
  e([n], Q.prototype, `AnnouncementGID`, void 0),
  e([n], Q.prototype, `forumTopicGID`, void 0),
  e([n], Q.prototype, `type`, void 0),
  e([n], Q.prototype, `appid`, void 0),
  e([n], Q.prototype, `name`, void 0),
  e([n], Q.prototype, `description`, void 0),
  e([n], Q.prototype, `timestamp_loc_updated`, void 0),
  e([n], Q.prototype, `startTime`, void 0),
  e([n], Q.prototype, `endTime`, void 0),
  e([n], Q.prototype, `visibilityStartTime`, void 0),
  e([n], Q.prototype, `visibilityEndTime`, void 0),
  e([n], Q.prototype, `m_nBuildID`, void 0),
  e([n], Q.prototype, `m_strBuildBranch`, void 0),
  e([n], Q.prototype, `postTime`, void 0),
  e([n], Q.prototype, `visibility_state`, void 0),
  e([n], Q.prototype, `broadcaster`, void 0),
  e([n.ref], Q.prototype, `jsondata`, void 0),
  e([n], Q.prototype, `nCommentCount`, void 0),
  e([n], Q.prototype, `nVotesUp`, void 0),
  e([n], Q.prototype, `nVotesDown`, void 0),
  e([n], Q.prototype, `bOldAnnouncement`, void 0),
  e([n], Q.prototype, `announcementClanSteamID`, void 0),
  e([n], Q.prototype, `loadedAllLanguages`, void 0),
  e([n], Q.prototype, `bLoaded`, void 0),
  e([n], Q.prototype, `deleteInProgress`, void 0),
  e([n], Q.prototype, `vecTags`, void 0),
  e([n], Q.prototype, `last_update_steamid`, void 0),
  e([n], Q.prototype, `rtime32_last_modified`, void 0),
  e([n], Q.prototype, `rtime32_last_solr_search_col_updated`, void 0),
  e([n], Q.prototype, `rtime32_last_local_modification`, void 0),
  e([n], Q.prototype, `rtime32_moderator_reviewed`, void 0),
  e([n], Q.prototype, `video_preview_type`, void 0),
  e([n], Q.prototype, `video_preview_id`, void 0),
  e([n], Q.prototype, `m_overrideCurrentDay`, void 0));
var nd = `JuZBiq95wYE-`;
function rd(e) {
  return (
    (e.gid == null || e.gid == null || e.gid == `0`) &&
    !!e.announcement_body &&
    e.announcement_body.gid != `0`
  );
}
function id(e) {
  return rd(e) ? qu + e.announcement_body?.gid : e.gid;
}
function ad(e, t) {
  let n = new Q();
  if (
    ((n.clanSteamID = e),
    te(
      n.clanSteamID && n.clanSteamID.BIsValid(),
      `Invalid Clan SteamID: ` +
        n.clanSteamID.ConvertTo64BitString() +
        ` ` +
        A.EUNIVERSE,
    ),
    (n.GID = id(t)),
    (n.bOldAnnouncement = rd(t)),
    (n.appid = t.appid ?? 0),
    (n.createTime = t.rtime_created),
    (n.startTime = t.rtime32_start_time),
    (n.endTime = t.rtime32_end_time),
    (n.visibilityStartTime = t.rtime32_visibility_start),
    (n.visibilityEndTime = t.rtime32_visibility_end),
    (n.loadedAllLanguages = !1),
    (n.type = t.event_type ?? 1),
    (n.nVotesUp = t.votes_up ?? 0),
    (n.nVotesDown = t.votes_down ?? 0),
    (n.comment_type = t.comment_type),
    (n.gidfeature = t.gidfeature),
    (n.gidfeature2 = t.gidfeature2),
    (n.featured_app_tagid = t.featured_app_tagid),
    (n.vecTags = []),
    (n.creator_steamid = t.creator_steamid),
    (n.last_update_steamid = t.last_update_steamid),
    (n.rtime32_last_modified = t.rtime32_last_modified),
    (n.rtime32_moderator_reviewed = t.rtime_mod_reviewed),
    (n.video_preview_type = t.video_preview_type),
    (n.video_preview_id = t.video_preview_id),
    (n.has_live_stream = t.has_live_stream),
    (n.live_stream_viewer_count = t.live_stream_viewer_count),
    (n.m_nBuildID = t.build_id),
    (n.m_strBuildBranch = t.build_branch),
    t.announcement_body)
  ) {
    let e = t.announcement_body;
    ((n.AnnouncementGID = e.gid),
      n.name.set(e.language, e.headline),
      n.description.set(e.language, e.body),
      n.timestamp_loc_updated.clear(),
      (n.forumTopicGID = e.forum_topic_id),
      (n.nCommentCount = e.commentcount),
      (n.postTime = e.posttime),
      n.bOldAnnouncement && !e.hidden && (n.startTime = e.posttime),
      (n.announcementClanSteamID = new N(e.clanid)),
      e.tags && e.tags.length > 0 && e.tags.forEach((e) => n.vecTags.push(e)),
      !n.rtime32_last_solr_search_col_updated &&
        n.rtime32_last_modified &&
        ((n.rtime32_last_solr_search_col_updated = n.rtime32_last_modified),
        (n.rtime32_last_modified = e.updatetime)));
  } else
    ((n.AnnouncementGID = `0`),
      (n.forumTopicGID = t.forum_topic_id),
      n.name.clear(),
      n.description.clear(),
      n.timestamp_loc_updated.clear(),
      (n.postTime = t.rtime32_start_time),
      (n.nCommentCount = t.comment_count ?? 0),
      n.name.set(0, t.event_name ?? ``),
      n.description.set(0, t.event_notes ?? ``));
  t.broadcaster_accountid && (n.broadcaster = new N(t.broadcaster_accountid));
  let r = Ku;
  try {
    n.jsondata = { ...r, ...(t.jsondata ? JSON.parse(t.jsondata) : void 0) };
  } catch (e) {
    let t = un(e);
    throw (
      console.error(
        `PartnerEventStore::InsertEventModelFromClanEventData: failed to parse embedded json model` +
          t.strErrorMsg,
        t,
      ),
      e
    );
  }
  if (
    ((n.jsondata.localized_capsule_image = M(
      n.jsondata.localized_capsule_image || [],
      32,
      null,
    )),
    (n.jsondata.localized_title_image = M(
      n.jsondata.localized_title_image || [],
      32,
      null,
    )),
    (n.jsondata.localized_subtitle = M(
      n.jsondata.localized_subtitle || [],
      32,
      null,
    )),
    (n.jsondata.localized_summary = M(
      n.jsondata.localized_summary || [],
      32,
      null,
    )),
    (n.jsondata.localized_broadcast_title = M(
      n.jsondata.localized_broadcast_title || [],
      32,
      null,
    )),
    (n.jsondata.localized_broadcast_left_image = M(
      n.jsondata.localized_broadcast_left_image || [],
      32,
      null,
    )),
    (n.jsondata.localized_broadcast_right_image = M(
      n.jsondata.localized_broadcast_right_image || [],
      32,
      null,
    )),
    (n.jsondata.localized_sale_header = M(
      n.jsondata.localized_sale_header || [],
      32,
      null,
    )),
    (n.jsondata.localized_sale_overlay = M(
      n.jsondata.localized_sale_overlay || [],
      32,
      null,
    )),
    (n.jsondata.localized_sale_product_banner = M(
      n.jsondata.localized_sale_product_banner || [],
      32,
      null,
    )),
    (n.jsondata.localized_sale_product_mobile_banner = M(
      n.jsondata.localized_sale_product_mobile_banner || [],
      32,
      null,
    )),
    (n.jsondata.localized_sale_logo = M(
      n.jsondata.localized_sale_logo || [],
      32,
      null,
    )),
    n.jsondata.sale_num_headers !== void 0 &&
      n.jsondata.localized_per_day_sales_header)
  )
    for (let e = 0; e < n.jsondata.sale_num_headers; ++e)
      n.jsondata.localized_per_day_sales_header[e] = M(
        n.jsondata.localized_per_day_sales_header[e],
        32,
        null,
      );
  return (
    Gu(n.jsondata),
    n.jsondata.email_setting &&
      n.jsondata.email_setting.sections &&
      n.jsondata.email_setting.sections.forEach((e) => {
        (e.localized_headline !== void 0 &&
          e.localized_headline !== null &&
          (e.localized_headline = M(e.localized_headline, 32, null)),
          e.localized_body !== void 0 &&
            e.localized_body !== null &&
            (e.localized_body = M(e.localized_body, 32, null)),
          e.localized_image !== void 0 &&
            e.localized_image !== null &&
            (e.localized_image = M(e.localized_image, 32, null)));
      }),
    n.jsondata.localized_title_image.forEach((e, t) => {
      if (e != null && e.substr(0, 4) == `http`) {
        let r = e.lastIndexOf(`/`),
          i = e.substr(r + 1);
        n.jsondata.localized_title_image[t] = i;
      }
    }),
    (n.bLoaded = !0),
    (n.visibility_state = t.published
      ? t.unlisted
        ? Lu.k_EEventStateUnlisted
        : t.hidden
          ? Lu.k_EEventStateStaged
          : Lu.k_EEventStateVisible
      : Lu.k_EEventStateUnpublished),
    n
  );
}
function od(e) {
  let t = I.GetELanguageFallback(e);
  return e == t ? `${e}` : `${e}_${t}`;
}
function sd(e) {
  return e ? ad(new N(e.clanSteamID64), e.event) : null;
}
async function cd(e, t) {
  let n = new URLSearchParams();
  (e.clanAccountID && n.set(`clan_accountid`, String(e.clanAccountID)),
    e.appid && n.set(`appid`, String(e.appid)),
    e.eventGID && n.set(`event_gid`, e.eventGID),
    e.announcementGID && n.set(`announcement_gid`, e.announcementGID),
    n.set(`lang_list`, od(t)),
    n.set(`last_modified_time`, `0`),
    n.set(`origin`, window.location.origin));
  let r = d.STORE_BASE_URL + `events/ajaxgetpartnerevent?` + n.toString(),
    i = await fetch(r);
  if (!i.ok) throw Error(`${r} answered ${i.status}`);
  let a = await i.json();
  return a.success !== 1 || !a.event?.clan_steamid
    ? null
    : { clanSteamID64: a.event.clan_steamid, event: a.event };
}
function ld(e, t) {
  return [
    `LinkedPartnerEvent`,
    e.clanAccountID,
    e.appid,
    e.eventGID,
    e.announcementGID,
    t,
  ];
}
function ud(e) {
  return (
    !!e &&
    (!!e.clanAccountID || !!e.appid) &&
    (!!e.eventGID || !!e.announcementGID)
  );
}
function dd(e, t) {
  let n = ud(e);
  return {
    queryKey: ld(e ?? {}, t),
    queryFn: () => cd(e ?? {}, t),
    select: sd,
    enabled: n,
    staleTime: 36e5,
    retry: !1,
  };
}
function fd(e) {
  let t = D(d.LANGUAGE);
  return U(dd(e, t));
}
function pd(e) {
  return e?.clan_steamid ? ad(new N(e.clan_steamid), e) : null;
}
var md = 100;
async function hd(e, t) {
  let n = new URLSearchParams();
  (n.set(`event_gids`, [...new Set(e)].sort().join(`,`)),
    n.set(`lang_list`, od(t)),
    n.set(`origin`, location.origin));
  let r =
      d.STORE_BASE_URL + `events/ajaxgetbatchedpartnerevent/?` + n.toString(),
    i = await fetch(r);
  if (i.status === 204) return e.map(() => null);
  if (!i.ok) throw Error(`${r} answered ${i.status}`);
  let a = await i.json(),
    o = new Map((a.events ?? []).map((e) => [e.gid, e]));
  return e.map((e) => o.get(e) ?? null);
}
function gd(e) {
  return Ce(
    [`PublicPartnerEventBrowser`, e],
    () => new Yr.default((t) => hd(t, e), { maxBatchSize: md, cache: !1 }),
  );
}
function _d(e, t) {
  return [`PublicPartnerEvent`, e, t];
}
function vd(e, t, n) {
  return {
    queryKey: _d(e, t),
    queryFn: async () => (n ? n.load(e) : (await hd([e], t))[0]),
    select: pd,
    enabled: !!e,
    staleTime: 6e5,
  };
}
function yd(e) {
  let t = D(d.LANGUAGE),
    n = gd(t);
  return U(vd(e, t, n));
}
var bd = `ewL7epZsubk-`,
  xd = `data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M30.5%2016C30.5%2024.0081%2024.0081%2030.5%2016%2030.5C7.99187%2030.5%201.5%2024.0081%201.5%2016C1.5%207.99187%207.99187%201.5%2016%201.5C24.0081%201.5%2030.5%207.99187%2030.5%2016Z'%20fill='white'/%3e%3cpath%20d='M17.3817%2022.5H14.6183V17.1193L10%209H13.2177L16.0946%2014.4L18.9905%209H22L17.3817%2017.1386V22.5Z'%20fill='%230E141B'/%3e%3c/svg%3e`;
function Sd(e) {
  let { label: t, shown: n, button: r = `Y` } = e;
  return (0, q.jsxs)(`div`, {
    className: (0, Xr.default)(bd, n && `lDd-amB-eCU-`),
    children: [
      r == `X`
        ? (0, q.jsx)(De, { button: `X`, "aria-label": `X` })
        : (0, q.jsx)(`img`, { src: xd, alt: `Y` }),
      (0, q.jsx)(`div`, { children: t }),
    ],
  });
}
function Cd(e, t, n) {
  return Zp(t, e, n)?.strTagName || void 0;
}
function wd(e, t, n, r) {
  let i = n == 1 || n == 3 || n == 4,
    a = () => {
      let t = Sn(e.smart_section_creator_listid);
      return t
        ? i
          ? L(`#Sale_CreatorList_Section_Editor_title`, t)
          : t
        : null;
    };
  if (e.section_type === `items`)
    switch (Uu(e)) {
      case `wishlist`:
        return `#Sale_default_label_OnYourWishlist`;
      case `interactive_recommender`:
        return `#Sale_default_label_RecommendedForYou`;
      case `tag_recommender`:
        return `#Sale_default_label_RecommendedForYou`;
      case `deck_topplayed`:
        return `#Sale_TopPlayedOnDeckSection`;
      case `personalized_carousel`:
        if (i) {
          let { nSectionIndex: n, nNumSections: r } = Xp(e, t);
          return L(`#Sale_PersonalizedCarousel_Section_Editor_title`, n + 1, r);
        }
        let o = Cd(e, t, r);
        if (!o && n == 2) {
          let { nSectionIndex: n, nNumSections: r } = Xp(e, t);
          return L(`#Sale_PersonalizedCarousel_Section_Editor_title`, n + 1, r);
        }
        return o ? L(`#Sale_PersonalizedCarousel_Section_title`, o) : null;
      case `creator_list`:
        return a();
      case `discount_reason`:
        return qp(e);
    }
  else if (e.section_type === `tabs`) return ``;
  else if (e.section_type === `curator`) {
    if (e.curator_clan_id) {
      let t = N.InitFromClanID(e.curator_clan_id, A.EUNIVERSE),
        n = bn.GetCreatorHome(t);
      if (n) return L(`#Sale_CuratorSection_Name`, n.GetName());
    }
    return `#Sale_CuratorSection`;
  } else if (e.section_type === `event_schedule`) return `#Sale_EventSchedule`;
  else if (e.section_type === `curator_recommendation`)
    return `#Sale_CuratorRecommendation_title`;
  else if (e.section_type === `discoveryqueue`) return `#DiscoveryQueue_Title`;
  else if (e.section_type === `sale_events`) return `#Sale_SaleEvent_Section`;
  else if (e.section_type === `calendar`) return `#Sale_SectionType_Calendar`;
  else if (e.section_type === `crosspromotesalepage` && n == 1)
    return `#Sale_CrossPromoSale_DefaultSectionTitle`;
  else if (e.section_type === `creator_list`) return a();
  return null;
}
function Td(e, t, n, r) {
  let i = wd(e, t, n, r);
  return i === null ? null : i && i.startsWith(`#`) ? L(i) : i;
}
function Ed(e, t, n, r, i, a, o, s) {
  if (!e) return ``;
  if (e.section_type === `crosspromotesalepage`) return Up(s, n);
  let c = Td(e, t, i, o),
    l = R.GetWithFallback(e.localized_label, n),
    u =
      c ||
      l ||
      (e.default_label === `#Sale_default_label` ? `` : L(e.default_label)),
    d = e.internal_section_title?.trim();
  if ((d?.length ?? 0) > 0) {
    if (i == 3 || i == 4)
      return u?.trim().length == 0 || a
        ? d
        : (0, q.jsxs)(q.Fragment, {
            children: [
              d,
              ` `,
              (0, q.jsx)(Qe, {
                tooltip: We(
                  `#Sale_Section_InternalTitle_Note`,
                  (0, q.jsx)(`br`, {}),
                  u,
                ),
              }),
            ],
          });
    if (i == 1)
      return u?.trim().length == 0 || a
        ? d
        : (0, q.jsxs)(q.Fragment, {
            children: [
              d,
              ` `,
              (0, q.jsx)(`span`, {
                children: We(`#Sale_Section_InternalTitle_Actual`, u),
              }),
            ],
          });
  }
  let f = R.GetWithFallback(e.localized_label_image, n);
  if (!a && f) {
    let e = Zl.GenerateURLFromHashAndExt(r, f);
    return (0, q.jsx)(`img`, { loading: `lazy`, src: e, alt: u });
  }
  return u;
}
function Dd(e, t, n) {
  if (Bu(e.section_type))
    switch (Uu(e)) {
      case `personalized_carousel`:
        let r = Cd(e, t, n);
        return r ? L(`#Sale_PersonalizedCarousel_Section_subtitle`, r) : null;
      case `creator_list`:
        return Cn(e.smart_section_creator_listid) ?? null;
      case `discount_reason`:
        return Jp(e);
    }
  return null;
}
function Od(e, t, n, r) {
  let i = Dd(e, t, r);
  return i === null
    ? R.GetWithFallback(e.localized_subtitle, n) ||
        (!e.default_subtitle || e.default_subtitle === `#Sale_default_subtitle`
          ? ``
          : L(e.default_subtitle))
    : i && i.startsWith(`#`)
      ? L(i)
      : i;
}
var kd = `dYYkud-Jf3s-`,
  Ad = `zZo1XshRYmQ-`,
  jd = `RfHJSn8AdQE-`,
  Md = `D8GFuSKNhX0-`,
  Nd = `woc2JepJIek-`;
function Pd(e, t) {
  return (
    R.GetWithFallback(e.localized_label, t) ||
    (e.default_label === `#Sale_default_label` ? `` : L(e.default_label))
  );
}
function Fd(e) {
  if (Bu(e.section_type))
    switch (Uu(e)) {
      case `deck_topplayed`:
        return d.STORE_BASE_URL + `charts/steamdecktopplayed`;
    }
  return e.label_link;
}
function Id(e) {
  let t,
    n,
    r = !1;
  return (
    e.label_link_style === `button`
      ? ((t = L(`#Sale_SectionLink_BrowseAll`)), (r = !0))
      : e.label_link_style === `browseall`
        ? ((t = L(`#Sale_SectionLink_BrowseAll`)),
          (n = C(jd, `SaleSectionLabelLinkButton`)))
        : Uu(e) === `deck_topplayed` &&
          ((t = L(`#EventBrowse_MoreEventsBtn`)), (r = !0)),
    { strLinkButtonLabel: t, strLinkButtonClasses: n, bSmallButton: r }
  );
}
At((e) => {
  let {
      section: t,
      event: n,
      language: r,
      nHiddenCapsules: i,
      title: a,
      subtitle: o,
      bShowSeeMoreHint: s,
      bUseGamepadLinkHint: c,
      eGamepadLinkHintButton: l,
      onLinkResolved: u,
      personalizedCarousels: f,
      promotedSale: p,
    } = e,
    m = ae(),
    h = Zd(),
    g = p !== void 0,
    { data: _ } = yd(g ? void 0 : Hp(t)),
    v = (g ? p : _) ?? void 0,
    y = e.link || Fd(t) || xn(v);
  if (
    (G.useEffect(() => {
      u?.(y);
    }, [y, u]),
    t.section_type == `title_image` && t.title_image_selected === `image`)
  )
    return null;
  let b = a || Ed(t, n, r, n.clanSteamID.GetAccountID(), h.eLocation, !1, f, v);
  if (!b) return null;
  let x = o || Od(t, n, r, f),
    S = (0, q.jsxs)(`div`, {
      className: C(Tn, `SaleSectionHeader`),
      style: Ld(t, n, r),
      children: [
        t.test_show_on_valve_ip_only &&
          (0, q.jsx)(`div`, {
            className: `JrlXbYAw30w-`,
            children: `(VO)\xA0`,
          }),
        b,
      ],
    }),
    w = (0, q.jsx)(`div`, {
      className: C(Tn, Dn, `SaleSectionSubtitle`),
      style: Rd(t, n, r),
      children: x,
    }),
    T = null;
  if ((y?.length ?? 0) > 0) {
    let {
      strLinkButtonLabel: e,
      strLinkButtonClasses: n,
      bSmallButton: r,
    } = Id(t);
    (e &&
      (T =
        m && c
          ? (0, q.jsx)(Sd, { label: e, shown: !!s, button: l })
          : r
            ? (0, q.jsx)(`div`, {
                className: C(nd, Md),
                children: (0, q.jsx)(em, {
                  url: y,
                  children: (0, q.jsx)(Ke, { children: e }),
                }),
              })
            : (0, q.jsx)(em, { url: y, className: n, children: e })),
      (S = (0, q.jsx)(em, { url: y, bFocusable: !T, children: S })));
  }
  return (0, q.jsxs)(`div`, {
    className: C(kd, `SaleSectionLabelCtn`),
    children: [
      (0, q.jsxs)(`div`, { className: Nd, children: [S, !!x && w] }),
      (0, q.jsxs)(`div`, {
        className: Ad,
        children: [
          !!i &&
            (0, q.jsx)(Ge, {
              className: `pL8IDIWBDg8-`,
              toolTipContent: L(`#Sale_HiddenItem_Tooltip`),
              children: (0, q.jsx)(`a`, {
                href: d.STORE_BASE_URL + `account/preferences`,
                children: We(
                  i == 1
                    ? `#Sale_HiddenItem_Single_Short`
                    : `#Sale_HiddenItems_Short`,
                  i,
                ),
              }),
            }),
          T,
        ],
      }),
    ],
  });
});
function Ld(e, t, n) {
  return {
    fontFamily: t.jsondata.sale_font ? zd(t.jsondata.sale_font, n) : void 0,
    fontWeight: t.jsondata.sale_font_weight,
    fontSize: `${t.jsondata.sale_section_font_size}px`,
    textTransform: t.jsondata.sale_section_disable_capitalize
      ? `initial`
      : void 0,
    color: e.label_color,
  };
}
function Rd(e, t, n) {
  return {
    fontFamily: t.jsondata.sale_font ? zd(t.jsondata.sale_font, n) : void 0,
    fontWeight: 300,
    fontSize: `${t.jsondata.sale_section_font_size && t.jsondata.sale_section_font_size - 3}px`,
    letterSpacing: 0,
    lineHeight: `${t.jsondata.sale_section_font_size}px`,
    textTransform: t.jsondata.sale_section_disable_capitalize
      ? `initial`
      : void 0,
    color: e.label_color,
    opacity: `50%`,
  };
}
function zd(e, t) {
  return (
    (e ||= ``),
    t === 12
      ? e.replace(`Jolly Lodger`, `New Rocker`)
      : t === 23 || t === 19 || t === 24 || t === 18 || t === 8 || t === 26
        ? e.replace(`Sigmar One`, `Play`)
        : t === 6
          ? e.replace(`Sigmar One`, `Noto Serif SC`)
          : t === 7
            ? e.replace(`Sigmar One`, `Noto Serif TC`)
            : t === 10
              ? e.replace(`Sigmar One`, `M PLUS Rounded 1c`)
              : t === 4
                ? e.replace(`Sigmar One`, `Black Han Sans`)
                : t === 9
                  ? e.replace(`Sigmar One`, `Prompt`)
                  : e
  );
}
function Bd(e) {
  let { closeModal: t, strDescOverride: n } = e;
  return (0, q.jsx)(Ze, {
    strTitle: yn.Localize(`#LoginRedirect_Dialog_Title`),
    strDescription: n || yn.Localize(`#LoginRedirect_Dialog_Description`),
    onCancel: t,
    strOKButtonText: P.Localize(`#Button_OK`),
    onOK: () => {
      (Ds(), t());
    },
  });
}
function Vd(e) {
  let [t, n, r] = ce();
  return {
    elDialogElement: (0, q.jsx)(an, {
      active: t,
      children: (0, q.jsx)(Bd, { closeModal: r, strDescOverride: e }),
    }),
    fnShowLogonDialog: n,
  };
}
var Hd = class e extends K.Message {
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
      return `CStorePreferences_GetIgnoreList_Request`;
    }
  },
  Ud = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.ignore_list || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { ignore_list: { n: 1, c: Wd, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStorePreferences_GetIgnoreList_Response`;
    }
  },
  Wd = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            packageid: { n: 2, br: k.readUint32, bw: g.writeUint32 },
            reason: { n: 3, br: k.readEnum, bw: g.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStorePreferences_GetIgnoreList_Response_IgnoreListEntry`;
    }
  },
  Gd;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`StorePreferences.GetIgnoreList#1`, v(Hd, t, n), Ud, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetIgnoreList = t;
})((Gd ||= {}));
var Kd = y(cn()),
  qd = class e {
    m_queryClient = zt;
    m_boxCacheVersion = n.box(0);
    m_bInitialized = !1;
    m_boxAjaxInFlight = n.box(!1);
    LazyInit() {
      this.m_bInitialized ||
        ((this.m_bInitialized = !0),
        this.m_queryClient.getQueryCache().subscribe((e) => {
          (e?.type == `added` ||
            e?.type == `updated` ||
            e?.type == `removed`) &&
            gr(e.query?.queryKey) &&
            r(() =>
              this.m_boxCacheVersion.set(this.m_boxCacheVersion.get() + 1),
            );
        }));
    }
    ReadData() {
      return (
        this.LazyInit(), this.m_boxCacheVersion.get(), xr(this.m_queryClient)
      );
    }
    BIsLoaded() {
      return this.ReadData().bLoaded;
    }
    GetWishlistGamesInUserOrder() {
      return this.ReadData().rgWishlistInOrder;
    }
    GetRecommendedGamesInIRPriorityOrder() {
      return this.ReadData().rgRecommendedAppsInOrder;
    }
    GetFollowedCuratorCount() {
      return this.ReadData().setCuratorsFollowed.size;
    }
    GetFollowedCuratorsAccountID() {
      return this.ReadData().rgCuratorsFollowed;
    }
    BIsFollowingCurator(e) {
      return this.ReadData().setCuratorsFollowed.has(Jd(e));
    }
    BIsIgnoringCurator(e) {
      return this.ReadData().setCuratorsIgnored.has(Jd(e));
    }
    get ExcludedContentDescriptor() {
      return this.ReadData().rgExcludedContentDescriptors;
    }
    BExcludeTagIDs(e) {
      let t = this.ReadData().setExcludedTagIDs;
      return e.some((e) => t.has(e));
    }
    GetExcludedTagsSortedByID() {
      return this.ReadData().rgExcludedTagIDsSorted;
    }
    BExcludesContentDescriptor(e) {
      let t = this.ReadData().setExcludedContentDescriptors;
      return e.some((e) => t.has(e));
    }
    BIncludesContentDescriptor(e) {
      return !this.ReadData().setExcludedContentDescriptors.has(e);
    }
    BIsGameWishlisted(e) {
      return this.ReadData().setWishlist.has(Number(e));
    }
    BIsGameRecommended(e) {
      return this.ReadData().setRecommendedApps.has(Number(e));
    }
    BIsGameIgnored(e) {
      return !!e && this.ReadData().mapIgnoredApps.has(Number(e));
    }
    BIsPackageIgnored(e) {
      return !!e && this.ReadData().mapIgnoredPackages.has(Number(e));
    }
    BIsGameOwned(e) {
      return !!e && this.ReadData().setOwnedApps.has(Number(e));
    }
    BIsStoreItemOwned(e) {
      switch (e.GetStoreItemType()) {
        case 0:
          if (this.BIsGameOwned(e.GetAppID())) return !0;
          break;
        case 1:
        case 2:
          if (e.GetIncludedAppIDs().every((e) => this.BIsGameOwned(e)))
            return !0;
      }
      return !1;
    }
    BOwnsApp(e) {
      return !!e && this.ReadData().setOwnedApps.has(Number(e));
    }
    BOwnsPackage(e) {
      return this.ReadData().setOwnedPackages.has(Number(e));
    }
    BHasUsedHardware(e) {
      return this.ReadData().setHardwareUsed.has(e);
    }
    BShowFilteredUserReviewScores() {
      return this.ReadData().bShowFilteredUserReviewScores;
    }
    BAppImpressionsAllowed() {
      return this.ReadData().bAllowAppImpressions;
    }
    GetPrimaryLanguage() {
      return this.ReadData().ePrimaryLanguage;
    }
    GetSecondaryLanguages() {
      return this.ReadData().setSecondaryLanguages;
    }
    BIsAnyLanguageEnabled(e) {
      let { ePrimaryLanguage: t, setSecondaryLanguages: n } = this.ReadData();
      return (
        t == null || t <= -1 || 32 <= t || e.some((e) => t === e || n.has(e))
      );
    }
    GetRecommendedTags() {
      return this.ReadData().rgRecommendedTags;
    }
    BIsAjaxInFlight() {
      return this.m_boxAjaxInFlight.get();
    }
    BIsAppRecommendedBySomeCurator(e) {
      return this.ReadData().mapRecommendingCuratorsForApp.has(Number(e));
    }
    GetRecommendingCuratorsForApp(e) {
      return this.ReadData().mapRecommendingCuratorsForApp.get(Number(e));
    }
    BHasPlatformPreferenceSet() {
      let e = this.ReadData().setPreferredPlatforms.size;
      return e > 0 && e < 3;
    }
    BIsPreferredPlatform(e) {
      return this.ReadData().setPreferredPlatforms.has(e);
    }
    async HintLoad() {
      return (this.LazyInit(), await Cr(this.m_queryClient), this);
    }
    async UpdateFollowOrIgnoreCurator(e, t, n) {
      this.LazyInit();
      let r =
          A.STORE_BASE_URL + `curators/` + (t ? `ajaxfollow/` : `ajaxignore/`),
        i = e.GetAccountID(),
        a = new FormData();
      (a.append(`clanid`, `` + i),
        a.append(`sessionid`, p()),
        a.append(t ? `follow` : `ignore`, n ? `1` : `0`));
      let o = await Kd.default.post(r, a, { withCredentials: !0 });
      return (
        o &&
          o.status == 200 &&
          (this.InvalidateCache(),
          wr(this.m_queryClient, (e) => {
            let r = new Set(t ? e.setCuratorsFollowed : e.setCuratorsIgnored);
            return (
              n ? r.add(i) : r.delete(i),
              t
                ? { setCuratorsFollowed: r, rgCuratorsFollowed: Array.from(r) }
                : { setCuratorsIgnored: r }
            );
          })),
        o.data
      );
    }
    async UpdateAppIgnore(e, t, n, i = 0) {
      this.LazyInit();
      let a = A.STORE_BASE_URL + `recommended/ignorerecommendation`,
        o = new FormData();
      (o.append(`sessionid`, p()),
        o.append(`appid`, `` + e),
        o.append(`remove`, t ? `0` : `1`),
        o.append(`snr`, n),
        o.append(`ignore_reason`, `` + i));
      try {
        r(() => this.m_boxAjaxInFlight.set(!0));
        let n = await Kd.default.post(a, o, { withCredentials: !0 });
        return (
          n &&
            n.status == 200 &&
            (this.InvalidateCache(),
            wr(this.m_queryClient, (n) => {
              let r = new Map(n.mapIgnoredApps);
              return (
                t ? r.set(Number(e), i) : r.delete(Number(e)),
                { mapIgnoredApps: r }
              );
            })),
          n.data
        );
      } catch (e) {
        let t = un(e);
        console.error(`UpdateAppIgnore`, t.strErrorMsg, t);
      } finally {
        r(() => this.m_boxAjaxInFlight.set(!1));
      }
      return { success: 2 };
    }
    async AddToCart(e, t, n, r, i, a, o) {
      if (
        window.g_bUseNewCartAPI !== void 0 &&
        window.g_bUseNewCartAPI &&
        typeof window.AddItemToCart == `function`
      ) {
        let e;
        return (i && (e = kt.ParseSNR(i)), window.AddItemToCart(t, a, e), !0);
      }
      let s = new FormData();
      (s.append(`action`, `add_to_cart`),
        a ? s.append(`bundleid`, a.toString()) : s.append(`subid`, `` + t),
        i && s.append(`snr`, i),
        s.append(`sessionid`, p()),
        s.append(`quantity`, `1`));
      let c = he(e);
      e.preventDefault();
      try {
        (await Kd.default.post(n, s, { withCredentials: !0 }),
          this.InvalidateCache(),
          o?.fnSetURL ? o.fnSetURL(r) : (c.location.href = r));
      } catch (e) {
        return (console.log(`HandleOnAddToCart`, e), !1);
      }
      return !0;
    }
    InvalidateCache() {
      Vn();
    }
    static s_globalSingletonStore;
    static Get() {
      return ((e.s_globalSingletonStore ||= new e()), e.s_globalSingletonStore);
    }
    static BConfirmedAdultContentAgeGate() {
      return dr();
    }
    constructor() {}
  };
function Jd(e) {
  return typeof e == `object` && `GetAccountID` in e
    ? e.GetAccountID()
    : Number(e);
}
function Yd() {
  let { isPending: e } = br();
  return [e, qd.Get()];
}
var Xd = G.createContext({ eLocation: 0 });
function Zd() {
  return G.useContext(Xd);
}
function Qd() {
  return Zd().eLocation == 2;
}
function $d() {
  let e = Zd();
  return e.eLocation == 2 || e.eLocation == 1;
}
async function ef(e, t) {
  let n = Bn(A.STORE_BASE_URL, t, S.country_code);
  return (await (await fetch(n)).json()).rgFollowedApps || [];
}
function tf() {
  let e = V(),
    t = S.accountid;
  return U(nf(e, t));
}
function nf(e, t) {
  return {
    queryKey: of(t),
    queryFn: async () => {
      if (!t) return new Set();
      let n = await ef(e, t);
      return new Set(n);
    },
    staleTime: 6e5,
  };
}
function rf(e) {
  let { data: t } = tf();
  return t === void 0 || e == null ? void 0 : t.has(e);
}
function af() {
  let e = H(),
    t = S.accountid;
  return (n, r) => {
    e.setQueryData(of(t), (e) => {
      if (!e) return;
      let t = new Set(e);
      if (r) for (let e of r) t.delete(e);
      if (n) for (let e of n) t.add(e);
      return t;
    });
  };
}
function of(e) {
  return [`AccountFollowApps`, e ?? 0];
}
function sf(e, t, n) {
  let r = af(),
    i = S.accountid;
  return Bt({
    mutationKey: [`useUpdateAppFollow`, e, i, t],
    mutationFn: async () => {
      if (e == null) return;
      let r = A.STORE_BASE_URL + `explore/followgame`,
        i = new FormData();
      (i.append(`appid`, `` + e),
        i.append(`sessionid`, p()),
        t || i.append(`unfollow`, `1`),
        n && i.append(`snr`, n));
      let a = await fetch(r, {
        method: `POST`,
        body: i,
        credentials: `include`,
      });
      if (!a.ok)
        throw Error(
          `Follow App ${t ? `add` : `remove`} of appid ${e} failed (${a.status})`,
        );
    },
    onMutate: () => {
      e != null && r(t ? [e] : void 0, t ? void 0 : [e]);
    },
    onError: () => {
      e != null && r(t ? void 0 : [e], t ? [e] : void 0);
    },
    onSuccess: () => {
      Vn();
    },
  });
}
var cf = `VULTMp1PCTw-`,
  lf = `_2vLXBykr6zc-`;
async function uf(e, t) {
  let n = Bn(A.STORE_BASE_URL, t, S.country_code),
    r = await (await fetch(n)).json();
  return Object.keys(r.rgIgnoredApps).map(Number) || [];
}
function df() {
  let e = V(),
    t = S.accountid;
  return U(ff(e, t));
}
function ff(e, t) {
  return {
    queryKey: hf(t),
    queryFn: async () => {
      if (!t) return new Set();
      let n = await uf(e, t);
      return new Set(n);
    },
    staleTime: 6e5,
  };
}
function pf(e) {
  let { data: t } = df();
  return t === void 0 || e == null ? void 0 : t.has(e);
}
function mf() {
  let e = H(),
    t = S.accountid;
  return (n, r) => {
    e.setQueryData(hf(t), (e) => {
      if (!e) return;
      let t = new Set(e);
      if (r) for (let e of r) t.delete(e);
      if (n) for (let e of n) t.add(e);
      return t;
    });
  };
}
function hf(e) {
  return [`AccountIgnoreApps`, e ?? 0];
}
function gf(e, t, n, r = 0) {
  let i = mf(),
    a = S.accountid;
  return Bt({
    mutationKey: [`useUpdateAppIgnore`, e, a, t],
    mutationFn: async () => {
      if (e == null) return;
      let i = A.STORE_BASE_URL + `recommended/ignorerecommendation`,
        a = new FormData();
      (a.append(`appid`, `` + e),
        a.append(`sessionid`, p()),
        a.append(`remove`, t ? `0` : `1`),
        n && a.append(`snr`, n),
        a.append(`ignore_reason`, `` + r));
      let o = await fetch(i, {
        method: `POST`,
        body: a,
        credentials: `include`,
      });
      if (!o.ok)
        throw Error(
          `Ignore App ${t ? `add` : `remove`} of appid ${e} failed (${o.status})`,
        );
    },
    onMutate: () => {
      e != null && i(t ? [e] : void 0, t ? void 0 : [e]);
    },
    onError: () => {
      e != null && i(t ? void 0 : [e], t ? [e] : void 0);
    },
    onSuccess: () => {
      Vn();
    },
  });
}
function _f(e) {
  let { id: t, snr: n, classOverride: r } = e,
    [i, a] = (0, G.useState)(!1),
    o = ln(`GameHoverIgnoreButton`),
    { elDialogElement: s, fnShowLogonDialog: c } = Vd(),
    l = t && `appid` in t ? t.appid : void 0,
    { mutateAsync: u } = gf(l, !pf(l), n),
    d = t && `appid` in t && qd.Get().BIsGameIgnored(t.appid);
  return (0, q.jsxs)(Le, {
    className: C(cf, r),
    onClick: async (e) => {
      (e.preventDefault(),
        e.stopPropagation(),
        S.logged_in
          ? t && `appid` in t && (a(!0), await u(), o.token.reason || a(!1))
          : c());
    },
    children: [
      (0, q.jsx)(Ie, {}),
      (0, q.jsx)(`div`, {
        className: C(lf, i && `vyz9N2LpdMs-`),
        children: L(d ? `#Sale_RemoveFromIgnored` : `#Sale_Ignore`),
      }),
      s,
    ],
  });
}
async function vf(e, t) {
  let n = Bn(A.STORE_BASE_URL, t, S.country_code),
    r = await (await fetch(n)).json(),
    i = new Set();
  (r.rgCreatorsIgnored?.forEach((e) => i.add(e)),
    r.rgCreatorsFollowed?.forEach((e) => i.add(e)));
  let a = new Set();
  return (
    r.rgCreatorsIgnored?.forEach((e) => a.add(e)),
    [
      ...(r.rgCuratorsIgnored ?? []),
      ...(r.rgCurators
        ? Object.values(r.rgCurators ?? {}).map((e) => e.clanid)
        : []),
    ].map((e) => {
      let t = a.has(e);
      return { clanid: e, ignored: t, followed: !t, is_creator: i.has(e) };
    })
  );
}
function yf() {
  let e = V(),
    t = O.accountid;
  return U(bf(e, t));
}
function bf(e, t) {
  return {
    queryKey: Tf(t),
    queryFn: async () => {
      let n = new Map();
      if (t)
        try {
          (await vf(e, t)).forEach((e) => n.set(e.clanid, e));
        } catch (e) {
          console.error(`GetCuratorAffinityQuery`, e);
        }
      return n;
    },
    enabled: !!t,
  };
}
function xf(e) {
  let { data: t } = yf();
  return t === void 0 || e == null ? void 0 : !!t.get(e)?.followed;
}
function Sf(e) {
  let { data: t } = yf();
  return t === void 0 || e == null ? void 0 : !!t.get(e)?.ignored;
}
function Cf() {
  return d.EREALM != _.k_ESteamRealmChina;
}
function wf() {
  let e = H(),
    t = O.accountid;
  return (n, r, i, a) => {
    e.setQueryData(Tf(t), (e) => {
      if (!e) return;
      let t = new Map(e);
      return (
        n?.forEach((e) => {
          t.has(e.clanAccountID)
            ? (t.get(e.clanAccountID).followed = !0)
            : t.set(e.clanAccountID, {
                clanid: e.clanAccountID,
                followed: !0,
                ignored: !1,
                is_creator: !1,
              });
        }),
        r?.forEach((e) => {
          t.has(e.clanAccountID)
            ? (t.get(e.clanAccountID).ignored = !0)
            : t.set(e.clanAccountID, {
                clanid: e.clanAccountID,
                followed: !1,
                ignored: !0,
                is_creator: !1,
              });
        }),
        i?.forEach((e) => t.delete(e.clanAccountID)),
        a?.forEach((e) => {
          let n = t.get(e.clanAccountID);
          n && (n.is_creator = !0);
        }),
        t
      );
    });
  };
}
function Tf(e) {
  return [`CuratorAffinityQueryKey`, e ?? 0];
}
var $ = (function (e) {
  return (
    (e[(e.k_ECuratorFollow = 1)] = `k_ECuratorFollow`),
    (e[(e.k_ECuratorUnfollow = 2)] = `k_ECuratorUnfollow`),
    (e[(e.k_ECuratorIgnore = 3)] = `k_ECuratorIgnore`),
    (e[(e.k_ECuratorUnignore = 4)] = `k_ECuratorUnignore`),
    e
  );
})({});
function Ef(e, t) {
  let n = wf(),
    r = S.accountid;
  return Bt({
    mutationKey: [`useUpdateCuratorAffinity`, e, r, t],
    mutationFn: async () => {
      if (e == null) return !1;
      let n = t == $.k_ECuratorFollow || t == $.k_ECuratorUnfollow,
        r = t == $.k_ECuratorFollow || t == $.k_ECuratorIgnore,
        i = `${A.STORE_BASE_URL}curators/${n ? `ajaxfollow/` : `ajaxignore/`}`,
        a = new FormData();
      (a.append(`clanid`, `` + e),
        a.append(`sessionid`, p()),
        a.append(n ? `follow` : `ignore`, r ? `1` : `0`));
      let o = await fetch(i, {
          method: `POST`,
          body: a,
          credentials: `include`,
        }),
        s = await o.json();
      if (!o.ok)
        throw Error(
          `Curator Affinity: ${n ? `Follow` : `Ignore`} Currator ${r ? `add` : `remove`} failed (${o.status} / ${s.msg})`,
        );
      return s.is_creator;
    },
    onMutate: () => {
      if (e != null) {
        let r = t == $.k_ECuratorUnfollow || t == $.k_ECuratorUnignore;
        n(
          t == $.k_ECuratorFollow ? [{ clanAccountID: e }] : void 0,
          t == $.k_ECuratorIgnore ? [{ clanAccountID: e }] : void 0,
          r ? [{ clanAccountID: e }] : void 0,
        );
      }
    },
    onError: (r) => {
      if (e != null) {
        let i = t == $.k_ECuratorFollow || t == $.k_ECuratorIgnore;
        n(
          t == $.k_ECuratorUnfollow ? [{ clanAccountID: e }] : void 0,
          t == $.k_ECuratorUnignore ? [{ clanAccountID: e }] : void 0,
          i ? [{ clanAccountID: e }] : void 0,
          r ? [{ clanAccountID: e, is_creator: !0 }] : void 0,
        );
      }
    },
    onSuccess: (t) => {
      (t &&
        e &&
        n(void 0, void 0, void 0, [{ clanAccountID: e, is_creator: !0 }]),
        Vn());
    },
  });
}
var Df = `QOSk1wMadGg-`,
  Of = `DH1jwyMHeXo-`,
  kf = `J5g1CfUd95U-`,
  Af = `_3IPvWkyhZzM-`,
  jf = `jB1S5EvgUjI-`,
  Mf = `iWO-8zu8RAA-`,
  Nf = `MTgAGoNV5vg-`,
  Pf = `LEvP9jHHfL8-`,
  Ff = `K9ZawxnkJcI-`,
  If = `OlPIY4AN-5s-`,
  Lf = `_7UT3Pb65ni0-`,
  Rf = `sT74IdnPxY8-`,
  zf = `ZTz7p5tpqNU-`,
  Bf = `ct7kvDppls0-`,
  Vf = `SG9Xn5tF5a0-`,
  Hf = `clYVRh6K2Ig-`,
  Uf = `k6MwDwdCJTU-`,
  Wf = `mnFUxHcas-0-`,
  Gf = `_6lWvo8crYSU-`,
  Kf = `r3PgsXSGPho-`,
  qf = `EWCiFLRR-T8-`,
  Jf = `oXDp-N2XFF4-`,
  Yf = `GEroszngeLM-`,
  Xf = (e) => {
    let t = d.HELP_BASE_URL + `wizard/HelpWithLimitedAccount`;
    return (0, q.jsx)(Ze, {
      strTitle: L(`#Informational_Message`),
      onCancel: e.closeModal,
      onOK: e.closeModal,
      bAlertDialog: !0,
      children: (0, q.jsx)(`div`, {
        children: We(
          e.strTokenOverride || `#User_LimitedAccount`,
          (0, q.jsx)(`a`, {
            href: t,
            target: d.IN_CLIENT ? void 0 : `_blank`,
            rel: `noopener noreferrer`,
            children: L(`#User_LimitedAccount_UrlInfo`),
          }),
        ),
      }),
    });
  },
  Zf = (e) => {
    let {
        className: t,
        bIgnored: n,
        bApplyingFollowing: r,
        bFollowing: i,
        onFollowClick: a,
        followType: o,
      } = e,
      { elDialogElement: s, fnShowLogonDialog: c } = Vd();
    if (!Cf()) return null;
    let l = null;
    switch (o) {
      case `app`:
        l = L(`#text_store_follow_desc`);
        break;
      case `creatorhome`:
        l = L(`#CreatorHome_Follow_tooltip`);
        break;
      case `steamcurator`:
        l = L(`#steam_curator_follow_ttip`);
        break;
      case `group`:
        l = L(`#steam_group_follow_ttip`);
    }
    return l
      ? (0, q.jsxs)(q.Fragment, {
          children: [
            (0, q.jsx)(Ye, {
              toolTipContent: !n && !i ? l : void 0,
              children: (0, q.jsxs)(_e, {
                className: C(En, Kf, `FollowButton`, t, i ? `Followed` : ``),
                onClick: () => {
                  O.logged_in ? a() : c();
                },
                children: [
                  r && (0, q.jsx)(kn, { size: 15 }),
                  !r && (i || n) && (0, q.jsx)(Xe, {}),
                  (0, q.jsx)(`div`, {
                    className: C(qf, `FollowBtnText`),
                    children:
                      !r &&
                      L(
                        i
                          ? `#Button_Followed`
                          : n
                            ? `#Button_Ignored`
                            : `#Button_Follow`,
                      ),
                  }),
                ],
              }),
            }),
            s,
          ],
        })
      : (console.error(`CommonFollowButton unexpected type`, o), null);
  };
function Qf(e) {
  let {
      followType: t,
      fnSuccessCallback: n,
      clanAccountID: r,
      className: i,
    } = e,
    [a, o] = G.useState(!1),
    { data: s } = El(t ? void 0 : r),
    c = xf(r),
    l = Sf(r),
    { mutateAsync: u } = Ef(r, c ? $.k_ECuratorUnfollow : $.k_ECuratorFollow),
    [d, f, p] = ce(),
    m = G.useCallback(async () => {
      c != null && (o(!0), await u(), o(!1), n?.(c));
    }, [c, n, u]);
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsx)(Zf, {
        className: i,
        bIgnored: !!l,
        bFollowing: !!c,
        bApplyingFollowing: a,
        onFollowClick: () => {
          O.is_limited ? f() : m();
        },
        followType: t ?? (s?.is_creator_home ? `creatorhome` : `steamcurator`),
      }),
      (0, q.jsx)(an, {
        active: d,
        children: (0, q.jsx)(Xf, { closeModal: p }),
      }),
    ],
  });
}
function $f(e) {
  let { appid: t, className: n } = e,
    [r, i] = G.useState(!1),
    a = rf(t),
    o = pf(t),
    s = Ot(),
    c = kt.GetSNRLinkParam(s),
    { mutateAsync: l } = sf(t, !a, c),
    u = G.useCallback(async () => {
      (i(!0), await l(), i(!1));
    }, [l]);
  return (0, q.jsx)(Zf, {
    className: n,
    bIgnored: !!o,
    bFollowing: !!a,
    bApplyingFollowing: r,
    onFollowClick: u,
    followType: `app`,
  });
}
function ep(e) {
  let {
      nCreatorAccountID: t,
      classOverride: n,
      styleOverride: r,
      followType: i,
    } = e,
    { data: a } = El(t),
    { data: o } = Bl(t);
  if (!a || !o) return null;
  let s = a.avatar_medium_url || a.avatar_full_url;
  return (
    (s ||= On(void 0, `medium`, `web`)),
    (0, q.jsxs)(`div`, {
      className: C(Lo, n),
      style: r,
      children: [
        (0, q.jsx)(`a`, {
          href: Ul(o, `developer`),
          children: (0, q.jsx)(`img`, { src: s, alt: a.group_name }),
        }),
        (0, q.jsx)(Qf, { clanAccountID: t, followType: i }),
      ],
    })
  );
}
var tp = new URL(
    `../../../images/applications/appmgmt/defaultappheader.png?v=valveisgoodatcaching`,
    import.meta.url,
  ).href,
  np = 5500,
  rp = 2e3,
  ip = 10;
function ap(e, t) {
  return e && t && t.main_capsule
    ? {
        stringifyID: `maincap_${e.id}_${e.item_type}`,
        rctImage: (0, q.jsx)(
          `img`,
          {
            className: po,
            loading: `lazy`,
            src: Rr(t, `main_capsule`),
            alt: e.name,
          },
          `fallback`,
        ),
        nDurationMs: rp,
      }
    : null;
}
function op(e, t) {
  return {
    stringifyID: `vid_${ot(e)}`,
    rctImage: (0, q.jsx)(Ma, { id: e, active: !0 }),
    nDurationMs: np,
  };
}
function sp(e) {
  let t = Qt(e);
  return Zt(e) ? void 0 : t;
}
function cp(e, t, n, r) {
  return n.slice(0, r).map((n, r) => {
    let i = zr(n, `1920x1080`);
    return {
      stringifyID: `screen${r}_${ot(e)}`,
      rctImage: (0, q.jsx)(
        `img`,
        {
          className: po,
          loading: `lazy`,
          src: i,
          alt: `${t}'s screenshot ${r + 1}`,
        },
        i,
      ),
      nDurationMs: rp,
    };
  });
}
function lp(e, t, n, r, i) {
  let a = [];
  if (
    (i && a.push(op(e, i)),
    r && r.length > 0 && a.push(...cp(e, t.name, r, ip)),
    a.length == 0 && n && n.main_capsule)
  ) {
    let e = ap(t, n);
    e && a.push(e);
  }
  return (e && a.length, a);
}
function up(e, t, n, r, i, a) {
  let o = [];
  (a && o.push(op(t, a)), r && r.length > 0 && o.push(...cp(e, n.name, r, ip)));
  let s = ip - (r?.length || 0);
  return (
    s > 0 && i && i.length > 0 && o.push(...cp(e, n.name, i, s)),
    e && o.length,
    o
  );
}
function dp(e) {
  return (0, q.jsx)(`img`, {
    className: po,
    loading: `lazy`,
    src: u(tp),
    alt: `default`,
  });
}
function fp(e) {
  let { id: t } = e,
    { data: n } = Ct(t);
  if (!n || n.unvailable_for_country_restriction || !n.visible)
    return (0, q.jsx)(`div`, {
      className: fo,
      children: (0, q.jsx)(dp, {}, `default`),
    });
  let r = n.item_type,
    i = n.type;
  return r == 2 || r == 1
    ? (0, q.jsx)(gp, { includeAppIDs: n.included_appids })
    : (i == 1 || i == 12) && n.related_items && n.related_items.parent_appid
      ? (0, q.jsx)(mp, {
          demoItemDefaultInfo: n,
          parentAppID: n.related_items.parent_appid,
        })
      : (0, q.jsx)(pp, { storeItemDefaultData: n });
}
function pp(e) {
  let { storeItemDefaultData: t } = e,
    n = $t(t),
    r = sp(n),
    { data: i } = yt(n),
    a = Br(n),
    o = (0, G.useMemo)(() => lp(n, t, i, a, r), [n, a, r, i, t]);
  return (0, q.jsx)(_p, { rgTrailerAndImages: o });
}
function mp(e) {
  let { demoItemDefaultInfo: t, parentAppID: n } = e,
    r = $t(t);
  return sp(r)
    ? (0, q.jsx)(pp, { storeItemDefaultData: t })
    : (0, q.jsx)(hp, { demoID: r, demoItemDefaultInfo: t, parentAppID: n });
}
function hp(e) {
  let { parentAppID: t, demoID: n, demoItemDefaultInfo: r } = e,
    i = tn(t),
    a = Br(n),
    o = Br(i),
    s = sp(i),
    c = (0, G.useMemo)(() => up(n, i, r, a, o, s), [n, i, r, s, a, o]);
  return (0, q.jsx)(_p, { rgTrailerAndImages: c });
}
function gp(e) {
  let { includeAppIDs: t } = e,
    n = ht(),
    r = be({ queries: t.map((e) => dt(n, { appid: e })) }),
    i = be({ queries: t.map((e) => bt(n, { appid: e })) }),
    a = (0, G.useMemo)(
      () =>
        r
          .map((e, t) => {
            let n = i[t].data,
              r = e.data;
            return ap(n, r);
          })
          .filter((e) => !!e),
      [r, i],
    );
  return (0, q.jsx)(_p, { rgTrailerAndImages: a });
}
function _p(e) {
  let { rgTrailerAndImages: t } = e,
    n = (0, G.useRef)(0),
    r = ue(),
    [i] = G.useState(new ge()),
    a = (0, G.useCallback)(
      (e = !1) => {
        if ((e && (n.current = 0), t?.length > 0)) {
          let e = t[n.current].nDurationMs;
          i.Schedule(e, () => {
            let e = n.current;
            ((n.current = (n.current + 1) % t.length),
              e != n.current && (a(), r()));
          });
        }
      },
      [t, i, r],
    );
  return (
    (0, G.useEffect)(() => (t.length > 0 && a(), () => i.Cancel()), [t, a, i]),
    (0, q.jsx)(`div`, {
      className: fo,
      children: t?.map((e, t) =>
        (0, q.jsx)(
          `div`,
          {
            className: C({ [po]: !0, [mo]: t != n.current }),
            children: e.rctImage,
          },
          `e-` + t + `-` + e.stringifyID,
        ),
      ),
    })
  );
}
var vp = `ghYXSqVPJ-U-`,
  yp = `lx1fe7xI0bg-`,
  bp = `ARp2qEoElPE-`,
  xp = `DwDon-U2yLI-`,
  Sp = 150,
  Cp = G.createContext(void 0);
function wp() {
  return G.useContext(Cp);
}
function Tp(e) {
  let {
      hoverContent: t,
      hoverProps: n,
      nDelayShowMs: r,
      nWidthMultiplier: i,
      children: a,
      className: o,
    } = e,
    s = ae(),
    c = $r(),
    l = !s && !c,
    [u, d] = G.useState(!1),
    [f, p] = G.useState(void 0),
    m = (e) => {
      (d(!0), p(e.currentTarget));
    },
    h = () => d(!1),
    g = G.useCallback(() => d(!1), []);
  return (0, q.jsxs)(`div`, {
    "data-key": `hover div`,
    role: `button`,
    tabIndex: 0,
    className: C(vp, o),
    "data-hovered": u || void 0,
    onMouseEnter: m,
    onMouseLeave: h,
    onTouchStart: () => d(!1),
    onKeyDown: (e) => {
      e.keyCode == 27 && (d(!1), e.preventDefault(), e.stopPropagation());
    },
    children: [
      l &&
        f &&
        (0, q.jsx)(Cp.Provider, {
          value: g,
          children: (0, q.jsx)(Ep, {
            visible: u,
            target: f,
            nDelayShowMs: r,
            nWidthMultiplier: i,
            hoverProps: n,
            children: t,
          }),
        }),
      (0, q.jsx)(ve, { children: a }),
    ],
  });
}
function Ep(e) {
  let {
      hoverProps: t,
      nDelayShowMs: n = Sp,
      nWidthMultiplier: r = 1.15,
      target: i,
      visible: a,
      children: o,
    } = e,
    [s, c] = G.useState(a);
  if (
    (G.useEffect(() => {
      if (a) {
        if (n) {
          let e = window.setTimeout(() => c(!0), n);
          return () => window.clearTimeout(e);
        }
        c(!0);
      } else {
        if (tt()) return;
        c(!1);
      }
    }, [a]),
    G.useEffect(() => {
      if (!s) return;
      let e = i.ownerDocument.defaultView;
      if (e) {
        let t = e.scrollY,
          n = () => {
            Math.abs(e.scrollY - t) > 50 && c(!1);
          };
        return (
          window.addEventListener(`scroll`, n),
          () => window.removeEventListener(`scroll`, n)
        );
      }
      return () => {};
    }, [s, i?.ownerDocument.defaultView]),
    !i || !o || !s)
  )
    return null;
  let l = i.clientWidth < 200 ? `8px` : `10px`,
    u = {
      direction: `overlay-center`,
      bEnablePointerEvents: !0,
      ...(t || {}),
      style: {
        zIndex: 98,
        width: i.clientWidth * r,
        fontSize: l,
        minHeight: Op() == `hiding` ? void 0 : 300,
        height: Op() == `hiding` ? i.clientWidth * 1.15 * (125 / 184) : void 0,
        ...t?.style,
      },
      target: i,
    };
  return (0, q.jsx)(Dp, {
    hoverProps: u,
    children: (0, q.jsx)(ve, { children: o }),
  });
}
function Dp(e) {
  let { hoverProps: t, children: n } = e,
    r = G.useCallback((e) => e?.focus(), []);
  return (0, q.jsx)(it, {
    ...t,
    children: (0, q.jsx)(rn, {
      timeout: 500,
      in: !0,
      appear: !0,
      classNames: { appearActive: C(bp, go), enterDone: C(xp, _o) },
      children: (e) =>
        (0, q.jsx)(`div`, {
          ref: se(e, r),
          className: yp,
          tabIndex: -1,
          children: n,
        }),
    }),
  });
}
function Op() {
  return window.sessionStorage?.getItem(kp) || `default`;
}
var kp = `DEBUG_UseNewGameHover`;
function Ap(e) {
  window.sessionStorage.setItem(kp, e);
}
window.SetHoverPresentation = Ap;
var jp = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.count || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            count: { n: 1, br: k.readInt32, bw: g.writeInt32 },
            additional_source_items: { n: 2, c: B, r: !0, q: !0 },
            short_term: { n: 3, br: k.readBool, bw: g.writeBool },
            on_sale_only: { n: 4, br: k.readBool, bw: g.writeBool },
            context: { n: 5, c: Mt },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendations_Request`;
    }
  },
  Mp = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendations || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { recommendations: { n: 1, c: Np, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendations_Response`;
    }
  },
  Np = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.item_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            item_id: { n: 1, c: B },
            weight: { n: 2, br: k.readFloat, bw: g.writeFloat },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendations_Response_Recommendation`;
    }
  },
  Pp = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.count || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            count: { n: 1, br: k.readInt32, bw: g.writeInt32 },
            item_ids: { n: 2, c: B, r: !0, q: !0 },
            short_term: { n: 3, br: k.readBool, bw: g.writeBool },
            on_sale_only: { n: 4, br: k.readBool, bw: g.writeBool },
            context: { n: 5, c: Mt },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Request`;
    }
  },
  Fp = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendations || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { recommendations: { n: 1, c: Ip, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response`;
    }
  },
  Ip = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.item_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            item_id: { n: 1, c: B },
            weight: { n: 2, br: k.readFloat, bw: g.writeFloat },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response_Recommendation`;
    }
  },
  Lp = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.start || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            start: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            count: { n: 2, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetLiveSales_Request`;
    }
  },
  Rp = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sales || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            sales: { n: 1, c: zp, r: !0, q: !0 },
            total_count: { n: 2, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetLiveSales_Response`;
    }
  },
  zp = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            clan_event_gid: {
              n: 2,
              br: k.readFixed64String,
              bw: g.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetLiveSales_Response_Sale`;
    }
  },
  Bp;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(
      `StoreRecommendations.GetPackagePurchaseRecommendations#1`,
      v(jp, t, n),
      Mp,
      { bConstMethod: !0, ePrivilege: 1 },
    );
  }
  e.GetPackagePurchaseRecommendations = t;
  function n(e, t, n) {
    return e.SendMsg(
      `StoreRecommendations.GetPackagePurchaseRecommendationsForItems#1`,
      v(Pp, t, n),
      Fp,
      { bConstMethod: !0, ePrivilege: 0, eWebAPIKeyRequirement: 1 },
    );
  }
  e.GetPackagePurchaseRecommendationsForItems = n;
  function r(e, t, n) {
    return e.SendMsg(`StoreRecommendations.GetLiveSales#1`, v(Lp, t, n), Rp, {
      bConstMethod: !0,
      ePrivilege: 0,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetLiveSales = r;
})((Bp ||= {}));
function Vp(e) {
  return e.section_type === `crosspromotesalepage`
    ? (e.sale_page_cross_promo_sales ?? [])
    : [];
}
function Hp(e) {
  return Vp(e)[0]?.event_gid || void 0;
}
function Up(e, t) {
  return e
    ? L(`#Sale_CrossPromoSale_SectionTitle`, e.GetNameWithFallback(t) ?? ``)
    : L(`#Sale_CrossPromoSale_DefaultSectionTitle`);
}
function Wp(e, t) {
  let n = I.GetELanguageFallback(t),
    r =
      e.jsondata.localized_sale_cross_promo_logo_image?.findIndex((e) => !!e) ??
      -1;
  return (
    e.GetImageURL(`sale_cross_promo_logo`, t) ||
    e.GetImageURL(`sale_cross_promo_logo`, n) ||
    (r >= 0 ? e.GetImageURL(`sale_cross_promo_logo`, r) : void 0) ||
    e.GetImageURL(`sale_logo`, t) ||
    e.GetImageURL(`sale_logo`, n)
  );
}
var Gp = [
  {
    eReason: 1,
    strTitleToken: `#Sale_default_label_OnYourWishlist`,
    strSubtitleToken: `#Sale_Specials_Subtitle_Wishlist`,
  },
  {
    eReason: 2,
    strTitleToken: `#Sale_DiscountReason_Section_FirstTimeOnSale`,
    strSubtitleToken: `#Sale_Specials_Subtitle_FirstTimeOnSale`,
  },
  {
    eReason: 3,
    strTitleToken: `#Sale_DiscountReason_Section_LargestDiscount`,
    strSubtitleToken: `#Sale_Specials_Subtitle_LargestDiscount`,
  },
  {
    eReason: 4,
    strTitleToken: `#Sale_DiscountReason_Section_EndingSoon`,
    strSubtitleToken: `#Sale_Specials_Subtitle_EndingSoon`,
  },
  {
    eReason: 5,
    strTitleToken: `#Sale_DiscountReason_Section_NewlyOnSale`,
    strSubtitleToken: `#Sale_Specials_Subtitle_NewlyOnSale`,
  },
  {
    eReason: 6,
    strTitleToken: `#Sale_DiscountReason_Section_WellReviewed`,
    strSubtitleToken: ``,
  },
  {
    eReason: 7,
    strTitleToken: `#Sale_DiscountReason_Section_TopSeller`,
    strSubtitleToken: `#Sale_Specials_Subtitle_TopSeller`,
  },
  {
    eReason: 8,
    strTitleToken: `#Sale_DiscountReason_Section_HotDeal`,
    strSubtitleToken: `#Sale_Specials_Subtitle_HotDeal`,
  },
  {
    eReason: 9,
    strTitleToken: `#Sale_DiscountReason_Section_DeepDiscount`,
    strSubtitleToken: ``,
  },
  {
    eReason: 10,
    strTitleToken: `#Sale_DiscountReason_Section_PopularInRegion`,
    strSubtitleToken: ``,
  },
];
function Kp(e) {
  return Gp.find((t) => t.eReason === e.smart_section_discount_reason);
}
function qp(e) {
  return Kp(e)?.strTitleToken ?? ``;
}
function Jp(e) {
  return Kp(e)?.strSubtitleToken ?? ``;
}
function Yp(e, t, n) {
  if (!e) return !1;
  let r = !n?.bHasHideIgnoredValue || n.bHideIgnored;
  return (e.ignored && r) ||
    (e.excluded_tagids?.length ?? 0) > 0 ||
    (e.excluded_content_descriptorids?.length ?? 0) > 0 ||
    (n?.bHideOwned && e.already_owned) ||
    (n?.bHideWishlisted && e.on_wishlist)
    ? !0
    : t && !!(e.already_owned || e.demo_for_owned_game);
}
function Xp(e, t) {
  let n = t
    .GetSaleSections()
    .filter((e) => Bu(e.section_type) && Uu(e) == `personalized_carousel`);
  if (n.length == 0) return { nNumSections: 0, nSectionIndex: -1 };
  let r = n.findIndex((t) => t.unique_id == e.unique_id);
  return { nNumSections: n.length, nSectionIndex: r };
}
function Zp(e, t, n) {
  if (n) return n[Xp(t, e).nSectionIndex] ?? null;
}
function Qp(e, t) {
  let n = ht(),
    r = be({
      queries: e.map((e) => {
        let r = ft(n, e);
        return t ? { ...r, enabled: !1 } : r;
      }),
      combine: $p,
    });
  return (0, G.useMemo)(() => {
    if (t || !r.some((e) => e === void 0))
      return e.filter((e, t) => !Yp(r[t], !1));
  }, [e, r, t]);
}
function $p(e) {
  return e.map((e) => e.data);
}
function em(e) {
  let {
      className: t,
      url: n,
      style: r,
      children: i,
      bSkipForcingStoreLink: a,
      bOpenInline: o,
      bFocusable: s = !0,
      fnCanTakeFocus: c,
    } = e,
    l = a ? n : n ? tm(n, d.STORE_BASE_URL) : void 0,
    u = wt(l);
  return u
    ? (0, q.jsx)(ye, {
        href: u,
        target: d.IN_CLIENT || o ? void 0 : `_blank`,
        className: t,
        style: r,
        rel: `noopener noreferrer`,
        focusable: s,
        fnCanTakeFocus: c,
        children: i,
      })
    : (0, q.jsx)(`span`, { style: r, className: t, children: i });
}
function tm(e, t) {
  try {
    let n = new URL(t),
      r = new URL(e);
    return n.href.replace(/\/$/, ``) + r.pathname + r.search + r.hash;
  } catch {
    return ``;
  }
}
var nm = -700,
  rm = -600,
  im = -599,
  am = -598,
  om = -597,
  sm = -596,
  cm = -595,
  lm = -594,
  um = -593,
  dm = -592,
  fm = -591,
  pm = -590,
  mm = -589,
  hm = -588,
  gm = -587,
  _m = -586,
  vm = -585,
  ym = -584,
  bm = -583,
  xm = -582,
  Sm = -581,
  Cm = -580,
  wm = -579,
  Tm = -578,
  Em = -577,
  Dm = -576,
  Om = -575,
  km = -574,
  Am = -573,
  jm = -572,
  Mm = -571,
  Nm = -500,
  Pm = -499,
  Fm = -498,
  Im = -497,
  Lm = -496,
  Rm = -300,
  zm = -203,
  Bm = -202,
  Vm = -201,
  Hm = -200,
  Um = -199,
  Wm = -198,
  Gm = -197,
  Km = -196,
  qm = -195,
  Jm = -194,
  Ym = -193,
  Xm = -192,
  Zm = -191,
  Qm = -190,
  $m = -189,
  eh = -188,
  th = -187,
  nh = -186,
  rh = -185,
  ih = -184,
  ah = -183,
  oh = -182,
  sh = -102,
  ch = -101,
  lh = -100;
function uh(e) {
  switch (e) {
    case 0:
      return `Windows`;
    case 1:
      return `Windows 3.11`;
    case 2:
      return `Windows 95`;
    case 3:
      return `Windows 98`;
    case 4:
      return `Windows ME`;
    case 5:
      return `Windows NT`;
    case 6:
      return `Windows 2000`;
    case 7:
      return `Windows XP`;
    case 8:
      return `Windows 2003`;
    case 9:
      return `Windows Vista`;
    case 10:
      return `Windows 7`;
    case 11:
      return `Windows 2008`;
    case 12:
      return `Windows 2012`;
    case 15:
      return `Windows 2012 R2`;
    case 13:
      return `Windows 8`;
    case 14:
      return `Windows 8.1`;
    case 16:
      return `Windows 10`;
    case 17:
      return `Windows 2016`;
    case 18:
      return `Windows 2019`;
    case 19:
      return `Windows 2022`;
    case 20:
      return `Windows 11`;
    case sh:
      return `Mac OS`;
    case ch:
      return `MacOS 10.4`;
    case lh:
      return `MacOS 10.5`;
    case -99:
      return `MacOS 10.5.8`;
    case -95:
      return `MacOS 10.6`;
    case -94:
      return `MacOS 10.6.3`;
    case -93:
      return `MacOS 10.6.4 with Apple's Snow Leopard Graphics Update`;
    case -92:
      return `MacOS 10.6.7`;
    case -90:
      return `MacOS 10.7`;
    case -89:
      return `MacOS 10.8`;
    case -88:
      return `MacOS 10.9`;
    case -87:
      return `MacOS 10.10`;
    case -86:
      return `MacOS 10.11`;
    case -85:
      return `MacOS 10.12`;
    case -84:
      return `MacOS 10.13`;
    case -83:
      return `MacOS 10.14`;
    case -82:
      return `MacOS 10.15`;
    case -81:
      return `MacOS 11 (as 10.16)`;
    case -75:
      return `MacOS 12 (as 10.17)`;
    case -70:
      return `MacOS 13 (as 10.18)`;
    case -80:
      return `MacOS 11`;
    case -79:
      return `MacOS 11.1`;
    case -74:
      return `MacOS 12`;
    case -69:
      return `MacOS 13`;
    case -68:
      return `MacOS 14`;
    case -67:
      return `MacOS 15`;
    case zm:
      return `Linux`;
    case Bm:
      return `Linux 2.2`;
    case Vm:
      return `Linux 2.4`;
    case Hm:
      return `Linux 2.6`;
    case Um:
      return `Linux 3.2`;
    case Wm:
      return `Linux 3.5`;
    case Gm:
      return `Linux 3.6`;
    case Km:
      return `Linux 3.10`;
    case qm:
      return `Linux 3.16`;
    case Jm:
      return `Linux 3.18`;
    case Ym:
      return `Linux 3.x`;
    case Zm:
      return `Linux 4.1`;
    case Qm:
      return `Linux 4.4`;
    case $m:
      return `Linux 4.9`;
    case eh:
      return `Linux 4.14`;
    case th:
      return `Linux 4.19`;
    case Xm:
      return `Linux 4.x`;
    case nh:
      return `Linux 5.x`;
    case rh:
      return `Linux 5.4`;
    case ih:
      return `Linux 6.x`;
    case ah:
      return `Linux 7.x`;
    case oh:
      return `Linux 5.10`;
    case Rm:
      return `PS3`;
    case nm:
      return `Web Client`;
    case Nm:
      return `Android`;
    case Pm:
      return `Android 6.x`;
    case Fm:
      return `Android 7.x`;
    case Im:
      return `Android 8.x`;
    case Lm:
      return `Android 9.x`;
    case rm:
      return `iOS`;
    case im:
      return `iOS 1`;
    case am:
      return `iOS 2`;
    case om:
      return `iOS 3`;
    case sm:
      return `iOS 4`;
    case cm:
      return `iOS 5`;
    case lm:
      return `iOS 6`;
    case um:
      return `iOS 6.1`;
    case dm:
      return `iOS 7`;
    case fm:
      return `iOS 7.1`;
    case pm:
      return `iOS 8`;
    case mm:
      return `iOS 8.1`;
    case hm:
      return `iOS 8.2`;
    case gm:
      return `iOS 8.3`;
    case _m:
      return `iOS 8.4`;
    case vm:
      return `iOS 9`;
    case ym:
      return `iOS 9.1`;
    case bm:
      return `iOS 9.2`;
    case xm:
      return `iOS 9_.3`;
    case Sm:
      return `iOS 10`;
    case Cm:
      return `iOS 10.1`;
    case wm:
      return `iOS 10.2`;
    case Tm:
      return `iOS 10.3`;
    case Em:
      return `iOS 11`;
    case Dm:
      return `iOS 11.1`;
    case Om:
      return `iOS 11.2`;
    case km:
      return `iOS 11.3`;
    case Am:
      return `iOS 11.4`;
    case jm:
      return `iOS 12`;
    case Mm:
      return `iOS 12.1`;
    default:
    case -1:
      return `Unknown`;
  }
}
var dh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_instanceid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            client_instanceid: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientLogonInfo_Request`;
    }
  },
  fh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.protocol_version || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            protocol_version: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            os: { n: 2, br: k.readString, bw: g.writeString },
            machine_name: { n: 3, br: k.readString, bw: g.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientLogonInfo_Response`;
    }
  },
  ph = class e extends K.Message {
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
      return `CClientComm_GetAllClientLogonInfo_Request`;
    }
  },
  mh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sessions || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            sessions: { n: 1, c: hh, r: !0, q: !0 },
            refetch_interval_sec: { n: 2, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetAllClientLogonInfo_Response`;
    }
  },
  hh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_instanceid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            client_instanceid: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            protocol_version: { n: 2, br: k.readUint32, bw: g.writeUint32 },
            os_name: { n: 3, br: k.readString, bw: g.writeString },
            machine_name: { n: 4, br: k.readString, bw: g.writeString },
            os_type: { n: 5, br: k.readInt32, bw: g.writeInt32 },
            device_type: { n: 6, br: k.readInt32, bw: g.writeInt32 },
            realm: { n: 7, br: k.readInt32, bw: g.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetAllClientLogonInfo_Response_Session`;
    }
  },
  gh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_instanceid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            client_instanceid: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientInfo_Request`;
    }
  },
  _h = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.package_version || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [7, 10], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            package_version: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            os: { n: 2, br: k.readString, bw: g.writeString },
            machine_name: { n: 3, br: k.readString, bw: g.writeString },
            ip_public: { n: 4, br: k.readString, bw: g.writeString },
            ip_private: { n: 5, br: k.readString, bw: g.writeString },
            bytes_available: {
              n: 6,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            running_games: { n: 7, c: vh, r: !0, q: !0 },
            protocol_version: { n: 8, br: k.readUint32, bw: g.writeUint32 },
            clientcomm_version: { n: 9, br: k.readUint32, bw: g.writeUint32 },
            local_users: {
              n: 10,
              r: !0,
              q: !0,
              br: k.readUint32,
              pbr: k.readPackedUint32,
              bw: g.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_ClientData`;
    }
  },
  vh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            extra_info: { n: 2, br: k.readString, bw: g.writeString },
            time_running_sec: { n: 3, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_ClientData_RunningGames`;
    }
  },
  yh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_info || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { client_info: { n: 1, c: _h } } }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientInfo_Response`;
    }
  },
  bh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.fields || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            fields: { n: 1, br: k.readString, bw: g.writeString },
            filters: { n: 2, br: k.readString, bw: g.writeString },
            client_instanceid: {
              n: 3,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            include_client_info: { n: 4, br: k.readBool, bw: g.writeBool },
            language: { n: 5, br: k.readString, bw: g.writeString },
            filter_appids: {
              n: 6,
              r: !0,
              q: !0,
              br: k.readUint32,
              pbr: k.readPackedUint32,
              bw: g.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientAppList_Request`;
    }
  },
  xh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.bytes_available || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            bytes_available: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            apps: { n: 2, c: Sh, r: !0, q: !0 },
            client_info: { n: 3, c: _h },
            refetch_interval_sec_full: {
              n: 4,
              br: k.readUint32,
              bw: g.writeUint32,
            },
            refetch_interval_sec_changing: {
              n: 5,
              br: k.readUint32,
              bw: g.writeUint32,
            },
            refetch_interval_sec_updating: {
              n: 6,
              br: k.readUint32,
              bw: g.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientAppList_Response`;
    }
  },
  Sh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, [17], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            app: { n: 2, br: k.readString, bw: g.writeString },
            category: { n: 3, br: k.readString, bw: g.writeString },
            app_type: { n: 4, br: k.readString, bw: g.writeString },
            num_downloading: { n: 8, br: k.readUint32, bw: g.writeUint32 },
            bytes_download_rate: { n: 11, br: k.readUint32, bw: g.writeUint32 },
            bytes_downloaded: {
              n: 12,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            bytes_to_download: {
              n: 13,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            dlcs: { n: 17, c: Ch, r: !0, q: !0 },
            favorite: { n: 18, br: k.readBool, bw: g.writeBool },
            auto_update: { n: 19, br: k.readBool, bw: g.writeBool },
            installed: { n: 20, br: k.readBool, bw: g.writeBool },
            download_paused: { n: 21, br: k.readBool, bw: g.writeBool },
            changing: { n: 22, br: k.readBool, bw: g.writeBool },
            available_on_platform: { n: 23, br: k.readBool, bw: g.writeBool },
            bytes_staged: {
              n: 24,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            bytes_to_stage: {
              n: 25,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            bytes_required: {
              n: 26,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            source_buildid: { n: 27, br: k.readUint32, bw: g.writeUint32 },
            target_buildid: { n: 28, br: k.readUint32, bw: g.writeUint32 },
            estimated_seconds_remaining: {
              n: 29,
              br: k.readUint32,
              bw: g.writeUint32,
            },
            queue_position: { n: 30, d: -1, br: k.readInt32, bw: g.writeInt32 },
            uninstalling: { n: 31, br: k.readBool, bw: g.writeBool },
            rt_time_scheduled: { n: 32, br: k.readUint32, bw: g.writeUint32 },
            running: { n: 33, br: k.readBool, bw: g.writeBool },
            update_percentage: { n: 34, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientAppList_Response_AppData`;
    }
  },
  Ch = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: k.readUint32, bw: g.writeUint32 },
            app: { n: 2, br: k.readString, bw: g.writeString },
            installed: { n: 3, br: k.readUint32, bw: g.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientAppList_Response_AppData_DLCData`;
    }
  },
  wh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, q: !0, br: k.readUint32, bw: g.writeUint32 },
            client_instanceid: {
              n: 2,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_InstallClientApp_Request`;
    }
  },
  Th = class e extends K.Message {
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
      return `CClientComm_InstallClientApp_Response`;
    }
  },
  Eh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, q: !0, br: k.readUint32, bw: g.writeUint32 },
            client_instanceid: {
              n: 2,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_UninstallClientApp_Request`;
    }
  },
  Dh = class e extends K.Message {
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
      return `CClientComm_UninstallClientApp_Response`;
    }
  },
  Oh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, q: !0, br: k.readUint32, bw: g.writeUint32 },
            action: { n: 2, q: !0, br: k.readUint32, bw: g.writeUint32 },
            client_instanceid: {
              n: 3,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_SetClientAppUpdateState_Request`;
    }
  },
  kh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_instanceid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            client_instanceid: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            appid: { n: 2, q: !0, br: k.readUint32, bw: g.writeUint32 },
            query_params: { n: 3, br: k.readString, bw: g.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_LaunchClientApp_Request`;
    }
  },
  Ah = class e extends K.Message {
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
      return `CClientComm_LaunchClientApp_Response`;
    }
  },
  jh = class e extends K.Message {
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
      return `CClientComm_SetClientAppUpdateState_Response`;
    }
  },
  Mh = class e extends K.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_instanceid || f(e.M()),
        K.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            client_instanceid: {
              n: 1,
              br: k.readUint64String,
              bw: g.writeUint64String,
            },
            enable: { n: 2, br: k.readBool, bw: g.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= a(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return m(e.M(), t, n);
    }
    static fromObject(t) {
      return o(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new K.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return i(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      h(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new K.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_EnableOrDisableDownloads_Request`;
    }
  },
  Nh = class e extends K.Message {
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
      return `CClientComm_EnableOrDisableDownloads_Response`;
    }
  },
  Ph;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`ClientComm.GetClientLogonInfo#1`, v(dh, t, n), fh, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetClientLogonInfo = t;
  function n(e, t, n) {
    return e.SendMsg(`ClientComm.GetAllClientLogonInfo#1`, v(ph, t, n), mh, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetAllClientLogonInfo = n;
  function r(e, t, n) {
    return e.SendMsg(`ClientComm.GetClientInfo#1`, v(gh, t, n), yh, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetClientInfo = r;
  function i(e, t, n) {
    return e.SendMsg(`ClientComm.GetClientAppList#1`, v(bh, t, n), xh, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetClientAppList = i;
  function a(e, t, n) {
    return e.SendMsg(`ClientComm.InstallClientApp#1`, v(wh, t, n), Th, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.InstallClientApp = a;
  function o(e, t, n) {
    return e.SendMsg(`ClientComm.UninstallClientApp#1`, v(Eh, t, n), Dh, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.UninstallClientApp = o;
  function s(e, t, n) {
    return e.SendMsg(`ClientComm.LaunchClientApp#1`, v(kh, t, n), Ah, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.LaunchClientApp = s;
  function c(e, t, n) {
    return e.SendMsg(`ClientComm.SetClientAppUpdateState#1`, v(Oh, t, n), jh, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.SetClientAppUpdateState = c;
  function l(e, t, n) {
    return e.SendMsg(`ClientComm.EnableOrDisableDownloads#1`, v(Mh, t, n), Nh, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.EnableOrDisableDownloads = l;
})((Ph ||= {}));
var Fh = `RemoteDownload_OnlineClient`,
  Ih = `RemoteDownload_ClientAppList`,
  Lh = `RemoteDownload_ClientAppData`,
  Rh = class extends Error {
    constructor(e, t) {
      (super(e), (this.result = t));
    }
    result;
  };
function zh() {
  let e = V(),
    t = Mn();
  return U({
    queryKey: [Fh, t],
    queryFn: async () => {
      let t = j.Init(ph),
        n = await Ph.GetAllClientLogonInfo(e, t);
      if (n.GetEResult() !== 1)
        throw (
          console.error(
            `Received error from GetAllClientLogonInfo`,
            n.GetEResult(),
            n.Hdr().transport_error(),
          ),
          Error(`Error from GetAllClientLogonInfo: ${n.GetEResult()}`)
        );
      let r = [];
      for (let e of n.Body().sessions())
        e.device_type() !== 0 && r.push(e.toObject());
      return {
        sessions: r,
        refetchInterval: n.Body().refetch_interval_sec() || 300,
      };
    },
    staleTime: 3e5,
    refetchInterval: (e) => (e.state.data?.refetchInterval || 300) * 1e3,
  });
}
var Bh = class {
  constructor(e) {
    (Object.assign(this, e.toObject()),
      (this.bytes_to_download = parseInt(e.bytes_to_download() ?? `0`)),
      (this.bytes_downloaded = parseInt(e.bytes_downloaded() ?? `0`)),
      (this.bytes_staged = parseInt(e.bytes_staged() ?? `0`)),
      (this.bytes_to_stage = parseInt(e.bytes_to_stage() ?? `0`)),
      (this.bytes_required = parseInt(e.bytes_required() ?? `0`)));
  }
  appid;
  app;
  category;
  app_type;
  num_downloading;
  bytes_download_rate;
  bytes_downloaded;
  bytes_to_download;
  favorite;
  auto_update;
  installed;
  download_paused;
  changing;
  available_on_platform;
  bytes_staged;
  bytes_to_stage;
  bytes_required;
  source_buildid;
  target_buildid;
  estimated_seconds_remaining;
  queue_position;
  uninstalling;
  rt_time_scheduled;
  update_percentage;
  BIsDownloading() {
    return this.num_downloading !== void 0 && this.num_downloading > 0;
  }
  SetDownloading() {
    ((this.num_downloading = 1), (this.download_paused = !1));
  }
  SetPaused(e) {
    ((this.download_paused = e), (this.num_downloading = +!e));
  }
  BIsAtTopOfQueue() {
    return this.queue_position === 0;
  }
  BIsPaused() {
    return (
      !!this.download_paused &&
      (this.bytes_downloaded < this.bytes_to_download ||
        this.bytes_staged < this.bytes_to_stage ||
        this.queue_position != -1)
    );
  }
  BHasPendingUpdate() {
    return (
      !this.BIsDownloading() &&
      !this.download_paused &&
      (this.bytes_downloaded < this.bytes_to_download ||
        this.bytes_staged < this.bytes_to_stage)
    );
  }
  GetPercentComplete() {
    return this.update_percentage
      ? this.update_percentage
      : this.bytes_to_download
        ? Math.floor((this.bytes_downloaded * 100) / this.bytes_to_download)
        : 0;
  }
};
async function Vh(e, t, n) {
  let r = t.client_instanceid,
    i = j.Init(bh);
  (i.Body().set_fields(`games`),
    i.Body().set_filters(n),
    i.Body().set_client_instanceid(r),
    i.Body().set_include_client_info(!0));
  let a = await Ph.GetClientAppList(e, i);
  if (a.GetEResult() !== 1)
    throw (
      console.error(
        `Received error from GetClientAppList`,
        a.GetEResult(),
        a.Hdr().transport_error(),
      ),
      new Rh(`Error from GetClientAppList: ${a.GetEResult()}`, a.GetEResult())
    );
  let o = new Map();
  for (let e of a.Body().apps()) {
    let t = new Bh(e);
    o.set(e.appid(), t);
  }
  return {
    session: t,
    mapApps: o,
    clientInfo: a.Body().client_info()?.toObject(),
    refetchIntervals: {
      full: a.Body().refetch_interval_sec_full() || 3600,
      changing: a.Body().refetch_interval_sec_changing() || 60,
      updating: a.Body().refetch_interval_sec_updating() || 10,
    },
  };
}
async function Hh(e, t, n, r) {
  if (!r) return;
  let i = await Vh(e, t, n);
  for (let [e, t] of i.mapApps) r.mapApps.set(e, t);
  return { ...i, mapApps: r.mapApps };
}
function Uh(e, t, n) {
  return [Ih, e, t, n];
}
function Wh(e, t = !0) {
  let n = zh(),
    r = V(),
    i = Mn(),
    a = (e) => {
      t && (e.result == 21 || e.result == 16) && n.refetch();
    },
    o = be({
      queries: (n.data?.sessions || []).map((e) => ({
        queryKey: Uh(i, e.client_instanceid, `none`),
        queryFn: async () => Vh(r, e, `none`),
        staletime: 36e5,
        refetchInterval: (e) =>
          (e.state.data?.refetchIntervals.full || 3600) * 1e3,
        enabled: n.isSuccess && !n.isFetching,
        onError: a,
        retry: t,
      })),
    }),
    s = (0, G.useCallback)(
      (t) => {
        if (!e) return t;
        let n = new Map(Array.from(t?.mapApps.entries() ?? []).filter(e));
        return { ...t, mapApps: n };
      },
      [e],
    ),
    c = H();
  return {
    rgQueries: be({
      queries: (n.data?.sessions || []).map((e, n) => ({
        queryKey: Uh(i, e.client_instanceid, `changing`),
        queryFn: async () => Hh(r, e, `changing`, o[n].data),
        enabled: o[n].isSuccess && !o[n].isFetching,
        staletime: 1e4,
        select: s,
        refetchInterval: (e) => {
          let t = e.state.data;
          if (!t) return 6e4;
          let n = !1;
          for (let e of t.mapApps.values())
            if (e.BIsDownloading() || e.uninstalling) {
              n = !0;
              break;
            }
          let r = t.refetchIntervals;
          return (n ? r.updating : r.changing) * 1e3;
        },
        onError: a,
        retry: t,
      })),
    }).map((e, t) => (o[t].isError && !o[t].isFetching ? o[t] : e)),
    refetch: () => {
      for (let e of n.data?.sessions || []) {
        let t = Uh(i, e.client_instanceid, `changing`);
        c.removeQueries({ queryKey: t });
      }
      for (let e of o) e.refetch();
    },
  };
}
function Gh(e, t) {
  return [Lh, e, t];
}
function Kh(e, t = !0) {
  let n = Mn(),
    { rgQueries: r } = Wh(void 0, t);
  return U({
    queryKey: Gh(n, e),
    queryFn: () => {
      let t = new Map();
      for (let n of r)
        if (n.isSuccess) {
          let r = n.data?.session?.client_instanceid,
            i = n.data?.mapApps?.get(e);
          i &&
            t.set(r, {
              session: n.data.session,
              app: i,
              clientInfo: n.data.clientInfo,
            });
        }
      return t;
    },
    enabled: r.reduce((e, t) => e && t.isSuccess && !t.isFetching, !0),
    staleTime: 0,
    gcTime: 0,
  });
}
function qh(e, t, n) {
  let r = V(),
    i = Kh(e),
    a = Mn(),
    o = H();
  return Bt({
    mutationFn: async () => {
      let n = j.Init(wh);
      (n.Body().set_appid(e), n.Body().set_client_instanceid(t));
      let s = await Ph.InstallClientApp(r, n);
      if (s.GetEResult() != 1)
        throw (
          console.error(`Received error from InstallClientApp`, s.GetEResult()),
          Error(`Error from InstallClientApp: ${s.GetEResult()}`)
        );
      let c = i?.data;
      (c && c.get(t) && c.get(t).app.SetDownloading(),
        o.setQueryData(Gh(a, e), c),
        i.refetch());
    },
    onSuccess: n,
  });
}
var Jh = `KDJh8Ln6DTA-`,
  Yh = `cwU-YKIjBO4-`,
  Xh = {
    bFitToWindow: !0,
    bOverlapHorizontal: !0,
    bMatchWidth: !1,
    bShiftToFitWindow: !0,
    bDisablePopTop: !0,
  };
function Zh(e) {
  let { setRemoteClientID: t, rgSessions: n } = e,
    r = (0, G.useCallback)(
      (e) => {
        n?.length &&
          Oe(
            (0, q.jsx)(Qh, { sessions: n, setRemoteDownloadClientId: t }),
            e,
            Xh,
          );
      },
      [t, n],
    );
  return n?.length
    ? (0, q.jsx)(`button`, {
        onClick: r,
        className: Jh,
        children: (0, q.jsx)(eg, {}),
      })
    : null;
}
function Qh({ sessions: e, setRemoteDownloadClientId: t }) {
  return (0, q.jsx)(`ul`, {
    className: Yh,
    children: e.map((e) =>
      (0, q.jsx)(
        Re,
        {
          onSelected: () => {
            t(e.client_instanceid);
          },
          children: L(
            `#GamesList_Client_Indicator`,
            $h(e.device_type) ?? ``,
            e.machine_name,
          ),
        },
        e.client_instanceid,
      ),
    ),
  });
}
function $h(e) {
  switch (e) {
    case 1:
      return L(`#Library_DeviceType_PC`);
    case 544:
      return L(`#Library_DeviceType_SteamDeck`);
    case 546:
      return L(`#Library_DeviceType_SteamMachine`);
    case E:
      return L(`#Library_DeviceType_SteamFrame`);
    default:
      return;
  }
}
function eg(e) {
  return (0, q.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 13 8`,
    fill: `none`,
    ...e,
    children: (0, q.jsx)(`path`, {
      fill: `currentColor`,
      d: `M12.6128 1.7121C12.7616 1.56087 12.8428 1.3684 12.8428 1.14155C12.8428 0.687862 12.491 0.323534 12.0446 0.323534C11.8214 0.323534 11.6184 0.419772 11.4628 0.577877L6.83601 5.38975L2.22271 0.577877C2.06712 0.419772 1.85743 0.323534 1.64097 0.323534C1.19452 0.323534 0.842773 0.687862 0.842773 1.14155C0.842773 1.3684 0.923946 1.56087 1.07276 1.71211L6.21369 7.06016C6.38956 7.25264 6.60602 7.342 6.84277 7.34888C7.07953 7.34888 7.28246 7.25264 7.4651 7.06016L12.6128 1.7121Z`,
    }),
  });
}
var tg = `O2hPihu9CRE-`,
  ng = `QhSrcq93V7k-`,
  rg = `_7MjE60RYT0Q-`,
  ig = `UlZXEOyFPCE-`,
  ag = `_8wO4Yx-lIIo-`,
  og = `FA82eVIC918-`,
  sg = `_0sgpZmAY-zs-`,
  cg = `RLntJ4QtQLU-`;
function lg(e) {
  let { appid: t } = e,
    n = tn(t),
    { data: r } = z(n),
    [i, a, o] = ce(!1),
    { mutateAsync: s } = so({ appid: t }),
    [c, l] = (0, G.useState)(!1),
    u = qn(t);
  return !r || u
    ? null
    : (0, q.jsxs)(q.Fragment, {
        children: [
          (0, q.jsxs)(Kr, {
            onClick: async () => {
              try {
                (l(!0), await s(), Vn(), l(!1), a());
              } catch (e) {
                (l(!1),
                  console.error(
                    `Error AddToLibraryActionWithRemoteInstall`,
                    e,
                  ));
              }
            },
            children: [
              c && (0, q.jsx)(dn, { size: `small` }),
              L(`#Sale_AddToLibrary_NoPlus`),
            ],
          }),
          (0, q.jsx)(ve, {
            children: (0, q.jsx)(an, {
              active: i,
              children: (0, q.jsx)(Ze, {
                strTitle: L(`#Sale_AddedToLibrary`),
                strDescription: We(
                  `#Sale_AddToLibrary_DialogDesc`,
                  (0, q.jsx)(`span`, { className: rg, children: r.name || `` }),
                ),
                closeModal: o,
                bAlertDialog: !0,
                children: (0, q.jsx)(ug, { id: n }),
              }),
            }),
          }),
        ],
      });
}
function ug(e) {
  let { id: t } = e,
    n = zh(),
    [r, i] = (0, G.useState)(0),
    [a, o] = (0, G.useState)(!1),
    { data: s } = xt(t);
  if (!t || !(`appid` in t) || A.IN_CLIENT || !s) return null;
  let c = n.data?.sessions?.filter((e) => {
    switch (e.device_type) {
      default:
      case 1:
        {
          if (!e.os_type) return !1;
          let t = uh(e.os_type);
          if (
            (s.windows && t.includes(`Windows`)) ||
            (s.mac && t.includes(`Mac`)) ||
            (s.steamos_linux && t.includes(`Linux`))
          )
            return !0;
        }
        break;
      case 544:
        return s.windows || s.steamos_linux;
    }
    return !1;
  });
  if (c && c?.length > 0) {
    let e = c[r];
    return (0, q.jsx)(`div`, {
      className: tg,
      children: a
        ? (0, q.jsx)(fg, { session: e })
        : (0, q.jsxs)(q.Fragment, {
            children: [
              (0, q.jsx)(dg, {
                rgAcceptableSession: c,
                session: e,
                setSessionIndex: i,
              }),
              (0, q.jsx)(`div`, {
                className: og,
                children: (0, q.jsx)(pg, {
                  appid: t.appid,
                  session: e,
                  setRemoteDownloadRequested: o,
                }),
              }),
            ],
          }),
    });
  }
  return null;
}
function dg(e) {
  let { rgAcceptableSession: t, session: n, setSessionIndex: r } = e;
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsx)(`div`, { children: L(`#Sale_AddToLibrary_RemoteDownload`) }),
      (0, q.jsxs)(`div`, {
        className: sg,
        children: [
          (0, q.jsx)(`span`, { className: cg, children: n.machine_name }),
          (0, q.jsx)(Zh, {
            rgSessions: t,
            setRemoteClientID: (e) => {
              let n = t.findIndex((t) => t.client_instanceid === e);
              n >= 0 && r(n);
            },
          }),
        ],
      }),
    ],
  });
}
function fg(e) {
  let { session: t } = e;
  return (0, q.jsxs)(`div`, {
    className: ig,
    children: [
      L(`#Sale_AddToLibrary_DownloadStarted`),
      (0, q.jsx)(`br`, {}),
      (0, q.jsx)(`a`, {
        href: `${A.COMMUNITY_BASE_URL}my/games?tab=all&clientid=${t.client_instanceid}`,
        children: L(`#Sale_AddToLibrary_SeeDownloadProgress`),
      }),
    ],
  });
}
function pg(e) {
  let { appid: t, session: n, setRemoteDownloadRequested: r } = e,
    i = qh(t, n.client_instanceid);
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsxs)(Kr, {
        onClick: () => {
          (i.mutateAsync(), r(!0));
        },
        children: [(0, q.jsx)(Ae, {}), L(`#Button_StartDownload`)],
      }),
      (0, q.jsx)(`div`, {
        className: ag,
        children: (0, q.jsx)(`a`, {
          href: `https://help.steampowered.com/faqs/view/1025-BD94-12FC-3409`,
          className: ng,
          children: L(`#Button_Learn`),
        }),
      }),
    ],
  });
}
function mg(e) {
  let {
    rgTagIDs: t,
    bShowEvenIfNoTags: n,
    bHideTitle: r,
    bLargeText: i,
    bNoStoreLinks: a,
  } = e;
  return t?.length > 0 || n
    ? (0, q.jsxs)(`div`, {
        className: C(bi, i ? Di : ``, `SaleTagBlockCtn`),
        children: [
          !r &&
            (0, q.jsx)(`div`, {
              className: C(`F3fTh-GlONs-`, `WidgetTagTitle`),
              children: P.Localize(`#GameHover_Tags`),
            }),
          t?.length > 0
            ? (0, q.jsx)(`div`, {
                className: C(Oi, `TagBox`),
                children: t.map((e) =>
                  (0, q.jsx)(gg, { tagid: e, bNoStoreLinks: a }, e),
                ),
              })
            : (0, q.jsx)(`div`, { children: P.Localize(`#Broadcast_None`) }),
        ],
      })
    : null;
}
function hg(e) {
  let { tagid: t, className: n } = e,
    r = kr(t, d.LANGUAGE);
  if (!r) return null;
  let i = ne(D(d.LANGUAGE)),
    a = `${d.STORE_BASE_URL}tags/${i}/${r}`;
  return (0, q.jsx)(em, {
    url: a,
    className: C(ki, `WidgetTag`, n),
    children: r,
  });
}
function gg(e) {
  let { tagid: t, className: n, bNoStoreLinks: r } = e,
    i = ne(D(d.LANGUAGE)),
    a = kr(t, d.LANGUAGE),
    o = `${d.STORE_BASE_URL}tags/${i}/${a}`;
  return a
    ? r
      ? (0, q.jsx)(`div`, { className: C(ki, `WidgetTag`, n), children: a })
      : (0, q.jsx)(em, {
          url: o,
          className: C(ki, `WidgetTag`, n),
          children: a,
        })
    : null;
}
export {
  ru as $,
  Qr as $n,
  da as $t,
  Vf as A,
  ba as An,
  ds as At,
  fd as B,
  ei as Bn,
  Vo as Bt,
  Uf as C,
  na as Cn,
  nl as Ct,
  jf as D,
  qi as Dn,
  Es as Dt,
  Yf as E,
  ia as En,
  ks as Et,
  Vd as F,
  ti as Fn,
  Qo as Ft,
  Lu as G,
  ai as Gn,
  La as Gt,
  ad as H,
  li as Hn,
  Ha as Ht,
  Pd as I,
  hi as In,
  Zo as It,
  qu as J,
  si as Jn,
  Ni as Jt,
  Q as K,
  Ei as Kn,
  Ma as Kt,
  Ed as L,
  ji as Ln,
  qo as Lt,
  $d as M,
  Hi as Mn,
  os as Mt,
  qd as N,
  xa as Nn,
  as as Nt,
  Af as O,
  la as On,
  Ds as Ot,
  Yd as P,
  Ai as Pn,
  $o as Pt,
  ku as Q,
  Fi as Qn,
  ua as Qt,
  Sd as R,
  Mi as Rn,
  Ko as Rt,
  Gf as S,
  Sa as Sn,
  il as St,
  Of as T,
  wa as Tn,
  As as Tt,
  Hu as U,
  ha as Un,
  Ra as Ut,
  id as V,
  oi as Vn,
  Ro as Vt,
  Bu as W,
  Ci as Wn,
  Ia as Wt,
  Nu as X,
  aa as Xn,
  ea as Xt,
  Mu as Y,
  di as Yn,
  $i as Yt,
  Au as Z,
  Si as Zn,
  Ti as Zt,
  Jf as _,
  oa as _n,
  Tl as _t,
  Wp as a,
  fi as an,
  Mr as ar,
  Yl as at,
  Df as b,
  vi as bn,
  Ml as bt,
  Qf as c,
  sa as cn,
  Lr as cr,
  Bl as ct,
  If as d,
  ga as dn,
  Xn as dr,
  Ll as dt,
  Ji as en,
  qr as er,
  tu as et,
  Ff as f,
  Zi as fn,
  Wn as fr,
  Rl as ft,
  Rf as g,
  yi as gn,
  Dl as gt,
  Bf as h,
  fa as hn,
  Fl as ht,
  Qp as i,
  ya as in,
  Vr as ir,
  Zl as it,
  Qd as j,
  _a as jn,
  ls as jt,
  Wf as k,
  ri as kn,
  Ts as kt,
  Xf as l,
  Ca as ln,
  Tr as lr,
  vl as lt,
  zf as m,
  va as mn,
  Mn as mr,
  Pl as mt,
  mg as n,
  xi as nn,
  Hr as nr,
  nu as nt,
  Tp as o,
  Yi as on,
  Fr as or,
  Gl as ot,
  kf as p,
  Qi as pn,
  Nn as pr,
  Nl as pt,
  Iu as q,
  wi as qn,
  ja as qt,
  em as r,
  ni as rn,
  Rr as rr,
  Ql as rt,
  $f as s,
  ma as sn,
  Nr as sr,
  Wl as st,
  hg as t,
  Xi as tn,
  Jr as tr,
  eu as tt,
  Lf as u,
  ca as un,
  kr as ur,
  Il as ut,
  Pf as v,
  ta as vn,
  El as vt,
  Hf as w,
  ii as wn,
  $c as wt,
  Mf as x,
  pa as xn,
  rl as xt,
  Nf as y,
  ra as yn,
  jl as yt,
  yd as z,
  _i as zn,
  Uo as zt,
};
