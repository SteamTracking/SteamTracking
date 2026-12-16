/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  At as e,
  Gt as t,
  Jt as n,
  Kt as r,
  P as i,
  Qt as a,
  U as o,
  W as s,
  Wt as c,
  X as l,
  Xt as u,
  Yt as d,
  Zt as f,
  _t as p,
  bt as m,
  cn as h,
  it as g,
  j as _,
  mt as v,
  pt as y,
  q as b,
  qt as x,
  rt as S,
  tn as C,
  ut as w,
  vt as T,
  yt as E,
  z as D,
} from "./chunk~de7f2df91c.js";
import {
  E as O,
  Et as ee,
  O as te,
  Pt as k,
  T as ne,
  bt as re,
  st as ie,
  t as A,
  vt as ae,
} from "./chunk~25a6634263.js";
import { a as oe, i as se, r as ce, t as le } from "./chunk~68b7e78d68.js";
import {
  A as ue,
  Ai as de,
  An as fe,
  Bn as pe,
  Cr as me,
  En as he,
  Fi as ge,
  Ht as _e,
  Ii as ve,
  Jt as ye,
  Pi as be,
  Pn as xe,
  Wi as Se,
  Wt as Ce,
  _n as we,
  br as Te,
  cn as Ee,
  dr as De,
  g as Oe,
  gn as j,
  l as ke,
  mn as Ae,
  p as je,
  tn as Me,
  tr as Ne,
  xn as Pe,
  yi as Fe,
  z as Ie,
} from "./chunk~1fa4b8f2ff.js";
import {
  A as Le,
  C as Re,
  E as ze,
  S as Be,
  T as Ve,
  _ as M,
  a as He,
  d as Ue,
  g as We,
  h as Ge,
  i as Ke,
  l as qe,
  m as Je,
  n as Ye,
  p as Xe,
  s as Ze,
  w as Qe,
  x as $e,
  y as et,
} from "./chunk~0a99e05c44.js";
import { n as tt, t as nt } from "./chunk~f23141dfba.js";
import {
  _ as rt,
  d as it,
  g as at,
  h as ot,
  o as st,
  v as ct,
  y as N,
} from "./chunk~c0bc1e08f9.js";
import { a as lt, i as ut, n as P } from "./chunk~f8b6a4beb3.js";
import { i as F } from "./chunk~8fb30ea08b.js";
import { t as I } from "./chunk~ede3e357a2.js";
import { t as L } from "./chunk~6257ebd2d4.js";
import { t as dt } from "./chunk~4406a7b793.js";
import { a as ft, d as pt } from "./chunk~428594b857.js";
import { i as mt, t as ht } from "./chunk~d9c3dab17a.js";
import {
  C as R,
  _ as gt,
  et as z,
  g as _t,
  k as B,
  lt as V,
  m as vt,
  tt as yt,
} from "./chunk~31ad425656.js";
import {
  F as bt,
  G as xt,
  H as St,
  K as Ct,
  W as wt,
  r as Tt,
  z as Et,
} from "./chunk~a825a84845.js";
import {
  J as Dt,
  K as Ot,
  L as kt,
  U as At,
  W as jt,
  X as Mt,
  Y as Nt,
  c as Pt,
  d as Ft,
  f as It,
  l as Lt,
  m as Rt,
  r as zt,
  s as Bt,
  t as Vt,
  u as Ht,
  w as Ut,
} from "./chunk~934e5cbcc5.js";
import { r as Wt, t as Gt } from "./chunk~b390ee0f78.js";
import { a as Kt, i as qt, o as Jt, t as Yt } from "./chunk~bd90a5fce7.js";
import { C as Xt } from "./chunk~44f252525d.js";
import { t as Zt } from "./chunk~90b9831ad2.js";
import { t as H } from "./chunk~e29b7ee76a.js";
import { a as Qt, i as $t, o as en, r as tn } from "./chunk~9a06851bec.js";
import { r as nn } from "./chunk~8681f5c764.js";
import { n as rn, t as an } from "./chunk~2201b8cb3d.js";
import { t as on } from "./chunk~92931c6310.js";
import { t as sn } from "./chunk~c55709d290.js";
import { t as cn } from "./chunk~eefd71512b.js";
import { r as ln } from "./chunk~38a44beba7.js";
import {
  c as un,
  i as dn,
  l as fn,
  s as pn,
  t as mn,
} from "./chunk~8ceeb46076.js";
import "./chunk~a6b9ae1345.js";
import { a as hn, i as gn, n as _n, t as vn } from "./chunk~7b4b9eb713.js";
import { C as yn, t as bn, w as xn } from "./chunk~2f8c67b4de.js";
import { t as Sn } from "./chunk~0278ae6236.js";
import { t as Cn } from "./chunk~ada233e34d.js";
function wn(e) {
  return !!e;
}
var U = h(e(), 1),
  Tn = (0, U.createContext)(void 0);
Tn.Provider;
function En() {
  let e = (0, U.useContext)(Tn);
  if (!e)
    throw Error(`called useActiveAccount outside of ActiveAccountProvider`);
  return e.useActiveAccount();
}
var W = h(a(), 1),
  G = T();
async function Dn(e, t) {
  let n = Dt(S.STORE_BASE_URL, t, g.country_code);
  return (await (await fetch(n)).json()).rgOwnedApps || [];
}
async function On(e, t, n) {
  return (await Dn(e, t)).includes(n);
}
function kn() {
  let e = P(),
    t = b.accountid;
  return I(An(e, t));
}
function An(e, t) {
  return {
    queryKey: Pn(t),
    queryFn: async () => {
      if (!t) return new Set();
      let n = await Dn(e, t);
      return new Set(n);
    },
    staleTime: 6e5,
  };
}
function jn(e, t, n) {
  return {
    queryKey: [`AccountOwnsApp`, t, n],
    queryFn: async () => (t ? await On(e, t, n) : !1),
    staleTime: 6e5,
  };
}
function Mn(e) {
  let t = P(),
    n = b.accountid,
    { data: r } = I(jn(t, n, e));
  return r === void 0 ? void 0 : r;
}
function Nn(e) {
  let t = F(),
    n = b.accountid;
  return U.useCallback(
    (r) => {
      t.setQueryData(Pn(n), (t) =>
        t ? new Set([...t.values(), ...r]) : e ? new Set(r) : void 0,
      );
    },
    [t, n, e],
  );
}
function Pn(e) {
  return [`AccountOwnedApps`, e ?? 0];
}
function Fn(e) {
  let { data: t } = M(e && `appid` in e ? void 0 : e),
    { data: n } = kn(),
    r;
  return (
    e && `appid` in e ? (r = [e.appid]) : t && (r = t.included_appids),
    r === void 0 || n === void 0 || r.length == 0
      ? { bIsOwned: void 0, unAppID: void 0 }
      : { bIsOwned: !r.some((e) => !n.has(e)), unAppID: r[0] }
  );
}
var In = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clanid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clanid: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            listid: { n: 2, br: x.readUint64String, bw: f.writeUint64String },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserInterface_CuratorData`;
    }
  },
  Ln = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.domain || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            domain: { n: 1, br: x.readString, bw: f.writeString },
            controller: { n: 2, br: x.readString, bw: f.writeString },
            method: { n: 3, br: x.readString, bw: f.writeString },
            submethod: { n: 4, br: x.readString, bw: f.writeString },
            feature: { n: 5, br: x.readString, bw: f.writeString },
            depth: { n: 6, br: x.readUint32, bw: f.writeUint32 },
            countrycode: { n: 7, br: x.readString, bw: f.writeString },
            webkey: { n: 8, br: x.readUint64String, bw: f.writeUint64String },
            is_client: { n: 9, br: x.readBool, bw: f.writeBool },
            curator_data: { n: 10, c: In },
            is_likely_bot: { n: 11, br: x.readBool, bw: f.writeBool },
            is_utm: { n: 12, br: x.readBool, bw: f.writeBool },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserInterface_NavData`;
    }
  };
function Rn(e) {
  let t = ut(),
    n = lt();
  return I(Vn(t.GetAnonymousServiceTransport(), n, e));
}
function zn(e) {
  return `LocalizedTagNames2_${e}`;
}
function Bn(e) {
  let t = {};
  return ((e?.tags || []).forEach(({ tagid: e, name: n }) => (t[e] = n)), t);
}
function Vn(e, t, n) {
  return {
    queryKey: [`LocalizedTagNames`, n],
    queryFn: async () => {
      let r = zn(n),
        i = await t.GetObject(r),
        a = E.Init(ft);
      (a.Body().set_language(n),
        i?.version_hash && a.Body().set_have_version_hash(i.version_hash));
      let o = await pt.GetTagList(e, a),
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
      return Bn(s);
    },
    staleTime: 36e5,
  };
}
function Hn(e, t) {
  let { data: n } = Rn(t);
  return n && n[e];
}
var K = {};
((K.arabic = () =>
  V(() => import(`./chunk~d5ba2f56ae.js`), [], import.meta.url)),
  (K.brazilian = () =>
    V(() => import(`./chunk~39c120e92a.js`), [], import.meta.url)),
  (K.bulgarian = () =>
    V(() => import(`./chunk~78cb7e4228.js`), [], import.meta.url)),
  (K.czech = () =>
    V(() => import(`./chunk~d8eff1052f.js`), [], import.meta.url)),
  (K.danish = () =>
    V(() => import(`./chunk~86d0580964.js`), [], import.meta.url)),
  (K.dutch = () =>
    V(() => import(`./chunk~005813ba41.js`), [], import.meta.url)),
  (K.english = () =>
    V(() => import(`./chunk~452b18c286.js`), [], import.meta.url)),
  (K.finnish = () =>
    V(() => import(`./chunk~acbdc00a18.js`), [], import.meta.url)),
  (K.french = () =>
    V(() => import(`./chunk~17125a4191.js`), [], import.meta.url)),
  (K.german = () =>
    V(() => import(`./chunk~52ab00b62c.js`), [], import.meta.url)),
  (K.greek = () =>
    V(() => import(`./chunk~cded0e728a.js`), [], import.meta.url)),
  (K.hungarian = () =>
    V(() => import(`./chunk~95e95aa3e8.js`), [], import.meta.url)),
  (K.indonesian = () =>
    V(() => import(`./chunk~1bf0266f4e.js`), [], import.meta.url)),
  (K.italian = () =>
    V(() => import(`./chunk~0080cf5344.js`), [], import.meta.url)),
  (K.japanese = () =>
    V(() => import(`./chunk~8b3750bb52.js`), [], import.meta.url)),
  (K.koreana = () =>
    V(() => import(`./chunk~2724a6c2c8.js`), [], import.meta.url)),
  (K.latam = () =>
    V(() => import(`./chunk~ef055f68a2.js`), [], import.meta.url)),
  (K.malay = () =>
    V(() => import(`./chunk~ca69d45f89.js`), [], import.meta.url)),
  (K.norwegian = () =>
    V(() => import(`./chunk~65c6814551.js`), [], import.meta.url)),
  (K.polish = () =>
    V(() => import(`./chunk~76a251fdd1.js`), [], import.meta.url)),
  (K.portuguese = () =>
    V(() => import(`./chunk~2483e21f7e.js`), [], import.meta.url)),
  (K.romanian = () =>
    V(() => import(`./chunk~9a3fef5eb3.js`), [], import.meta.url)),
  (K.russian = () =>
    V(() => import(`./chunk~e56e1e47d1.js`), [], import.meta.url)),
  (K.sc_schinese = () =>
    V(() => import(`./chunk~da6504af84.js`), [], import.meta.url)),
  (K.schinese = () =>
    V(() => import(`./chunk~ff125744c0.js`), [], import.meta.url)),
  (K.spanish = () =>
    V(() => import(`./chunk~e2f1f1b489.js`), [], import.meta.url)),
  (K.swedish = () =>
    V(() => import(`./chunk~190fdb38ac.js`), [], import.meta.url)),
  (K.tchinese = () =>
    V(() => import(`./chunk~643cb0252e.js`), [], import.meta.url)),
  (K.thai = () =>
    V(() => import(`./chunk~80a1517842.js`), [], import.meta.url)),
  (K.turkish = () =>
    V(() => import(`./chunk~7c426f534c.js`), [], import.meta.url)),
  (K.ukrainian = () =>
    V(() => import(`./chunk~170b3740ac.js`), [], import.meta.url)),
  (K.vietnamese = () =>
    V(() => import(`./chunk~57cbf4b218.js`), [], import.meta.url)));
async function Un(e) {
  if (K[e]) return await K[e]();
}
var Wn = st(Un),
  q = {
    PerYear: 31536e3,
    PerMonth: 2628e3,
    PerWeek: 604800,
    PerDay: 86400,
    PerHour: 3600,
    PerMinute: 60,
  };
function Gn(e, t, n) {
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
  return i.toLocaleDateString(H(), a);
}
function Kn(e, t) {
  let n = new Date(e * 1e3),
    r = { year: `numeric`, month: `short`, day: `numeric`, ...t };
  return n.toLocaleDateString(H(), r);
}
function qn(e) {
  let t = new Date();
  return (
    t.setHours(15),
    t.toLocaleTimeString(e, { hour: `numeric` }) ==
      t.toLocaleTimeString(e, { hour: `numeric`, hour12: !1 })
  );
}
function Jn(e, t, n) {
  let r = new Date(e * 1e3),
    i = { hour: `numeric`, minute: `2-digit`, hourCycle: `h23` },
    a = { hour: `numeric`, minute: `2-digit` },
    o = H(),
    s = { ...(t?.bForce24HourClock || qn(o[0]) ? i : a), ...n };
  return r.toLocaleTimeString(o, s);
}
function Yn(e) {
  return e.toLocaleDateString(H(), { month: `long`, year: `numeric` });
}
function Xn(e) {
  let t = Math.floor(e / q.PerYear),
    n = Math.floor(e / q.PerMonth),
    r = Math.floor((e % q.PerMonth) / q.PerDay),
    i = Math.floor((e % q.PerDay) / q.PerHour),
    a = Math.floor((e % q.PerHour) / q.PerMinute);
  return (
    (e %= q.PerMinute),
    t > 0
      ? Wn.Localize(`#TimeRemaining_MoreThanOneYear`)
      : n > 0
        ? Wn.Localize(`#TimeRemaining_MonthsDays`, n, r)
        : r > 0
          ? Wn.Localize(
              `#TimeRemaining_DaysHoursMinutes`,
              r,
              i.toString().padStart(2, `0`),
              a.toString().padStart(2, `0`),
            )
          : i > 0
            ? Wn.Localize(
                `#TimeRemaining_HoursMinutesSeconds`,
                i.toString().padStart(2, `0`),
                a.toString().padStart(2, `0`),
                e.toString().padStart(2, `0`),
              )
            : Wn.Localize(
                `#TimeRemaining_MinutesSeconds`,
                a.toString().padStart(2, `0`),
                e.toString().padStart(2, `0`),
              )
  );
}
var Zn = `qkhMGgZoiEA-`,
  Qn = `dR7N9Ozyb6k-`,
  $n = `_8j-XyEfRwfE-`;
function er(e) {
  let { children: t, ...n } = e;
  return (0, G.jsx)(Kt, {
    className: Zn,
    type: `button`,
    ...n,
    children: (0, G.jsx)(`span`, { children: t }),
  });
}
function tr(e) {
  let { children: t, ...n } = e;
  return (0, G.jsx)(Kt, {
    className: $n,
    type: `button`,
    ...n,
    children: (0, G.jsx)(`span`, { children: t }),
  });
}
function nr(e) {
  let { children: t, ...n } = e;
  return (0, G.jsx)(Kt, {
    className: Qn,
    type: `button`,
    ...n,
    children: (0, G.jsx)(`span`, { children: t }),
  });
}
var rr = h(dt(), 1),
  ir = h(ee(), 1),
  ar = `700px`;
function or() {
  return window.innerWidth < parseInt(ar);
}
function sr() {
  let e = ne();
  return (
    U.useEffect(
      () => (
        window.addEventListener(`resize`, e),
        () => window.removeEventListener(`resize`, e)
      ),
      [e],
    ),
    window.innerWidth < parseInt(ar)
  );
}
var cr = `_8Wp5WbqAbJA-`,
  lr = `UYfcYZDtfbs-`,
  ur = `O-TsWDon65A-`,
  dr = `E8DrK8oV4Hs-`,
  fr = `XTfMA1ObAn4-`,
  pr = `-Rv33oXsbT0-`,
  mr = `MN6Xv-pm6i8-`,
  hr = `uvLRAREPa4E-`,
  gr = `UFAsjplGzxc-`,
  _r = `vL-XYGsLedM-`,
  vr = `aCttqIa8NC4-`,
  yr = `ncKEDk26SHQ-`,
  br = `fNtXEMzHz58-`,
  xr = `jrHvWWIOlw4-`,
  Sr = `FOKKfGVYUDk-`,
  Cr = `OClIuwfiMKQ-`,
  wr = `ZLlm68-AqhM-`,
  Tr = `raYV6Y-MQ7I-`,
  Er = `IWFCYfhR05U-`,
  Dr = `KtOQKgU1W5w-`,
  Or = `jXpKqo3-cWA-`,
  kr = `QwN0eH2k0O0-`,
  Ar = `sgCiKk3DUeg-`,
  jr = `A8oyzoRvWQ8-`,
  Mr = `V7rq-SSC9xQ-`,
  Nr = `pNXxwljIaD8-`,
  Pr = `lsjYiHotCwA-`,
  Fr = `iVV26V5rbpU-`,
  Ir = `XosTQwEOBO0-`,
  Lr = `ITE-CUK3U10-`,
  Rr = `BZ9dZKOmXqE-`,
  zr = `zMMJGDB8n-o-`,
  Br = `XPrPiD27WdE-`,
  Vr = `R0sGSaFdUWo-`,
  Hr = `PON8X0ze5G8-`,
  Ur = `rfhpla0PGMA-`,
  J = `OySWwOLLxFc-`,
  Wr = `tkR3-aHpyI4-`,
  Gr = `yyrI0Nka69I-`,
  Kr = `D3fuhd6kG6I-`,
  qr = `Xk-QP-zS-18-`,
  Jr = `I9cM1cZTYqc-`,
  Yr = `LkW8eRLttsM-`,
  Xr = `_4KL8m0wDedE-`,
  Zr = `E3GBmOK5lMc-`,
  Qr = `lOHW8g-YyoY-`,
  $r = `Ybt9EqGhaaU-`,
  ei = `RQzfcqJK1Eg-`,
  ti = `_0MLgqm-W-nA-`,
  ni = `iwrzh-mg8hE-`,
  ri = `-G-r65tUoo0-`,
  ii = `qVhohSfcErA-`,
  ai = `GqNlebj1uds-`,
  oi = `oqhyMK1Krt0-`,
  si = `GRw4r5TpD5s-`,
  ci = `mspnwaz0EAg-`,
  li = `_06Z7Ej-J6OU-`,
  ui = `lO9B4Ti6gBk-`,
  di = `lkVpo86MFuI-`,
  fi = `chTH6btujQ0-`,
  pi = `_96v5CHkkJJY-`,
  mi = `GxypNLhVZWE-`,
  hi = `BD3vXqZ-6yI-`,
  gi = `l9by-6sJDpM-`,
  _i = `LCYi5cxHqgI-`,
  vi = `ZuMhm9DQqbw-`,
  yi = `eASrfjoxe3o-`,
  bi = `ppO76q5Y-Zg-`,
  xi = `WWolAsqP274-`,
  Si = `RIck6AI1vX8-`,
  Ci = `Sndyr6iqn8g-`,
  wi = `qUsoY9s6daM-`,
  Ti = `tUIs-i3NWoU-`,
  Ei = `_8o-dkC5O1co-`,
  Di = `v7ul8g8zqHs-`,
  Oi = `-cW4bgqyLAo-`,
  ki = `aN31caRmRcQ-`,
  Ai = `tobj1evrU4w-`,
  ji = `RAahmG4F6sc-`,
  Mi = `GL0tHV4bOk8-`,
  Ni = `LPcYz6LIoNo-`,
  Pi = `IPcip0GPG-I-`,
  Fi = `GCeo-xmfx1A-`,
  Ii = 6,
  Li = 1e3,
  Ri = (function (e) {
    return (
      (e[(e.k_ETrailerGrowAmount_None = 0)] = `k_ETrailerGrowAmount_None`),
      (e[(e.k_ETrailerGrowAmount_Implicit = 1)] =
        `k_ETrailerGrowAmount_Implicit`),
      (e[(e.k_ETrailerGrowAmount_Medium = 2)] = `k_ETrailerGrowAmount_Medium`),
      e
    );
  })({});
function zi(e) {
  let { id: t, active: n, bIsHoverMode: r, eGrowOnActivate: i } = e,
    { data: a } = M(t),
    o = U.useRef(0),
    c = U.useRef(null);
  U.useLayoutEffect(() => {
    n && c.current && (c.current.currentTime = o.current);
  }, [n]);
  let l = (e) => {
      o.current = e.currentTarget.currentTime;
    },
    u = Ct(t),
    d = n && !u ? t : void 0,
    f = xt(d),
    p = xt(d, !0);
  if ((r && s.IN_MOBILE) || !n || !a || !a.visible) return null;
  if (u) return (0, G.jsx)(Vi, { id: t });
  if (!f) return null;
  let m = f.filter(Bi);
  if (m.length === 0)
    return p?.some(Bi)
      ? (0, G.jsx)(Vi, { id: t })
      : a && a.related_items?.parent_appid && (a.type == 1 || a.type == 12)
        ? (0, G.jsx)(zi, { ...e, id: { appid: a.related_items.parent_appid } })
        : null;
  let h;
  switch (i) {
    case 1:
      h = Ni;
      break;
    case 2:
      h = Pi;
  }
  let g = m[0];
  return (0, G.jsx)(`video`, {
    className: (0, ir.default)(Mi, h),
    loop: !0,
    muted: !0,
    controls: !1,
    autoPlay: !0,
    ref: c,
    playsInline: !0,
    onTimeUpdate: l,
    children: (0, G.jsx)(Hi, { trailer: g }),
  });
}
function Bi(e) {
  return !!e.microtrailer && e.microtrailer.length > 0;
}
function Vi(e) {
  let { id: t } = e,
    { data: n } = Re(t),
    [r, i] = U.useState(0),
    a = U.useMemo(
      () =>
        [...(n?.all_ages_screenshots || [])]
          .sort((e, t) => e.ordinal - t.ordinal)
          .slice(0, Ii),
      [n],
    );
  return (
    O(() => {
      a.length > 0 && i((e) => (e + 1) % a.length);
    }, Li),
    a.length == 0
      ? null
      : (0, G.jsx)(`div`, {
          className: Mi,
          children: a.map((e, t) =>
            (0, G.jsx)(
              `img`,
              {
                className: (0, ir.default)(Fi, t == r && `_8Ek7qtVBxvk-`),
                src: jt(e, `600x338`),
                alt: ``,
              },
              e.filename,
            ),
          ),
        })
  );
}
function Hi(e) {
  let { trailer: t } = e;
  return !t || !t.microtrailer
    ? null
    : (0, G.jsx)(G.Fragment, {
        children: t.microtrailer?.map((e) =>
          s.IN_CLIENT && e.type == `video/mp4`
            ? null
            : (0, G.jsx)(
                `source`,
                { src: St(t, e.filename || ``), type: e.type },
                e.filename,
              ),
        ),
      });
}
function Ui(e) {
  return e
    ? !!(
        e.related_items &&
        e.related_items.standalone_demo_appid &&
        e.related_items.standalone_demo_appid.length > 0 &&
        e.related_items.standalone_demo_appid[0]
      )
    : !1;
}
function Wi(e) {
  return !e || !e.related_items?.standalone_demo_appid
    ? []
    : e.related_items?.standalone_demo_appid;
}
function Gi(e) {
  if (!e) return ``;
  if (e && e.is_coming_soon) {
    if (e.coming_soon_display) return Et(e);
    if (e.custom_release_date_message) return e.custom_release_date_message;
    let t = e.steam_release_date;
    return t
      ? e.is_abridged_release_date
        ? Yn(new Date(t * 1e3))
        : Kn(t)
      : ``;
  }
  let t = e.steam_release_date;
  return ((t ||= e.original_release_date), t ? Kn(t) : ``);
}
function Ki(e, t = !1) {
  if (e.is_coming_soon && !t) return 0;
  let n = e.steam_release_date;
  return ((n ||= e.original_release_date), n);
}
var qi = 7;
function Ji(e, t) {
  if (!e) return !1;
  let n = Ki(e);
  return n ? !e.is_coming_soon && n + qi * q.PerDay > t : !1;
}
function Yi(e, t) {
  return !!(e && e.is_coming_soon && t && t.packageid);
}
var Y = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid_giftee || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid_giftee: { n: 1, br: x.readInt32, bw: f.writeInt32 },
            gift_message: { n: 2, c: Xi },
            time_scheduled_send: { n: 3, br: x.readInt32, bw: f.writeInt32 },
            email_giftee: { n: 4, br: x.readString, bw: f.writeString },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CartGiftInfo`;
    }
  },
  Xi = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gifteename || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gifteename: { n: 1, br: x.readString, bw: f.writeString },
            message: { n: 2, br: x.readString, bw: f.writeString },
            sentiment: { n: 3, br: x.readString, bw: f.writeString },
            signature: { n: 4, br: x.readString, bw: f.writeString },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CartGiftMessage`;
    }
  },
  X = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.amount_in_cents || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readInt64String,
              bw: f.writeInt64String,
            },
            currency_code: { n: 2, br: x.readInt32, bw: f.writeInt32 },
            formatted_amount: { n: 3, br: x.readString, bw: f.writeString },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CartAmount`;
    }
  },
  Zi = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.couponid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            couponid: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            gidcoupon: {
              n: 2,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            title: { n: 5, br: x.readString, bw: f.writeString },
            coupon_description: { n: 6, br: x.readString, bw: f.writeString },
            large_icon_url: { n: 7, br: x.readString, bw: f.writeString },
            discount_pct: { n: 8, br: x.readInt32, bw: f.writeInt32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CartCoupon`;
    }
  },
  Qi = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.context || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            context: { n: 2, c: ot },
            data_request: { n: 3, c: at },
            gift_info: { n: 4, c: Y },
            gidshoppingcart: {
              n: 1,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            gidreplayoftransid: {
              n: 5,
              br: x.readFixed64String,
              bw: f.writeFixed64String,
            },
            for_init_purchase: { n: 6, br: x.readBool, bw: f.writeBool },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Request`;
    }
  },
  $i = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.cart_items || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            cart_items: { n: 1, c: ea, r: !0, q: !0 },
            estimated_totals: { n: 5, c: ia },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Response`;
    }
  },
  ea = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_item_id || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [15], null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            item_id: { n: 2, c: N },
            store_item: { n: 3, c: ct },
            gift_info: { n: 4, c: Y },
            errors: { n: 5, c: ta },
            warnings: { n: 6, c: na },
            subtotal: { n: 7, c: X },
            price_when_added: { n: 8, c: X },
            original_price: { n: 9, c: X },
            coupon_applied: { n: 10, c: Zi },
            coupon_discount: { n: 11, c: X },
            can_purchase_as_gift: { n: 12, br: x.readBool, bw: f.writeBool },
            restrict_add_additional_to_cart: {
              n: 13,
              br: x.readBool,
              bw: f.writeBool,
            },
            quantity: { n: 14, br: x.readUint32, bw: f.writeUint32 },
            included_packageids: {
              n: 15,
              r: !0,
              q: !0,
              br: x.readUint32,
              pbr: x.readPackedUint32,
              bw: f.writeRepeatedUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Response_CartItem`;
    }
  },
  ta = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.owned_appids || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1, 2, 11], null));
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
              br: x.readInt32,
              pbr: x.readPackedInt32,
              bw: f.writeRepeatedInt32,
            },
            duplicate_appids_in_cart: {
              n: 2,
              r: !0,
              q: !0,
              br: x.readInt32,
              pbr: x.readPackedInt32,
              bw: f.writeRepeatedInt32,
            },
            unavailable_in_country: { n: 3, br: x.readBool, bw: f.writeBool },
            invalid_coupon: { n: 4, br: x.readBool, bw: f.writeBool },
            invalid_coupon_for_item: { n: 5, br: x.readBool, bw: f.writeBool },
            coupon_exclusive_promo: { n: 6, br: x.readBool, bw: f.writeBool },
            cannot_purchase_as_gift: { n: 7, br: x.readBool, bw: f.writeBool },
            invalid_item: { n: 8, br: x.readBool, bw: f.writeBool },
            too_many_in_cart: { n: 9, br: x.readBool, bw: f.writeBool },
            has_existing_billing_agreement: {
              n: 10,
              br: x.readBool,
              bw: f.writeBool,
            },
            missing_must_own_appids: {
              n: 11,
              r: !0,
              q: !0,
              br: x.readInt32,
              pbr: x.readPackedInt32,
              bw: f.writeRepeatedInt32,
            },
            adult_content_restricted: {
              n: 12,
              br: x.readBool,
              bw: f.writeBool,
            },
            commercial_license_restricted: {
              n: 13,
              br: x.readBool,
              bw: f.writeBool,
            },
            gift_not_valid_for_recipient_region: {
              n: 14,
              br: x.readBool,
              bw: f.writeBool,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Response_CartItem_Errors`;
    }
  },
  na = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.owned_appids || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1, 2, 3], null));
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
              br: x.readInt32,
              pbr: x.readPackedInt32,
              bw: f.writeRepeatedInt32,
            },
            owned_appids_extra_copy: {
              n: 2,
              r: !0,
              q: !0,
              br: x.readInt32,
              pbr: x.readPackedInt32,
              bw: f.writeRepeatedInt32,
            },
            appids_in_mastersub: { n: 3, c: ra, r: !0, q: !0 },
            price_has_changed: { n: 4, br: x.readBool, bw: f.writeBool },
            non_refundable: { n: 5, br: x.readBool, bw: f.writeBool },
            gift_recipient_higher_price: {
              n: 6,
              br: x.readBool,
              bw: f.writeBool,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Response_CartItem_Warnings`;
    }
  },
  ra = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.cart_appid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            cart_appid: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            mastersub_appid: { n: 2, br: x.readUint32, bw: f.writeUint32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Response_CartItem_Warnings_AppInMasterSub`;
    }
  },
  ia = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.subtotal || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            subtotal: { n: 1, c: X },
            wallet_balance: { n: 2, c: X },
            exceeding_wallet_balance: { n: 3, c: X },
            remaining_wallet_balance: { n: 4, c: X },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_ValidateCart_Response_EstimatedTotals`;
    }
  },
  aa = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.item_ids || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { item_ids: { n: 1, c: N, r: !0, q: !0 } },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_GetFriendOwnershipForGifting_Request`;
    }
  },
  oa = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.ownership_info || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { ownership_info: { n: 1, c: ca, r: !0, q: !0 } },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_GetFriendOwnershipForGifting_Response`;
    }
  },
  sa = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [4, 5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            already_owns: { n: 2, br: x.readBool, bw: f.writeBool },
            wishes_for: { n: 3, br: x.readBool, bw: f.writeBool },
            partial_owns_appids: {
              n: 4,
              r: !0,
              q: !0,
              br: x.readUint32,
              pbr: x.readPackedUint32,
              bw: f.writeRepeatedUint32,
            },
            partial_wishes_for: {
              n: 5,
              r: !0,
              q: !0,
              br: x.readUint32,
              pbr: x.readPackedUint32,
              bw: f.writeRepeatedUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_GetFriendOwnershipForGifting_Response_FriendOwnership`;
    }
  },
  ca = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.item_id || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            item_id: { n: 1, c: N },
            friend_ownership: { n: 2, c: sa, r: !0, q: !0 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_GetFriendOwnershipForGifting_Response_OwnershipInfo`;
    }
  },
  la = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.item_id || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { item_id: { n: 1, c: N } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_AddFreeLicense_Request`;
    }
  },
  ua = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.packageids_added || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1, 2], null));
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
              br: x.readUint32,
              pbr: x.readPackedUint32,
              bw: f.writeRepeatedUint32,
            },
            appids_added: {
              n: 2,
              r: !0,
              q: !0,
              br: x.readUint32,
              pbr: x.readPackedUint32,
              bw: f.writeRepeatedUint32,
            },
            purchase_result_detail: {
              n: 3,
              br: x.readUint32,
              bw: f.writeUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CCheckout_AddFreeLicense_Response`;
    }
  },
  da;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`Checkout.ValidateCart#1`, m(Qi, t, n), $i, {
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
      m(aa, t, n),
      oa,
      {
        bConstMethod: !0,
        ePrivilege: 1,
        rgBrowserAPISites: [`store`, `checkout`],
      },
    );
  }
  e.GetFriendOwnershipForGifting = n;
  function r(e, t, n) {
    return e.SendMsg(`Checkout.AddFreeLicense#1`, m(la, t, n), ua, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`, `store`, `checkout`],
    });
  }
  e.AddFreeLicense = r;
})((da ||= {}));
function fa(e) {
  let t = F(),
    n = b.accountid;
  return U.useCallback(
    (r) => {
      t.setQueryData(pa(n), (t) =>
        t ? new Set([...t.values(), ...r]) : e ? new Set(r) : void 0,
      );
    },
    [t, n, e],
  );
}
function pa(e) {
  return [`AccountOwnedPackages`, e ?? 0];
}
function ma(e) {
  let t = P(),
    n = Nn(),
    r = fa();
  return L({
    mutationFn: () => ha(t, e),
    onSuccess(e) {
      let [
        t,
        { packageids_added: i, appids_added: a, purchase_result_detail: o },
      ] = e;
      (a && n(a), i && r(i));
    },
  });
}
async function ha(e, t) {
  let n = E.Init(la);
  n.Body().set_item_id(N.fromObject(t));
  let r = await da.AddFreeLicense(e, n);
  return [r.GetEResult(), r.Body().toObject()];
}
var ga = `PFP2RDjCi0w-`,
  _a = `Cbfoq6WaXq4-`,
  va = `_4lcICEhYuQw-`,
  ya = `unoV6P6DXbM-`,
  ba = `p8d03I0RAAs-`,
  xa = `brHZRAeRCnw-`,
  Sa = `hATzo-Hjaaw-`,
  Ca = `_7vEy4qHpqHo-`,
  wa = `KoUJweWUwjY-`,
  Ta = `XAGO1LWGig0-`,
  Ea = `uN9-XHR7odQ-`,
  Da = `CnbkzZzYDxs-`,
  Oa = `_8UjVVV-S-j8-`,
  ka = `k0yt-Gxhbs4-`,
  Aa = `io6uTUtzW-A-`,
  ja = `_58-zzK2uRws-`,
  Ma = `mGygcOFcFcQ-`,
  Na = `mW8gl4NPYGg-`,
  Pa = `X9907eDQcow-`,
  Fa = `GwjmtMACpAo-`,
  Ia = `S8JsHzHuIMA-`,
  La = `_4nNWbL6J2cI-`,
  Ra = `Djw7Ta0NL0Q-`,
  za = `u-mW6oZelJ4-`,
  Ba = `j0BUhYRjGwM-`,
  Va = `I-L7P5K0HUM-`,
  Ha = `VYzpavMEA5M-`,
  Ua = `iXn31HpcmTo-`;
function Wa(e) {
  let { id: t, bTruncateTotalReviews: n, bShowTooltip: r } = e,
    { data: i } = Be(t),
    { data: a } = M(t),
    o = Gt(t),
    { data: c } = M(o),
    { data: l } = Mt();
  if (!i || !a || (a.type == 1 && !Ui(c))) return null;
  let u = i.summary_unfiltered || i.summary_filtered,
    d = `#ReviewScore_UserReviewScoreAria`,
    f = !1,
    p = z.Localize(`#Language_` + s.LANGUAGE);
  if (
    (Ga(l?.preferences?.review_score_preference) &&
      (i.summary_language_specific
        ? ((f = !0),
          (d = `#ReviewScore_UserReviewScoreAria_LanguageSpecific`),
          (u = i.summary_language_specific))
        : (u = i.summary_filtered)),
    !u || !u.review_score)
  )
    return null;
  let m = Ra;
  m =
    u.review_score > 0 && u.review_score < 5
      ? za
      : u.review_score == 5
        ? Ba
        : Va;
  let h = `${s.STORE_BASE_URL}app/${a.appid}/#app_reviews_hash`,
    g = (0, G.jsxs)(`div`, {
      className: _(La, m),
      children: [
        (0, G.jsx)(`div`, {
          className: Ha,
          "aria-label": z.Localize(d, u.review_score_label, p),
          children: u.review_score_label,
        }),
        (0, G.jsxs)(`div`, {
          className: Ia,
          "aria-label": z.Localize(
            `#GameHover_UserReviewCount`,
            u.review_count.toLocaleString(H()),
          ),
          children: [
            `(`,
            n
              ? `(` + u.review_count.toLocaleString(H()) + `)`
              : f
                ? z.Localize(
                    `#GameHover_UserReviewCount_Lang`,
                    u.review_count.toLocaleString(H()),
                    p,
                  )
                : z.Localize(
                    `#GameHover_UserReviewCount`,
                    u.review_count.toLocaleString(H()),
                  ),
            `)`,
          ],
        }),
        !n &&
          (0, G.jsxs)(`div`, {
            className: `ZBPprMOYoMs-`,
            children: [` `, z.Localize(`#GameHover_UserReviewsHeader`)],
          }),
      ],
    }),
    v = `#ReviewScore_PercentPositive`;
  if (a.item_type === 2) v = `#ReviewScore_PercentPositive_bundle`;
  else if (a.item_type === 0)
    switch (a.type) {
      case 6:
        v = `#ReviewScore_PercentPositive_software`;
        break;
      case 7:
        v = `#ReviewScore_PercentPositive_video`;
        break;
      case 10:
        v = `#ReviewScore_PercentPositive_hardware`;
        break;
      case 8:
        v = `#ReviewScore_PercentPositive_series`;
    }
  return (0, G.jsx)($, {
    url: h,
    className: _(Fa, `ReviewScore`),
    children:
      r && u.percent_positive != null && u.review_count != null && v
        ? (0, G.jsx)(we, {
            bTopmost: !0,
            toolTipContent: z.Localize(v, u.percent_positive, u.review_count),
            children: g,
          })
        : g,
  });
}
function Ga(e) {
  return e === void 0 || e === 0 || e === 2;
}
async function Ka(e, t) {
  let n = Dt(S.STORE_BASE_URL, t, g.country_code);
  return (await (await fetch(n)).json()).rgWishlist || [];
}
function qa() {
  let e = P(),
    t = b.accountid;
  return I(Ja(e, t));
}
function Ja(e, t) {
  return {
    queryKey: Za(t),
    queryFn: async () => {
      if (!t) return new Set();
      let n = await Ka(e, t);
      return new Set(n);
    },
    staleTime: 6e5,
  };
}
function Ya(e) {
  let { data: t } = qa();
  return t === void 0 || e == null ? void 0 : t.has(e);
}
function Xa() {
  let e = F(),
    t = b.accountid;
  return (n, r) => {
    e.setQueryData(Za(t), (e) => {
      if (!e) return;
      let t = new Set(e);
      if (r) for (let e of r) t.delete(e);
      if (n) for (let e of n) t.add(e);
      return t;
    });
  };
}
function Za(e) {
  return [`AccountWishlistApps`, e ?? 0];
}
function Qa(e, t, n) {
  let r = Xa(),
    i = g.accountid;
  return L({
    mutationKey: [`useUpdateWishlist`, e, i, t],
    mutationFn: async () => {
      if (e == null) return;
      let r =
          S.STORE_BASE_URL +
          `api/` +
          (t ? `addtowishlist` : `removefromwishlist`),
        i = new FormData();
      (i.append(`appid`, `` + e),
        i.append(`sessionid`, l()),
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
      Nt();
    },
  });
}
function $a(e) {
  let {
      id: t,
      snr: n,
      classOverride: r,
      styleOverride: i,
      bShowInGamepadUI: a,
    } = e,
    { data: o } = M(t),
    { elDialogElement: s, fnShowLogonDialog: c } = Qc(),
    [l, u] = (0, U.useState)(() => {
      if (o && (o.type == 1 || o.type == 12) && o.related_items?.parent_appid)
        return o.related_items?.parent_appid;
      if (t && `appid` in t) return t.appid;
    }),
    d = Wt(l),
    f = Ya(l),
    { bIsOwned: p } = Fn(d),
    [m, h] = (0, U.useState)(!1),
    v = on(`GameHoverWishlistButton`),
    { mutateAsync: y } = Qa(l, !f, n);
  (0, U.useEffect)(() => {
    t &&
      `appid` in t &&
      (o?.type == 1 || o?.type == 12) &&
      u(o.related_items?.parent_appid || t.appid);
  }, [o, t]);
  let b = (0, U.useCallback)(
    async (e) => {
      g.logged_in
        ? (e.preventDefault(),
          e.stopPropagation(),
          h(!0),
          await y(),
          v.token.reason || h(!1))
        : c();
    },
    [v.token.reason, c, y],
  );
  return p && o?.type != 10
    ? null
    : (0, G.jsxs)(yt, {
        className: _(wa, a && `B7tWNVp-vns-`, r),
        onActivate: b,
        style: i,
        children: [
          f ? (0, G.jsx)(ge, {}) : (0, G.jsx)(ve, {}),
          (0, G.jsx)(`div`, {
            className: _(Ta, m && `u8yceEMO9LM-`, `WishlistButtonText`),
            children: z.Localize(
              f ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`,
            ),
          }),
          s,
        ],
      });
}
var eo = U.createContext({
  AddImpression: () => {
    console.log(`Impression Tracking not enabled`);
  },
  BIsValid: () => !1,
});
function to() {
  return U.useContext(eo);
}
function no(e) {
  let { appID: t, feature: n, depth: r, children: i } = e,
    a = en(n, r),
    o = to(),
    [s, c] = U.useState(void 0),
    l = U.useCallback(
      (e) => {
        e.isIntersecting &&
          c((e) => (e?.appID == t && e?.snr == a ? e : { appID: t, snr: a }));
      },
      [t, a],
    );
  (0, U.useEffect)(() => {
    s && s.appID != null && o.AddImpression(s.appID, s.snr);
  }, [o, s]);
  let u = vt(l),
    d = t && (!s || (s.appID != t && s.snr != a)),
    f = re(i.props.ref, d ? u : void 0);
  return U.cloneElement(i, { ref: f });
}
function ro(e) {
  return e == 2 ? `bundle` : e == 1 ? `sub` : `app`;
}
function io(e, t) {
  let n = t || +!!e;
  return [!!n, n];
}
var ao = (e) => {
  let { appid: t } = e,
    n = (0, G.jsx)(`div`, {
      className: `ImpressionTrackedElement`,
      children: e.children,
    });
  return t ? (0, G.jsx)(no, { appID: t, children: n }) : n;
};
function oo(e) {
  let { id: t } = e,
    { data: n } = Ve(t);
  return n
    ? (0, G.jsx)(`div`, {
        className: ja,
        children: (0, G.jsx)(`div`, {
          className: Ma,
          children: n
            .slice(0, 10)
            .filter((e) => e.tagid)
            .map((e) =>
              (0, G.jsx)(
                _p,
                { tagid: e.tagid, className: Na },
                `tag_` + e.tagid,
              ),
            ),
        }),
      })
    : null;
}
function so(e) {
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
    g = Eu(),
    v =
      d &&
      (() => {
        (g?.(), d());
      }),
    [y, b] = (0, U.useState)(!1),
    [x, S] = (0, U.useState)(``),
    C = (e) => S(`translateY( -${e?.clientHeight || 0}px )`),
    { data: w } = M(t),
    { data: T } = Xe(n),
    E = !f && !o && !a,
    D = w && w.item_type == 0,
    [O, ee] = io(l, u);
  return (0, G.jsxs)(`div`, {
    className: Ea,
    style: { transform: s && y ? x : `` },
    onMouseEnter: () => b(!0),
    onFocus: () => b(!0),
    onMouseLeave: () => b(!1),
    onBlur: () => b(!1),
    children: [
      (0, G.jsxs)(`a`, {
        href: i,
        className: xa,
        onClick: (e) => {
          m && e.preventDefault();
        },
        "aria-disabled": m,
        children: [
          T &&
            (0, G.jsx)(`div`, {
              className: `JsLUT-ZChQQ-`,
              children: (0, G.jsx)(`div`, {
                className: _(`-G728TP4qEc-`, `AWrycDVaY80-`),
                children: (0, G.jsx)(`img`, {
                  loading: `lazy`,
                  src: At(T, `header`),
                  alt: w?.name,
                }),
              }),
            }),
          !c &&
            !f &&
            (0, G.jsx)(`div`, {
              className: `Er5Gw2jrA3A-`,
              children: (0, G.jsx)(go, { id: t, onlyOneDiscountPct: !0 }),
            }),
        ],
      }),
      (0, G.jsx)(`div`, {
        className: Da,
        ref: C,
        children: (0, G.jsxs)(`div`, {
          className: ka,
          children: [
            (0, G.jsx)(`a`, {
              href: i,
              onClick: (e) => {
                m && e.preventDefault();
              },
              "aria-disabled": m,
              children: (0, G.jsx)(`div`, {
                className: Aa,
                children: w?.name || r,
              }),
            }),
            h && (0, G.jsx)(lo, { id: t }),
            (0, G.jsx)(oo, { id: t }),
            !O && (0, G.jsx)(Wa, { id: t }),
            !(O || !E) &&
              (0, G.jsxs)(`div`, {
                className: `N6R56w3oY8s-`,
                children: [
                  (0, G.jsx)(po, { id: t, strClassName: `aRGldfNGEPM-` }),
                  (0, G.jsx)(co, { id: t }),
                ],
              }),
            o && (0, G.jsx)(cc, { id: t, className: `mVkwv5PYwMg-` }),
            !!(O && D) &&
              (0, G.jsx)(rn, { id: t, compatibility: ee, onShowDialog: v }),
            !!a && a,
            f &&
              D &&
              t &&
              `appid` in t &&
              t.appid &&
              (0, G.jsx)(Mo, { appid: t.appid, bIsMuted: !1 }),
            p && (0, G.jsx)(nu, { nCreatorAccountID: p }),
          ],
        }),
      }),
    ],
  });
}
function co(e) {
  let { id: t } = e,
    { data: n } = $e(t);
  if (!n) return null;
  let r = Gi(n);
  return (0, G.jsx)(`div`, { className: Pa, children: r });
}
function lo(e) {
  let { id: t } = e,
    { data: n } = Je(t);
  return n
    ? (0, G.jsx)(`div`, { className: Oa, children: n?.short_description })
    : null;
}
function uo(e) {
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
    { data: l } = ze(t),
    { data: u } = Re(t),
    d = l === void 0 && u === void 0,
    [f] = io(!!a, o);
  return (0, G.jsxs)(`div`, {
    className: _(ga, d && `dNo27dzDPfI-`, Xr, i && `djLCJl8FKv8-`),
    children: [
      (0, G.jsxs)(`a`, {
        href: r,
        className: _a,
        children: [
          !(!s || f) && (0, G.jsx)($a, { id: n, snr: e.strSNR }),
          !(!c || f) && (0, G.jsx)(yl, { id: n, snr: e.strSNR }),
          t && (0, G.jsx)(mu, { id: t }),
        ],
      }),
      (0, G.jsx)(so, { ...e }),
    ],
  });
}
function fo(e) {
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
    { data: b } = M(t),
    x = D(),
    [S, C, w] = te(),
    { strStoreURL: T, snr: E } = Lo(b, o);
  if ((!b && !n) || x) return (0, G.jsx)(G.Fragment, { children: u });
  let O = t;
  b &&
    b.item_type == 1 &&
    b.included_appids?.length == 1 &&
    (O = { appid: b.included_appids[0] });
  let ee = Au() == `hiding`,
    k;
  r || (k = v ?? (b ? T : void 0));
  let [, ne] = io(p, m),
    re;
  ne != 0 && b?.appid && b?.item_type == 0 && (re = b.appid);
  let ie = (0, G.jsx)(uo, {
      id: t,
      displayID: O,
      name: n,
      bPreventNavigation: r,
      strStoreUrl: k,
      elElementToAppend: i,
      bShowDemoButton: a,
      bShowDeckCompatibilityDialog: p,
      eHardwareCompatibilityDisplay: m,
      bHideBottomHalf: ee,
      bHidePrice: s,
      bUseSubscriptionLayout: c,
      strSNR: E,
      nCreatorAccountID: d,
      bShowWishlistButton: h,
      bShowIgnoreButton: g,
      bShowDescription: _,
      onShowDeckCompatibilityDialog: re ? C : void 0,
    }),
    A = k && !v ? (0, G.jsx)(`a`, { href: k, children: u }) : u;
  return (0, G.jsxs)(G.Fragment, {
    children: [
      (0, G.jsx)(Du, {
        hoverContent: ie,
        nWidthMultiplier: f,
        ...y,
        children: A,
      }),
      re &&
        (0, G.jsx)(an, {
          nAppID: re,
          appName: b?.name || n,
          startingTab: ne,
          active: S,
          closeModal: w,
        }),
    ],
  });
}
function po(e) {
  let { id: t, strClassName: n, bMinimizePlatforms: r, bHideWindows: i } = e,
    { data: a } = Qe(t);
  if (!a) return null;
  if (r) {
    let e = i
      ? null
      : a?.windows &&
        (0, G.jsx)(`span`, {
          title: z.Localize(`#Platform_Windows`),
          children: (0, G.jsx)(be, {
            "aria-label": z.Localize(`#Platform_Windows`),
          }),
        });
    return (
      s.PLATFORM === `linux` && a?.steamos_linux
        ? (e = (0, G.jsx)(`span`, {
            title: z.Localize(`#Platform_Linux`),
            children: (0, G.jsx)(Fe, {
              "aria-label": z.Localize(`#Platform_Linux`),
            }),
          }))
        : s.PLATFORM === `macos` && a?.mac
          ? (e = (0, G.jsx)(`span`, {
              title: z.Localize(`#Platform_Mac`),
              children: (0, G.jsx)(pe, {
                "aria-label": z.Localize(`#Platform_Mac`),
              }),
            }))
          : a.vr_support?.vrhmd &&
            (e = (0, G.jsx)(`span`, {
              title: z.Localize(`#Platform_VR`),
              children: (0, G.jsx)(de, {
                "aria-label": z.Localize(`#Platform_VR`),
              }),
            })),
      e ? (0, G.jsx)(`span`, { className: _(vr, n), children: e }) : null
    );
  }
  return (0, G.jsxs)(`span`, {
    className: _(vr, n),
    children: [
      !i &&
        a.windows &&
        (0, G.jsx)(`span`, {
          title: z.Localize(`#Platform_Windows`),
          children: (0, G.jsx)(be, {
            "aria-label": z.Localize(`#Platform_Windows`),
          }),
        }),
      a.mac &&
        (0, G.jsx)(`span`, {
          title: z.Localize(`#Platform_Mac`),
          children: (0, G.jsx)(pe, {
            "aria-label": z.Localize(`#Platform_Mac`),
          }),
        }),
      a.steamos_linux &&
        (0, G.jsx)(`span`, {
          title: z.Localize(`#Platform_Linux`),
          children: (0, G.jsx)(Fe, {
            "aria-label": z.Localize(`#Platform_Linux`),
          }),
        }),
      a.vr_support?.vrhmd &&
        (0, G.jsx)(`span`, {
          title: z.Localize(`#Platform_VR`),
          children: (0, G.jsx)(de, {
            "aria-label": z.Localize(`#Platform_VR`),
          }),
        }),
    ],
  });
}
function mo(e) {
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
function ho(e, t, n) {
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
function go(e) {
  let { id: t, bSelfPurchaseOption: n } = e,
    { data: r } = Ge(t),
    { data: i } = M(t);
  if (!i) return null;
  let a = n && i.item_type == 1 ? i.self_purchase_option : r;
  return (0, G.jsx)(_o, { purchaseOption: a, ...e });
}
function _o(e) {
  let {
      bSingleLineMode: t,
      onlyOneDiscountPct: n,
      id: r,
      purchaseOption: i,
      bHidePrePurchase: a,
      bHideReleaseDate: o,
      bHideIfDemo: c,
      bPurchaseOptionDisplay: l,
      bCapsuleRowDisplay: u,
      strContainerClassName: d,
      strDiscountAndPriceClassName: f,
      strPriceFormattedClassName: p,
      bPreferWholeNumbers: m,
      bSelfPurchaseOption: h,
      bHideNewTag: g,
      bPrePurchaseBesidePrice: v,
    } = e,
    y = s.NOW,
    { data: x } = $e(r),
    { data: S } = M(r);
  if (!S) return null;
  let C = i,
    w = !g && Ji(x, y),
    T = _({
      [wr]: !0,
      [Wr]: t,
      StoreSalePriceWidgetContainer: !0,
      [Jr]: w,
      [gr]: l,
      [$r]: u,
      [d ?? ``]: !!d,
    });
  if (e.bShowInLibrary)
    return (0, G.jsx)(`div`, {
      className: T,
      children: (0, G.jsx)(`div`, {
        className: J,
        children: z.Localize(`#EventDisplay_CallToAction_InLibrary`),
      }),
    });
  if (x && x.is_coming_soon && (!C || (!C.packageid && !C.bundleid))) {
    if (o) return null;
    let e =
      x.coming_soon_display &&
      [`text_comingsoon`, `text_tba`].includes(x.coming_soon_display)
        ? Et(x)
        : z.Localize(`#EventDisplay_CallToAction_ComingSoon_Date`, Gi(x));
    return (0, G.jsx)(`div`, {
      className: T,
      children: (0, G.jsx)(`div`, { className: J, children: e }),
    });
  }
  if (S.is_free) {
    if (!S.is_free_temporarily)
      return S.item_type == 0 && S.type == 1
        ? c
          ? null
          : (0, G.jsxs)(`div`, {
              className: T,
              children: [
                w &&
                  (0, G.jsx)(`div`, {
                    className: `eNdjZ1XB-fk-`,
                    children: z.Localize(`#Flag_New`),
                  }),
                (0, G.jsx)(`div`, {
                  className: J,
                  children: z.Localize(`#EventDisplay_CallToAction_FreeDemo`),
                }),
              ],
            })
        : (0, G.jsxs)(`div`, {
            className: T,
            children: [
              w &&
                (0, G.jsx)(`div`, {
                  className: `eNdjZ1XB-fk-`,
                  children: z.Localize(`#Flag_New`),
                }),
              (0, G.jsx)(`div`, {
                className: J,
                children: z.Localize(`#EventDisplay_CallToAction_FreeToPlay`),
              }),
            ],
          });
    if (C && C.is_free_to_keep && !C.formatted_original_price)
      return (0, G.jsx)(`div`, {
        className: T,
        children: (0, G.jsx)(`div`, {
          className: J,
          children: z.Localize(`#EventDisplay_CallToAction_Free`),
        }),
      });
  }
  if (!C || !C.formatted_final_price) return null;
  let E = S.item_type == 2,
    D = mo(C),
    O = !!D && !D.nSupersededBundlePct,
    ee = D?.nSupersededBundlePct ? D.nDiscountPct : C.discount_pct || 0,
    te = ((D || E) && (!n || O || (D && !t)) && C.bundle_discount_pct) || 0,
    k = C.formatted_final_price;
  if (m) {
    let e = ln(b.country_code.toUpperCase()),
      t = { ...se(e), bWholeUnitsOnly: !0 };
    k = ce(Number.parseInt(C.final_price_in_cents || `0`), t);
  }
  let ne = Yi(x, C);
  return (0, G.jsx)(vo, {
    bSingleLineMode: !!t,
    bBundleItem: E,
    nBaseDiscountPercentage: te,
    nDiscountPercentage: ee,
    bIsPrePurchase: ne,
    strBestPurchaseOriginalPriceFormatted:
      D?.strOriginalPrice || C.formatted_original_price || ``,
    strBestPurchasePriceFormatted: k,
    bHideDiscountPercentForCompliance: !!C.hide_discount_pct_for_compliance,
    bShowNewFlag: w,
    bHidePrePurchase: !!a,
    bPrePurchaseBesidePrice: v,
    strDiscountAndPriceClassName: f,
    strPriceFormattedClassName: p,
    bPurchaseOptionDisplay: l,
    bCapsuleRowDisplay: u,
  });
}
function vo(e) {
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
    v;
  n &&
    (v = g
      ? z.Localize(`#Discount_ARIA_Label_SpecialPrice`, a)
      : z.Localize(`#Discount_ARIA_Label`, n, a, o));
  let y = !((!n && !i) || g) && !!a,
    b = !(!i || !n || g || t),
    x = z.Localize(ho(!!i, !!n, !!h));
  return (0, G.jsxs)(`div`, {
    className: _({
      [wr]: !0,
      [Wr]: t,
      StoreSalePriceWidgetContainer: !0,
      [Hr]: !!n,
      Discounted: !!n,
      [qr]: !!r,
      [Qr]: !!u,
      [Jr]: !!c,
      [gr]: p,
      [$r]: m,
      [d ?? ``]: !!d,
    }),
    "aria-label": v,
    children: [
      !(!r || l) &&
        (0, G.jsx)(`div`, {
          className: _(`DfwzMU92EL4-`, `StoreSalePrepurchaseLabel`),
          children: (0, G.jsxs)(`span`, {
            children: [
              (0, G.jsx)(Ie, {}),
              z.Localize(`#EventDisplay_CallToAction_Prepurchase_Short`),
            ],
          }),
        }),
      !(r || !c) &&
        (0, G.jsx)(`div`, {
          className: `eNdjZ1XB-fk-`,
          children: z.Localize(`#Flag_New`),
        }),
      b &&
        (0, G.jsx)(j, {
          toolTipContent: x,
          children: (0, G.jsxs)(`span`, {
            className: _(`kjiBcsaqA8o-`, `_3jMC2e33p3s-`),
            children: [
              (0, G.jsx)(`span`, {
                className: `cCmCiA6FCMc-`,
                children: `-${i}%`,
              }),
              `-${n}%`,
            ],
          }),
        }),
      !(!i || g || b) &&
        (0, G.jsxs)(G.Fragment, {
          children: [
            (0, G.jsx)(j, {
              toolTipContent: x,
              children: (0, G.jsx)(`span`, {
                className: _(`_-1f811oo4iw-`),
                children: `-${i}%`,
              }),
            }),
            !!n &&
              (0, G.jsx)(j, {
                toolTipContent: x,
                children: (0, G.jsx)(`span`, {
                  className: _(`kjiBcsaqA8o-`),
                  children: `-${n}%`,
                }),
              }),
          ],
        }),
      !(i || !n || g) &&
        (0, G.jsx)(j, {
          toolTipContent: x,
          children: (0, G.jsx)(`div`, {
            className: _(`kjiBcsaqA8o-`, `StoreSaleDiscountBox`),
            children: `-${n}%`,
          }),
        }),
      !!(n && g) &&
        (0, G.jsx)(`div`, {
          className: `NqZ9uMSo13A-`,
          children: (0, G.jsx)(Te, {}),
        }),
      y
        ? (0, G.jsxs)(`div`, {
            className: _(Gr),
            children: [
              (0, G.jsx)(`div`, {
                className: _({ [Zr]: t, [Kr]: !t }),
                children: a,
              }),
              (0, G.jsx)(`div`, {
                className: _({ [J]: !0, [Wr]: t, [f ?? ``]: !!f }),
                children: o,
              }),
            ],
          })
        : (0, G.jsx)(`div`, {
            className: _({ [J]: !0, [f ?? ``]: !!f }),
            children: o,
          }),
    ],
  });
}
var yo = `pE3kiYj-T9c-`,
  bo = `bXqn3-4kGc8-`,
  xo = `bNGFzJt9CmI-`,
  So = `vE1beFyJ7fE-`,
  Co = `jLH2MgXW2QA-`,
  wo = `dGNTZWr-al8-`,
  To = `_8aFotqvmohI-`,
  Eo = `sjibpkgu4sc-`,
  Do = `I09IQjtbMSg-`,
  Oo = `C4-YRfvAL7Q-`;
async function ko(e, t) {
  let n = `steam://run/` + e;
  S.IN_CLIENT
    ? (console.log(`Running game ${e} locally.`), (window.location.href = n))
    : (console.log(
        `Cannot identify local client. Prompting user to launch ${e}.`,
      ),
      Ao(e, n, t));
}
async function Ao(e, t, n) {
  console.log(`prompting for`, n);
  let r = S.STORE_BASE_URL + `about/`;
  je(
    (0, G.jsx)(jo, {
      appid: e,
      strGameName: n || ``,
      strOnOKUrl: t,
      strDownloadSteamUrl: r,
    }),
    window,
  );
}
var jo = (e) => {
  let t = () => e.closeModal && e.closeModal();
  return (0, G.jsx)(Oe, {
    onEscKeypress: t,
    className: yo,
    children: (0, G.jsxs)(ye, {
      children: [
        (0, G.jsxs)(Me, { children: [` `, R(`#GotSteam_Title`), ` `] }),
        (0, G.jsxs)(_e, {
          children: [
            (0, G.jsx)(Ce, {
              children: B(
                `#GotSteam_PromptWithDownloadLink`,
                (0, G.jsx)(`a`, {
                  href: e.strDownloadSteamUrl,
                  className: bo,
                  children: R(`#GotSteam_DownloadLinkText`),
                }),
                (0, G.jsx)(`span`, { className: xo, children: e.strGameName }),
              ),
            }),
            (0, G.jsxs)(`div`, {
              className: So,
              children: [
                (0, G.jsxs)(`a`, {
                  href: e.strOnOKUrl,
                  onClick: t,
                  className: _(Co, wo),
                  children: [
                    (0, G.jsxs)(`div`, {
                      className: To,
                      children: [` `, R(`#GotSteam_Yes`), ` `],
                    }),
                    (0, G.jsxs)(`div`, {
                      className: Eo,
                      children: [` `, R(`#GotSteam_Yes_Play`), ` `],
                    }),
                  ],
                }),
                (0, G.jsxs)(`a`, {
                  href: e.strDownloadSteamUrl,
                  onClick: t,
                  className: Co,
                  children: [
                    (0, G.jsxs)(`div`, {
                      className: To,
                      children: [` `, R(`#GotSteam_No`), ` `],
                    }),
                    (0, G.jsxs)(`div`, {
                      className: Eo,
                      children: [` `, R(`#GotSteam_No_Download`), ` `],
                    }),
                  ],
                }),
              ],
            }),
            (0, G.jsxs)(`div`, {
              className: Do,
              children: [
                (0, G.jsx)(Fe, { className: Oo }),
                R(`#GotSteam_Blurb`),
              ],
            }),
          ],
        }),
      ],
    }),
  });
};
function Mo(e) {
  let { appid: t, bIsMuted: n } = e,
    r = Wt(t),
    i = Mn(t),
    { data: a } = M(r),
    { mutate: o } = ma(r),
    s = (e) => {
      (e.preventDefault(), i ? ko(t, a?.name) : o());
    },
    c = _(br, n && void 0, i ? xr : Sr);
  return (0, G.jsx)(`div`, {
    role: `button`,
    tabIndex: 0,
    onClick: s,
    className: c,
    onKeyDown: (e) => {
      (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), s(e));
    },
    children: R(i ? `#Sale_PlayNow` : `#Sale_AddToLibrary`),
  });
}
function No(e, t = !1) {
  if (e)
    return t && Ui(e)
      ? `${s.STORE_BASE_URL}app/${Wi(e)[0]}`
      : `${s.STORE_BASE_URL}${e.store_url_path}`;
}
function Po() {
  window.location.href = `${s.STORE_BASE_URL}login/?redir=${encodeURIComponent(window.location.href)}`;
}
var Fo = U.createContext({});
function Io() {
  return U.useContext(Fo);
}
function Lo(e, t, n) {
  let r = tn(),
    i = Io(),
    a = dn(Ro(No(e, t), n));
  return { snr: fn(r), strStoreURL: un(a, r, i) };
}
function Ro(e, t) {
  if (!e || !t) return e;
  let n = new URL(e);
  for (let [e, r] of Object.entries(t)) n.searchParams.set(e, r);
  return n.toString();
}
function zo(e) {
  return e
    ? { type: `replay`, gid: e }
    : b.logged_in
      ? { type: `account` }
      : { type: `anonymous`, gid: ht(mt) };
}
var Bo = U.createContext({ cartID: void 0 });
function Vo() {
  return U.useContext(Bo).cartID || zo();
}
function Ho(e) {
  return e.type === `account`;
}
function Uo(e) {
  return e.type === `anonymous`;
}
var Wo = {
  bCanAddItems: !0,
  bCanModify: !0,
  bCanPurchase: !0,
  bShowValidationNotices: !0,
  bShowPurchaseOptionPicker: !0,
  bShowPageFooter: !0,
  bCanChangeCountry: !0,
};
({ ...Wo }, { ...Wo });
var Go = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.validation_failure || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            validation_failure: { n: 1, d: 0, br: x.readEnum, bw: f.writeEnum },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `AccountCartValidationDetails`;
    }
  },
  Ko = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.is_gift || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            is_gift: { n: 1, br: x.readBool, bw: f.writeBool },
            is_private: { n: 2, br: x.readBool, bw: f.writeBool },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `AccountCartLineItemFlags`;
    }
  },
  qo = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_item_id || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            type: { n: 2, br: x.readEnum, bw: f.writeEnum },
            packageid: { n: 3, br: x.readUint32, bw: f.writeUint32 },
            bundleid: { n: 4, br: x.readUint32, bw: f.writeUint32 },
            is_valid: { n: 8, br: x.readBool, bw: f.writeBool },
            validation_details: { n: 9, c: Go },
            time_added: { n: 10, br: x.readUint32, bw: f.writeUint32 },
            price_when_added: { n: 11, c: X },
            gift_info: { n: 12, c: Y },
            flags: { n: 13, c: Ko },
            gidcoupon_applied: {
              n: 14,
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `AccountCartLineItem`;
    }
  },
  Jo = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_items || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            line_items: { n: 1, c: qo, r: !0, q: !0 },
            subtotal: { n: 2, c: X },
            is_valid: { n: 3, br: x.readBool, bw: f.writeBool },
            validation_details: { n: 4, c: Go },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `AccountCartContents`;
    }
  },
  Yo = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.user_country || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            user_country: { n: 1, br: x.readString, bw: f.writeString },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_GetCart_Request`;
    }
  },
  Xo = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.cart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { cart: { n: 1, c: Jo } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_GetCart_Response`;
    }
  },
  Zo = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.user_country || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            user_country: { n: 1, br: x.readString, bw: f.writeString },
            items: { n: 2, c: Qo, r: !0, q: !0 },
            navdata: { n: 3, c: Ln },
            navdata_appid: { n: 4, br: x.readUint32, bw: f.writeUint32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_AddItemsToCart_Request`;
    }
  },
  Qo = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.packageid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            packageid: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            bundleid: { n: 2, br: x.readUint32, bw: f.writeUint32 },
            gift_info: { n: 10, c: Y },
            flags: { n: 11, c: Ko },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_AddItemsToCart_Request_ItemToAdd`;
    }
  },
  $o = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_item_ids || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1, 3], null));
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
              br: x.readUint64String,
              pbr: x.readPackedUint64String,
              bw: f.writeRepeatedUint64String,
            },
            cart: { n: 2, c: Jo },
            replaced_packages: {
              n: 3,
              r: !0,
              q: !0,
              br: x.readUint32,
              pbr: x.readPackedUint32,
              bw: f.writeRepeatedUint32,
            },
            existing_billing_agreementid: {
              n: 4,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            new_billing_agreement_recurring_packageid: {
              n: 5,
              br: x.readUint32,
              bw: f.writeUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_AddItemsToCart_Response`;
    }
  },
  es = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_item_id || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            user_country: { n: 2, br: x.readString, bw: f.writeString },
            gift_info: { n: 10, c: Y },
            flags: { n: 11, c: Ko },
            apply_gidcoupon: {
              n: 12,
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_ModifyLineItem_Request`;
    }
  },
  ts = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.cart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { cart: { n: 1, c: Jo } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_ModifyLineItem_Response`;
    }
  },
  ns = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_item_id || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            user_country: { n: 2, br: x.readString, bw: f.writeString },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_RemoveItemFromCart_Request`;
    }
  },
  rs = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.cart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { cart: { n: 1, c: Jo } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_RemoveItemFromCart_Response`;
    }
  },
  is = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readFixed64String,
              bw: f.writeFixed64String,
            },
            user_country: { n: 2, br: x.readString, bw: f.writeString },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_MergeShoppingCartContents_Request`;
    }
  },
  as = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.cart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { cart: { n: 1, c: Jo } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_MergeShoppingCartContents_Response`;
    }
  },
  os = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), W.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_DeleteCart_Request`;
    }
  },
  ss = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), W.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_DeleteCart_Response`;
    }
  },
  cs = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.language || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { language: { n: 1, br: x.readUint32, bw: f.writeUint32 } },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_GetRelevantCoupons_Request`;
    }
  },
  ls = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_items || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { line_items: { n: 1, c: us, r: !0, q: !0 } },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_GetRelevantCoupons_Response`;
    }
  },
  us = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.line_item_id || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [2], null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            coupons: { n: 2, c: Zi, r: !0, q: !0 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAccountCart_GetRelevantCoupons_Response_LineItemCoupons`;
    }
  },
  ds;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`AccountCart.GetCart#1`, m(Yo, t, n), Xo, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetCart = t;
  function n(e, t, n) {
    return e.SendMsg(`AccountCart.AddItemsToCart#1`, m(Zo, t, n), $o, {
      ePrivilege: 1,
      rgBrowserAPISites: [`community`, `store`, `checkout`],
    });
  }
  e.AddItemsToCart = n;
  function r(e, t, n) {
    return e.SendMsg(`AccountCart.ModifyLineItem#1`, m(es, t, n), ts, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`, `checkout`],
    });
  }
  e.ModifyLineItem = r;
  function i(e, t, n) {
    return e.SendMsg(`AccountCart.RemoveItemFromCart#1`, m(ns, t, n), rs, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`, `checkout`],
    });
  }
  e.RemoveItemFromCart = i;
  function a(e, t, n) {
    return e.SendMsg(
      `AccountCart.MergeShoppingCartContents#1`,
      m(is, t, n),
      as,
      { ePrivilege: 1 },
    );
  }
  e.MergeShoppingCartContents = a;
  function o(e, t, n) {
    return e.SendMsg(`AccountCart.DeleteCart#1`, m(os, t, n), ss, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`, `checkout`],
    });
  }
  e.DeleteCart = o;
  function s(e, t, n) {
    return e.SendMsg(`AccountCart.GetRelevantCoupons#1`, m(cs, t, n), ls, {
      ePrivilege: 1,
      rgBrowserAPISites: [`store`, `checkout`],
    });
  }
  e.GetRelevantCoupons = s;
})((ds ||= {}));
var fs = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid_requester || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readFixed64String,
              bw: f.writeFixed64String,
            },
            purchase_request_id: {
              n: 2,
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_CreateNew_Request`;
    }
  },
  ps = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_CreateNew_Response`;
    }
  },
  ms = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.amount || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            amount: { n: 1, br: x.readInt64String, bw: f.writeInt64String },
            currencycode: { n: 2, br: x.readUint32, bw: f.writeUint32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_Amount`;
    }
  },
  hs = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.packageid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            packageid: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            costwhenadded: { n: 2, c: ms },
            is_gift: { n: 3, br: x.readBool, bw: f.writeBool },
            gidbundle: {
              n: 4,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            quantity: { n: 5, br: x.readUint32, bw: f.writeUint32 },
            gift_info: { n: 6, c: Y },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_PackageItem`;
    }
  },
  gs = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.walletcredit || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { walletcredit: { n: 1, c: ms } } }),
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_WalletCreditItem`;
    }
  },
  _s = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.couponid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            couponid: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            gidcoupontarget: {
              n: 2,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            packageid: { n: 3, br: x.readUint32, bw: f.writeUint32 },
            gidcoupon: {
              n: 4,
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_CouponItem`;
    }
  },
  vs = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.microtxnappid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            microtxnappid: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            microtxnassetclassid: {
              n: 2,
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_MicroTxnAsset`;
    }
  },
  ys = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.bundleid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            bundleid: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            quantity: { n: 2, br: x.readUint32, bw: f.writeUint32 },
            is_gift: { n: 3, br: x.readBool, bw: f.writeBool },
            gift_info: { n: 4, c: Y },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_BundleItem`;
    }
  },
  bs = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.reward_id || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { reward_id: { n: 1, br: x.readInt32, bw: f.writeInt32 } },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_LoyaltyRewardItem`;
    }
  },
  xs = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidparent || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [2], null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            children: { n: 2, c: e, r: !0, q: !0 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_RelationShip`;
    }
  },
  Ss = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.couponid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            couponid: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            gidcoupon: {
              n: 2,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            gidlineitem: {
              n: 3,
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_AvailableCoupon`;
    }
  },
  Cs = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidlineitem || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            package_item: { n: 2, c: hs },
            wallet_credit_item: { n: 3, c: gs },
            coupon_item: { n: 4, c: _s },
            micro_item: { n: 5, c: vs },
            bundle_item: { n: 7, c: ys },
            loyalty_item: { n: 8, c: bs },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_Item`;
    }
  },
  ws = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.coupons || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { coupons: { n: 1, c: Ss, r: !0, q: !0 } },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_Potentials`;
    }
  },
  Ts = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_GetContents_Request`;
    }
  },
  Z = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.lineitems || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            lineitems: { n: 1, c: Cs, r: !0, q: !0 },
            treeview: { n: 2, c: xs, r: !0, q: !0 },
            potentials: { n: 3, c: ws },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_Contents`;
    }
  },
  Es = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            contents: { n: 2, c: Z },
            time_created: { n: 3, br: x.readUint32, bw: f.writeUint32 },
            merged_into_account_cart: { n: 4, br: x.readBool, bw: f.writeBool },
            steamid_requester: {
              n: 5,
              br: x.readFixed64String,
              bw: f.writeFixed64String,
            },
            purchase_request_id: {
              n: 6,
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_GetContents_Response`;
    }
  },
  Ds = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [4], null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            browserid: {
              n: 2,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            cart_items: { n: 4, c: hs, r: !0, q: !0 },
            store_country_code: { n: 5, br: x.readString, bw: f.writeString },
            beta_mode: { n: 6, d: !1, br: x.readBool, bw: f.writeBool },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_AddPackages_Request`;
    }
  },
  Os = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [3], null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            contents: { n: 2, c: Z },
            result_details: {
              n: 3,
              r: !0,
              q: !0,
              br: x.readUint32,
              pbr: x.readPackedUint32,
              bw: f.writeRepeatedUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_AddPackages_Response`;
    }
  },
  ks = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            gidlineitem: {
              n: 2,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            quantity: { n: 3, br: x.readUint32, bw: f.writeUint32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_UpdatePackageQuantity_Request`;
    }
  },
  As = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [3], null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            contents: { n: 2, c: Z },
            result_details: {
              n: 3,
              r: !0,
              q: !0,
              br: x.readUint32,
              pbr: x.readPackedUint32,
              bw: f.writeRepeatedUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_UpdatePackageQuantity_Response`;
    }
  },
  js = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            bundleid: { n: 2, br: x.readUint32, bw: f.writeUint32 },
            browserid: {
              n: 3,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            store_country: { n: 5, br: x.readString, bw: f.writeString },
            quantity: { n: 6, br: x.readUint32, bw: f.writeUint32 },
            beta_mode: { n: 7, d: !1, br: x.readBool, bw: f.writeBool },
            gift_info: { n: 8, c: Y },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_AddBundle_Request`;
    }
  },
  Ms = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.contents || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            contents: { n: 1, c: Z },
            result_details: {
              n: 2,
              r: !0,
              q: !0,
              br: x.readUint32,
              pbr: x.readPackedUint32,
              bw: f.writeRepeatedUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_AddBundle_Response`;
    }
  },
  Ns = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            gidlineitem: {
              n: 2,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            gift_info: { n: 3, c: Y },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_ModifyLineItem_Request`;
    }
  },
  Ps = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.contents || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { contents: { n: 1, c: Z } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= n(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_ModifyLineItem_Response`;
    }
  },
  Fs = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gidshoppingcart || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [2], null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            gidlineitems: {
              n: 2,
              r: !0,
              q: !0,
              br: x.readUint64String,
              pbr: x.readPackedUint64String,
              bw: f.writeRepeatedUint64String,
            },
            browserid: {
              n: 3,
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_RemoveLineItems_Request`;
    }
  },
  Is = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.contents || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            contents: { n: 1, c: Z },
            result_details: {
              n: 2,
              r: !0,
              q: !0,
              br: x.readUint32,
              pbr: x.readPackedUint32,
              bw: f.writeRepeatedUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CShoppingCart_RemoveLineItems_Response`;
    }
  },
  Ls;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`ShoppingCart.CreateNewShoppingCart#1`, m(fs, t, n), ps, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.CreateNewShoppingCart = t;
  function n(e, t, n) {
    return e.SendMsg(
      `ShoppingCart.GetShoppingCartContents#1`,
      m(Ts, t, n),
      Es,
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
    return e.SendMsg(`ShoppingCart.AddPackages#1`, m(Ds, t, n), Os, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.AddPackages = r;
  function i(e, t, n) {
    return e.SendMsg(`ShoppingCart.UpdatePackageQuantity#1`, m(ks, t, n), As, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.UpdatePackageQuantity = i;
  function a(e, t, n) {
    return e.SendMsg(`ShoppingCart.AddBundle#1`, m(js, t, n), Ms, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.AddBundle = a;
  function o(e, t, n) {
    return e.SendMsg(`ShoppingCart.ModifyLineItem#1`, m(Ns, t, n), Ps, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`store`, `checkout`],
    });
  }
  e.ModifyLineItem = o;
  function s(e, t, n) {
    return e.SendMsg(`ShoppingCart.RemoveLineItems#1`, m(Fs, t, n), Is, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`partner`, `store`, `checkout`],
    });
  }
  e.RemoveLineItems = s;
})((Ls ||= {}));
function Rs(e) {
  return Ho(e) ? e.type : e.gid;
}
function zs(e) {
  return [`shopping_cart`, Rs(e), b.accountid];
}
function Bs(e) {
  e.invalidateQueries({ queryKey: [`validate_checkout`], exact: !1 });
}
function Vs(e, t, n) {
  (e.setQueryData(zs(t), n), Bs(e));
}
async function Hs(e, t, n, r, i) {
  let a = new FormData();
  (t &&
    (t.length === 1
      ? a.set(`subid`, t[0].toString())
      : t.forEach((e) => a.append(`subid[]`, e.toString()))),
    n && a.set(`bundleid`, n.toString()),
    (r || i) &&
      (a.set(`isgift`, `1`), i && a.set(`gifteeaccountid`, i.toString())),
    a.set(`action`, `add_to_cart`));
  let o = await fetch(`${s.STORE_BASE_URL}cart/addtocart`, {
    method: `post`,
    body: a,
  });
  if (!o.ok) throw Error(`Failed to fetch /cart/addtocart`);
  let c = await o.json();
  return [c?.success ? 1 : 2, c?.contents];
}
async function Us(e, t, n, r, i) {
  let a = E.Init(Zo);
  if (!n || n.length === 0)
    return (
      console.error(`No valid Package or Bundle provided to add to cart`),
      [8, null]
    );
  (n.forEach((e) => {
    let t = a.Body().add_items();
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
    r && a.Body().set_navdata(Ln.fromObject(tt(r))),
    r && i && a.Body().set_navdata_appid(i),
    a.Body().set_user_country(t));
  let o = await ds.AddItemsToCart(e, a);
  return (
    o.BSuccess() ||
      console.warn(`Failed to add item to account cart: ${o.GetEResult()}`),
    [o.GetEResult(), o.Body().toObject()]
  );
}
function Ws(e) {
  let t = { line_items: [] };
  return (
    e?.lineitems?.length &&
      (t.line_items = e.lineitems
        .map((e) => (e.package_item?.gidbundle ? null : Gs(e)))
        .filter(wn)),
    t
  );
}
function Gs(e) {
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
function Ks(e, t, n, r, i) {
  return qs(
    [{ packageid: e, bundleid: t, bIsGift: n, nAccountIDGiftee: r }],
    i,
  );
}
function qs(e, t) {
  let n = Vo(),
    r = P(),
    i = F(),
    { storeBrowseContext: a, dataLoader: o } = Ye(),
    { country: s } = a,
    c = $t(t);
  return L({
    mutationFn: async () => {
      if (e.length == 0 || !e.every((e) => e.packageid || e.bundleid))
        throw `Every item must have a valid package or bundle id`;
      let t;
      if (Ho(n)) {
        let [a, o] = await Us(r, s, e, c);
        if (a == 1) ((t = o.line_item_ids), Vs(i, n, o.cart));
        else throw `AddItemsToAccountCart failed with ${a}`;
      } else if (Uo(n)) {
        let a = e.map((e) => e.packageid).filter(wn),
          o = e.map((e) => e.bundleid).filter(wn);
        if (o.length > 1)
          throw `The anonymous cart can only take one bundle per call`;
        let [s, c] = await Hs(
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
            Vs(i, n, Ws(c)));
        } else throw `AddItemsToAnonymousCart failed with ${s}`;
      } else throw `Invalid cart type`;
      return t;
    },
    onMutate: () => {
      (async () => {
        let t = e.map((e) =>
          e.packageid ? { packageid: e.packageid } : { bundleid: e.bundleid },
        );
        (await Promise.all(t.map((e) => i.fetchQuery(Ze(o, e))))).forEach(
          (e, n) => {
            let r =
              e?.included_appids?.length == 1
                ? { appid: e.included_appids[0] }
                : t[n];
            (i.prefetchQuery(He(o, r)), i.prefetchQuery(qe(o, r)));
          },
        );
      })();
    },
  });
}
function Js(e, t, n) {
  return Qt(e ? `${s.STORE_BASE_URL}${e.store_url_path}` : void 0, t, n);
}
async function Ys(e, t) {
  let n = E.Init(it);
  (n.Body().set_context(bt(!1)), t.forEach((e) => n.Body().add_packageid(e)));
  let r = await rt.GetHardwareItems(e, n);
  return r.BSuccess()
    ? r
        .Body()
        .details()
        .map((e) => e.toObject())
    : (console.error(`GetHardareDetails failed on packages: ${t.join(`,`)}`),
      null);
}
function Xs(e) {
  let t = $s(P());
  return I(Zs(t, e));
}
function Zs(e, t) {
  return { queryKey: Qs(t), queryFn: async () => e.load(t), enabled: !!t };
}
function Qs(e) {
  return [`hardwaredetail`, e];
}
function $s(e) {
  return le(`HardwareDetailLoader`, () => ec(e));
}
function ec(e) {
  return new rr.default(async (t) => {
    let n = await Ys(e, t),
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
var tc = { high_pending_orders: !1, inventory_available: !0 };
function nc(e) {
  let { data: t } = M(e),
    n = t?.item_type === 1 && t.type === 10,
    { data: r } = Xs(n ? t.id : void 0);
  return t ? (n ? (r ?? null) : tc) : null;
}
var rc = `wvEYeGaFmt0-`,
  ic = `GW1050ijiP0-`;
function ac(e) {
  let { id: t, className: n } = e,
    r = tn(),
    { data: a } = M(t),
    { data: o } = $e(t),
    { data: s } = We(t),
    c = nc(t),
    { bIsOwned: u } = Fn(t),
    d = Js(a),
    f = (0, U.useCallback)(() => {
      if (a) {
        let e = a.appid;
        (a.related_items?.parent_appid &&
          a.type != 11 &&
          (e = a.related_items.parent_appid),
          he(window, `steam://run/${e}`));
      }
    }, [a]);
  if (!a || !o || !s || a.type == 8) return null;
  let p =
    a.is_free ||
    (s.final_price_in_cents != null && s.final_price_in_cents == `0`) ||
    (s.discount_pct && s.discount_pct >= 100);
  if (a.item_type == 1) {
    if (a.type == 10) {
      if (!c) return (0, G.jsx)(cn, { size: `small`, position: `center` });
      if (!c.inventory_available)
        return (0, G.jsx)(`div`, {
          className: _(ic, n),
          children: (0, G.jsxs)(`span`, {
            children: [` `, z.Localize(`#Sale_ReserveExhausted`)],
          }),
        });
    } else if (p && a.included_appids && a.included_appids.length > 1)
      return null;
  }
  if (a.item_type == 0) {
    if ((o.is_coming_soon && !s.packageid) || (u && a.type === 10)) return null;
    if (!u && s.is_free_to_keep) {
      if (S.IN_CLIENT || i() != `store`) {
        let e = `${S.IN_CLIENT ? `steam://openurl/` : ``}${d}`;
        return (0, G.jsx)(`div`, {
          onClick: (t) => he(t, e),
          className: _(rc, n),
          children: (0, G.jsx)(`span`, {
            children: z.Localize(`#EventDisplay_CallToAction_VisitStore`),
          }),
        });
      }
      {
        let e = pn(`${S.STORE_BASE_URL}freelicense/addfreelicense`, r);
        return (0, G.jsxs)(`form`, {
          action: e,
          method: `POST`,
          children: [
            (0, G.jsx)(`input`, {
              type: `hidden`,
              name: `subid`,
              value: s.packageid,
            }),
            (0, G.jsx)(`input`, {
              type: `hidden`,
              name: `sessionid`,
              value: l(),
            }),
            (0, G.jsx)(`button`, {
              className: _(rc, n),
              type: `submit`,
              children: z.Localize(`#EventDisplay_CallToAction_AddToAccount`),
            }),
          ],
        });
      }
    }
    if ((u || p) && !a.is_coming_soon) {
      let e = z.Localize(`#EventDisplay_CallToAction_PlayNowForFree`);
      return (
        u
          ? (e = z.Localize(`#EventDisplay_CallToAction_PlayNow`))
          : a.is_free_temporarily &&
            (e = z.Localize(`#EventDisplay_CallToAction_AddToAccount`)),
        (0, G.jsx)(`div`, {
          className: _(rc, n),
          onClick: f,
          children: (0, G.jsx)(`span`, { children: e }),
        })
      );
    }
    if (s.formatted_final_price == ``)
      return (0, G.jsx)(`a`, {
        href: d,
        className: _(rc, n),
        children: z.Localize(`#EventDisplay_CallToAction_VisitStore`),
      });
  }
  return (0, G.jsx)(oc, {
    className: n,
    storeItemBestPurchaseOption: s,
    storeItemDefaultData: a,
  });
}
function oc(e) {
  let {
      className: t,
      storeItemBestPurchaseOption: n,
      storeItemDefaultData: r,
    } = e,
    i = tn(),
    { mutate: a } = Ks(n?.packageid, n?.bundleid, !1, void 0, i.feature);
  return (0, G.jsx)(`div`, {
    className: _(rc, t),
    onClick: () => a(),
    children: (0, G.jsx)(`span`, { children: z.Localize(`#Store_AddToCart`) }),
  });
}
var sc = `_8xhMURZRDBY-`;
function cc(e) {
  let { id: t, className: n } = e,
    { data: r } = M(t);
  if (!r) return null;
  let i =
      r.related_items?.demo_appid && r.related_items.demo_appid
        ? r.related_items.demo_appid
        : [],
    a = i.length > 0,
    o = a || r.type === 1,
    c = o
      ? z.Localize(`#Sale_InstallDemo_ttip`, r.name || ``)
      : a
        ? z.Localize(`#Sale_CannotInstallDemo_ttip`, r.name || ``)
        : z.Localize(`#Loading`);
  if (s.IN_MOBILE_WEBVIEW) {
    if (o && a) {
      let e = r.type === 1 ? r.appid : i[0];
      return (0, G.jsx)(`div`, {
        className: n,
        children: (0, G.jsx)(dp, { appid: e }),
      });
    }
    return null;
  }
  return !o && a && r.is_free
    ? (0, G.jsx)(ac, { id: t, className: n })
    : (0, G.jsx)(we, {
        toolTipContent: c,
        onClick: (e) => {
          (e.preventDefault(),
            e.stopPropagation(),
            o && ko(r.type === 1 ? r.appid : i[0], r.name));
        },
        className: _(n, sc, !o && `gpIFsnR2ZGs-`),
        children: o
          ? z.Localize(`#Sale_InstallDemo`)
          : z.Localize(`#Sale_DemoNotFound`),
      });
}
async function lc(e) {
  let t = { get_appids: !0, l: s.LANGUAGE },
    n = new URLSearchParams(t).toString(),
    r = `${s.STORE_BASE_URL}curator/${e}/ajaxgetcreatorhomeinfo/?${n}`,
    i = await fetch(r, { method: `GET` });
  if (!i.ok) throw Error(`Server returned ${i.status}`);
  let a = await i.json();
  return a.success == 1 ? a : null;
}
function uc(e) {
  return I(dc(e));
}
function dc(e) {
  return {
    queryKey: fc(e),
    queryFn: async () => {
      let t = await lc(e);
      if (t) {
        let { success: e, err_msg: n, warning: r, warning_msg: i, ...a } = t;
        return a;
      }
      return null;
    },
    enabled: !!e,
  };
}
function fc(e) {
  return [`creatorhomebyaccount`, e];
}
function pc(e, t) {
  if (e.vanity) {
    switch (t) {
      case `publisher`:
        return `${s.STORE_BASE_URL}publisher/${e.vanity}/`;
      case `franchise`:
        return `${s.STORE_BASE_URL}franchise/${e.vanity}/`;
    }
    return `${s.STORE_BASE_URL}developer/${e.vanity}/`;
  }
  return `${s.STORE_BASE_URL}curator/${e.creator_clan_id}/`;
}
function mc(e) {
  return (
    (e.gid == null || e.gid == null || e.gid == `0`) &&
    !!e.announcement_body &&
    e.announcement_body.gid != `0`
  );
}
function hc(e) {
  return mc(e) ? Rt + e.announcement_body?.gid : e.gid;
}
function gc(e, t) {
  let n = new Ht();
  if (
    ((n.clanSteamID = e),
    C(
      n.clanSteamID && n.clanSteamID.BIsValid(),
      `Invalid Clan SteamID: ` +
        n.clanSteamID.ConvertTo64BitString() +
        ` ` +
        S.EUNIVERSE,
    ),
    (n.GID = hc(t)),
    (n.bOldAnnouncement = mc(t)),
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
      (n.announcementClanSteamID = new A(e.clanid)),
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
  t.broadcaster_accountid && (n.broadcaster = new A(t.broadcaster_accountid));
  let r = Pt;
  try {
    n.jsondata = { ...r, ...(t.jsondata ? JSON.parse(t.jsondata) : void 0) };
  } catch (e) {
    let t = sn(e);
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
    ((n.jsondata.localized_capsule_image = k(
      n.jsondata.localized_capsule_image || [],
      32,
      null,
    )),
    (n.jsondata.localized_title_image = k(
      n.jsondata.localized_title_image || [],
      32,
      null,
    )),
    (n.jsondata.localized_subtitle = k(
      n.jsondata.localized_subtitle || [],
      32,
      null,
    )),
    (n.jsondata.localized_summary = k(
      n.jsondata.localized_summary || [],
      32,
      null,
    )),
    (n.jsondata.localized_broadcast_title = k(
      n.jsondata.localized_broadcast_title || [],
      32,
      null,
    )),
    (n.jsondata.localized_broadcast_left_image = k(
      n.jsondata.localized_broadcast_left_image || [],
      32,
      null,
    )),
    (n.jsondata.localized_broadcast_right_image = k(
      n.jsondata.localized_broadcast_right_image || [],
      32,
      null,
    )),
    (n.jsondata.localized_sale_header = k(
      n.jsondata.localized_sale_header || [],
      32,
      null,
    )),
    (n.jsondata.localized_sale_overlay = k(
      n.jsondata.localized_sale_overlay || [],
      32,
      null,
    )),
    (n.jsondata.localized_sale_product_banner = k(
      n.jsondata.localized_sale_product_banner || [],
      32,
      null,
    )),
    (n.jsondata.localized_sale_product_mobile_banner = k(
      n.jsondata.localized_sale_product_mobile_banner || [],
      32,
      null,
    )),
    (n.jsondata.localized_sale_logo = k(
      n.jsondata.localized_sale_logo || [],
      32,
      null,
    )),
    n.jsondata.sale_num_headers !== void 0 &&
      n.jsondata.localized_per_day_sales_header)
  )
    for (let e = 0; e < n.jsondata.sale_num_headers; ++e)
      n.jsondata.localized_per_day_sales_header[e] = k(
        n.jsondata.localized_per_day_sales_header[e],
        32,
        null,
      );
  return (
    It(n.jsondata),
    n.jsondata.email_setting &&
      n.jsondata.email_setting.sections &&
      n.jsondata.email_setting.sections.forEach((e) => {
        (e.localized_headline !== void 0 &&
          e.localized_headline !== null &&
          (e.localized_headline = k(e.localized_headline, 32, null)),
          e.localized_body !== void 0 &&
            e.localized_body !== null &&
            (e.localized_body = k(e.localized_body, 32, null)),
          e.localized_image !== void 0 &&
            e.localized_image !== null &&
            (e.localized_image = k(e.localized_image, 32, null)));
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
        ? Lt.k_EEventStateUnlisted
        : t.hidden
          ? Lt.k_EEventStateStaged
          : Lt.k_EEventStateVisible
      : Lt.k_EEventStateUnpublished),
    n
  );
}
function _c(e) {
  let t = gt.GetELanguageFallback(e);
  return e == t ? `${e}` : `${e}_${t}`;
}
function vc(e) {
  return e ? gc(new A(e.clanSteamID64), e.event) : null;
}
async function yc(e, t) {
  let n = new URLSearchParams();
  (e.clanAccountID && n.set(`clan_accountid`, String(e.clanAccountID)),
    e.appid && n.set(`appid`, String(e.appid)),
    e.eventGID && n.set(`event_gid`, e.eventGID),
    e.announcementGID && n.set(`announcement_gid`, e.announcementGID),
    n.set(`lang_list`, _c(t)),
    n.set(`last_modified_time`, `0`),
    n.set(`origin`, window.location.origin));
  let r = s.STORE_BASE_URL + `events/ajaxgetpartnerevent?` + n.toString(),
    i = await fetch(r);
  if (!i.ok) throw Error(`${r} answered ${i.status}`);
  let a = await i.json();
  return a.success !== 1 || !a.event?.clan_steamid
    ? null
    : { clanSteamID64: a.event.clan_steamid, event: a.event };
}
function bc(e, t) {
  return [
    `LinkedPartnerEvent`,
    e.clanAccountID,
    e.appid,
    e.eventGID,
    e.announcementGID,
    t,
  ];
}
function xc(e) {
  return (
    !!e &&
    (!!e.clanAccountID || !!e.appid) &&
    (!!e.eventGID || !!e.announcementGID)
  );
}
function Sc(e, t) {
  let n = xc(e);
  return {
    queryKey: bc(e ?? {}, t),
    queryFn: () => yc(e ?? {}, t),
    select: vc,
    enabled: n,
    staleTime: 36e5,
    retry: !1,
  };
}
function Cc(e) {
  let t = y(s.LANGUAGE);
  return I(Sc(e, t));
}
function wc(e) {
  return e?.clan_steamid ? gc(new A(e.clan_steamid), e) : null;
}
var Tc = 100;
async function Ec(e, t) {
  let n = new URLSearchParams();
  (n.set(`event_gids`, [...new Set(e)].sort().join(`,`)),
    n.set(`lang_list`, _c(t)),
    n.set(`origin`, location.origin));
  let r =
      s.STORE_BASE_URL + `events/ajaxgetbatchedpartnerevent/?` + n.toString(),
    i = await fetch(r);
  if (i.status === 204) return e.map(() => null);
  if (!i.ok) throw Error(`${r} answered ${i.status}`);
  let a = await i.json(),
    o = new Map((a.events ?? []).map((e) => [e.gid, e]));
  return e.map((e) => o.get(e) ?? null);
}
function Dc(e) {
  return le(
    [`PublicPartnerEventBrowser`, e],
    () => new rr.default((t) => Ec(t, e), { maxBatchSize: Tc, cache: !1 }),
  );
}
function Oc(e, t) {
  return [`PublicPartnerEvent`, e, t];
}
function kc(e, t, n) {
  return {
    queryKey: Oc(e, t),
    queryFn: async () => (n ? n.load(e) : (await Ec([e], t))[0]),
    select: wc,
    enabled: !!e,
    staleTime: 6e5,
  };
}
function Ac(e) {
  let t = y(s.LANGUAGE),
    n = Dc(t);
  return I(kc(e, t, n));
}
var jc = `ewL7epZsubk-`,
  Mc = `data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M30.5%2016C30.5%2024.0081%2024.0081%2030.5%2016%2030.5C7.99187%2030.5%201.5%2024.0081%201.5%2016C1.5%207.99187%207.99187%201.5%2016%201.5C24.0081%201.5%2030.5%207.99187%2030.5%2016Z'%20fill='white'/%3e%3cpath%20d='M17.3817%2022.5H14.6183V17.1193L10%209H13.2177L16.0946%2014.4L18.9905%209H22L17.3817%2017.1386V22.5Z'%20fill='%230E141B'/%3e%3c/svg%3e`;
function Nc(e) {
  let { label: t, shown: n, button: r = `Y` } = e;
  return (0, G.jsxs)(`div`, {
    className: (0, ir.default)(jc, n && `lDd-amB-eCU-`),
    children: [
      r == `X`
        ? (0, G.jsx)(ue, { button: `X`, "aria-label": `X` })
        : (0, G.jsx)(`img`, { src: Mc, alt: `Y` }),
      (0, G.jsx)(`div`, { children: t }),
    ],
  });
}
function Pc(e, t, n) {
  return $u(t, e, n)?.strTagName || void 0;
}
function Fc(e, t, n, r) {
  let i = n == 1 || n == 3 || n == 4,
    a = () => {
      let t = _n(e.smart_section_creator_listid);
      return t
        ? i
          ? R(`#Sale_CreatorList_Section_Editor_title`, t)
          : t
        : null;
    };
  if (e.section_type === `items`)
    switch (Ft(e)) {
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
          let { nSectionIndex: n, nNumSections: r } = Qu(e, t);
          return R(`#Sale_PersonalizedCarousel_Section_Editor_title`, n + 1, r);
        }
        let o = Pc(e, t, r);
        if (!o && n == 2) {
          let { nSectionIndex: n, nNumSections: r } = Qu(e, t);
          return R(`#Sale_PersonalizedCarousel_Section_Editor_title`, n + 1, r);
        }
        return o ? R(`#Sale_PersonalizedCarousel_Section_title`, o) : null;
      case `creator_list`:
        return a();
      case `discount_reason`:
        return Yu(e);
    }
  else if (e.section_type === `tabs`) return ``;
  else if (e.section_type === `curator`) {
    if (e.curator_clan_id) {
      let t = A.InitFromClanID(e.curator_clan_id, S.EUNIVERSE),
        n = hn.GetCreatorHome(t);
      if (n) return R(`#Sale_CuratorSection_Name`, n.GetName());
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
function Ic(e, t, n, r) {
  let i = Fc(e, t, n, r);
  return i === null ? null : i && i.startsWith(`#`) ? R(i) : i;
}
function Lc(e, t, n, r, i, a, o, s) {
  if (!e) return ``;
  if (e.section_type === `crosspromotesalepage`) return Gu(s, n);
  let c = Ic(e, t, i, o),
    l = _t.GetWithFallback(e.localized_label, n),
    u =
      c ||
      l ||
      (e.default_label === `#Sale_default_label` ? `` : R(e.default_label)),
    d = e.internal_section_title?.trim();
  if ((d?.length ?? 0) > 0) {
    if (i == 3 || i == 4)
      return u?.trim().length == 0 || a
        ? d
        : (0, G.jsxs)(G.Fragment, {
            children: [
              d,
              ` `,
              (0, G.jsx)(Ae, {
                tooltip: B(
                  `#Sale_Section_InternalTitle_Note`,
                  (0, G.jsx)(`br`, {}),
                  u,
                ),
              }),
            ],
          });
    if (i == 1)
      return u?.trim().length == 0 || a
        ? d
        : (0, G.jsxs)(G.Fragment, {
            children: [
              d,
              ` `,
              (0, G.jsx)(`span`, {
                children: B(`#Sale_Section_InternalTitle_Actual`, u),
              }),
            ],
          });
  }
  let f = _t.GetWithFallback(e.localized_label_image, n);
  if (!a && f) {
    let e = Ut.GenerateURLFromHashAndExt(r, f);
    return (0, G.jsx)(`img`, { loading: `lazy`, src: e, alt: u });
  }
  return u;
}
function Rc(e, t, n) {
  if (Bt(e.section_type))
    switch (Ft(e)) {
      case `personalized_carousel`:
        let r = Pc(e, t, n);
        return r ? R(`#Sale_PersonalizedCarousel_Section_subtitle`, r) : null;
      case `creator_list`:
        return vn(e.smart_section_creator_listid) ?? null;
      case `discount_reason`:
        return Xu(e);
    }
  return null;
}
function zc(e, t, n, r) {
  let i = Rc(e, t, r);
  return i === null
    ? _t.GetWithFallback(e.localized_subtitle, n) ||
        (!e.default_subtitle || e.default_subtitle === `#Sale_default_subtitle`
          ? ``
          : R(e.default_subtitle))
    : i && i.startsWith(`#`)
      ? R(i)
      : i;
}
var Bc = `dYYkud-Jf3s-`,
  Vc = `zZo1XshRYmQ-`,
  Hc = `RfHJSn8AdQE-`,
  Uc = `D8GFuSKNhX0-`,
  Wc = `woc2JepJIek-`;
function Gc(e, t) {
  return (
    _t.GetWithFallback(e.localized_label, t) ||
    (e.default_label === `#Sale_default_label` ? `` : R(e.default_label))
  );
}
function Kc(e) {
  if (Bt(e.section_type))
    switch (Ft(e)) {
      case `deck_topplayed`:
        return s.STORE_BASE_URL + `charts/steamdecktopplayed`;
    }
  return e.label_link;
}
function qc(e) {
  let t,
    n,
    r = !1;
  return (
    e.label_link_style === `button`
      ? ((t = R(`#Sale_SectionLink_BrowseAll`)), (r = !0))
      : e.label_link_style === `browseall`
        ? ((t = R(`#Sale_SectionLink_BrowseAll`)),
          (n = _(Hc, `SaleSectionLabelLinkButton`)))
        : Ft(e) === `deck_topplayed` &&
          ((t = R(`#EventBrowse_MoreEventsBtn`)), (r = !0)),
    { strLinkButtonLabel: t, strLinkButtonClasses: n, bSmallButton: r }
  );
}
Xt((e) => {
  let {
      section: t,
      event: n,
      language: r,
      nHiddenCapsules: i,
      title: a,
      subtitle: o,
      bShowSeeMoreHint: c,
      bUseGamepadLinkHint: l,
      eGamepadLinkHintButton: u,
      onLinkResolved: d,
      personalizedCarousels: f,
      promotedSale: p,
    } = e,
    m = D(),
    h = el(),
    g = p !== void 0,
    { data: v } = Ac(g ? void 0 : Wu(t)),
    y = (g ? p : v) ?? void 0,
    b = e.link || Kc(t) || gn(y),
    x = b && nd(b, s.STORE_BASE_URL);
  if (
    (U.useEffect(() => {
      d?.(x);
    }, [x, d]),
    t.section_type == `title_image` && t.title_image_selected === `image`)
  )
    return null;
  let S = a || Lc(t, n, r, n.clanSteamID.GetAccountID(), h.eLocation, !1, f, y);
  if (!S) return null;
  let C = o || zc(t, n, r, f),
    w = (0, G.jsxs)(`div`, {
      className: _(yn, `SaleSectionHeader`),
      style: Jc(t, n, r),
      children: [
        t.test_show_on_valve_ip_only &&
          (0, G.jsx)(`div`, {
            className: `JrlXbYAw30w-`,
            children: `(VO)\xA0`,
          }),
        S,
      ],
    }),
    T = (0, G.jsx)(`div`, {
      className: _(yn, xn, `SaleSectionSubtitle`),
      style: Yc(t, n, r),
      children: C,
    }),
    E = null;
  if ((b?.length ?? 0) > 0) {
    let {
      strLinkButtonLabel: e,
      strLinkButtonClasses: n,
      bSmallButton: r,
    } = qc(t);
    (e &&
      (E =
        m && l
          ? (0, G.jsx)(Nc, { label: e, shown: !!c, button: u })
          : r
            ? (0, G.jsx)(`div`, {
                className: _(zt, Uc),
                children: (0, G.jsx)($, {
                  url: b,
                  children: (0, G.jsx)(Ee, { children: e }),
                }),
              })
            : (0, G.jsx)($, { url: b, className: n, children: e })),
      (w = (0, G.jsx)($, { url: b, bFocusable: !E, children: w })));
  }
  return (0, G.jsxs)(`div`, {
    className: _(Bc, `SaleSectionLabelCtn`),
    children: [
      (0, G.jsxs)(`div`, { className: Wc, children: [w, !!C && T] }),
      (0, G.jsxs)(`div`, {
        className: Vc,
        children: [
          !!i &&
            (0, G.jsx)(we, {
              className: `pL8IDIWBDg8-`,
              toolTipContent: R(`#Sale_HiddenItem_Tooltip`),
              children: (0, G.jsx)(`a`, {
                href: s.STORE_BASE_URL + `account/preferences`,
                children: B(
                  i == 1
                    ? `#Sale_HiddenItem_Single_Short`
                    : `#Sale_HiddenItems_Short`,
                  i,
                ),
              }),
            }),
          E,
        ],
      }),
    ],
  });
});
function Jc(e, t, n) {
  return {
    fontFamily: t.jsondata.sale_font ? Xc(t.jsondata.sale_font, n) : void 0,
    fontWeight: t.jsondata.sale_font_weight,
    fontSize: `${t.jsondata.sale_section_font_size}px`,
    textTransform: t.jsondata.sale_section_disable_capitalize
      ? `initial`
      : void 0,
    color: e.label_color,
  };
}
function Yc(e, t, n) {
  return {
    fontFamily: t.jsondata.sale_font ? Xc(t.jsondata.sale_font, n) : void 0,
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
function Xc(e, t) {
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
function Zc(e) {
  let { closeModal: t, strDescOverride: n } = e;
  return (0, G.jsx)(ke, {
    strTitle: mn.Localize(`#LoginRedirect_Dialog_Title`),
    strDescription: n || mn.Localize(`#LoginRedirect_Dialog_Description`),
    onCancel: t,
    strOKButtonText: z.Localize(`#Button_OK`),
    onOK: () => {
      (Po(), t());
    },
  });
}
function Qc(e) {
  let [t, n, r] = te();
  return {
    elDialogElement: (0, G.jsx)(nn, {
      active: t,
      children: (0, G.jsx)(Zc, { closeModal: r, strDescOverride: e }),
    }),
    fnShowLogonDialog: n,
  };
}
var $c = U.createContext({ eLocation: 0 });
function el() {
  return U.useContext($c);
}
function tl() {
  return el().eLocation == 2;
}
function nl() {
  let e = el();
  return e.eLocation == 2 || e.eLocation == 1;
}
async function rl(e, t) {
  let n = Dt(S.STORE_BASE_URL, t, g.country_code);
  return (await (await fetch(n)).json()).rgFollowedApps || [];
}
function il() {
  let e = P(),
    t = g.accountid;
  return I(al(e, t));
}
function al(e, t) {
  return {
    queryKey: cl(t),
    queryFn: async () => {
      if (!t) return new Set();
      let n = await rl(e, t);
      return new Set(n);
    },
    staleTime: 6e5,
  };
}
function ol(e) {
  let { data: t } = il();
  return t === void 0 || e == null ? void 0 : t.has(e);
}
function sl() {
  let e = F(),
    t = g.accountid;
  return (n, r) => {
    e.setQueryData(cl(t), (e) => {
      if (!e) return;
      let t = new Set(e);
      if (r) for (let e of r) t.delete(e);
      if (n) for (let e of n) t.add(e);
      return t;
    });
  };
}
function cl(e) {
  return [`AccountFollowApps`, e ?? 0];
}
function ll(e, t, n) {
  let r = sl(),
    i = g.accountid;
  return L({
    mutationKey: [`useUpdateAppFollow`, e, i, t],
    mutationFn: async () => {
      if (e == null) return;
      let r = S.STORE_BASE_URL + `explore/followgame`,
        i = new FormData();
      (i.append(`appid`, `` + e),
        i.append(`sessionid`, l()),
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
      Nt();
    },
  });
}
var ul = `VULTMp1PCTw-`,
  dl = `_2vLXBykr6zc-`;
async function fl(e, t) {
  let n = Dt(S.STORE_BASE_URL, t, g.country_code),
    r = await (await fetch(n)).json();
  return Object.keys(r.rgIgnoredApps).map(Number) || [];
}
function pl() {
  let e = P(),
    t = g.accountid;
  return I(ml(e, t));
}
function ml(e, t) {
  return {
    queryKey: _l(t),
    queryFn: async () => {
      if (!t) return new Set();
      let n = await fl(e, t);
      return new Set(n);
    },
    staleTime: 6e5,
  };
}
function hl(e) {
  let { data: t } = pl();
  return t === void 0 || e == null ? void 0 : t.has(e);
}
function gl() {
  let e = F(),
    t = g.accountid;
  return (n, r) => {
    e.setQueryData(_l(t), (e) => {
      if (!e) return;
      let t = new Set(e);
      if (r) for (let e of r) t.delete(e);
      if (n) for (let e of n) t.add(e);
      return t;
    });
  };
}
function _l(e) {
  return [`AccountIgnoreApps`, e ?? 0];
}
function vl(e, t, n, r = 0) {
  let i = gl(),
    a = g.accountid;
  return L({
    mutationKey: [`useUpdateAppIgnore`, e, a, t],
    mutationFn: async () => {
      if (e == null) return;
      let i = S.STORE_BASE_URL + `recommended/ignorerecommendation`,
        a = new FormData();
      (a.append(`appid`, `` + e),
        a.append(`sessionid`, l()),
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
      Nt();
    },
  });
}
function yl(e) {
  let { id: t, snr: n, classOverride: r } = e,
    [i, a] = (0, U.useState)(!1),
    o = on(`GameHoverIgnoreButton`),
    { elDialogElement: s, fnShowLogonDialog: c } = Qc(),
    l = t && `appid` in t ? t.appid : void 0,
    { mutateAsync: u } = vl(l, !hl(l), n),
    d = t && `appid` in t && Vt.Get().BIsGameIgnored(t.appid);
  return (0, G.jsxs)(yt, {
    className: _(ul, r),
    onClick: async (e) => {
      (e.preventDefault(),
        e.stopPropagation(),
        g.logged_in
          ? t && `appid` in t && (a(!0), await u(), o.token.reason || a(!1))
          : c());
    },
    children: [
      (0, G.jsx)(me, {}),
      (0, G.jsx)(`div`, {
        className: _(dl, i && `vyz9N2LpdMs-`),
        children: R(d ? `#Sale_RemoveFromIgnored` : `#Sale_Ignore`),
      }),
      s,
    ],
  });
}
async function bl(e, t) {
  let n = Dt(S.STORE_BASE_URL, t, g.country_code),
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
function xl() {
  let e = P(),
    t = b.accountid;
  return I(Sl(e, t));
}
function Sl(e, t) {
  return {
    queryKey: Dl(t),
    queryFn: async () => {
      let n = new Map();
      if (t)
        try {
          (await bl(e, t)).forEach((e) => n.set(e.clanid, e));
        } catch (e) {
          console.error(`GetCuratorAffinityQuery`, e);
        }
      return n;
    },
    enabled: !!t,
  };
}
function Cl(e) {
  let { data: t } = xl();
  return t === void 0 || e == null ? void 0 : !!t.get(e)?.followed;
}
function wl(e) {
  let { data: t } = xl();
  return t === void 0 || e == null ? void 0 : !!t.get(e)?.ignored;
}
function Tl() {
  return s.EREALM != p.k_ESteamRealmChina;
}
function El() {
  let e = F(),
    t = b.accountid;
  return (n, r, i, a) => {
    e.setQueryData(Dl(t), (e) => {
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
function Dl(e) {
  return [`CuratorAffinityQueryKey`, e ?? 0];
}
var Q = (function (e) {
  return (
    (e[(e.k_ECuratorFollow = 1)] = `k_ECuratorFollow`),
    (e[(e.k_ECuratorUnfollow = 2)] = `k_ECuratorUnfollow`),
    (e[(e.k_ECuratorIgnore = 3)] = `k_ECuratorIgnore`),
    (e[(e.k_ECuratorUnignore = 4)] = `k_ECuratorUnignore`),
    e
  );
})({});
function Ol(e, t) {
  let n = El(),
    r = g.accountid;
  return L({
    mutationKey: [`useUpdateCuratorAffinity`, e, r, t],
    mutationFn: async () => {
      if (e == null) return !1;
      let n = t == Q.k_ECuratorFollow || t == Q.k_ECuratorUnfollow,
        r = t == Q.k_ECuratorFollow || t == Q.k_ECuratorIgnore,
        i = `${S.STORE_BASE_URL}curators/${n ? `ajaxfollow/` : `ajaxignore/`}`,
        a = new FormData();
      (a.append(`clanid`, `` + e),
        a.append(`sessionid`, l()),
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
        let r = t == Q.k_ECuratorUnfollow || t == Q.k_ECuratorUnignore;
        n(
          t == Q.k_ECuratorFollow ? [{ clanAccountID: e }] : void 0,
          t == Q.k_ECuratorIgnore ? [{ clanAccountID: e }] : void 0,
          r ? [{ clanAccountID: e }] : void 0,
        );
      }
    },
    onError: (r) => {
      if (e != null) {
        let i = t == Q.k_ECuratorFollow || t == Q.k_ECuratorIgnore;
        n(
          t == Q.k_ECuratorUnfollow ? [{ clanAccountID: e }] : void 0,
          t == Q.k_ECuratorUnignore ? [{ clanAccountID: e }] : void 0,
          i ? [{ clanAccountID: e }] : void 0,
          r ? [{ clanAccountID: e, is_creator: !0 }] : void 0,
        );
      }
    },
    onSuccess: (t) => {
      (t &&
        e &&
        n(void 0, void 0, void 0, [{ clanAccountID: e, is_creator: !0 }]),
        Nt());
    },
  });
}
var kl = `QOSk1wMadGg-`,
  Al = `DH1jwyMHeXo-`,
  jl = `J5g1CfUd95U-`,
  Ml = `_3IPvWkyhZzM-`,
  Nl = `jB1S5EvgUjI-`,
  Pl = `iWO-8zu8RAA-`,
  Fl = `MTgAGoNV5vg-`,
  Il = `LEvP9jHHfL8-`,
  Ll = `K9ZawxnkJcI-`,
  Rl = `OlPIY4AN-5s-`,
  zl = `_7UT3Pb65ni0-`,
  Bl = `sT74IdnPxY8-`,
  Vl = `ZTz7p5tpqNU-`,
  Hl = `ct7kvDppls0-`,
  Ul = `SG9Xn5tF5a0-`,
  Wl = `clYVRh6K2Ig-`,
  Gl = `k6MwDwdCJTU-`,
  Kl = `mnFUxHcas-0-`,
  ql = `_6lWvo8crYSU-`,
  Jl = `r3PgsXSGPho-`,
  Yl = `EWCiFLRR-T8-`,
  Xl = `oXDp-N2XFF4-`,
  Zl = `GEroszngeLM-`,
  Ql = (e) => {
    let t = s.HELP_BASE_URL + `wizard/HelpWithLimitedAccount`;
    return (0, G.jsx)(ke, {
      strTitle: R(`#Informational_Message`),
      onCancel: e.closeModal,
      onOK: e.closeModal,
      bAlertDialog: !0,
      children: (0, G.jsx)(`div`, {
        children: B(
          e.strTokenOverride || `#User_LimitedAccount`,
          (0, G.jsx)(`a`, {
            href: t,
            target: s.IN_CLIENT ? void 0 : `_blank`,
            rel: `noopener noreferrer`,
            children: R(`#User_LimitedAccount_UrlInfo`),
          }),
        ),
      }),
    });
  },
  $l = (e) => {
    let {
        className: t,
        bIgnored: n,
        bApplyingFollowing: r,
        bFollowing: i,
        onFollowClick: a,
        followType: o,
      } = e,
      { elDialogElement: s, fnShowLogonDialog: c } = Qc();
    if (!Tl()) return null;
    let l = null;
    switch (o) {
      case `app`:
        l = R(`#text_store_follow_desc`);
        break;
      case `creatorhome`:
        l = R(`#CreatorHome_Follow_tooltip`);
        break;
      case `steamcurator`:
        l = R(`#steam_curator_follow_ttip`);
        break;
      case `group`:
        l = R(`#steam_group_follow_ttip`);
    }
    return l
      ? (0, G.jsxs)(G.Fragment, {
          children: [
            (0, G.jsx)(j, {
              toolTipContent: !n && !i ? l : void 0,
              children: (0, G.jsxs)(Jt, {
                className: _(bn, Jl, `FollowButton`, t, i ? `Followed` : ``),
                onClick: () => {
                  b.logged_in ? a() : c();
                },
                children: [
                  r && (0, G.jsx)(Cn, { size: 15 }),
                  !r && (i || n) && (0, G.jsx)(Ne, {}),
                  (0, G.jsx)(`div`, {
                    className: _(Yl, `FollowBtnText`),
                    children:
                      !r &&
                      R(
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
function eu(e) {
  let {
      followType: t,
      fnSuccessCallback: n,
      clanAccountID: r,
      className: i,
    } = e,
    [a, o] = U.useState(!1),
    { data: s } = kt(t ? void 0 : r),
    c = Cl(r),
    l = wl(r),
    { mutateAsync: u } = Ol(r, c ? Q.k_ECuratorUnfollow : Q.k_ECuratorFollow),
    [d, f, p] = te(),
    m = U.useCallback(async () => {
      c != null && (o(!0), await u(), o(!1), n?.(c));
    }, [c, n, u]);
  return (0, G.jsxs)(G.Fragment, {
    children: [
      (0, G.jsx)($l, {
        className: i,
        bIgnored: !!l,
        bFollowing: !!c,
        bApplyingFollowing: a,
        onFollowClick: () => {
          b.is_limited ? f() : m();
        },
        followType: t ?? (s?.is_creator_home ? `creatorhome` : `steamcurator`),
      }),
      (0, G.jsx)(nn, {
        active: d,
        children: (0, G.jsx)(Ql, { closeModal: p }),
      }),
    ],
  });
}
function tu(e) {
  let { appid: t, className: n } = e,
    [r, i] = U.useState(!1),
    a = ol(t),
    o = hl(t),
    s = tn(),
    c = nt.GetSNRLinkParam(s),
    { mutateAsync: l } = ll(t, !a, c),
    u = U.useCallback(async () => {
      (i(!0), await l(), i(!1));
    }, [l]);
  return (0, G.jsx)($l, {
    className: n,
    bIgnored: !!o,
    bFollowing: !!a,
    bApplyingFollowing: r,
    onFollowClick: u,
    followType: `app`,
  });
}
function nu(e) {
  let {
      nCreatorAccountID: t,
      classOverride: n,
      styleOverride: r,
      followType: i,
    } = e,
    { data: a } = kt(t),
    { data: o } = uc(t);
  if (!a || !o) return null;
  let s = a.avatar_medium_url || a.avatar_full_url;
  return (
    (s ||= Sn(void 0, `medium`, `web`)),
    (0, G.jsxs)(`div`, {
      className: _(Ua, n),
      style: r,
      children: [
        (0, G.jsx)(`a`, {
          href: pc(o, `developer`),
          children: (0, G.jsx)(`img`, { src: s, alt: a.group_name }),
        }),
        (0, G.jsx)(eu, { clanAccountID: t, followType: i }),
      ],
    })
  );
}
var ru = new URL(
    `../../../images/applications/appmgmt/defaultappheader.png?v=valveisgoodatcaching`,
    import.meta.url,
  ).href,
  iu = 5500,
  au = 2e3,
  ou = 10;
function su(e, t) {
  return e && t && t.main_capsule
    ? {
        stringifyID: `maincap_${e.id}_${e.item_type}`,
        rctImage: (0, G.jsx)(
          `img`,
          {
            className: ya,
            loading: `lazy`,
            src: At(t, `main_capsule`),
            alt: e.name,
          },
          `fallback`,
        ),
        nDurationMs: au,
      }
    : null;
}
function cu(e, t) {
  return {
    stringifyID: `vid_${Le(e)}`,
    rctImage: (0, G.jsx)(zi, { id: e, active: !0 }),
    nDurationMs: iu,
  };
}
function lu(e) {
  let t = wt(e);
  return Ct(e) ? void 0 : t;
}
function uu(e, t, n, r) {
  return n.slice(0, r).map((n, r) => {
    let i = jt(n, `1920x1080`);
    return {
      stringifyID: `screen${r}_${Le(e)}`,
      rctImage: (0, G.jsx)(
        `img`,
        {
          className: ya,
          loading: `lazy`,
          src: i,
          alt: `${t}'s screenshot ${r + 1}`,
        },
        i,
      ),
      nDurationMs: au,
    };
  });
}
function du(e, t, n, r, i) {
  let a = [];
  if (
    (i && a.push(cu(e, i)),
    r && r.length > 0 && a.push(...uu(e, t.name, r, ou)),
    a.length == 0 && n && n.main_capsule)
  ) {
    let e = su(t, n);
    e && a.push(e);
  }
  return (e && a.length, a);
}
function fu(e, t, n, r, i, a) {
  let o = [];
  (a && o.push(cu(t, a)), r && r.length > 0 && o.push(...uu(e, n.name, r, ou)));
  let s = ou - (r?.length || 0);
  return (
    s > 0 && i && i.length > 0 && o.push(...uu(e, n.name, i, s)),
    e && o.length,
    o
  );
}
function pu(e) {
  return (0, G.jsx)(`img`, {
    className: ya,
    loading: `lazy`,
    src: o(ru),
    alt: `default`,
  });
}
function mu(e) {
  let { id: t } = e,
    { data: n } = et(t);
  if (!n || n.unvailable_for_country_restriction || !n.visible)
    return (0, G.jsx)(`div`, {
      className: va,
      children: (0, G.jsx)(pu, {}, `default`),
    });
  let r = n.item_type,
    i = n.type;
  return r == 2 || r == 1
    ? (0, G.jsx)(vu, { includeAppIDs: n.included_appids })
    : (i == 1 || i == 12) && n.related_items && n.related_items.parent_appid
      ? (0, G.jsx)(gu, {
          demoItemDefaultInfo: n,
          parentAppID: n.related_items.parent_appid,
        })
      : (0, G.jsx)(hu, { storeItemDefaultData: n });
}
function hu(e) {
  let { storeItemDefaultData: t } = e,
    n = Tt(t),
    r = lu(n),
    { data: i } = Xe(n),
    a = Ot(n),
    o = (0, U.useMemo)(() => du(n, t, i, a, r), [n, a, r, i, t]);
  return (0, G.jsx)(yu, { rgTrailerAndImages: o });
}
function gu(e) {
  let { demoItemDefaultInfo: t, parentAppID: n } = e,
    r = Tt(t);
  return lu(r)
    ? (0, G.jsx)(hu, { storeItemDefaultData: t })
    : (0, G.jsx)(_u, { demoID: r, demoItemDefaultInfo: t, parentAppID: n });
}
function _u(e) {
  let { parentAppID: t, demoID: n, demoItemDefaultInfo: r } = e,
    i = Wt(t),
    a = Ot(n),
    o = Ot(i),
    s = lu(i),
    c = (0, U.useMemo)(() => fu(n, i, r, a, o, s), [n, i, r, s, a, o]);
  return (0, G.jsx)(yu, { rgTrailerAndImages: c });
}
function vu(e) {
  let { includeAppIDs: t } = e,
    n = Ke(),
    r = oe({ queries: t.map((e) => He(n, { appid: e })) }),
    i = oe({ queries: t.map((e) => Ze(n, { appid: e })) }),
    a = (0, U.useMemo)(
      () =>
        r
          .map((e, t) => {
            let n = i[t].data,
              r = e.data;
            return su(n, r);
          })
          .filter((e) => !!e),
      [r, i],
    );
  return (0, G.jsx)(yu, { rgTrailerAndImages: a });
}
function yu(e) {
  let { rgTrailerAndImages: t } = e,
    n = (0, U.useRef)(0),
    r = ne(),
    [i] = U.useState(new ie()),
    a = (0, U.useCallback)(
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
    (0, U.useEffect)(() => (t.length > 0 && a(), () => i.Cancel()), [t, a, i]),
    (0, G.jsx)(`div`, {
      className: va,
      children: t?.map((e, t) =>
        (0, G.jsx)(
          `div`,
          {
            className: _({ [ya]: !0, [ba]: t != n.current }),
            children: e.rctImage,
          },
          `e-` + t + `-` + e.stringifyID,
        ),
      ),
    })
  );
}
var bu = `ghYXSqVPJ-U-`,
  xu = `lx1fe7xI0bg-`,
  Su = `ARp2qEoElPE-`,
  Cu = `DwDon-U2yLI-`,
  wu = 150,
  Tu = U.createContext(void 0);
function Eu() {
  return U.useContext(Tu);
}
function Du(e) {
  let {
      hoverContent: t,
      hoverProps: n,
      nDelayShowMs: r,
      nWidthMultiplier: i,
      children: a,
      className: o,
    } = e,
    s = D(),
    c = sr(),
    l = !s && !c,
    [u, d] = U.useState(!1),
    [f, p] = U.useState(void 0),
    m = (e) => {
      (d(!0), p(e.currentTarget));
    },
    h = () => d(!1),
    g = U.useCallback(() => d(!1), []);
  return (0, G.jsxs)(`div`, {
    "data-key": `hover div`,
    role: `button`,
    tabIndex: 0,
    className: _(bu, o),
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
        (0, G.jsx)(Tu.Provider, {
          value: g,
          children: (0, G.jsx)(Ou, {
            visible: u,
            target: f,
            nDelayShowMs: r,
            nWidthMultiplier: i,
            hoverProps: n,
            children: t,
          }),
        }),
      (0, G.jsx)(Yt, { children: a }),
    ],
  });
}
function Ou(e) {
  let {
      hoverProps: t,
      nDelayShowMs: n = wu,
      nWidthMultiplier: r = 1.15,
      target: i,
      visible: a,
      children: o,
    } = e,
    [s, c] = U.useState(a);
  if (
    (U.useEffect(() => {
      if (a) {
        if (n) {
          let e = window.setTimeout(() => c(!0), n);
          return () => window.clearTimeout(e);
        }
        c(!0);
      } else {
        if (Se()) return;
        c(!1);
      }
    }, [a]),
    U.useEffect(() => {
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
        minHeight: Au() == `hiding` ? void 0 : 300,
        height: Au() == `hiding` ? i.clientWidth * 1.15 * (125 / 184) : void 0,
        ...t?.style,
      },
      target: i,
    };
  return (0, G.jsx)(ku, {
    hoverProps: u,
    children: (0, G.jsx)(Yt, { children: o }),
  });
}
function ku(e) {
  let { hoverProps: t, children: n } = e,
    r = U.useCallback((e) => e?.focus(), []);
  return (0, G.jsx)(Pe, {
    ...t,
    children: (0, G.jsx)(Zt, {
      timeout: 500,
      in: !0,
      appear: !0,
      classNames: { appearActive: _(Su, Sa), enterDone: _(Cu, Ca) },
      children: (e) =>
        (0, G.jsx)(`div`, {
          ref: ae(e, r),
          className: xu,
          tabIndex: -1,
          children: n,
        }),
    }),
  });
}
function Au() {
  return window.sessionStorage?.getItem(ju) || `default`;
}
var ju = `DEBUG_UseNewGameHover`;
function Mu(e) {
  window.sessionStorage.setItem(ju, e);
}
window.SetHoverPresentation = Mu;
var Nu = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.count || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            count: { n: 1, br: x.readInt32, bw: f.writeInt32 },
            additional_source_items: { n: 2, c: N, r: !0, q: !0 },
            short_term: { n: 3, br: x.readBool, bw: f.writeBool },
            on_sale_only: { n: 4, br: x.readBool, bw: f.writeBool },
            context: { n: 5, c: ot },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendations_Request`;
    }
  },
  Pu = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendations || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { recommendations: { n: 1, c: Fu, r: !0, q: !0 } },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendations_Response`;
    }
  },
  Fu = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.item_id || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            item_id: { n: 1, c: N },
            weight: { n: 2, br: x.readFloat, bw: f.writeFloat },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendations_Response_Recommendation`;
    }
  },
  Iu = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.count || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            count: { n: 1, br: x.readInt32, bw: f.writeInt32 },
            item_ids: { n: 2, c: N, r: !0, q: !0 },
            short_term: { n: 3, br: x.readBool, bw: f.writeBool },
            on_sale_only: { n: 4, br: x.readBool, bw: f.writeBool },
            context: { n: 5, c: ot },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Request`;
    }
  },
  Lu = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendations || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { recommendations: { n: 1, c: Ru, r: !0, q: !0 } },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response`;
    }
  },
  Ru = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.item_id || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            item_id: { n: 1, c: N },
            weight: { n: 2, br: x.readFloat, bw: f.writeFloat },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetPackagePurchaseRecommendationsForItems_Response_Recommendation`;
    }
  },
  zu = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.start || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            start: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            count: { n: 2, br: x.readUint32, bw: f.writeUint32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetLiveSales_Request`;
    }
  },
  Bu = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sales || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            sales: { n: 1, c: Vu, r: !0, q: !0 },
            total_count: { n: 2, br: x.readUint32, bw: f.writeUint32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetLiveSales_Response`;
    }
  },
  Vu = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            clan_event_gid: {
              n: 2,
              br: x.readFixed64String,
              bw: f.writeFixed64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreRecommendations_GetLiveSales_Response_Sale`;
    }
  },
  Hu;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(
      `StoreRecommendations.GetPackagePurchaseRecommendations#1`,
      m(Nu, t, n),
      Pu,
      { bConstMethod: !0, ePrivilege: 1 },
    );
  }
  e.GetPackagePurchaseRecommendations = t;
  function n(e, t, n) {
    return e.SendMsg(
      `StoreRecommendations.GetPackagePurchaseRecommendationsForItems#1`,
      m(Iu, t, n),
      Lu,
      { bConstMethod: !0, ePrivilege: 0, eWebAPIKeyRequirement: 1 },
    );
  }
  e.GetPackagePurchaseRecommendationsForItems = n;
  function r(e, t, n) {
    return e.SendMsg(`StoreRecommendations.GetLiveSales#1`, m(zu, t, n), Bu, {
      bConstMethod: !0,
      ePrivilege: 0,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetLiveSales = r;
})((Hu ||= {}));
function Uu(e) {
  return e.section_type === `crosspromotesalepage`
    ? (e.sale_page_cross_promo_sales ?? [])
    : [];
}
function Wu(e) {
  return Uu(e)[0]?.event_gid || void 0;
}
function Gu(e, t) {
  return e
    ? R(`#Sale_CrossPromoSale_SectionTitle`, e.GetNameWithFallback(t) ?? ``)
    : R(`#Sale_CrossPromoSale_DefaultSectionTitle`);
}
function Ku(e, t) {
  let n = gt.GetELanguageFallback(t),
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
var qu = [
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
function Ju(e) {
  return qu.find((t) => t.eReason === e.smart_section_discount_reason);
}
function Yu(e) {
  return Ju(e)?.strTitleToken ?? ``;
}
function Xu(e) {
  return Ju(e)?.strSubtitleToken ?? ``;
}
function Zu(e, t, n) {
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
function Qu(e, t) {
  let n = t
    .GetSaleSections()
    .filter((e) => Bt(e.section_type) && Ft(e) == `personalized_carousel`);
  if (n.length == 0) return { nNumSections: 0, nSectionIndex: -1 };
  let r = n.findIndex((t) => t.unique_id == e.unique_id);
  return { nNumSections: n.length, nSectionIndex: r };
}
function $u(e, t, n) {
  if (n) return n[Qu(t, e).nSectionIndex] ?? null;
}
function ed(e, t) {
  let n = Ke(),
    r = oe({
      queries: e.map((e) => {
        let r = Ue(n, e);
        return t ? { ...r, enabled: !1 } : r;
      }),
      combine: td,
    });
  return (0, U.useMemo)(() => {
    if (t || !r.some((e) => e === void 0))
      return e.filter((e, t) => !Zu(r[t], !1));
  }, [e, r, t]);
}
function td(e) {
  return e.map((e) => e.data);
}
function $(e) {
  let {
      className: t,
      url: n,
      style: r,
      children: i,
      bSkipForcingStoreLink: a,
      bOpenInline: o,
      bFocusable: c = !0,
      fnCanTakeFocus: l,
    } = e,
    u = a ? n : n ? nd(n, s.STORE_BASE_URL) : void 0,
    d = Qt(u);
  return d
    ? (0, G.jsx)(qt, {
        href: d,
        target: s.IN_CLIENT || o ? void 0 : `_blank`,
        className: t,
        style: r,
        rel: `noopener noreferrer`,
        focusable: c,
        fnCanTakeFocus: l,
        children: i,
      })
    : (0, G.jsx)(`span`, { style: r, className: t, children: i });
}
function nd(e, t) {
  try {
    let n = new URL(t),
      r = new URL(e);
    return n.href.replace(/\/$/, ``) + r.pathname + r.search + r.hash;
  } catch {
    return ``;
  }
}
var rd = -700,
  id = -600,
  ad = -599,
  od = -598,
  sd = -597,
  cd = -596,
  ld = -595,
  ud = -594,
  dd = -593,
  fd = -592,
  pd = -591,
  md = -590,
  hd = -589,
  gd = -588,
  _d = -587,
  vd = -586,
  yd = -585,
  bd = -584,
  xd = -583,
  Sd = -582,
  Cd = -581,
  wd = -580,
  Td = -579,
  Ed = -578,
  Dd = -577,
  Od = -576,
  kd = -575,
  Ad = -574,
  jd = -573,
  Md = -572,
  Nd = -571,
  Pd = -500,
  Fd = -499,
  Id = -498,
  Ld = -497,
  Rd = -496,
  zd = -300,
  Bd = -203,
  Vd = -202,
  Hd = -201,
  Ud = -200,
  Wd = -199,
  Gd = -198,
  Kd = -197,
  qd = -196,
  Jd = -195,
  Yd = -194,
  Xd = -193,
  Zd = -192,
  Qd = -191,
  $d = -190,
  ef = -189,
  tf = -188,
  nf = -187,
  rf = -186,
  af = -185,
  of = -184,
  sf = -183,
  cf = -182,
  lf = -102,
  uf = -101,
  df = -100;
function ff(e) {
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
    case lf:
      return `Mac OS`;
    case uf:
      return `MacOS 10.4`;
    case df:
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
    case Bd:
      return `Linux`;
    case Vd:
      return `Linux 2.2`;
    case Hd:
      return `Linux 2.4`;
    case Ud:
      return `Linux 2.6`;
    case Wd:
      return `Linux 3.2`;
    case Gd:
      return `Linux 3.5`;
    case Kd:
      return `Linux 3.6`;
    case qd:
      return `Linux 3.10`;
    case Jd:
      return `Linux 3.16`;
    case Yd:
      return `Linux 3.18`;
    case Xd:
      return `Linux 3.x`;
    case Qd:
      return `Linux 4.1`;
    case $d:
      return `Linux 4.4`;
    case ef:
      return `Linux 4.9`;
    case tf:
      return `Linux 4.14`;
    case nf:
      return `Linux 4.19`;
    case Zd:
      return `Linux 4.x`;
    case rf:
      return `Linux 5.x`;
    case af:
      return `Linux 5.4`;
    case of:
      return `Linux 6.x`;
    case sf:
      return `Linux 7.x`;
    case cf:
      return `Linux 5.10`;
    case zd:
      return `PS3`;
    case rd:
      return `Web Client`;
    case Pd:
      return `Android`;
    case Fd:
      return `Android 6.x`;
    case Id:
      return `Android 7.x`;
    case Ld:
      return `Android 8.x`;
    case Rd:
      return `Android 9.x`;
    case id:
      return `iOS`;
    case ad:
      return `iOS 1`;
    case od:
      return `iOS 2`;
    case sd:
      return `iOS 3`;
    case cd:
      return `iOS 4`;
    case ld:
      return `iOS 5`;
    case ud:
      return `iOS 6`;
    case dd:
      return `iOS 6.1`;
    case fd:
      return `iOS 7`;
    case pd:
      return `iOS 7.1`;
    case md:
      return `iOS 8`;
    case hd:
      return `iOS 8.1`;
    case gd:
      return `iOS 8.2`;
    case _d:
      return `iOS 8.3`;
    case vd:
      return `iOS 8.4`;
    case yd:
      return `iOS 9`;
    case bd:
      return `iOS 9.1`;
    case xd:
      return `iOS 9.2`;
    case Sd:
      return `iOS 9_.3`;
    case Cd:
      return `iOS 10`;
    case wd:
      return `iOS 10.1`;
    case Td:
      return `iOS 10.2`;
    case Ed:
      return `iOS 10.3`;
    case Dd:
      return `iOS 11`;
    case Od:
      return `iOS 11.1`;
    case kd:
      return `iOS 11.2`;
    case Ad:
      return `iOS 11.3`;
    case jd:
      return `iOS 11.4`;
    case Md:
      return `iOS 12`;
    case Nd:
      return `iOS 12.1`;
    default:
    case -1:
      return `Unknown`;
  }
}
var pf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_instanceid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientLogonInfo_Request`;
    }
  },
  mf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.protocol_version || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            protocol_version: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            os: { n: 2, br: x.readString, bw: f.writeString },
            machine_name: { n: 3, br: x.readString, bw: f.writeString },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientLogonInfo_Response`;
    }
  },
  hf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), W.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetAllClientLogonInfo_Request`;
    }
  },
  gf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sessions || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            sessions: { n: 1, c: _f, r: !0, q: !0 },
            refetch_interval_sec: { n: 2, br: x.readUint32, bw: f.writeUint32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetAllClientLogonInfo_Response`;
    }
  },
  _f = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_instanceid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            protocol_version: { n: 2, br: x.readUint32, bw: f.writeUint32 },
            os_name: { n: 3, br: x.readString, bw: f.writeString },
            machine_name: { n: 4, br: x.readString, bw: f.writeString },
            os_type: { n: 5, br: x.readInt32, bw: f.writeInt32 },
            device_type: { n: 6, br: x.readInt32, bw: f.writeInt32 },
            realm: { n: 7, br: x.readInt32, bw: f.writeInt32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetAllClientLogonInfo_Response_Session`;
    }
  },
  vf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_instanceid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientInfo_Request`;
    }
  },
  yf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.package_version || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [7, 10], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            package_version: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            os: { n: 2, br: x.readString, bw: f.writeString },
            machine_name: { n: 3, br: x.readString, bw: f.writeString },
            ip_public: { n: 4, br: x.readString, bw: f.writeString },
            ip_private: { n: 5, br: x.readString, bw: f.writeString },
            bytes_available: {
              n: 6,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            running_games: { n: 7, c: bf, r: !0, q: !0 },
            protocol_version: { n: 8, br: x.readUint32, bw: f.writeUint32 },
            clientcomm_version: { n: 9, br: x.readUint32, bw: f.writeUint32 },
            local_users: {
              n: 10,
              r: !0,
              q: !0,
              br: x.readUint32,
              pbr: x.readPackedUint32,
              bw: f.writeRepeatedUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_ClientData`;
    }
  },
  bf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            extra_info: { n: 2, br: x.readString, bw: f.writeString },
            time_running_sec: { n: 3, br: x.readUint32, bw: f.writeUint32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_ClientData_RunningGames`;
    }
  },
  xf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_info || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { client_info: { n: 1, c: yf } } }),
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientInfo_Response`;
    }
  },
  Sf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.fields || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            fields: { n: 1, br: x.readString, bw: f.writeString },
            filters: { n: 2, br: x.readString, bw: f.writeString },
            client_instanceid: {
              n: 3,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            include_client_info: { n: 4, br: x.readBool, bw: f.writeBool },
            language: { n: 5, br: x.readString, bw: f.writeString },
            filter_appids: {
              n: 6,
              r: !0,
              q: !0,
              br: x.readUint32,
              pbr: x.readPackedUint32,
              bw: f.writeRepeatedUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientAppList_Request`;
    }
  },
  Cf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.bytes_available || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [2], null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            apps: { n: 2, c: wf, r: !0, q: !0 },
            client_info: { n: 3, c: yf },
            refetch_interval_sec_full: {
              n: 4,
              br: x.readUint32,
              bw: f.writeUint32,
            },
            refetch_interval_sec_changing: {
              n: 5,
              br: x.readUint32,
              bw: f.writeUint32,
            },
            refetch_interval_sec_updating: {
              n: 6,
              br: x.readUint32,
              bw: f.writeUint32,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientAppList_Response`;
    }
  },
  wf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, [17], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            app: { n: 2, br: x.readString, bw: f.writeString },
            category: { n: 3, br: x.readString, bw: f.writeString },
            app_type: { n: 4, br: x.readString, bw: f.writeString },
            num_downloading: { n: 8, br: x.readUint32, bw: f.writeUint32 },
            bytes_download_rate: { n: 11, br: x.readUint32, bw: f.writeUint32 },
            bytes_downloaded: {
              n: 12,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            bytes_to_download: {
              n: 13,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            dlcs: { n: 17, c: Tf, r: !0, q: !0 },
            favorite: { n: 18, br: x.readBool, bw: f.writeBool },
            auto_update: { n: 19, br: x.readBool, bw: f.writeBool },
            installed: { n: 20, br: x.readBool, bw: f.writeBool },
            download_paused: { n: 21, br: x.readBool, bw: f.writeBool },
            changing: { n: 22, br: x.readBool, bw: f.writeBool },
            available_on_platform: { n: 23, br: x.readBool, bw: f.writeBool },
            bytes_staged: {
              n: 24,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            bytes_to_stage: {
              n: 25,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            bytes_required: {
              n: 26,
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            source_buildid: { n: 27, br: x.readUint32, bw: f.writeUint32 },
            target_buildid: { n: 28, br: x.readUint32, bw: f.writeUint32 },
            estimated_seconds_remaining: {
              n: 29,
              br: x.readUint32,
              bw: f.writeUint32,
            },
            queue_position: { n: 30, d: -1, br: x.readInt32, bw: f.writeInt32 },
            uninstalling: { n: 31, br: x.readBool, bw: f.writeBool },
            rt_time_scheduled: { n: 32, br: x.readUint32, bw: f.writeUint32 },
            running: { n: 33, br: x.readBool, bw: f.writeBool },
            update_percentage: { n: 34, br: x.readUint32, bw: f.writeUint32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientAppList_Response_AppData`;
    }
  },
  Tf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: x.readUint32, bw: f.writeUint32 },
            app: { n: 2, br: x.readString, bw: f.writeString },
            installed: { n: 3, br: x.readUint32, bw: f.writeUint32 },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_GetClientAppList_Response_AppData_DLCData`;
    }
  },
  Ef = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, q: !0, br: x.readUint32, bw: f.writeUint32 },
            client_instanceid: {
              n: 2,
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_InstallClientApp_Request`;
    }
  },
  Df = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), W.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_InstallClientApp_Response`;
    }
  },
  Of = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, q: !0, br: x.readUint32, bw: f.writeUint32 },
            client_instanceid: {
              n: 2,
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_UninstallClientApp_Request`;
    }
  },
  kf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), W.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_UninstallClientApp_Response`;
    }
  },
  Af = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, q: !0, br: x.readUint32, bw: f.writeUint32 },
            action: { n: 2, q: !0, br: x.readUint32, bw: f.writeUint32 },
            client_instanceid: {
              n: 3,
              br: x.readUint64String,
              bw: f.writeUint64String,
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_SetClientAppUpdateState_Request`;
    }
  },
  jf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_instanceid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            appid: { n: 2, q: !0, br: x.readUint32, bw: f.writeUint32 },
            query_params: { n: 3, br: x.readString, bw: f.writeString },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_LaunchClientApp_Request`;
    }
  },
  Mf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), W.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_LaunchClientApp_Response`;
    }
  },
  Nf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), W.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_SetClientAppUpdateState_Response`;
    }
  },
  Pf = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.client_instanceid || c(e.M()),
        W.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: x.readUint64String,
              bw: f.writeUint64String,
            },
            enable: { n: 2, br: x.readBool, bw: f.writeBool },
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
      return u(e.M(), t, n);
    }
    static fromObject(t) {
      return r(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(n, r) {
      return t(e.MBF(), n, r);
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      d(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_EnableOrDisableDownloads_Request`;
    }
  },
  Ff = class e extends W.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), W.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new W.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new W.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CClientComm_EnableOrDisableDownloads_Response`;
    }
  },
  If;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`ClientComm.GetClientLogonInfo#1`, m(pf, t, n), mf, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetClientLogonInfo = t;
  function n(e, t, n) {
    return e.SendMsg(`ClientComm.GetAllClientLogonInfo#1`, m(hf, t, n), gf, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetAllClientLogonInfo = n;
  function r(e, t, n) {
    return e.SendMsg(`ClientComm.GetClientInfo#1`, m(vf, t, n), xf, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.GetClientInfo = r;
  function i(e, t, n) {
    return e.SendMsg(`ClientComm.GetClientAppList#1`, m(Sf, t, n), Cf, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetClientAppList = i;
  function a(e, t, n) {
    return e.SendMsg(`ClientComm.InstallClientApp#1`, m(Ef, t, n), Df, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.InstallClientApp = a;
  function o(e, t, n) {
    return e.SendMsg(`ClientComm.UninstallClientApp#1`, m(Of, t, n), kf, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.UninstallClientApp = o;
  function s(e, t, n) {
    return e.SendMsg(`ClientComm.LaunchClientApp#1`, m(jf, t, n), Mf, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.LaunchClientApp = s;
  function c(e, t, n) {
    return e.SendMsg(`ClientComm.SetClientAppUpdateState#1`, m(Af, t, n), Nf, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.SetClientAppUpdateState = c;
  function l(e, t, n) {
    return e.SendMsg(`ClientComm.EnableOrDisableDownloads#1`, m(Pf, t, n), Ff, {
      ePrivilege: 1,
      rgBrowserAPISites: [`all`],
    });
  }
  e.EnableOrDisableDownloads = l;
})((If ||= {}));
var Lf = `RemoteDownload_OnlineClient`,
  Rf = `RemoteDownload_ClientAppList`,
  zf = `RemoteDownload_ClientAppData`,
  Bf = class extends Error {
    constructor(e, t) {
      (super(e), (this.result = t));
    }
    result;
  };
function Vf() {
  let e = P(),
    t = En();
  return I({
    queryKey: [Lf, t],
    queryFn: async () => {
      let t = E.Init(hf),
        n = await If.GetAllClientLogonInfo(e, t);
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
var Hf = class {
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
async function Uf(e, t, n) {
  let r = t.client_instanceid,
    i = E.Init(Sf);
  (i.Body().set_fields(`games`),
    i.Body().set_filters(n),
    i.Body().set_client_instanceid(r),
    i.Body().set_include_client_info(!0));
  let a = await If.GetClientAppList(e, i);
  if (a.GetEResult() !== 1)
    throw (
      console.error(
        `Received error from GetClientAppList`,
        a.GetEResult(),
        a.Hdr().transport_error(),
      ),
      new Bf(`Error from GetClientAppList: ${a.GetEResult()}`, a.GetEResult())
    );
  let o = new Map();
  for (let e of a.Body().apps()) {
    let t = new Hf(e);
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
async function Wf(e, t, n, r) {
  if (!r) return;
  let i = await Uf(e, t, n);
  for (let [e, t] of i.mapApps) r.mapApps.set(e, t);
  return { ...i, mapApps: r.mapApps };
}
function Gf(e, t, n) {
  return [Rf, e, t, n];
}
function Kf(e, t = !0) {
  let n = Vf(),
    r = P(),
    i = En(),
    a = (e) => {
      t && (e.result == 21 || e.result == 16) && n.refetch();
    },
    o = oe({
      queries: (n.data?.sessions || []).map((e) => ({
        queryKey: Gf(i, e.client_instanceid, `none`),
        queryFn: async () => Uf(r, e, `none`),
        staletime: 36e5,
        refetchInterval: (e) =>
          (e.state.data?.refetchIntervals.full || 3600) * 1e3,
        enabled: n.isSuccess && !n.isFetching,
        onError: a,
        retry: t,
      })),
    }),
    s = (0, U.useCallback)(
      (t) => {
        if (!e) return t;
        let n = new Map(Array.from(t?.mapApps.entries() ?? []).filter(e));
        return { ...t, mapApps: n };
      },
      [e],
    ),
    c = F();
  return {
    rgQueries: oe({
      queries: (n.data?.sessions || []).map((e, n) => ({
        queryKey: Gf(i, e.client_instanceid, `changing`),
        queryFn: async () => Wf(r, e, `changing`, o[n].data),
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
        let t = Gf(i, e.client_instanceid, `changing`);
        c.removeQueries({ queryKey: t });
      }
      for (let e of o) e.refetch();
    },
  };
}
function qf(e, t) {
  return [zf, e, t];
}
function Jf(e, t = !0) {
  let n = En(),
    { rgQueries: r } = Kf(void 0, t);
  return I({
    queryKey: qf(n, e),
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
function Yf(e, t, n) {
  let r = P(),
    i = Jf(e),
    a = En(),
    o = F();
  return L({
    mutationFn: async () => {
      let n = E.Init(Ef);
      (n.Body().set_appid(e), n.Body().set_client_instanceid(t));
      let s = await If.InstallClientApp(r, n);
      if (s.GetEResult() != 1)
        throw (
          console.error(`Received error from InstallClientApp`, s.GetEResult()),
          Error(`Error from InstallClientApp: ${s.GetEResult()}`)
        );
      let c = i?.data;
      (c && c.get(t) && c.get(t).app.SetDownloading(),
        o.setQueryData(qf(a, e), c),
        i.refetch());
    },
    onSuccess: n,
  });
}
var Xf = `KDJh8Ln6DTA-`,
  Zf = `cwU-YKIjBO4-`,
  Qf = {
    bFitToWindow: !0,
    bOverlapHorizontal: !0,
    bMatchWidth: !1,
    bShiftToFitWindow: !0,
    bDisablePopTop: !0,
  };
function $f(e) {
  let { setRemoteClientID: t, rgSessions: n } = e,
    r = (0, U.useCallback)(
      (e) => {
        n?.length &&
          fe(
            (0, G.jsx)(ep, { sessions: n, setRemoteDownloadClientId: t }),
            e,
            Qf,
          );
      },
      [t, n],
    );
  return n?.length
    ? (0, G.jsx)(`button`, {
        onClick: r,
        className: Xf,
        children: (0, G.jsx)(np, {}),
      })
    : null;
}
function ep({ sessions: e, setRemoteDownloadClientId: t }) {
  return (0, G.jsx)(`ul`, {
    className: Zf,
    children: e.map((e) =>
      (0, G.jsx)(
        xe,
        {
          onSelected: () => {
            t(e.client_instanceid);
          },
          children: R(
            `#GamesList_Client_Indicator`,
            tp(e.device_type) ?? ``,
            e.machine_name,
          ),
        },
        e.client_instanceid,
      ),
    ),
  });
}
function tp(e) {
  switch (e) {
    case 1:
      return R(`#Library_DeviceType_PC`);
    case 544:
      return R(`#Library_DeviceType_SteamDeck`);
    case 546:
      return R(`#Library_DeviceType_SteamMachine`);
    case v:
      return R(`#Library_DeviceType_SteamFrame`);
    default:
      return;
  }
}
function np(e) {
  return (0, G.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    viewBox: `0 0 13 8`,
    fill: `none`,
    ...e,
    children: (0, G.jsx)(`path`, {
      fill: `currentColor`,
      d: `M12.6128 1.7121C12.7616 1.56087 12.8428 1.3684 12.8428 1.14155C12.8428 0.687862 12.491 0.323534 12.0446 0.323534C11.8214 0.323534 11.6184 0.419772 11.4628 0.577877L6.83601 5.38975L2.22271 0.577877C2.06712 0.419772 1.85743 0.323534 1.64097 0.323534C1.19452 0.323534 0.842773 0.687862 0.842773 1.14155C0.842773 1.3684 0.923946 1.56087 1.07276 1.71211L6.21369 7.06016C6.38956 7.25264 6.60602 7.342 6.84277 7.34888C7.07953 7.34888 7.28246 7.25264 7.4651 7.06016L12.6128 1.7121Z`,
    }),
  });
}
var rp = `O2hPihu9CRE-`,
  ip = `QhSrcq93V7k-`,
  ap = `_7MjE60RYT0Q-`,
  op = `UlZXEOyFPCE-`,
  sp = `_8wO4Yx-lIIo-`,
  cp = `FA82eVIC918-`,
  lp = `_0sgpZmAY-zs-`,
  up = `RLntJ4QtQLU-`;
function dp(e) {
  let { appid: t } = e,
    n = Wt(t),
    { data: r } = M(n),
    [i, a, o] = te(!1),
    { mutateAsync: s } = ma({ appid: t }),
    [c, l] = (0, U.useState)(!1),
    u = Mn(t);
  return !r || u
    ? null
    : (0, G.jsxs)(G.Fragment, {
        children: [
          (0, G.jsxs)(er, {
            onClick: async () => {
              try {
                (l(!0), await s(), Nt(), l(!1), a());
              } catch (e) {
                (l(!1),
                  console.error(
                    `Error AddToLibraryActionWithRemoteInstall`,
                    e,
                  ));
              }
            },
            children: [
              c && (0, G.jsx)(cn, { size: `small` }),
              R(`#Sale_AddToLibrary_NoPlus`),
            ],
          }),
          (0, G.jsx)(Yt, {
            children: (0, G.jsx)(nn, {
              active: i,
              children: (0, G.jsx)(ke, {
                strTitle: R(`#Sale_AddedToLibrary`),
                strDescription: B(
                  `#Sale_AddToLibrary_DialogDesc`,
                  (0, G.jsx)(`span`, { className: ap, children: r.name || `` }),
                ),
                closeModal: o,
                bAlertDialog: !0,
                children: (0, G.jsx)(fp, { id: n }),
              }),
            }),
          }),
        ],
      });
}
function fp(e) {
  let { id: t } = e,
    n = Vf(),
    [r, i] = (0, U.useState)(0),
    [a, o] = (0, U.useState)(!1),
    { data: s } = Qe(t);
  if (!t || !(`appid` in t) || S.IN_CLIENT || !s) return null;
  let c = n.data?.sessions?.filter((e) => {
    switch (e.device_type) {
      default:
      case 1:
        {
          if (!e.os_type) return !1;
          let t = ff(e.os_type);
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
    return (0, G.jsx)(`div`, {
      className: rp,
      children: a
        ? (0, G.jsx)(mp, { session: e })
        : (0, G.jsxs)(G.Fragment, {
            children: [
              (0, G.jsx)(pp, {
                rgAcceptableSession: c,
                session: e,
                setSessionIndex: i,
              }),
              (0, G.jsx)(`div`, {
                className: cp,
                children: (0, G.jsx)(hp, {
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
function pp(e) {
  let { rgAcceptableSession: t, session: n, setSessionIndex: r } = e;
  return (0, G.jsxs)(G.Fragment, {
    children: [
      (0, G.jsx)(`div`, { children: R(`#Sale_AddToLibrary_RemoteDownload`) }),
      (0, G.jsxs)(`div`, {
        className: lp,
        children: [
          (0, G.jsx)(`span`, { className: up, children: n.machine_name }),
          (0, G.jsx)($f, {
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
function mp(e) {
  let { session: t } = e;
  return (0, G.jsxs)(`div`, {
    className: op,
    children: [
      R(`#Sale_AddToLibrary_DownloadStarted`),
      (0, G.jsx)(`br`, {}),
      (0, G.jsx)(`a`, {
        href: `${S.COMMUNITY_BASE_URL}my/games?tab=all&clientid=${t.client_instanceid}`,
        children: R(`#Sale_AddToLibrary_SeeDownloadProgress`),
      }),
    ],
  });
}
function hp(e) {
  let { appid: t, session: n, setRemoteDownloadRequested: r } = e,
    i = Yf(t, n.client_instanceid);
  return (0, G.jsxs)(G.Fragment, {
    children: [
      (0, G.jsxs)(er, {
        onClick: () => {
          (i.mutateAsync(), r(!0));
        },
        children: [(0, G.jsx)(De, {}), R(`#Button_StartDownload`)],
      }),
      (0, G.jsx)(`div`, {
        className: sp,
        children: (0, G.jsx)(`a`, {
          href: `https://help.steampowered.com/faqs/view/1025-BD94-12FC-3409`,
          className: ip,
          children: R(`#Button_Learn`),
        }),
      }),
    ],
  });
}
function gp(e) {
  let {
    rgTagIDs: t,
    bShowEvenIfNoTags: n,
    bHideTitle: r,
    bLargeText: i,
    bNoStoreLinks: a,
  } = e;
  return t?.length > 0 || n
    ? (0, G.jsxs)(`div`, {
        className: _(Or, i ? Fr : ``, `SaleTagBlockCtn`),
        children: [
          !r &&
            (0, G.jsx)(`div`, {
              className: _(`F3fTh-GlONs-`, `WidgetTagTitle`),
              children: z.Localize(`#GameHover_Tags`),
            }),
          t?.length > 0
            ? (0, G.jsx)(`div`, {
                className: _(Ir, `TagBox`),
                children: t.map((e) =>
                  (0, G.jsx)(vp, { tagid: e, bNoStoreLinks: a }, e),
                ),
              })
            : (0, G.jsx)(`div`, { children: z.Localize(`#Broadcast_None`) }),
        ],
      })
    : null;
}
function _p(e) {
  let { tagid: t, className: n } = e,
    r = Hn(t, s.LANGUAGE);
  if (!r) return null;
  let i = w(y(s.LANGUAGE)),
    a = `${s.STORE_BASE_URL}tags/${i}/${r}`;
  return (0, G.jsx)($, {
    url: a,
    className: _(Lr, `WidgetTag`, n),
    children: r,
  });
}
function vp(e) {
  let { tagid: t, className: n, bNoStoreLinks: r } = e,
    i = w(y(s.LANGUAGE)),
    a = Hn(t, s.LANGUAGE),
    o = `${s.STORE_BASE_URL}tags/${i}/${a}`;
  return a
    ? r
      ? (0, G.jsx)(`div`, { className: _(Lr, `WidgetTag`, n), children: a })
      : (0, G.jsx)($, { url: o, className: _(Lr, `WidgetTag`, n), children: a })
    : null;
}
export {
  ao as $,
  Rr as $t,
  Ul as A,
  Ci as At,
  gc as B,
  bi as Bt,
  Gl as C,
  Kn as Cn,
  Ei as Ct,
  Nl as D,
  Fn as Dn,
  mi as Dt,
  Zl as E,
  Hn as En,
  xi as Et,
  Lc as F,
  Dr as Ft,
  Io as G,
  di as Gt,
  cc as H,
  li as Ht,
  Nc as I,
  pi as It,
  Mo as J,
  dr as Jt,
  No as K,
  ei as Kt,
  Ac as L,
  ci as Lt,
  nl as M,
  ai as Mt,
  Qc as N,
  Ti as Nt,
  Ml as O,
  kn as On,
  Ai as Ot,
  Gc as P,
  yi as Pt,
  fo as Q,
  Oi as Qt,
  Cc as R,
  ui as Rt,
  ql as S,
  Jn as Sn,
  ur as St,
  Al as T,
  Rn as Tn,
  ni as Tt,
  ac as U,
  fr as Ut,
  uc as V,
  ki as Vt,
  Lo as W,
  ji as Wt,
  go as X,
  wi as Xt,
  vo as Y,
  Di as Yt,
  po as Z,
  Yr as Zt,
  Xl as _,
  Ur as _n,
  _i as _t,
  Ku as a,
  cr as an,
  qa as at,
  kl as b,
  nr as bn,
  ri as bt,
  eu as c,
  Si as cn,
  Gi as ct,
  Rl as d,
  Pr as dn,
  zi as dt,
  lr as en,
  io as et,
  Ll as f,
  Mr as fn,
  Ri as ft,
  Bl as g,
  Ar as gn,
  Nr as gt,
  Hl as h,
  fi as hn,
  si as ht,
  ed as i,
  Tr as in,
  Ya as it,
  tl as j,
  ii as jt,
  Kl as k,
  En as kn,
  hi as kt,
  Ql as l,
  jr as ln,
  Ui as lt,
  Vl as m,
  yr as mn,
  oi as mt,
  gp as n,
  zr as nn,
  $a as nt,
  Du as o,
  mr as on,
  Wa as ot,
  jl as p,
  hr as pn,
  Vr as pt,
  Po as q,
  gi as qt,
  $ as r,
  Br as rn,
  Qa as rt,
  tu as s,
  _r as sn,
  Yi as st,
  _p as t,
  Cr as tn,
  ro as tt,
  zl as u,
  pr as un,
  Wi as ut,
  Il as v,
  or as vn,
  vi as vt,
  Wl as w,
  Xn as wn,
  br as wt,
  Pl as x,
  Gn as xn,
  kr as xt,
  Fl as y,
  tr as yn,
  ti as yt,
  hc as z,
  Er as zt,
};
