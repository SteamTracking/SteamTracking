/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import {
  B as t,
  I as n,
  It as r,
  Nt as i,
  P as a,
  dt as o,
  l as s,
  ot as c,
  z as l,
} from "./chunk~01cfc309bf.js";
import { $ as u, et as d } from "./chunk~f57d770d64.js";
import { _ as f, g as ee, h as p, i as m } from "./chunk~2185942436.js";
import { t as te } from "./chunk~06d7f063bc.js";
import { t as h } from "./chunk~684e72ad45.js";
import { o as ne } from "./chunk~af36c62e9f.js";
import { t as re } from "./chunk~eefd71512b.js";
import { t as ie } from "./chunk~466a63c735.js";
import { i as g, t as ae } from "./chunk~0111fcd096.js";
import { a as oe } from "./chunk~95ecbf576c.js";
import { r as se } from "./chunk~a243b6a34b.js";
import { a as ce } from "./chunk~a7c5e71e12.js";
import { n as le, r as ue, t as _ } from "./chunk~379edc388d.js";
import {
  Ab as de,
  Au as fe,
  Br as pe,
  Db as me,
  Ey as he,
  Gc as v,
  Gn as ge,
  Hr as _e,
  Lu as ve,
  Nx as ye,
  Ob as be,
  Ox as xe,
  PS as Se,
  Px as Ce,
  Rc as y,
  Rr as we,
  S as Te,
  SS as b,
  Sx as x,
  Ty as Ee,
  Xs as De,
  Yr as S,
  Zo as Oe,
  _S as C,
  _t as ke,
  au as w,
  bS as T,
  bl as Ae,
  cb as E,
  do as je,
  fS as D,
  gS as O,
  hS as k,
  hb as Me,
  jx as Ne,
  ku as Pe,
  kx as Fe,
  lo as A,
  ms as Ie,
  pS as Le,
  qn as Re,
  qr as ze,
  td as j,
  ul as M,
  ux as Be,
  vS as N,
  wx as Ve,
  xS as P,
  yS as F,
} from "./main.js";
import { t as He } from "./chunk~65d992238f.js";
import { t as Ue } from "./chunk~0411c935a1.js";
import { n as We, t as Ge } from "./chunk~a952f596c4.js";
import { t as Ke } from "./chunk~c20130a1f0.js";
var I = e(i(), 1),
  qe = class e extends I.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.country_code || k(e.M()),
        I.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            country_code: { n: 1, br: N.readString, bw: b.writeString },
            context: { n: 2, c: xe },
            data_request: { n: 3, c: Fe },
            start_date: { n: 4, br: N.readUint32, bw: b.writeUint32 },
            page_start: { n: 5, br: N.readInt32, bw: b.writeInt32 },
            page_count: { n: 6, d: 20, br: N.readInt32, bw: b.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return P(e.M(), t, n);
    }
    static fromObject(t) {
      return C(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new I.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return O(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new I.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      T(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new I.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreTopSellers_GetWeeklyTopSellers_Request`;
    }
  },
  Je = class e extends I.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.start_date || k(e.M()),
        I.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            start_date: { n: 1, br: N.readUint32, bw: b.writeUint32 },
            ranks: { n: 2, c: Ye, r: !0, q: !0 },
            next_page_start: { n: 3, br: N.readInt32, bw: b.writeInt32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return P(e.M(), t, n);
    }
    static fromObject(t) {
      return C(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new I.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return O(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new I.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      T(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new I.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreTopSellers_GetWeeklyTopSellers_Response`;
    }
  },
  Ye = class e extends I.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rank || k(e.M()),
        I.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rank: { n: 1, br: N.readInt32, bw: b.writeInt32 },
            appid: { n: 2, br: N.readInt32, bw: b.writeInt32 },
            item: { n: 3, c: Ne },
            last_week_rank: { n: 4, br: N.readInt32, bw: b.writeInt32 },
            consecutive_weeks: { n: 5, br: N.readInt32, bw: b.writeInt32 },
            first_top100: { n: 6, br: N.readBool, bw: b.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return P(e.M(), t, n);
    }
    static fromObject(t) {
      return C(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new I.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return O(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new I.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      T(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new I.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreTopSellers_GetWeeklyTopSellers_Response_TopSellersRank`;
    }
  },
  Xe = class e extends I.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.language || k(e.M()),
        I.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { language: { n: 1, br: N.readString, bw: b.writeString } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return P(e.M(), t, n);
    }
    static fromObject(t) {
      return C(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new I.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return O(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new I.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      T(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new I.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreTopSellers_GetCountryList_Request`;
    }
  },
  Ze = class e extends I.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.countries || k(e.M()),
        I.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { countries: { n: 1, c: Qe, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return P(e.M(), t, n);
    }
    static fromObject(t) {
      return C(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new I.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return O(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new I.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      T(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new I.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreTopSellers_GetCountryList_Response`;
    }
  },
  Qe = class e extends I.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.country_code || k(e.M()),
        I.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            country_code: { n: 1, br: N.readString, bw: b.writeString },
            name: { n: 2, br: N.readString, bw: b.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return P(e.M(), t, n);
    }
    static fromObject(t) {
      return C(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new I.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return O(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new I.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      T(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new I.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CStoreTopSellers_GetCountryList_Response_Country`;
    }
  },
  $e;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(
      `StoreTopSellers.GetWeeklyTopSellers#1`,
      Ce(qe, t, n),
      Je,
      {
        bConstMethod: !0,
        ePrivilege: 2,
        eWebAPIKeyRequirement: 1,
        rgBrowserAPISites: [`store`],
      },
    );
  }
  e.GetWeeklyTopSellers = t;
  function n(e, t, n) {
    return e.SendMsg(`StoreTopSellers.GetCountryList#1`, Ce(Xe, t, n), Ze, {
      bConstMethod: !0,
      ePrivilege: 0,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.GetCountryList = n;
})(($e ||= {}));
var et = 20,
  tt = class e {
    m_WebAPI;
    m_Storage;
    m_promiseInitialize;
    m_rtCurrentWeek;
    constructor(e, t) {
      ((this.m_WebAPI = e), (this.m_Storage = t));
    }
    async Initialize(e) {
      return (
        (this.m_promiseInitialize ||= new Promise((t, n) => {
          let r;
          ((x.EUNIVERSE == 2 || x.EUNIVERSE == 4) && (r = 1539068400),
            this.LoadCountryList()
              .then(() =>
                this.LoadCurrentWeekStart(r, e).then((e) => {
                  ((this.m_rtCurrentWeek = e), t());
                }),
              )
              .catch(n));
        })),
        this.m_promiseInitialize
      );
    }
    m_rgCountryList;
    static k_nCountryListMaxCacheTime = 864e5;
    async LoadCountryList() {
      if (!this.m_rgCountryList) {
        let t = `TopSellersCountryList_` + x.LANGUAGE;
        if (
          ((this.m_rgCountryList = await this.m_Storage.GetObject(t)),
          !this.m_rgCountryList ||
            this.m_rgCountryList.dtTimeStored + e.k_nCountryListMaxCacheTime <
              Date.now())
        ) {
          let e = ye.Init(Xe);
          e.Body().set_language(x.LANGUAGE);
          let n = await $e.GetCountryList(
            this.m_WebAPI.GetServiceTransport(),
            e,
          );
          if (n.GetEResult() == 1) {
            let e = n
              .Body()
              .countries()
              .map((e) => e.toObject());
            (e.sort((e, t) => (e.name < t.name ? -1 : 1)),
              (this.m_rgCountryList = {
                rgCountryCodes: e,
                dtTimeStored: Date.now(),
              }),
              this.m_Storage.StoreObject(t, this.m_rgCountryList));
          } else
            this.m_rgCountryList = {
              rgCountryCodes: [{ country_code: `US`, name: `United States` }],
              dtTimeStored: 0,
            };
        }
      }
      return this.m_rgCountryList;
    }
    BIsValidTopSellersCountry(e) {
      return !!this.ValidateCountryCode(e);
    }
    ValidateCountryCode(e) {
      return (
        Le(this.m_rgCountryList, `Country list should already be loaded`),
        this.m_rgCountryList.rgCountryCodes.find((t) => t.country_code == e)
          ? e
          : ``
      );
    }
    GetCurrentWeek() {
      return this.m_rtCurrentWeek;
    }
    async LoadCurrentWeekStart(e, t) {
      let n = this.ValidateCountryCode(t),
        r = ye.Init(qe);
      (Pe(r),
        fe(r, ft),
        n && r.Body().set_country_code(n),
        e && r.Body().set_start_date(e),
        r.Body().set_page_count(et));
      let i = await $e.GetWeeklyTopSellers(
        this.m_WebAPI.GetAnonymousServiceTransport(),
        r,
      );
      if (i.GetEResult() != 1) throw `error loading top sellers`;
      return i.Body().start_date();
    }
  },
  nt = `TopSellers`;
function rt(e, t) {
  let { data: n } = c({
    queryKey: [nt, `Initialization`],
    queryFn: () =>
      e
        .Initialize(t)
        .then(() => ({
          rtCurrentWeek: e.GetCurrentWeek(),
          bCountryListInitialized: !0,
        })),
    staleTime: 1 / 0,
  });
  return n || { rtCurrentWeek: void 0, bCountryListInitialized: !1 };
}
function it(e) {
  let t = 50;
  return (e < 2009 ? (t = 5) : e < 2014 ? (t = 10) : e < 2018 && (t = 25), t);
}
var at = class {
    m_WebAPI;
    constructor(e) {
      this.m_WebAPI = e;
    }
    async LoadTopMonthlyReleases(e, t) {
      let n = ye.Init(p),
        r = new Date(e, t, 15);
      (n.Body().set_rtime_month(Math.floor(r.getTime() / 1e3)),
        n.Body().set_include_dlc(!0));
      let i = it(e);
      n.Body().set_top_results_limit(i);
      let a = await f.GetMonthTopAppReleases(
        this.m_WebAPI.GetAnonymousServiceTransport(),
        n,
      );
      if (a.GetEResult() != 1) {
        if (a.GetEResult() == 10) return { bSQLError: !0 };
        if (a.GetEResult() == 42) return {};
        throw `error loading top releases`;
      }
      return a.Body().toObject();
    }
  },
  ot = `useMonthlyTopRelease`;
function st(e, t, n) {
  let { data: r } = c({
    queryKey: [ot, t, n],
    queryFn: () => e.LoadTopMonthlyReleases(t, n),
  });
  return r;
}
var ct = class {
    m_WebAPI;
    constructor(e) {
      this.m_WebAPI = e;
    }
    async LoadTopYearlyReleases(e) {
      let t = ye.Init(ee),
        n = new Date(e, 1, 15);
      (t.Body().set_rtime_year(Math.floor(n.getTime() / 1e3)),
        t.Body().set_include_dlc(!0));
      let r = (Be.is_support, this.m_WebAPI.GetAnonymousServiceTransport()),
        i = await f.GetYearTopAppReleases(r, t);
      if (i.GetEResult() != 1) {
        if (i.GetEResult() == 10) return { bSQLError: !0 };
        if (i.GetEResult() == 42) return {};
        throw `error loading top releases`;
      }
      let a = i.Body().toObject();
      return (Be.is_support && a.top_app_list.length, a);
    }
  },
  lt = `useYearlyTopRelease`;
function ut(e, t) {
  let { data: n } = c({
    queryKey: [lt, t],
    queryFn: () => e.LoadTopYearlyReleases(t),
  });
  return n;
}
var dt = class {
    m_DynamicUserStore;
    m_TopSellersStore;
    m_TopMonthlyReleasesStore;
    m_TopYearlyReleasesStore;
    m_WebAPI;
    async Initialize(e, t) {
      ((this.m_WebAPI = e),
        (this.m_TopSellersStore = new tt(this.m_WebAPI, t)),
        (this.m_TopMonthlyReleasesStore = new at(this.m_WebAPI)),
        (this.m_TopYearlyReleasesStore = new ct(this.m_WebAPI)),
        (this.m_DynamicUserStore = await ve.Get().HintLoad()));
    }
    get TopSellersStore() {
      return this.m_TopSellersStore;
    }
    get TopMonthlyReleasesStore() {
      return this.m_TopMonthlyReleasesStore;
    }
    get TopYearlyReleasesStore() {
      return this.m_TopYearlyReleasesStore;
    }
    get DynamicUserStore() {
      return this.m_DynamicUserStore;
    }
  },
  ft = {
    include_basic_info: !0,
    include_assets: !0,
    include_trailers: !0,
    include_release: !0,
    include_reviews: !0,
    include_platforms: !0,
    include_screenshots: !0,
    include_tag_count: 20,
  },
  L = `nWd1ELrYoe0-`,
  pt = `_95V-lbT5PJ4-`,
  mt = `PjNfTdZzbec-`,
  ht = `z1BmGx-3eHc-`,
  gt = `BI3ViiBatRs-`,
  _t = `-WUQRSRopgQ-`,
  vt = `K7jQn59eh0Q-`,
  yt = `VORLVa89K8w-`,
  bt = `WuFd3UO9Z8A-`,
  xt = `-M2vGhTiIBQ-`,
  St = `_6NF3vg0mDAs-`,
  Ct = `Vp9bv89KEA4-`,
  wt = `uI7wLN2bQiE-`,
  Tt = `kGCpjDEp6bU-`,
  R = `G32wdCdumF8-`,
  Et = `QPPTxaWO3x0-`,
  z = `_7dLEN2CpT-A-`,
  Dt = `YXVaLgzPykw-`,
  B = `kiJjoM-8Yio-`,
  V = `ncC-B6lB610-`,
  Ot = `YqWcdxOb1HQ-`,
  kt = `_9fTbvJQq5II-`,
  H = `lEUeKqj6qis-`,
  U = `V0nSJVwdJYU-`,
  W = `_4Hwybg0uOZA-`,
  G = `_8wtllXu9kAY-`,
  K = `JFpy0tqsydo-`,
  q = e(r()),
  J = e(ie()),
  At = e(Ue()),
  jt = `_2eSm1Y7y2zQ-`,
  Mt = `jV834OQRLIM-`,
  Y = o();
function Nt(e) {
  let { toolTipContent: t } = e,
    n = Pt({ ...e });
  return (0, Y.jsx)(S, {
    toolTipContent: t,
    children: (0, Y.jsx)(`div`, {
      className: y(jt),
      onClick: (e) => n(e, { bDisableMouseOverlay: !0, bAlwaysOnTop: !0 }),
      children: (0, Y.jsx)(A, { color: `#c6d4df` }),
    }),
  });
}
function Pt(e) {
  return (0, q.useCallback)(
    (t, n) => {
      let r = (0, Y.jsx)(Ft, { ...e });
      we(r, t, n);
    },
    [e],
  );
}
function Ft(e) {
  let { value: t, fnOnUpdate: n, minDate: r, maxDate: i } = e,
    a = (0, q.useRef)(null),
    o = (0, q.useRef)(null),
    s = (0, q.useCallback)(
      (e) => {
        let t = J.default.unix(r),
          n = J.default.unix(i);
        return e.isSameOrAfter(t, `month`) && e.isSameOrBefore(n, `month`);
      },
      [r, i],
    ),
    c = (0, q.useCallback)(
      (e) => {
        (n(e.unix()), a.current?.Hide());
      },
      [n],
    ),
    l = (0, q.useMemo)(() => {
      if (!J.default.locales().includes(`YearMonthPickerContextMenu`)) {
        let e = Array.from({ length: 12 }, (e, t) => Me(new Date(2020, t, 1))),
          t = Array.from({ length: 12 }, (e, t) => de(new Date(2020, t, 1)));
        J.default.defineLocale(`YearMonthPickerContextMenu`, {
          months: e,
          monthsShort: t,
        });
      }
      return (0, J.default)().clone().locale(`YearMonthPickerContextMenu`);
    }, []);
  return (0, Y.jsx)(pe, {
    refInstance: a,
    children: (0, Y.jsx)(_e, {
      onSelected: () => {},
      className: Mt,
      children: (0, Y.jsx)(`div`, {
        onClick: (e) => {
          (e.preventDefault(), e.stopPropagation());
        },
        children: (0, Y.jsx)(At.default, {
          ref: o,
          value: l,
          onChange: c,
          dateFormat: `YYYY-MM`,
          timeFormat: !1,
          closeOnSelect: !0,
          isValidDate: s,
          input: !1,
          locale: `YearMonthPickerContextMenu`,
        }),
      }),
    }),
  });
}
var It = `-ltR43mR0X4-`,
  Lt = `_-02GoLJ4zss-`,
  Rt = `_3eZTUI8a7YQ-`,
  zt = `_1IPE7weNS5c-`,
  Bt = `_6nJy9OkrSk4-`,
  Vt = `aq431rFutSg-`,
  Ht = `Yl-MOWSIHeA-`,
  Ut = `dbaJyRHX-xw-`;
function Wt(e) {
  let {
      rgAppIDs: t,
      children: n,
      nMonth: r,
      bTallCapsule: i,
      bBlurCapsules: a,
    } = e,
    o = (0, q.useMemo)(() => {
      let e = 0,
        n = [...t];
      for (; n.length < 25;) (n.push(t[e % t.length]), e++);
      return n.map((e) => w.Get().GetApp(e)).filter(Boolean);
    }, [t]);
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(`div`, {
        className: y({ [It]: !0, [Ht]: i, [Lt]: a, [zt]: !r }),
        children: (0, Y.jsx)(`div`, {
          className: Vt,
          children: (0, Y.jsx)(`div`, {
            className: Rt,
            children: (0, Y.jsx)(`div`, {
              className: y({
                [Bt]: !0,
                [`Month${r}`]: !0,
                [Ut]: o.length <= 10,
                [void 0]: o.length <= 20,
              }),
              children: o.map((e, t) =>
                i
                  ? (0, Y.jsx)(
                      `img`,
                      { src: e.GetAssets().GetHeroCapsuleURL() },
                      `bg_` + e.GetAppID() + `+` + t,
                    )
                  : (0, Y.jsx)(
                      `img`,
                      { src: e.GetAssets().GetHeaderURL() },
                      `bg_` + e.GetAppID() + `+` + t,
                    ),
              ),
            }),
          }),
        }),
      }),
      n,
    ],
  });
}
function Gt(e) {
  let t = new Date(e > 0xe8d4a51000 ? e : e * 1e3);
  new Intl.DateTimeFormat(`en-US`, {
    timeZone: `America/Los_Angeles`,
    year: `numeric`,
    month: `numeric`,
    day: `numeric`,
    hour: `numeric`,
    minute: `numeric`,
  }).format(t);
  let n = new Date(
      t.toLocaleString(`en-US`, { timeZone: `America/Los_Angeles` }),
    ),
    r = n.getMonth(),
    i = n.getFullYear(),
    a = n.getDate(),
    o = n.getHours(),
    s,
    c;
  for (s = a > 15 || (a === 15 && o >= 10) ? r - 1 : r - 2; s < 0;)
    ((s += 12), (c = (c ?? i) - 1));
  c ??= i;
  let l = new Date(Date.UTC(c, s, 15, 17, 0));
  return Math.floor(l.getTime() / 1e3);
}
function Kt(e) {
  let [t, n] = e.split(`_`),
    r = parseInt(n, 10),
    i = {
      january: 0,
      february: 1,
      march: 2,
      april: 3,
      may: 4,
      june: 5,
      july: 6,
      august: 7,
      september: 8,
      october: 9,
      november: 10,
      december: 11,
    }[t.toLowerCase()];
  if (i === void 0) return { dtMidMonth: null, dtTestMonth: null };
  let a = i,
    o = r;
  return (
    i == 11 ? ((a = 0), (o += 1)) : (a += 1),
    { dtMidMonth: new Date(r, i, 15), dtTestMonth: new Date(o, a, 15) }
  );
}
function qt(e, t) {
  let n = [
    `january`,
    `february`,
    `march`,
    `april`,
    `may`,
    `june`,
    `july`,
    `august`,
    `september`,
    `october`,
    `november`,
    `december`,
  ];
  if (t < 0 || t > 11)
    throw Error(`Invalid month index. Must be between 0 and 11.`);
  return `${n[t]}_${e}`;
}
var Jt = `GrtMVCtr-vo-`,
  Yt = `gff1kM2EfSA-`,
  Xt = `YhTNq9btf6k-`,
  Zt = `KDYpaqyoTj8-`,
  Qt = `XCSzn66hgwE-`;
function $t(e) {
  let t = Jt;
  switch (e) {
    case 1:
      t = Yt;
      break;
    case 2:
      t = Xt;
      break;
    case 3:
      t = Zt;
  }
  return t;
}
function en(e, t, n, r, i, a, o, s) {
  t?.length > 25 &&
    e.jsondata.sale_sections.push({
      ..._(`items`, `#Sale_default_label_148`),
      capsules: t.map((e) => ({ id: e, type: r.has(e) ? `dlc` : `game` })),
      capsules_per_row_array: [1],
      show_as_carousel: !1,
      carousel_rows: 1,
      single_item_style: `library`,
      use_random_order: !0,
      cap_section_content: !1,
      cap_section_row_count: t.length,
      disable_background: !0,
      enable_faceted_browsing: !0,
      min_capsule_matches_for_facet_values: 5,
      max_facet_values_for_facet: 5,
      facet_sort_order: 1,
      cap_item_count: 0,
      facets: n,
      show_on_tabs: a ? [a] : void 0,
      prefer_assets_without_overrides: i,
      show_deck_compability_details: !!o,
      show_as_demos: !!s,
      prefer_demo_store_page: !!s,
    });
}
function tn(e, t, n, r, i, a, o, s) {
  if (Ve.logged_in) {
    let c = ve.Get(),
      l = t.filter((e) => c.BIsGameWishlisted(e));
    l?.length > 0 &&
      e.jsondata.sale_sections.push({
        ..._(`items`, `#Sale_OnWishlist`),
        capsules: l.map((e) => ({ id: e, type: r.has(e) ? `dlc` : `game` })),
        capsules_per_row_array: l.length < 3 ? [2] : [5],
        carousel_rows: 1,
        show_as_carousel: !0,
        disable_background: !0,
        capsule_style_per_row_array: l.length < 3 ? [`grid`] : [`tall`],
        random_from_entire_set: !0,
        show_on_tabs: a ? [a] : void 0,
        prefer_assets_without_overrides: i,
        show_deck_compability_details: !!o,
        show_as_demos: !!s,
        prefer_demo_store_page: !!s,
      });
    let u = t.filter((e) => c.BIsGameRecommended(e) && !c.BIsGameIgnored(e));
    if (u?.length > 0) {
      let t = u.length;
      e.jsondata.sale_sections.push({
        ..._(`items`, `#Sale_default_label_RecommendedForYou`),
        capsules: u.map((e) => ({ id: e, type: r.has(e) ? `dlc` : `game` })),
        capsules_per_row_array: t == 2 ? [2] : [3, 2],
        carousel_rows: 2,
        show_as_carousel: !0,
        disable_background: !0,
        capsule_style_per_row_array: t == 2 ? [`grid`] : [`tall`, `grid`],
        show_on_tabs: a ? [a] : void 0,
        prefer_assets_without_overrides: i,
        show_deck_compability_details: !!o,
        show_as_demos: !!s,
        prefer_demo_store_page: !!s,
      });
    }
    if (!s) {
      let t = n.filter((e) => {
        if (!c.BIsGameOwned(e)) {
          let t = w.Get().GetApp(e);
          return c.BIsGameOwned(t.GetParentAppID());
        }
        return !1;
      });
      t.length > 0 &&
        e.jsondata.sale_sections.push({
          ..._(`dlc_for_you`, `#Sale_default_label_246`),
          capsules: t.map((e) => ({ id: e, type: `dlc` })),
          dlc_for_you_data: {
            group_by_parent_app: !0,
            hide_dlc_stats: !0,
            parent_app_page_size: 5,
            hide_dlc_grouping: !0,
          },
          capsules_per_row_array: [3],
          show_as_carousel: !0,
          disable_background: !0,
          show_on_tabs: a ? [a] : void 0,
          prefer_assets_without_overrides: i,
        });
    }
  }
}
function nn(e, t) {
  let n = ve.Get(),
    r = [],
    i = [],
    a = [],
    o = [],
    s = [];
  for (let c of e)
    if (n.BIsGameIgnored(c)) continue;
    else
      n.BIsGameRecommended(c)
        ? r.push(c)
        : n.BIsGameWishlisted(c)
          ? i.push(c)
          : t[1]?.includes(c)
            ? a.push(c)
            : t[2]?.includes(c)
              ? o.push(c)
              : s.push(c);
  return [...D(r), ...D(i), ...D(a), ...D(o), ...D(s)];
}
function rn(e, t, n, r, i, a, o, s) {
  e.jsondata.sale_sections.push({
    ..._(`trailercarousel`, ``),
    capsules: nn(t, n).map((e) => ({ id: e, type: r.has(e) ? `dlc` : `game` })),
    use_random_order: !1,
    disable_background: !0,
    trailer_carousel_auto_advance_msec: 1e4,
    show_on_tabs: a ? [a] : void 0,
    prefer_assets_without_overrides: i,
    show_deck_compability_details: !!o,
    show_as_demos: !!s,
    prefer_demo_store_page: !!s,
  });
}
function an(e, t, n, r, i) {
  let a = le(d, 1, e, ae()),
    o = [...i, ...n],
    s = new Set(i);
  if (
    ((a.jsondata.sale_sections = []),
    n.length > 9 && rn(a, n, r, s, !1),
    n?.length > 25)
  )
    for (let e in r) {
      let t = r[e];
      a.jsondata.sale_sections.push({
        ..._(`items`, `#SteamCharts_Monthly_Rank_` + e),
        capsules: t.map((e) => ({ id: e, type: s.has(e) ? `dlc` : `game` })),
        capsules_per_row_array: [4],
        capsule_style_per_row_array: e == `1` ? [`tall`] : [`grid`],
        show_as_carousel: !1,
        use_random_order: !0,
        border_width: 1,
        default_subtitle: `#SteamCharts_Monthly_Rank_` + e + `_subtitle`,
        sale_section_classname: $t(Number.parseInt(e)),
        prefer_assets_without_overrides: !1,
      });
    }
  else {
    let e = Object.values(n).flat();
    a.jsondata.sale_sections.push({
      ..._(`items`, `#SteamCharts_Monthly_Rank_All`),
      capsules: e.map((e) => ({ id: e, type: s.has(e) ? `dlc` : `game` })),
      capsules_per_row_array:
        n?.length > 9 ? (n?.length > 15 ? [3] : [2]) : [1],
      single_item_style: n?.length < 9 ? `library` : `bordered`,
      show_as_carousel: !1,
      use_random_order: !0,
      sale_section_classname: Qt,
      prefer_assets_without_overrides: !1,
    });
  }
  return (
    tn(a, o, i, s, !1),
    en(a, n, t, s, !1),
    a.jsondata.sale_sections.push({
      ..._(`social_share`, `#EventDisplay_Share_WithFriendsHeader`),
      social_share: ue(),
    }),
    a
  );
}
function on(e, t, n, r, i) {
  let { data: a } = c({
    queryKey: [`useMonthEventModel`, e],
    queryFn: () => {
      try {
        return an(e, t, n, r, i);
      } catch (t) {
        return (console.error(`Montly new release: ${e} failed: `, t), null);
      }
    },
  });
  return a;
}
function sn(e) {
  let {
      rgFilteredDLCsAppIDs: t,
      rgFilteredCombinedAppsAndDLC: n,
      promotionName: r,
      rgFilteredAppIDByTier: i,
      facets: a,
    } = e,
    o = on(r, a, n, i, t),
    s = Se(x.LANGUAGE);
  return o
    ? (0, Y.jsx)(te, {
        eventModel: o,
        language: s,
        bIsPreview: !1,
        bDynamicallyCreatedSale: !0,
      })
    : o === null
      ? (0, Y.jsx)(`div`, {
          className: oe,
          children: E(`#Error_ErrorCommunicatingWithNetwork`),
        })
      : (0, Y.jsx)(re, { string: E(`#Loading`), position: `center` });
}
function cn(e, t, n, r) {
  (0, q.useEffect)(() => {
    if (e == null && r != 1 && n) {
      let e = ln(n);
      e?.length > 0
        ? w
            .Get()
            .HintLoadStoreApps(e, se)
            .then(() => t(e))
        : t([]);
    }
  }, [r, n, e, t]);
}
function ln(e) {
  let t = ve.Get(),
    n = e
      .filter((e) => {
        if (!t.BIsGameOwned(e)) {
          let n = w.Get().GetApp(e);
          return n && n.BIsVisible() && t.BIsGameOwned(n.GetParentAppID());
        }
        return !1;
      })
      .map((e) => w.Get().GetApp(e).GetParentAppID())
      .filter(Boolean);
  return Array.from(new Set(n));
}
var un = [`topnewreleases`, `bestofyear`];
function dn(e) {
  return e.split(/[?#]/)[0];
}
function fn(e) {
  let t = dn(e);
  return t.length > 1 && t.endsWith(`/`) ? t.slice(0, -1) : t;
}
function pn(e) {
  if (!e) return !1;
  let t = j.SteamCharts(),
    n = dn(e);
  if (fn(n) == fn(t)) return !0;
  if (!n.startsWith(t)) return !1;
  let r = n.slice(t.length).split(`/`)[0];
  return !un.includes(r);
}
function mn() {
  let e = l();
  return q.useCallback(
    (t, n) => {
      pn(t)
        ? n?.bReplace
          ? window.location.replace(t)
          : window.location.assign(t)
        : n?.bReplace
          ? e.replace(t, n?.state)
          : e.push(t, n?.state);
    },
    [e],
  );
}
function hn(e, t) {
  let n = fn(window.location.pathname),
    r = fn(e);
  return t ? n == r : n == r || n.startsWith(r + `/`);
}
function X(e) {
  let {
      to: t,
      exact: n,
      activeClassName: r,
      className: i,
      children: a,
      ...o
    } = e,
    s = typeof t == `string` ? t : void 0;
  return pn(s)
    ? (0, Y.jsx)(Ae, {
        href: s,
        className: y(i, hn(s, !!n) ? r : void 0),
        ...o,
        children: a,
      })
    : (0, Y.jsx)(We, {
        to: t,
        exact: n,
        activeClassName: r,
        className: i,
        ...o,
        children: a,
      });
}
function Z(e) {
  let { to: t, children: n, ...r } = e,
    i = typeof t == `string` ? t : void 0;
  return pn(i)
    ? (0, Y.jsx)(Ae, { href: i, ...r, children: n })
    : (0, Y.jsx)(Ge, { to: t, ...r, children: n });
}
function gn(e) {
  let { salePageName: t, TopMonthlyReleasesStore: n } = e,
    r = g(),
    { dtMidMonth: i, dtTestMonth: a } = Kt(t);
  return !i ||
    Math.floor(a.getTime() / 1e3) > r ||
    i.getFullYear() < xn ||
    (i.getFullYear() == xn && i.getMonth() < Sn)
    ? (0, Y.jsx)(`div`, {
        children: E(`#DateTimePicker_Fallback_Invalid_DateTime`),
      })
    : (0, Y.jsx)(yn, {
        TopMonthlyReleasesStore: n,
        nMonth: i.getMonth(),
        nYear: i.getFullYear(),
        promotionName: t,
      });
}
var _n = { ...se, apply_user_filters: !0 };
function vn(e, t, n, r) {
  let i = st(e, t, n),
    a = (0, q.useMemo)(
      () =>
        i
          ? Array.from(
              new Set([
                ...(i.top_dlc_releases?.map((e) => e.appid) || []),
                ...(i.top_combined_app_and_dlc_releases?.map((e) => e.appid) ||
                  []),
              ]),
            )
          : (r && r(null), []),
      [i, r],
    ),
    o = ce(a, _n),
    s = (0, q.useMemo)(
      () =>
        !i || o == 1
          ? []
          : i.top_dlc_releases
              ?.filter((e) => !w.Get().BIsAppMissing(e.appid))
              .map((e) => e.appid),
      [i, o],
    ),
    { rgFilteredCombinedAppsAndDLC: c, rgFilteredAppIDByTier: l } = (0,
    q.useMemo)(() => {
      if (!i || o == 1)
        return { rgFilteredCombinedAppsAndDLC: [], rgFilteredAppIDByTier: [] };
      let e = i?.top_combined_app_and_dlc_releases || [],
        t = [];
      return {
        rgFilteredCombinedAppsAndDLC: e
          .filter((e) => !w.Get().BIsAppMissing(e.appid))
          .map((e) => {
            let n = e.app_release_rank;
            return (t[n] || (t[n] = []), t[n].push(e.appid), e.appid);
          }),
        rgFilteredAppIDByTier: t,
      };
    }, [o, i]);
  return {
    rgAppIDs: a,
    rgMonthlyReleases: i,
    rgFilteredAppIDByTier: l,
    rgFilteredCombinedAppsAndDLC: c,
    rgFilteredDLCsAppIDs: s,
    loadState: o,
  };
}
function yn(e) {
  let { TopMonthlyReleasesStore: t, nYear: n, nMonth: r, promotionName: i } = e,
    [a, o] = (0, q.useState)(null),
    [s, c] = (0, q.useState)(null),
    {
      rgAppIDs: l,
      rgMonthlyReleases: u,
      rgFilteredAppIDByTier: d,
      rgFilteredCombinedAppsAndDLC: f,
      rgFilteredDLCsAppIDs: ee,
      loadState: p,
    } = vn(t, n, r);
  return (
    (0, q.useEffect)(() => {
      a || m({ bForceFeatureTagForFullController: !1 }).then(o);
    }, [a]),
    cn(s, c, ee, p),
    !u || p == 1 || !a || s == null || !l
      ? (0, Y.jsxs)(v, {
          className: L,
          children: [
            (0, Y.jsx)(wn, { nMonth: r, nYear: n }),
            (0, Y.jsx)(re, { string: E(`#Loading`), position: `center` }),
          ],
        })
      : l.length == 0
        ? (0, Y.jsxs)(v, {
            className: L,
            children: [
              (0, Y.jsx)(wn, { nMonth: r, nYear: n }),
              (0, Y.jsx)(`div`, {
                className: pt,
                children: E(
                  u.bSQLError
                    ? `#Error_ErrorCommunicatingWithNetwork`
                    : `#SteamCharts_NewMonth_NoRelease`,
                ),
              }),
            ],
          })
        : (0, Y.jsxs)(v, {
            className: L,
            children: [
              (0, Y.jsx)(Wt, {
                rgAppIDs: f,
                nMonth: r,
                bBlurCapsules: !0,
                children: (0, Y.jsx)(wn, { nMonth: r, nYear: n }),
              }),
              (0, Y.jsx)(sn, {
                promotionName: i,
                rgFilteredCombinedAppsAndDLC: f,
                rgFilteredAppIDByTier: d,
                rgFilteredDLCsAppIDs: ee,
                facets: a,
              }),
            ],
          })
  );
}
function bn(e, t) {
  return E(
    `#SteamCharts_Monthly_Title_wMonthAndYear`,
    E(`#Sale_Reservation_MonthNoun_` + (e + 1)),
    t,
  );
}
var xn = 2003,
  Sn = 8,
  Cn = 1063584e3;
function wn(e) {
  let { nMonth: t, nYear: n } = e,
    r = mn(),
    i = Re() || ge(window),
    a = g(),
    o = t > 0 ? n : n - 1,
    s = t > 0 ? t - 1 : 11,
    c = qt(o, s),
    l = n > xn || t > Sn,
    u = t < 11 ? n : n + 1,
    d = t < 11 ? t + 1 : 0,
    f = qt(u, d),
    ee = new Date(d == 11 ? n + 1 : n, d == 11 ? 0 : d + 1, 15),
    p = Math.floor(ee.getTime() / 1e3) < a,
    m = (0, q.useCallback)(
      (e) => {
        i.active_modal ||
          (e && p ? r($.TopNewReleases(f)) : !e && l && r($.TopNewReleases(c)));
      },
      [i.active_modal, p, l, r, f, c],
    );
  return (
    h(`ArrowLeft`, () => m(!1), !0, !0),
    h(`Left`, () => m(!1), !0, !0),
    h(`ArrowRight`, () => m(!0), !0, !0),
    h(`Right`, () => m(!0), !0, !0),
    (0, Y.jsxs)(Y.Fragment, {
      children: [
        (0, Y.jsx)(`div`, {
          className: y(yt, bt),
          children: (0, Y.jsx)(`h1`, { children: bn(t, n) }),
        }),
        (0, Y.jsxs)(`div`, {
          className: y(vt),
          children: [
            E(`#SteamCharts_Monthly_SubTitle`, it(n)),
            (0, Y.jsx)(`br`, {}),
            (0, Y.jsx)(`span`, {
              children: E(`#SteamCharts_Monthly_PublishSchedule`),
            }),
          ],
        }),
        (0, Y.jsxs)(v, {
          className: y(Ot),
          children: [
            (0, Y.jsx)(S, {
              toolTipContent: bn(s, o),
              children: (0, Y.jsx)(`div`, {
                className: y({ [H]: !0, [W]: !l }),
                children: l
                  ? (0, Y.jsx)(Z, {
                      to: l ? $.TopNewReleases(c) : void 0,
                      className: U,
                      children: (0, Y.jsx)(`div`, {
                        className: G,
                        children: `\xA0`,
                      }),
                    })
                  : (0, Y.jsx)(`div`, {
                      className: U,
                      children: (0, Y.jsx)(`div`, {
                        className: G,
                        children: `\xA0`,
                      }),
                    }),
              }),
            }),
            (0, Y.jsx)(S, {
              toolTipContent: bn(d, u),
              children: (0, Y.jsx)(`div`, {
                className: y({ [H]: !0, [W]: !p }),
                children: p
                  ? (0, Y.jsx)(Z, {
                      to: $.TopNewReleases(f),
                      className: U,
                      children: (0, Y.jsx)(`div`, {
                        className: K,
                        children: `\xA0`,
                      }),
                    })
                  : (0, Y.jsx)(`div`, {
                      className: U,
                      children: (0, Y.jsx)(`div`, {
                        className: K,
                        children: `\xA0`,
                      }),
                    }),
              }),
            }),
            (0, Y.jsx)(Nt, {
              toolTipContent: E(`#SteamCharts_Monthly_Calendar`),
              minDate: Cn,
              maxDate: Gt(a),
              value: Math.floor(new Date(n, t, 15, 12, 0, 0).getTime() / 1e3),
              fnOnUpdate: (e) => {
                let t = new Date(e * 1e3),
                  n = qt(t.getFullYear(), t.getMonth());
                r($.TopNewReleases(n));
              },
            }),
          ],
        }),
      ],
    })
  );
}
function Tn(e) {
  if (!e) return ``;
  let t = new Date(e * 1e3);
  return `${t.getUTCFullYear()}-${t.getUTCMonth() + 1}-${t.getUTCDate()}`;
}
function En(e) {
  return e || `global`;
}
var Dn = 2,
  On = 60,
  kn = 2022;
function An(e, t) {
  let n = new Date(e * 1e3),
    r = `America/Los_Angeles`,
    i = Number(
      new Intl.DateTimeFormat(`en-US`, { timeZone: r, year: `numeric` }).format(
        n,
      ),
    ),
    a =
      new Date(
        new Intl.DateTimeFormat(`en-US`, {
          timeZone: r,
          year: `numeric`,
          month: `2-digit`,
          day: `2-digit`,
        })
          .formatToParts(new Date(Date.UTC(i, 11, 31)))
          .reduce((e, t) => ((e[t.type] = t.value), e), {}).year +
          `-12-31T10:00:00`,
      ).getTime() -
      t * 24 * 60 * 60 * 1e3;
  return n.getTime() >= a;
}
function jn(e, t, n) {
  let r = t * 1e3,
    i = new Date(r).getUTCFullYear();
  return (
    e >= kn &&
    e < i + 1 &&
    (e != i || (n && Ve.is_support && An(t, On)) || An(t, Dn))
  );
}
function Mn(e, t) {
  let n = new Date().getUTCFullYear(),
    r = [];
  for (let i = n, a = 0; i >= kn && a < t; i--, a++)
    jn(i, e, !1) ? r.push(i) : a--;
  return r;
}
function Nn(e) {
  let {
    TopSellersStore: t,
    TopMonthlyReleasesStore: n,
    DynamicUserStore: r,
    children: i,
  } = e;
  Ke(mt);
  let a = Pn(r),
    o = q.useMemo(() => ({ content_descriptors_excluded: a }), [a]),
    s = q.useRef(null);
  return (
    q.useEffect(() => {
      s.current && s.current.NavTree()?.Activate(!0);
    }, []),
    (0, Y.jsxs)(v, {
      className: ht,
      navRef: s,
      children: [
        (0, Y.jsx)(`div`, {
          className: Ct,
          children: (0, Y.jsx)(`div`, {
            className: wt,
            children: (0, Y.jsxs)(v, {
              className: Tt,
              children: [
                (0, Y.jsx)(v, {
                  className: R,
                  children: (0, Y.jsx)(`div`, {
                    className: z,
                    children: (0, Y.jsxs)(X, {
                      to: $.Overview(),
                      exact: !0,
                      activeClassName: V,
                      children: [
                        (0, Y.jsx)(`span`, {
                          className: y(void 0),
                          children: (0, Y.jsx)(Oe, {}),
                        }),
                        E(`#SteamCharts_Menu_Overview`),
                      ],
                    }),
                  }),
                }),
                (0, Y.jsx)(M, { children: (0, Y.jsx)(Fn, {}) }),
                (0, Y.jsx)(M, {
                  children: (0, Y.jsx)(In, { TopSellersStore: t }),
                }),
                (0, Y.jsx)(M, {
                  children: (0, Y.jsx)(Ln, { TopMonthlyReleasesStore: n }),
                }),
                (0, Y.jsx)(M, { children: (0, Y.jsx)(Rn, {}) }),
              ],
            }),
          }),
        }),
        (0, Y.jsx)(`div`, {
          className: y(gt, `SteamChartsShell`),
          children: (0, Y.jsx)(`div`, {
            className: _t,
            children: (0, Y.jsx)(He, {
              defaultOptions: o,
              children: (0, Y.jsx)(M, { children: i }),
            }),
          }),
        }),
      ],
    })
  );
}
function Pn(e) {
  return s(() => e.ExcludedContentDescriptor);
}
function Fn() {
  return (0, Y.jsxs)(v, {
    className: R,
    children: [
      (0, Y.jsx)(`div`, {
        className: B,
        children: E(`#SteamCharts_Menu_LiveCharts`),
      }),
      (0, Y.jsxs)(v, {
        className: z,
        children: [
          (0, Y.jsxs)(X, {
            className: void 0,
            to: $.TopSelling(x.COUNTRY),
            activeClassName: V,
            children: [(0, Y.jsx)(je, {}), E(`#SteamCharts_Menu_TopSelling`)],
          }),
          (0, Y.jsxs)(X, {
            className: void 0,
            to: $.MostPlayed(),
            activeClassName: V,
            children: [(0, Y.jsx)(Ie, {}), E(`#SteamCharts_Menu_MostPlayed`)],
          }),
          (0, Y.jsxs)(X, {
            className: void 0,
            to: $.MostPlayedOnSteamDeck(),
            activeClassName: V,
            children: [
              (0, Y.jsx)(De, {}),
              E(`#SteamCharts_Menu_MostPlayedOnDeck`),
            ],
          }),
        ],
      }),
    ],
  });
}
function In(e) {
  let { TopSellersStore: t } = e,
    { rtCurrentWeek: n, bCountryListInitialized: r } = rt(t, x.COUNTRY);
  if (!n || !r) return null;
  let i = En(t.BIsValidTopSellersCountry(x.COUNTRY) ? x.COUNTRY : ``),
    a = [];
  for (let e = 0; e < 3; e++) {
    let t = n - e * 60 * 60 * 24 * 7;
    a.push(
      (0, Y.jsxs)(
        X,
        {
          to: $.TopSellers(i, Tn(t)),
          activeClassName: V,
          fnCanTakeFocus: ze,
          children: [
            (0, Y.jsx)(`span`, {
              className: y(void 0),
              children: (0, Y.jsx)(A, { color: `#C3D3D8` }),
            }),
            be(t, { timeZone: `UTC` }),
          ],
        },
        t,
      ),
    );
  }
  return (0, Y.jsxs)(v, {
    className: y(R, Et),
    children: [
      (0, Y.jsx)(`div`, {
        className: B,
        children: E(`#SteamCharts_Menu_WeeklyCharts`),
      }),
      (0, Y.jsx)(v, { className: z, children: a }),
    ],
  });
}
function Ln(e) {
  let t = Gt(g()),
    n = [t, t - 2592e3, t - 5184e3];
  return (0, Y.jsxs)(v, {
    className: y(R, Dt),
    children: [
      (0, Y.jsx)(`div`, {
        className: B,
        children: E(`#SteamCharts_Menu_MonthlyCharts`),
      }),
      (0, Y.jsx)(v, {
        className: z,
        children: n.map((e) => {
          let t = new Date(e * 1e3),
            n = qt(t.getFullYear(), t.getMonth()),
            r = $.TopNewReleases(n),
            i = window.location.pathname === r;
          return (0, Y.jsxs)(
            X,
            {
              className: i ? V : ``,
              to: r,
              fnCanTakeFocus: ze,
              children: [
                (0, Y.jsx)(`span`, {
                  className: y(void 0),
                  children: (0, Y.jsx)(A, { color: `#C3D3D8` }),
                }),
                me(e),
              ],
            },
            `month_` + e,
          );
        }),
      }),
    ],
  });
}
function Rn(e) {
  let t = g(),
    n = (0, q.useMemo)(() => Mn(t, 3), [t]);
  return (0, Y.jsxs)(v, {
    className: y(R, Dt),
    children: [
      (0, Y.jsx)(`div`, {
        className: B,
        children: E(`#SteamCharts_Menu_YearlyCharts`),
      }),
      (0, Y.jsx)(v, {
        className: z,
        children: n.map((e) => {
          let t = $.BestOfYear(`` + e),
            n = window.location.pathname === t;
          return (0, Y.jsxs)(
            Z,
            {
              className: y(n ? V : ``),
              to: t,
              fnCanTakeFocus: ze,
              children: [
                (0, Y.jsx)(`span`, {
                  className: y(void 0),
                  children: (0, Y.jsx)(A, { color: `#C3D3D8` }),
                }),
                e,
              ],
            },
            e,
          );
        }),
      }),
    ],
  });
}
function zn(e, t, n) {
  let r = le(u, 1, `` + e, ae()),
    i = { ..._(`tabs`, ``), tabs: [] };
  return (
    n.forEach((e, t) => {
      i.tabs.push({
        unique_id: t + 1,
        default_label: e.strTabTitleToken,
        localized_label: [],
        capsules: [],
      });
    }),
    (r.jsondata.sale_sections = [i]),
    n.forEach((n, a) => {
      let {
          rgFilteredCombinedAppsAndDLC: o,
          rgFilteredAppIDByTier: s,
          rgFilteredDLCsAppIDs: c,
        } = n,
        l = new Set(c),
        u = [...c, ...o];
      r.jsondata.sale_sections.push({
        ..._(`text_section`, ``),
        text_section_contents: [E(n.strTabSubTitleToken, e, e + 1)],
        show_on_tabs: [a + 1],
        show_deck_compability_details: !!n.bShowDeckCompat,
        prefer_assets_without_overrides: !0,
      });
      for (let e in s) {
        let t = s[e];
        r.jsondata.sale_sections.push({
          ..._(`items`, `#SteamCharts_Yearly_Rank_` + e),
          capsules: t.map((e) => ({ id: e, type: l.has(e) ? `dlc` : `game` })),
          capsules_per_row_array: e == `3` || e == `0` ? [4] : [3],
          capsule_style_per_row_array: e == `0` ? [`tall`] : [`grid`],
          show_as_carousel: !1,
          use_random_order: !0,
          border_width: 1,
          default_subtitle: `#SteamCharts_Yearly_Rank_` + e + `_subtitle`,
          show_on_tabs: [i.tabs[a].unique_id],
          sale_section_classname: $t(Number.parseInt(e)),
          prefer_assets_without_overrides: !0,
          show_deck_compability_details: !!n.bShowDeckCompat,
          show_as_demos: !!n.bShowDemoInfo,
          prefer_demo_store_page: !!n.bShowDemoInfo,
        });
      }
      (tn(
        r,
        u,
        c,
        l,
        !0,
        i.tabs[a].unique_id,
        !!n.bShowDeckCompat,
        !!n.bShowDemoInfo,
      ),
        rn(
          r,
          o,
          s,
          l,
          !0,
          i.tabs[a].unique_id,
          !!n.bShowDeckCompat,
          !!n.bShowDemoInfo,
        ),
        en(
          r,
          o,
          t,
          l,
          !0,
          i.tabs[a].unique_id,
          !!n.bShowDeckCompat,
          !!n.bShowDemoInfo,
        ));
    }),
    r.jsondata.sale_sections.push({
      ..._(`text_section`, ``),
      text_section_contents: [
        E(`#SteamCharts_Yearly_FAQ`) +
          `
[url=${x.HELP_BASE_URL}faqs/view/6C17-2BC1-2A01-9B76]${E(`#SteamCharts_Yearly_FAQ_link`)}[/url]`,
      ],
    }),
    r.jsondata.sale_sections.push({
      ..._(`social_share`, `#EventDisplay_Share_WithFriendsHeader`),
      social_share: ue(),
    }),
    r
  );
}
function Bn(e, t, n) {
  let { data: r } = c({
    queryKey: [`useYearEventModel`, e],
    queryFn: () => {
      try {
        return zn(e, t, n);
      } catch (t) {
        return (console.error(`Yearly new release: ${e} failed: `, t), null);
      }
    },
  });
  return r;
}
function Vn(e) {
  let { rgTabsData: t, nYear: n, facets: r } = e,
    i = Bn(n, r, t),
    a = Se(x.LANGUAGE);
  return i
    ? (0, Y.jsx)(te, {
        eventModel: i,
        language: a,
        bIsPreview: !1,
        bDynamicallyCreatedSale: !0,
      })
    : i === null
      ? (0, Y.jsx)(`div`, {
          className: oe,
          children: E(`#Error_ErrorCommunicatingWithNetwork`),
        })
      : (0, Y.jsx)(re, { string: E(`#Loading`), position: `center` });
}
function Hn(e) {
  let { salePageName: t, TopYearlyReleasesStore: n } = e,
    r = g(),
    i = Number.parseInt(t),
    a = mn();
  return jn(i, r, !0)
    ? (0, Y.jsx)(Kn, { nYear: i, TopYearlyReleasesStore: n })
    : (a($.Overview(), { bReplace: !0 }),
      (0, Y.jsx)(`div`, { children: E(`#SteamCharts_Yearly_Unavailable`) }));
}
var Un = {
  ...se,
  apply_user_filters: !0,
  include_assets_without_overrides: !0,
};
function Q(e, t, n, r) {
  let i = r?.filter((t) => t.type == e),
    a = [],
    o = [];
  return {
    strTabTitleToken: t,
    strTabSubTitleToken: n,
    rgFilteredCombinedAppsAndDLC: i
      ?.filter((e) => !w.Get().BIsAppMissing(e.appid))
      .map((e) => {
        let t = e.app_release_rank;
        return (
          t == 4 && (t = 0),
          a[t] || (a[t] = []),
          a[t].push(e.appid),
          w.Get().GetApp(e.appid)?.GetAppType() == 4 && o.push(e.appid),
          e.appid
        );
      }),
    rgFilteredAppIDByTier: a,
    rgFilteredDLCsAppIDs: o,
  };
}
function Wn(e, t) {
  let n = e + 1,
    r = new Date(Date.UTC(n, 0, t, 1, 0, 0)),
    i = new Intl.DateTimeFormat(`en-US`, {
      timeZone: `America/Los_Angeles`,
      year: `numeric`,
      month: `2-digit`,
      day: `2-digit`,
      hour: `2-digit`,
      minute: `2-digit`,
      second: `2-digit`,
      hour12: !1,
    }).formatToParts(r),
    a = (e) => Number(i.find((t) => t.type === e).value),
    o = Date.UTC(
      a(`year`),
      a(`month`) - 1,
      a(`day`),
      a(`hour`),
      a(`minute`),
      a(`second`),
    );
  return Math.floor(o / 1e3);
}
function Gn(e, t, n) {
  let r = g(),
    i = r < Wn(t, 1),
    a = r < Wn(t, 15),
    o = ut(e, t),
    s = (0, q.useMemo)(
      () =>
        o
          ? Array.from(
              new Set([
                ...(o.top_dlc_releases?.map((e) => e.appid) || []),
                ...(o.top_combined_app_and_dlc_releases?.map((e) => e.appid) ||
                  []),
                ...(o.top_app_list?.map((e) => e.appid) || []),
              ]),
            )
          : (n && n(null), []),
      [o, n],
    ),
    c = ce(s, Un);
  return {
    rgAppIDs: s,
    rgYearlyReleases: o,
    rgTabsData: (0, q.useMemo)(() => {
      if (!o || c == 1) return [];
      let e = o?.top_combined_app_and_dlc_releases || [],
        t = [],
        n = e
          .filter((e) => !w.Get().BIsAppMissing(e.appid))
          .map((e) => {
            let n = e.app_release_rank;
            return (
              n == 4 && (n = 0),
              t[n] || (t[n] = []),
              t[n].push(e.appid),
              e.appid
            );
          }),
        r = [
          {
            strTabTitleToken: `#SteamCharts_Yearly_Tab_NewReleases`,
            strTabSubTitleToken: a
              ? `#SteamCharts_Yearly_Tab_NewReleases_desc_pre`
              : `#SteamCharts_Yearly_Tab_NewReleases_desc`,
            rgFilteredDLCsAppIDs:
              o.top_dlc_releases
                ?.filter((e) => !w.Get().BIsAppMissing(e.appid))
                .map((e) => e.appid) || [],
            rgFilteredCombinedAppsAndDLC: n,
            rgFilteredAppIDByTier: t,
          },
        ],
        s = Q(
          1,
          `#SteamCharts_Yearly_Tab_TopSellers`,
          i
            ? `#SteamCharts_Yearly_Tab_TopSellers_desc_pre`
            : `#SteamCharts_Yearly_Tab_TopSellers_desc`,
          o.top_app_list,
        );
      return (
        s.rgFilteredCombinedAppsAndDLC?.length > 0 && r.push(s),
        (s = Q(
          2,
          `#SteamCharts_Yearly_Tab_MostPlayed`,
          `#SteamCharts_Yearly_Tab_MostPlayed_desc`,
          o.top_app_list,
        )),
        s.rgFilteredCombinedAppsAndDLC?.length > 0 && r.push(s),
        (s = Q(
          3,
          `#SteamCharts_Yearly_Tab_SteamDeck`,
          `#SteamCharts_Yearly_Tab_SteamDeck_desc`,
          o.top_app_list,
        )),
        s.rgFilteredCombinedAppsAndDLC?.length > 0 &&
          ((s.bShowDeckCompat = !0), r.push(s)),
        (s = Q(
          4,
          `#SteamCharts_Yearly_Tab_Controller`,
          `#SteamCharts_Yearly_Tab_Controller_desc`,
          o.top_app_list,
        )),
        s.rgFilteredCombinedAppsAndDLC?.length > 0 && r.push(s),
        (s = Q(
          5,
          `#SteamCharts_Yearly_Tab_VR`,
          `#SteamCharts_Yearly_Tab_VR_desc`,
          o.top_app_list,
        )),
        s.rgFilteredCombinedAppsAndDLC?.length > 0 && r.push(s),
        (s = Q(
          6,
          `#SteamCharts_Yearly_Tab_Demo`,
          `#SteamCharts_Yearly_Tab_Demo_desc`,
          o.top_app_list,
        )),
        s.rgFilteredCombinedAppsAndDLC?.length > 0 &&
          ((s.bShowDemoInfo = !0), r.push(s)),
        r
      );
    }, [o, c, i, a]),
    loadState: c,
  };
}
function Kn(e) {
  let { nYear: t, TopYearlyReleasesStore: n } = e,
    [r, i] = (0, q.useState)(null),
    [a, o] = (0, q.useState)(null),
    {
      rgAppIDs: s,
      rgYearlyReleases: c,
      rgTabsData: l,
      loadState: u,
    } = Gn(n, t);
  return (
    (0, q.useEffect)(() => {
      a || m({ bForceFeatureTagForFullController: !1 }).then(o);
    }, [a]),
    cn(r, i, l?.[0]?.rgFilteredDLCsAppIDs, u),
    !c || u == 1 || !a || r == null || !s
      ? (0, Y.jsxs)(v, {
          className: L,
          children: [
            (0, Y.jsx)(qn, { nYear: t }),
            (0, Y.jsx)(re, { string: E(`#Loading`), position: `center` }),
          ],
        })
      : s.length == 0
        ? (0, Y.jsxs)(v, {
            className: L,
            children: [
              (0, Y.jsx)(qn, { nYear: t }),
              (0, Y.jsx)(`div`, {
                className: pt,
                children: E(`#Error_ErrorCommunicatingWithNetwork`),
              }),
            ],
          })
        : (0, Y.jsxs)(v, {
            className: L,
            children: [
              (0, Y.jsx)(Wt, {
                rgAppIDs: l[0].rgFilteredCombinedAppsAndDLC,
                bTallCapsule: !0,
                bBlurCapsules: !1,
                children: (0, Y.jsx)(qn, { nYear: t }),
              }),
              (0, Y.jsx)(Vn, { facets: a, nYear: t, rgTabsData: l }),
            ],
          })
  );
}
function qn(e) {
  let { nYear: t } = e,
    n = mn(),
    r = g(),
    [i] = ne(`tab`, 1),
    a = t + 1,
    o = jn(a, r, !0),
    s = t - 1,
    c = jn(s, r, !0),
    l = Re() || ge(window),
    u = (0, q.useCallback)(
      (e) => {
        l.active_modal ||
          (e && o
            ? n($.BestOfYear(`` + a))
            : !e && c && n($.BestOfYear(`` + s)));
      },
      [l.active_modal, o, c, n, a, s],
    );
  (h(`ArrowLeft`, () => u(!1), !0, !0),
    h(`Left`, () => u(!1), !0, !0),
    h(`ArrowRight`, () => u(!0), !0, !0),
    h(`Right`, () => u(!0), !0, !0));
  let d = i == 1 ? `` : `?tab=${i}`;
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsxs)(`div`, {
        className: xt,
        children: [
          (0, Y.jsx)(`svg`, {
            viewBox: `0 0 100 100`,
            className: St,
            children: (0, Y.jsx)(`polygon`, { points: `50,35 100,100 0,100` }),
          }),
          (0, Y.jsx)(`div`, {
            className: y(yt, bt),
            children: (0, Y.jsx)(`h1`, {
              children: E(`#SteamCharts_Yearly_Title`, t),
            }),
          }),
          (0, Y.jsxs)(`div`, {
            className: y(vt),
            children: [
              E(`#SteamCharts_Yearly_SubTitle`, 100),
              (0, Y.jsx)(`br`, {}),
            ],
          }),
        ],
      }),
      (0, Y.jsxs)(v, {
        className: y(Ot, kt),
        children: [
          (0, Y.jsx)(S, {
            toolTipContent: E(`#SteamCharts_Yearly_Title`, s),
            children: (0, Y.jsx)(`div`, {
              className: y({ [H]: !0, [W]: !c }),
              children: c
                ? (0, Y.jsx)(Z, {
                    to: $.BestOfYear(`` + s) + d,
                    className: U,
                    children: (0, Y.jsx)(`div`, {
                      className: G,
                      children: `\xA0`,
                    }),
                  })
                : (0, Y.jsx)(`div`, {
                    className: U,
                    children: (0, Y.jsx)(`div`, {
                      className: G,
                      children: `\xA0`,
                    }),
                  }),
            }),
          }),
          (0, Y.jsx)(S, {
            toolTipContent: E(`#SteamCharts_Yearly_Title`, a),
            children: (0, Y.jsx)(`div`, {
              className: y({ [H]: !0, [W]: !o }),
              children: o
                ? (0, Y.jsx)(Z, {
                    to: $.BestOfYear(`` + a) + d,
                    className: U,
                    children: (0, Y.jsx)(`div`, {
                      className: K,
                      children: `\xA0`,
                    }),
                  })
                : (0, Y.jsx)(`div`, {
                    className: U,
                    children: (0, Y.jsx)(`div`, {
                      className: K,
                      children: `\xA0`,
                    }),
                  }),
            }),
          }),
        ],
      }),
    ],
  });
}
var $ = {
  Overview: () => `${j.SteamCharts()}`,
  MostPlayed: () => `${j.SteamCharts()}mostplayed`,
  MostPlayedOnSteamDeck: (e) =>
    `${j.SteamCharts()}steamdecktopplayed${e ? `/` + e : ``}`,
  TopSelling: (e) => `${j.SteamCharts()}topselling/${e}`,
  TopSellers: (e, t) => `${j.SteamCharts()}topsellers/${e}${t ? `/` + t : ``}`,
  TopNewReleases: (e) => `${j.SteamCharts()}topnewreleases/${e}`,
  BestOfYear: (e) => `${j.SteamCharts()}bestofyear/${e}`,
};
async function Jn(e, t) {
  let n = new dt();
  return (await n.Initialize(e, t), n);
}
function Yn(e) {
  let [t, r] = (0, q.useState)(void 0),
    i = Ee(),
    o = he();
  if (
    ((0, q.useEffect)(() => {
      Jn(i, o).then((e) => r(e));
    }, [i, o]),
    !t)
  )
    return null;
  let s = $,
    {
      TopSellersStore: c,
      DynamicUserStore: l,
      TopMonthlyReleasesStore: u,
      TopYearlyReleasesStore: d,
    } = t;
  return (0, Y.jsxs)(Nn, {
    TopSellersStore: c,
    DynamicUserStore: l,
    TopMonthlyReleasesStore: u,
    children: [
      (0, Y.jsx)(Xn, {}),
      (0, Y.jsx)(ke, {
        domain: `store.steampowered.com`,
        controller: `steamcharts`,
        children: (0, Y.jsx)(q.Suspense, {
          fallback: null,
          children: (0, Y.jsxs)(n, {
            children: [
              (0, Y.jsx)(a, {
                path: `${s.TopNewReleases(`:salePagename`)}`,
                render: (e) => {
                  let {
                    match: {
                      params: { salePagename: t },
                    },
                  } = e;
                  return (0, Y.jsx)(ke, {
                    method: `monthlytopreleases`,
                    children: (0, Y.jsx)(M, {
                      children: (0, Y.jsx)(gn, {
                        salePageName: t,
                        TopMonthlyReleasesStore: u,
                      }),
                    }),
                  });
                },
              }),
              (0, Y.jsx)(a, {
                path: `${s.BestOfYear(`:salePagename`)}`,
                render: (e) => {
                  let {
                    match: {
                      params: { salePagename: t },
                    },
                  } = e;
                  return (0, Y.jsx)(ke, {
                    method: `bestofyear`,
                    children: (0, Y.jsx)(M, {
                      children: (0, Y.jsx)(Hn, {
                        salePageName: t,
                        TopYearlyReleasesStore: d,
                      }),
                    }),
                  });
                },
              }),
              (0, Y.jsx)(a, { children: (0, Y.jsx)(Te, {}) }),
            ],
          }),
        }),
      }),
    ],
  });
}
function Xn() {
  let { pathname: e } = t();
  return (
    q.useEffect(() => {
      window.ScrollToTopStoreMobileAware === void 0
        ? window.scrollTo(0, 0)
        : window.ScrollToTopStoreMobileAware();
    }, [e]),
    null
  );
}
export { $ as SteamChartsRoutes, Yn as default };
