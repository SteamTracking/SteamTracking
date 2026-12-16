/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import {
  At as t,
  It as n,
  Nt as r,
  at as i,
  dt as a,
  l as o,
  ot as s,
  ut as c,
} from "./chunk~01cfc309bf.js";
import { Kt as l } from "./chunk~6b8ddcaac8.js";
import { l as u, m as d, s as f } from "./chunk~f57d770d64.js";
import {
  $ as p,
  D as m,
  J as h,
  O as g,
  ct as _,
  dt as v,
  et as y,
  lt as b,
  pt as x,
  tt as S,
  ut as C,
} from "./chunk~3135e25ddf.js";
import { s as w } from "./chunk~7b4b9eb713.js";
import {
  A as ee,
  Bt as te,
  M as ne,
  N as re,
  O as ie,
  P as ae,
  Pt as T,
  dt as oe,
  gt as se,
  x as E,
} from "./chunk~cf3721cc1c.js";
import { n as D, r as O, s as ce } from "./chunk~673650a653.js";
import "./chunk~8681f5c764.js";
import { t as k } from "./chunk~eefd71512b.js";
import { N as A, i as j, u as M } from "./chunk~2f8c67b4de.js";
import { c as le, r as ue } from "./chunk~95ecbf576c.js";
import {
  AS as N,
  Dx as de,
  Eb as P,
  FS as F,
  IS as I,
  Ix as fe,
  Jc as pe,
  Jx as me,
  LS as L,
  Lx as R,
  MS as z,
  NS as B,
  Ol as he,
  PS as V,
  Qc as H,
  Sx as U,
  YS as ge,
  Yn as _e,
  Yx as W,
  cb as ve,
  do as ye,
  hr as G,
  jS as K,
  ld as be,
  md as xe,
  mx as Se,
  oi as Ce,
  tr as we,
  tx as q,
  vb as Te,
  wl as Ee,
  yx as De,
  zx as Oe,
} from "./main.js";
async function ke(e) {
  let {
      clanAccountID: t,
      forumType: n,
      forumGID: r,
      forumTopicGID: i,
      signal: a,
    } = e,
    o = U.COMMUNITY_BASE_URL + `forum/` + t + `/` + n + `/deletetopic/`;
  r != null && r != `` && (o += r + `/`);
  let s = new FormData();
  (s.append(`sessionid`, de()), s.append(`gidforumtopic`, i));
  let c = await fetch(o, {
    method: `POST`,
    body: s,
    credentials: `include`,
    signal: a,
  });
  if (!c.ok) throw Error(`${o} answered ${c.status}`);
  let l = await c.json();
  if (l.success != 1) throw l;
  return l;
}
function Ae() {
  return i({ mutationFn: (e) => ke(e) });
}
var J = e(n(), 1),
  Y = a();
function je(e) {
  let {
      eventModel: t,
      permissions: n,
      bIsCreatorHomeVisible: r,
      additionalButtons: i,
      onDeleteRequest: a,
      saleDayControl: s,
      promotionPlanLinks: c,
      testControls: u,
      bSupportsSticky: f = !1,
    } = e,
    p = De(),
    m = l(),
    [h, g, _, v] = o(() => [
      t.visibility_state,
      t.jsondata.bSaleEnabled,
      t.GID,
      t.clanSteamID.GetAccountID(),
    ]),
    [y, b] = J.useState(f),
    { bVisible: x, ref: S } = he();
  if (!(n?.can_edit || n?.support_user) || p) return (0, Y.jsx)(`span`, {});
  let C = Se(),
    w = C == `community`,
    te = C == `store`,
    T = !!n.support_user,
    ce = Me(n),
    k = y && !x,
    A = t.GetEventType() == 36,
    M =
      (h == d.k_EEventStateVisible || h == d.k_EEventStateUnlisted) &&
      (!A || r),
    le = h == d.k_EEventStateStaged;
  return (0, Y.jsxs)(Ee, {
    children: [
      (0, Y.jsx)(`div`, { className: H(re, k && `FWx4hiffwLs-`) }),
      (0, Y.jsxs)(`div`, {
        className: H({ [ie]: !0, [oe]: w, [se]: k }),
        children: [
          (0, Y.jsx)(`span`, {
            className: ne,
            children: q.Localize(`#EventDisplay_Admin_Title`),
          }),
          (0, Y.jsxs)(`div`, {
            className: H(ae, k && `FWx4hiffwLs-`),
            children: [
              i,
              i &&
                (0, Y.jsx)(`span`, {
                  className: `CYRhg26l0dc-`,
                  children: ` `,
                }),
              (0, Y.jsx)(O, {
                eventModel: t,
                route: D.k_eCommunityEdit,
                className: H(j, E),
                children: A
                  ? q.Localize(`#EventEditor_Edit_Page`)
                  : q.Localize(`#EventEditor_Edit`),
              }),
              a &&
                (0, Y.jsx)(`span`, {
                  className: `yYL-OrX9PtQ- _09V7NXTmtlY-`,
                  role: `button`,
                  tabIndex: 0,
                  onClick: a,
                  onKeyDown: X(a),
                  children: q.Localize(`#EventDisplay_DeleteEvent`),
                }),
              !M &&
                (0, Y.jsx)(J.Fragment, {
                  children: (0, Y.jsx)(O, {
                    eventModel: t,
                    route: D.k_eCommunityPublish,
                    className: H(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`),
                    children: q.Localize(
                      le
                        ? `#EventEditor_Publish_VisibleNow`
                        : `#Button_Publish`,
                    ),
                  }),
                }),
              (0, Y.jsx)(O, {
                eventModel: t,
                route: D.k_eCommunityAdminPage,
                className: H(j, E),
                children: q.Localize(`#EventDisplay_Events`),
              }),
              s,
              !!(g && m && !A) &&
                (0, Y.jsx)(O, {
                  eventModel: t,
                  route: D.k_eStoreSalePage,
                  className: H(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`),
                  children: q.Localize(`#EventDisplay_SalesPage`),
                }),
              !!(g && T && _) &&
                (0, Y.jsx)(`a`, {
                  href:
                    U.STATS_BASE_URL +
                    `sales/details/?gid=` +
                    _ +
                    `&clanid=` +
                    v,
                  target: U.IN_CLIENT ? `` : `_blank`,
                  rel: `noreferrer`,
                  className: H(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`, `u6DPgTclyv4-`),
                  children: q.Localize(`#EventDisplay_StatsPage`),
                }),
              !!(g && T && _ && !A) &&
                (0, Y.jsx)(`a`, {
                  href:
                    U.PARTNER_BASE_URL +
                    `promotion/invitationplanner/dashboard?saleclaneventgid=` +
                    _ +
                    `&saleclanaccountid=` +
                    v,
                  target: U.IN_CLIENT ? `` : `_blank`,
                  rel: `noreferrer`,
                  className: H(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`, `u6DPgTclyv4-`),
                  children: q.Localize(`#EventDisplay_InvitationPlannerPage`),
                }),
              c,
              !!(g && ce && v == 41316928 && t.GetContentHubCategory()) &&
                (0, Y.jsx)(`a`, {
                  href: `${U.PARTNER_BASE_URL}admin/store/contenthub/categories?edit=${t.GetContentHubCategory()}`,
                  target: U.IN_CLIENT ? `` : `_blank`,
                  rel: `noreferrer`,
                  className: H(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`, `u6DPgTclyv4-`),
                  children: q.Localize(`#EventDisplay_CategoryEditor`),
                }),
              !!(M && (te || (m && !w))) &&
                (0, Y.jsx)(O, {
                  eventModel: t,
                  route: g ? D.k_eCommunityPreviewSale : D.k_eCommunityView,
                  className: H(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`),
                  children: q.Localize(
                    g
                      ? `#EventDisplay_PreviewOnCommunity`
                      : `#EventDisplay_ViewOnCommunity`,
                  ),
                }),
              !!(M && w) &&
                (0, Y.jsx)(O, {
                  eventModel: t,
                  route: D.k_eStoreView,
                  className: H(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`),
                  children: q.Localize(`#EventDisplay_ViewOnStore`),
                }),
              u,
              k &&
                (0, Y.jsx)(`div`, {
                  className: `ZlbFAmu86SM-`,
                  role: `button`,
                  tabIndex: 0,
                  onClick: () => b(!1),
                  onKeyDown: X(() => b(!1)),
                  children: (0, Y.jsx)(Ce, {
                    toolTipContent: q.Localize(
                      `#EventDisplay_Admin_Close_ttip`,
                    ),
                    children: (0, Y.jsx)(pe, {}),
                  }),
                }),
              !y &&
                f &&
                (0, Y.jsx)(`div`, {
                  className: `ZlbFAmu86SM-`,
                  role: `button`,
                  tabIndex: 0,
                  onClick: () => b(!0),
                  onKeyDown: X(() => b(!0)),
                  children: (0, Y.jsx)(Ce, {
                    toolTipContent: q.Localize(
                      `#EventDisplay_Admin_Reopen_ttip`,
                    ),
                    children: (0, Y.jsx)(ye, { angle: 0 }),
                  }),
                }),
            ],
          }),
        ],
      }),
      (0, Y.jsx)(`div`, { className: ee, ref: S }),
    ],
  });
}
function X(e) {
  return (t) => {
    (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), e(t));
  };
}
function Me(e) {
  return !!(e?.support_user && e?.valve_admin);
}
var Z = e(r(), 1),
  Q = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            promotion_id: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            admin_jsondata: { n: 2, br: B.readString, bw: L.writeString },
            partner_jsondata: { n: 3, br: B.readString, bw: L.writeString },
            input_jsondata: { n: 4, br: B.readString, bw: L.writeString },
            partner_readonly_jsondata: {
              n: 10,
              br: B.readString,
              bw: L.writeString,
            },
            partner_writable_jsondata: {
              n: 11,
              br: B.readString,
              bw: L.writeString,
            },
            assets_readonly_jsondata: {
              n: 12,
              br: B.readString,
              bw: L.writeString,
            },
            assets_writable_jsondata: {
              n: 13,
              br: B.readString,
              bw: L.writeString,
            },
            rtime32_start_time: { n: 5, br: B.readUint32, bw: L.writeUint32 },
            rtime32_end_time: { n: 6, br: B.readUint32, bw: L.writeUint32 },
            partner_id: { n: 7, br: B.readUint32, bw: L.writeUint32 },
            input_access_key: { n: 8, br: B.readString, bw: L.writeString },
            last_update_time: { n: 9, br: B.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan`;
    }
  },
  Ne = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plan || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { plan: { n: 1, c: Q } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_CreatePlan_Request`;
    }
  },
  Pe = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            promotion_id: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            input_access_key: { n: 2, br: B.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_CreatePlan_Response`;
    }
  },
  $ = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plan || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            plan: { n: 1, c: Q },
            promotion_id: {
              n: 2,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_UpdatePlan_Request`;
    }
  },
  Fe = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Z.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_UpdatePlan_Response`;
    }
  },
  Ie = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            promotion_id: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlan_Request`;
    }
  },
  Le = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plan || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { plan: { n: 1, c: Q } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlan_Response`;
    }
  },
  Re = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Z.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAllActivePlan_Request`;
    }
  },
  ze = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plan || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { plan: { n: 1, c: Q, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAllActivePlan_Response`;
    }
  },
  Be = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.oldest_rtime || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            oldest_rtime: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            newest_rtime: { n: 2, br: B.readUint32, bw: L.writeUint32 },
            promotion_types: {
              n: 3,
              r: !0,
              q: !0,
              br: B.readString,
              bw: L.writeRepeatedString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlanCompletedInDateRange_Request`;
    }
  },
  Ve = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plans || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { plans: { n: 1, c: Q, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlanCompletedInDateRange_Response`;
    }
  },
  He = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.type || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            type: { n: 1, br: B.readEnum, bw: L.writeEnum },
            gid: { n: 2, br: B.readFixed64String, bw: L.writeFixed64String },
            promotion_planid: {
              n: 3,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromoAssociation`;
    }
  },
  Ue = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.requested || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { requested: { n: 1, c: He, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlanByAssociationID_Request`;
    }
  },
  We = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.matching || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            matching: { n: 1, c: He, r: !0, q: !0 },
            plans: { n: 2, c: Q, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlanByAssociationID_Response`;
    }
  },
  Ge = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rtime || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rtime: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            upto_rtime: { n: 2, br: B.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlansUpdatedSince_Request`;
    }
  },
  Ke = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plans || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            plans: { n: 1, c: Q, r: !0, q: !0 },
            deleted_plan_ids: {
              n: 2,
              r: !0,
              q: !0,
              br: B.readFixed64String,
              pbr: B.readPackedFixed64String,
              bw: L.writeRepeatedFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlansUpdatedSince_Response`;
    }
  },
  qe = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            promotion_id: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_DeletePlan_Request`;
    }
  },
  Je = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Z.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_DeletePlan_Response`;
    }
  },
  Ye = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.token || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { token: { n: 1, br: B.readString, bw: L.writeString } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_SearchPlan_Request`;
    }
  },
  Xe = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plan || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { plan: { n: 1, c: Q, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_SearchPlan_Response`;
    }
  },
  Ze = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appids || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appids: {
              n: 1,
              r: !0,
              q: !0,
              br: B.readUint32,
              pbr: B.readPackedUint32,
              bw: L.writeRepeatedUint32,
            },
            exclude_sales: { n: 2, br: B.readBool, bw: L.writeBool },
            exclude_direct_featuring: { n: 3, br: B.readBool, bw: L.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAllPlansForApps_Request`;
    }
  },
  Qe = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plans || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            plans: { n: 1, c: Q, r: !0, q: !0 },
            apps_included_in_sales: { n: 2, c: $e, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAllPlansForApps_Response`;
    }
  },
  $e = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appids || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appids: {
              n: 1,
              r: !0,
              q: !0,
              br: B.readUint32,
              pbr: B.readPackedUint32,
              bw: L.writeRepeatedUint32,
            },
            clan_event_gid: {
              n: 2,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAllPlansForApps_Response_CAppIncludedInSales`;
    }
  },
  et = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.input_access_key || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            input_access_key: { n: 1, br: B.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlanByInputAccessKey_Request`;
    }
  },
  tt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plan || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { plan: { n: 1, c: Q } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlanByInputAccessKey_Response`;
    }
  },
  nt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            promotion_id: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            value: { n: 2, br: B.readBool, bw: L.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_MarkLocalizationAssetComplete_Request`;
    }
  },
  rt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Z.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_MarkLocalizationAssetComplete_Response`;
    }
  },
  it = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            promotion_id: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            notification_type: { n: 2, br: B.readEnum, bw: L.writeEnum },
            only_explicit_email_addresses: {
              n: 3,
              br: B.readBool,
              bw: L.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_SendNotification_Request`;
    }
  },
  at = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Z.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_SendNotification_Response`;
    }
  },
  ot = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            promotion_id: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            notification_id: {
              n: 2,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetSentNotification_Request`;
    }
  },
  st = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.results || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { results: { n: 1, c: ct, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetSentNotification_Response`;
    }
  },
  ct = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.notification_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            notification_id: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            tracking_id: {
              n: 2,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            email_address: { n: 3, br: B.readString, bw: L.writeString },
            accountid: { n: 4, br: B.readUint32, bw: L.writeUint32 },
            status: { n: 5, br: B.readUint32, bw: L.writeUint32 },
            type: { n: 6, br: B.readEnum, bw: L.writeEnum },
            rt_send_time: { n: 7, br: B.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionNotificationResults`;
    }
  },
  lt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            promotion_id: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            notification_id: {
              n: 2,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_ResendNotification_Request`;
    }
  },
  ut = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Z.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_ResendNotification_Response`;
    }
  },
  dt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            promotion_id: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            add: { n: 2, br: B.readBool, bw: L.writeBool },
            email_address: { n: 3, br: B.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_SetPromotionEmailTarget_Request`;
    }
  },
  ft = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Z.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_SetPromotionEmailTarget_Response`;
    }
  },
  pt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            clan_event_gid: {
              n: 2,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            rtime_sale_start: { n: 3, br: B.readUint32, bw: L.writeUint32 },
            rtime_sale_end: { n: 4, br: B.readUint32, bw: L.writeUint32 },
            daily_deal_gid: {
              n: 5,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            promotion_gid: {
              n: 6,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            create_asset_request: { n: 7, br: B.readBool, bw: L.writeBool },
            partner_id: { n: 8, br: B.readUint32, bw: L.writeUint32 },
            advertising_appid: { n: 9, br: B.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_CreateSalePageForPromo_Request`;
    }
  },
  mt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            clan_event_gid: {
              n: 2,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            daily_deal_gid: {
              n: 3,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            promotion_gid: {
              n: 4,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            asset_request_gid: {
              n: 5,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            advertising_appid: { n: 6, br: B.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_CreateSalePageForPromo_Response`;
    }
  },
  ht = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.total_gross_sales_usdx100 || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            total_gross_sales_usdx100: {
              n: 1,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            total_gross_returns_usdx100: {
              n: 2,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            total_net_tax_usdx100: {
              n: 3,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            steam_gross_sales_usdx100: {
              n: 4,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            steam_gross_returns_usdx100: {
              n: 5,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            steam_net_tax_usdx100: {
              n: 6,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            in_game_gross_sales_usdx100: {
              n: 7,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            in_game_gross_returns_usdx100: {
              n: 8,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            in_game_net_tax_usdx100: {
              n: 9,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            total_net_sales_usdx100: {
              n: 10,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            steam_net_sales_usdx100: {
              n: 11,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            in_game_net_sales_usdx100: {
              n: 12,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            steam_gross_units_sold: {
              n: 13,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            steam_gross_units_returned: {
              n: 14,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
            gross_units_activated: {
              n: 15,
              br: B.readInt64String,
              bw: L.writeInt64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_SummarySaleResult`;
    }
  },
  gt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotionids || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            promotionids: {
              n: 1,
              r: !0,
              q: !0,
              br: B.readUint64String,
              pbr: B.readPackedUint64String,
              bw: L.writeRepeatedUint64String,
            },
            partnerid: { n: 2, br: B.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_GetPromotionPlanSalesDaily_Request`;
    }
  },
  _t = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sales || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            sales: { n: 1, c: bt, r: !0, q: !0 },
            partial_access: { n: 2, br: B.readBool, bw: L.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_GetPromotionPlanSalesDaily_Response`;
    }
  },
  vt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rtime_date || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rtime_date: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            date: { n: 2, br: B.readString, bw: L.writeString },
            summary_sales: { n: 3, c: ht },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_GetPromotionPlanSalesDaily_Response_DailyPromotionSales`;
    }
  },
  yt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            packageid: { n: 2, br: B.readUint32, bw: L.writeUint32 },
            secondary_product_id: { n: 3, br: B.readUint32, bw: L.writeUint32 },
            summary_sales: { n: 4, c: ht },
            daily_promo_sales: { n: 5, c: vt, r: !0, q: !0 },
            package_billing_type: { n: 6, br: B.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_GetPromotionPlanSalesDaily_Response_Product`;
    }
  },
  bt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotionid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [2, 4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            promotionid: {
              n: 1,
              br: B.readUint64String,
              bw: L.writeUint64String,
            },
            daily_promo_sales: { n: 2, c: vt, r: !0, q: !0 },
            summary_sales: { n: 3, c: ht },
            products: { n: 4, c: yt, r: !0, q: !0 },
            products_missing_user_rights: {
              n: 5,
              br: B.readUint32,
              bw: L.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_GetPromotionPlanSalesDaily_Response_PromotionSaleData`;
    }
  },
  xt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.request_list || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { request_list: { n: 1, c: St, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPromotionPlanForSalePages_Request`;
    }
  },
  St = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            gid_clan_event: {
              n: 2,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPromotionPlanForSalePages_Request_CSalePage`;
    }
  },
  Ct = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plans || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { plans: { n: 1, c: Q, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPromotionPlanForSalePages_Response`;
    }
  },
  wt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rtstart || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rtstart: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            rtend: { n: 2, br: B.readUint32, bw: L.writeUint32 },
            include_packages: { n: 3, br: B.readBool, bw: L.writeBool },
            filter_modified_sales_rank: {
              n: 4,
              d: !0,
              br: B.readBool,
              bw: L.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetUpcomingScheduledDiscounts_Request`;
    }
  },
  Tt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.package_details || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            package_details: { n: 1, c: Et, r: !0, q: !0 },
            app_details: { n: 2, c: Dt, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetUpcomingScheduledDiscounts_Response`;
    }
  },
  Et = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.package_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            package_id: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            discount_id: { n: 2, br: B.readUint32, bw: L.writeUint32 },
            discount_name: { n: 3, br: B.readString, bw: L.writeString },
            discount_percentage: { n: 4, br: B.readUint32, bw: L.writeUint32 },
            original_price_usd: { n: 5, br: B.readUint32, bw: L.writeUint32 },
            discount_price_usd: { n: 6, br: B.readUint32, bw: L.writeUint32 },
            rtime_discount_start: { n: 7, br: B.readUint32, bw: L.writeUint32 },
            rtime_discount_end: { n: 8, br: B.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetUpcomingScheduledDiscounts_Response_CUpcomingPackageDiscountInfo`;
    }
  },
  Dt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            cheapest_package_id: { n: 3, br: B.readUint32, bw: L.writeUint32 },
            cheapest_discount_id: { n: 4, br: B.readUint32, bw: L.writeUint32 },
            cheapest_discount_name: {
              n: 5,
              br: B.readString,
              bw: L.writeString,
            },
            package_original_price_usd: {
              n: 6,
              br: B.readUint32,
              bw: L.writeUint32,
            },
            discounted_price_usd: { n: 7, br: B.readUint32, bw: L.writeUint32 },
            discount_percentage: { n: 8, br: B.readUint32, bw: L.writeUint32 },
            rtime_discount_start: { n: 9, br: B.readUint32, bw: L.writeUint32 },
            rtime_discount_end: { n: 10, br: B.readUint32, bw: L.writeUint32 },
            num_discounted_packages: {
              n: 11,
              br: B.readUint32,
              bw: L.writeUint32,
            },
            modified_sales_rank: { n: 12, br: B.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetUpcomingScheduledDiscounts_Response_CUpcomingAppDiscountInfo`;
    }
  },
  Ot = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.account_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            account_id: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            include_published: { n: 2, br: B.readBool, bw: L.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetSalePageCandidatesForPromo_Request`;
    }
  },
  kt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clans || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { clans: { n: 1, c: jt, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetSalePageCandidatesForPromo_Response`;
    }
  },
  At = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            gid_clan_event: {
              n: 2,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            name: { n: 3, br: B.readString, bw: L.writeString },
            published: { n: 4, br: B.readBool, bw: L.writeBool },
            start_time: { n: 5, br: B.readUint32, bw: L.writeUint32 },
            end_time: { n: 6, br: B.readUint32, bw: L.writeUint32 },
            external_sale_event_type: {
              n: 7,
              br: B.readUint32,
              bw: L.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetSalePageCandidatesForPromo_Response_salepage`;
    }
  },
  jt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            clan_name: { n: 2, br: B.readString, bw: L.writeString },
            is_creator_home: { n: 3, br: B.readBool, bw: L.writeBool },
            sale_pages: { n: 4, c: At, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetSalePageCandidatesForPromo_Response_clan`;
    }
  },
  Mt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.partner_id || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { partner_id: { n: 1, br: B.readUint32, bw: L.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAdvertisingAppsForPartner_Request`;
    }
  },
  Nt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.advertising_apps || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { advertising_apps: { n: 1, c: Pt, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAdvertisingAppsForPartner_Response`;
    }
  },
  Pt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            app_name: { n: 2, br: B.readString, bw: L.writeString },
            itemid: { n: 3, br: B.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAdvertisingAppsForPartner_Response_advertising_app`;
    }
  },
  Ft = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.spotlight_due_date || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            spotlight_due_date: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            marketing_message_due_date: {
              n: 2,
              br: B.readUint32,
              bw: L.writeUint32,
            },
            discount_event_due_date: {
              n: 3,
              br: B.readUint32,
              bw: L.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionRequirements`;
    }
  },
  It = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [16], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            inviteid: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            appid: { n: 2, br: B.readUint32, bw: L.writeUint32 },
            invite_account: { n: 3, br: B.readUint32, bw: L.writeUint32 },
            rtinvitetime: { n: 4, br: B.readUint32, bw: L.writeUint32 },
            rtexpiretime: { n: 5, br: B.readUint32, bw: L.writeUint32 },
            type: { n: 6, br: B.readEnum, bw: L.writeEnum },
            accept_account: { n: 7, br: B.readUint32, bw: L.writeUint32 },
            rtaccepttime: { n: 8, br: B.readUint32, bw: L.writeUint32 },
            rtdatechosen: { n: 9, br: B.readUint32, bw: L.writeUint32 },
            discount_eventid: { n: 10, br: B.readUint32, bw: L.writeUint32 },
            packageid: { n: 11, br: B.readUint32, bw: L.writeUint32 },
            bundleid: { n: 12, br: B.readUint32, bw: L.writeUint32 },
            primary_partnerid: { n: 13, br: B.readUint32, bw: L.writeUint32 },
            deadlines: { n: 14, c: Ft },
            notify_partner: { n: 15, br: B.readBool, bw: L.writeBool },
            additional_email: {
              n: 16,
              r: !0,
              q: !0,
              br: B.readString,
              bw: L.writeRepeatedString,
            },
            promotion_id: { n: 17, br: B.readString, bw: L.writeString },
            cancelled: { n: 18, br: B.readBool, bw: L.writeBool },
            rtime32_cancel_time: { n: 19, br: B.readUint32, bw: L.writeUint32 },
            require_sale_page: { n: 20, br: B.readBool, bw: L.writeBool },
            require_sale_page_type: { n: 21, br: B.readEnum, bw: L.writeEnum },
            admin_notes: { n: 22, br: B.readString, bw: L.writeString },
            partner_notes: { n: 23, br: B.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvitation`;
    }
  },
  Lt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.invite || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            invite: { n: 1, c: It },
            queue_email_to_send: { n: 2, br: B.readBool, bw: L.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_SetInvite_Request`;
    }
  },
  Rt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            inviteid: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_SetInvite_Response`;
    }
  },
  zt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            inviteid: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            appid: { n: 2, br: B.readUint32, bw: L.writeUint32 },
            packageid: { n: 3, br: B.readUint32, bw: L.writeUint32 },
            bundleid: { n: 4, br: B.readUint32, bw: L.writeUint32 },
            partnerid: { n: 5, br: B.readUint32, bw: L.writeUint32 },
            promotion_id: { n: 6, br: B.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_GetInvite_Request`;
    }
  },
  Bt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.invites || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { invites: { n: 1, c: It, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_GetInvite_Response`;
    }
  },
  Vt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            inviteid: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            only_notify_additional_email: {
              n: 2,
              br: B.readBool,
              bw: L.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_ResendEmailInvite_Request`;
    }
  },
  Ht = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Z.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_ResendEmailInvite_Response`;
    }
  },
  Ut = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            inviteid: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_GetEmailTargets_Request`;
    }
  },
  Wt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            partnerid: { n: 2, br: B.readUint32, bw: L.writeUint32 },
            email_address: { n: 3, br: B.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInviteReceive`;
    }
  },
  Gt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.targets || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1, 2, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            targets: { n: 1, c: Wt, r: !0, q: !0 },
            additional_email_address: {
              n: 2,
              r: !0,
              q: !0,
              br: B.readString,
              bw: L.writeRepeatedString,
            },
            valve_account_ids: {
              n: 3,
              r: !0,
              q: !0,
              br: B.readUint32,
              pbr: B.readPackedUint32,
              bw: L.writeRepeatedUint32,
            },
            operation_email: { n: 4, br: B.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_GetEmailTargets_Response`;
    }
  },
  Kt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            inviteid: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
            rtdatechosen: { n: 2, br: B.readUint32, bw: L.writeUint32 },
            discount_days: { n: 3, br: B.readUint32, bw: L.writeUint32 },
            discount_info: { n: 4, br: B.readString, bw: L.writeString },
            skip_discount_event: { n: 5, br: B.readBool, bw: L.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_AcceptInvite_Request`;
    }
  },
  qt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gid: { n: 1, br: B.readFixed64String, bw: L.writeFixed64String },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_AcceptInvite_Response`;
    }
  },
  Jt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            inviteid: {
              n: 1,
              br: B.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_CancelInvite_Request`;
    }
  },
  Yt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Z.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_CancelInvite_Response`;
    }
  },
  Xt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.opt_in_name || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            opt_in_name: { n: 1, br: B.readString, bw: L.writeString },
            partner_id: { n: 2, br: B.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionStats_GetOptInDemoStats_Request`;
    }
  },
  Zt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.stats || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            stats: { n: 1, c: Qt, r: !0, q: !0 },
            appid_without_permissions: {
              n: 2,
              r: !0,
              q: !0,
              br: B.readUint32,
              pbr: B.readPackedUint32,
              bw: L.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionStats_GetOptInDemoStats_Response`;
    }
  },
  Qt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || N(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: B.readUint32, bw: L.writeUint32 },
            demo_appid: { n: 2, br: B.readUint32, bw: L.writeUint32 },
            rt_start_time: { n: 3, br: B.readUint32, bw: L.writeUint32 },
            rt_end_time: { n: 4, br: B.readUint32, bw: L.writeUint32 },
            demo_player_count: { n: 5, br: B.readUint32, bw: L.writeUint32 },
            wishlist_count: { n: 6, br: B.readUint32, bw: L.writeUint32 },
            player_wishlist_count: {
              n: 7,
              br: B.readUint32,
              bw: L.writeUint32,
            },
            rt_last_update_time: { n: 9, br: B.readUint32, bw: L.writeUint32 },
            fest_page_views: { n: 10, br: B.readUint32, bw: L.writeUint32 },
            fest_period_page_views: {
              n: 11,
              br: B.readUint32,
              bw: L.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= V(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return I(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return K(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      F(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionStats_GetOptInDemoStats_Response_PerAppStats`;
    }
  },
  $t;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`PromotionPlanning.CreatePlan#1`, W(Ne, t, n), Pe, {
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.CreatePlan = t;
  function n(e, t, n) {
    return e.SendMsg(`PromotionPlanning.UpdatePlan#1`, W($, t, n), Fe, {
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.UpdatePlan = n;
  function r(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.UpdatePlanPartnerInfo#1`,
      W($, t, n),
      Fe,
      { ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.UpdatePlanPartnerInfo = r;
  function i(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.UpdatePlanInputData#1`,
      W($, t, n),
      Fe,
      {
        ePrivilege: 2,
        eWebAPIKeyRequirement: 1,
        rgBrowserAPISites: [`partner`],
      },
    );
  }
  e.UpdatePlanInputData = i;
  function a(e, t, n) {
    return e.SendMsg(`PromotionPlanning.DeletePlan#1`, W(qe, t, n), Je, {
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.DeletePlan = a;
  function o(e, t, n) {
    return e.SendMsg(`PromotionPlanning.GetPlan#1`, W(Ie, t, n), Le, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.GetPlan = o;
  function s(e, t, n) {
    return e.SendMsg(`PromotionPlanning.GetAllActivePlan#1`, W(Re, t, n), ze, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.GetAllActivePlan = s;
  function c(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetPlanCompletedInDateRange#1`,
      W(Be, t, n),
      Ve,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetPlanCompletedInDateRange = c;
  function l(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetPlanByAssociationID#1`,
      W(Ue, t, n),
      We,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetPlanByAssociationID = l;
  function u(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetPlansUpdatedSince#1`,
      W(Ge, t, n),
      Ke,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetPlansUpdatedSince = u;
  function d(e, t, n) {
    return e.SendMsg(`PromotionPlanning.SearchPlan#1`, W(Ye, t, n), Xe, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.SearchPlan = d;
  function f(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetAllPlansForApps#1`,
      W(Ze, t, n),
      Qe,
      { bConstMethod: !0, ePrivilege: 4, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetAllPlansForApps = f;
  function p(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetPlanByInputAccessKey#1`,
      W(et, t, n),
      tt,
      { bConstMethod: !0, ePrivilege: 0, eWebAPIKeyRequirement: 1 },
    );
  }
  e.GetPlanByInputAccessKey = p;
  function m(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.MarkLocalizationAssetComplete#1`,
      W(nt, t, n),
      rt,
      { ePrivilege: 1 },
    );
  }
  e.MarkLocalizationAssetComplete = m;
  function h(e, t, n) {
    return e.SendMsg(`PromotionPlanning.SendNotification#1`, W(it, t, n), at, {
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.SendNotification = h;
  function g(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetSentNotification#1`,
      W(ot, t, n),
      st,
      { bConstMethod: !0, ePrivilege: 1 },
    );
  }
  e.GetSentNotification = g;
  function _(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.ResendNotification#1`,
      W(lt, t, n),
      ut,
      { ePrivilege: 1 },
    );
  }
  e.ResendNotification = _;
  function v(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.SetPromotionEmailTarget#1`,
      W(dt, t, n),
      ft,
      { ePrivilege: 1 },
    );
  }
  e.SetPromotionEmailTarget = v;
  function y(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetPromotionPlanSalesDaily#1`,
      W(gt, t, n),
      _t,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetPromotionPlanSalesDaily = y;
  function b(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetPromotionPlanForSalePages#1`,
      W(xt, t, n),
      Ct,
      {
        bConstMethod: !0,
        ePrivilege: 4,
        rgBrowserAPISites: [`partner`, `community`, `store`],
      },
    );
  }
  e.GetPromotionPlanForSalePages = b;
  function x(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.CreateSalePageForPromo#1`,
      W(pt, t, n),
      mt,
      { ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.CreateSalePageForPromo = x;
  function S(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetUpcomingScheduledDiscounts#1`,
      W(wt, t, n),
      Tt,
      { bConstMethod: !0, ePrivilege: 4 },
    );
  }
  e.GetUpcomingScheduledDiscounts = S;
  function C(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetSalePageCandidatesForPromo#1`,
      W(Ot, t, n),
      kt,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetSalePageCandidatesForPromo = C;
  function w(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetAdvertisingAppsForPartner#1`,
      W(Mt, t, n),
      Nt,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetAdvertisingAppsForPartner = w;
})(($t ||= {}));
var en;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`PromotionEventInvites.SetInvite#1`, W(Lt, t, n), Rt, {
      ePrivilege: 4,
    });
  }
  e.SetInvite = t;
  function n(e, t, n) {
    return e.SendMsg(`PromotionEventInvites.GetInvite#1`, W(zt, t, n), Bt, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.GetInvite = n;
  function r(e, t, n) {
    return e.SendMsg(`PromotionEventInvites.AcceptInvite#1`, W(Kt, t, n), qt, {
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.AcceptInvite = r;
  function i(e, t, n) {
    return e.SendMsg(`PromotionEventInvites.CancelInvite#1`, W(Jt, t, n), Yt, {
      ePrivilege: 4,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.CancelInvite = i;
  function a(e, t, n) {
    return e.SendMsg(
      `PromotionEventInvites.ResendEmailInvite#1`,
      W(Vt, t, n),
      Ht,
      { ePrivilege: 4, rgBrowserAPISites: [`partner`] },
    );
  }
  e.ResendEmailInvite = a;
  function o(e, t, n) {
    return e.SendMsg(
      `PromotionEventInvites.GetEmailTargets#1`,
      W(Ut, t, n),
      Gt,
      { ePrivilege: 4, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetEmailTargets = o;
})((en ||= {}));
var tn;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`PromotionStats.GetOptInDemoStats#1`, W(Xt, t, n), Zt, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.GetOptInDemoStats = t;
})((tn ||= {}));
function nn() {
  return Te(new ve(R.WEBAPI_BASE_URL)).GetServiceTransport();
}
function rn(e, t) {
  let [n] = (0, J.useState)(nn);
  return s({
    queryKey: [`usePromotionPlanBySalePage`, t],
    queryFn: async () => {
      let r = me.Init(xt),
        i = new St();
      (i.set_clan_account_id(e),
        i.set_gid_clan_event(t),
        r.Body().add_request_list(i));
      let a = await $t.GetPromotionPlanForSalePages(n, r);
      if (a.GetEResult() != 1)
        throw Error(`Error from PromotionPlanBySalePage: ${a.GetEResult()}`);
      return a
        .Body()
        .plans()
        .map((e) => e.promotion_id());
    },
    placeholderData: null,
  }).data;
}
var an = 0;
function on(e) {
  let {
      closeModal: t,
      eventModel: n,
      onDeleteSuccessAndCloseDialog: r,
      bNoConfirmationNeeded: i,
      partnerEventStore: a,
    } = e,
    [o, s] = (0, J.useState)(i ? `waiting` : `confirmation`),
    [c, l] = (0, J.useState)({}),
    [u, d] = (0, J.useState)(!1),
    f = (0, J.useRef)(void 0),
    p = (0, J.useMemo)(() => new AbortController(), []);
  J.useEffect(() => () => p.abort(), [p]);
  let { mutate: m } = Ae(),
    h = (0, J.useCallback)(() => {
      a.ResetModel();
      let e = f.current?.forumTopicGID;
      u && e && f.current
        ? m(
            {
              clanAccountID: f.current.clanAccountID,
              forumType: `Event`,
              forumTopicGID: e,
              signal: p.signal,
            },
            {
              onSuccess: () => s(`success`),
              onError: (e) => {
                (l(xe(e)), s(`failed_thread_delete`));
              },
            },
          )
        : s(`success`);
    }, [a, u, m, p]),
    g = (0, J.useCallback)((e) => {
      (l(xe(e)), s(`error`));
    }, []),
    _ = (0, J.useCallback)(() => {
      let e = n.clanSteamID,
        t = n.GID,
        r = n.AnnouncementGID;
      ((f.current = {
        clanAccountID: e.GetAccountID(),
        forumTopicGID: n.forumTopicGID,
      }),
        !n.bOldAnnouncement && t && t != `0` && t != `18446744073709551615`
          ? (s(`waiting`), a.DeleteClanEvent(e, t).then(h).catch(g))
          : n.bOldAnnouncement && r
            ? (s(`waiting`), a.DeleteOldAnnouncement(e, r).then(h).catch(g))
            : (a.ResetModel(), s(`success`)));
    }, [n, a, h, g]),
    v = (0, J.useRef)(!1);
  J.useEffect(() => {
    i && !v.current && ((v.current = !0), _());
  }, [i, _]);
  let y = t,
    b = ``,
    x = [];
  switch (o) {
    case `confirmation`:
      let e = n.GetNameWithFallback(ge(R.LANGUAGE)),
        i = n.BIsVisibleEvent()
          ? `#EventDisplay_AreYouSure_Visible`
          : `#EventDisplay_AreYouSure`;
      ((b = P(i, e ?? ``)),
        (y = _),
        n.BHasForumTopicGID() &&
          x.push(
            (0, Y.jsxs)(
              `div`,
              {
                className: le,
                children: [
                  (0, Y.jsx)(`input`, {
                    type: `checkbox`,
                    id: `del_cmt_post`,
                    name: `del_cmt_post`,
                    defaultChecked: u,
                    onChange: () => d(!u),
                  }),
                  (0, Y.jsx)(`label`, {
                    htmlFor: `del_cmt_post`,
                    children: P(`#EventDisplay_DeleteEvent_Comment`),
                  }),
                ],
              },
              `WantToDeleteCmtThread`,
            ),
          ));
      break;
    case `waiting`:
      ((b = P(`#EventDisplay_DeleteEvent_InProgress`)),
        x.push((0, Y.jsx)(k, {}, `throbber`)));
      break;
    case `error`:
      ((b = P(`#EventDisplay_DeleteEvent_Error`)),
        x.push(
          (0, Y.jsx)(
            `div`,
            { className: ue, children: c.strErrorMsg },
            `deleteerror_` + ++an,
          ),
        ));
      break;
    case `failed_thread_delete`:
      ((b = P(`#EventDisplay_DeleteEvent_ForumTopicError`)),
        x.push(
          (0, Y.jsx)(
            `div`,
            { className: ue, children: c.strErrorMsg },
            `deleteerror_` + ++an,
          ),
        ),
        r &&
          (y = () => {
            (r?.(), t?.());
          }));
      break;
    case `success`:
      ((b = P(`#EventDisplay_DeleteEvent_Success`)),
        r &&
          (y = () => {
            (r?.(), t?.());
          }));
  }
  return (0, Y.jsx)(_e, {
    strTitle: P(`#EventDisplay_DeleteEvent`),
    strDescription: b,
    onCancel: t,
    onOK: y,
    bAlertDialog: o != `confirmation`,
    bOKDisabled: o == `waiting`,
    bDestructiveWarning: o == `error`,
    children: x,
  });
}
function sn(e) {
  let { eventModel: t } = e,
    n = o(() => t.jsondata.sale_sections);
  return (0, J.useMemo)(
    () =>
      n?.some(
        (e) =>
          (e.section_type == `quiz` && e.quiz?.track_with_cozy_cottage_doors) ||
          e.section_type == `quest` ||
          e.section_type == `rewards`,
      ),
    [n],
  )
    ? (0, Y.jsx)(dn, { ...e })
    : null;
}
function cn(e, t) {
  if (e && e.section_type == `rewards`) {
    let n = e.rewards?.reward_items?.filter((e) => e.item_bucket == t);
    if (n && n.length > 0)
      return n.map((e) => ({
        appid: e.appid,
        item_type: e.community_item_type,
        amount: `1`,
      }));
  }
  return [];
}
var ln = `Answered as: `;
function un(e) {
  return typeof e == `string` ? e : ``;
}
function dn(e) {
  let { eventModel: n } = e,
    [r, i] = (0, J.useState)(!1),
    a = x(),
    o = c(),
    s = v();
  if (
    ((0, J.useEffect)(() => {
      _(o).then(() => i(!0));
    }, [o]),
    !r)
  )
    return null;
  let l = n.GetSaleSectionsByType(`quiz`),
    u = l.length > 0 ? l[0].quiz : void 0,
    d = u?.answer_categories ?? [],
    f = [],
    m = l.length > 0 ? l[0].unique_id : void 0,
    h =
      l.length == 1 &&
      (u?.quiz_type == `scenario` || u?.quiz_type == `branching`) &&
      d.length > 0;
  if (h)
    (f.push({ label: `State: Reset the Quiz`, data: -1 }),
      f.push(
        ...d.map((e) => ({
          label: ln + e.category_name,
          data: e.door_index ?? 0,
        })),
      ),
      f.push(
        ...d.map((e) => ({
          label: `Rewarded as: ` + e.category_name,
          data: e.door_index ?? 0,
        })),
      ));
  else
    for (let e = -1; e <= 7; ++e)
      f.push({ label: `Doors Opened ` + (e + 1), data: e });
  let g = n.GetSaleSectionsByType(`rewards`),
    w = g.length > 0 ? g[0] : void 0,
    ee = w?.rewards?.reward_items ?? [];
  return (0, Y.jsxs)(Y.Fragment, {
    children: [
      (0, Y.jsx)(`a`, {
        className: H(j, E),
        onClick: (e) => {
          we(
            (0, Y.jsx)(_e, {
              strTitle: P(`#Dialog_AreYouSure`),
              strDescription: `Reload page after you hit OK; will not grant virtual reward items a second itme`,
              onOK: () => s(fe.CLANACCOUNTID),
            }),
            be(e) ?? window,
          );
        },
        children: `Reset All Doors`,
      }),
      (0, Y.jsx)(G, {
        strDropDownClassName: H(M),
        rgOptions: f,
        selectedOption: a,
        label: `Minigame States:`,
        onChange: (e) => {
          let n = [];
          if (h)
            t(() => {
              if ((C(o, -1), p(o, m), e.data != -1)) {
                let t = d.find((t) => t.door_index == e.data),
                  r = t?.category_id;
                (t &&
                  r !== void 0 &&
                  (u?.questions ?? [])
                    .filter((e) => (e.answers?.length ?? 0) > 0)
                    .forEach((e, t) => {
                      let n = e.answers ?? [],
                        i = n.findIndex((e) => e.category_ids?.includes(r));
                      (i < 0 && (i = 0),
                        S(o, m, t, n[i].category_ids),
                        y(o, m, t, n[i]));
                    }),
                  un(e.label).startsWith(ln) ||
                    (b(o, 0, !0), b(o, e.data, !0), n.push(0), n.push(e.data)));
              }
            });
          else {
            for (let t = 0; t <= e.data; ++t) n.push(t);
            C(o, e.data);
          }
          let r = ee[0]?.appid;
          if (w && r !== void 0 && e.data > -1 && !un(e.label).startsWith(ln)) {
            let e = n.map((e) => cn(w, e)).filter(Boolean),
              t = [];
            (e.forEach((e) => t.push(...e)), T(o, r, t));
          }
        },
      }),
    ],
  });
}
function fn(e) {
  let {
      eventModel: t,
      partnerEventStore: n,
      addtionalAdminButtons: r,
      fnOnUpdateSaleDayIndex: i,
      bSupportsSticky: a = !1,
    } = e,
    [s, c] = J.useState(!1),
    l = o(() => pn(t)),
    [u, d] = J.useState(t ? t.GetDayIndexFromEventStart() : 0),
    [f, p, m] = o(() => [
      t.jsondata.bSaleEnabled,
      t.GID,
      t.clanSteamID.GetAccountID(),
    ]),
    { data: g } = te(m),
    _ = (e) => {
      n &&
        we(
          (0, Y.jsx)(on, {
            eventModel: t,
            onDeleteSuccessAndCloseDialog: () => c(!0),
            partnerEventStore: n,
          }),
          be(e) ?? window,
        );
    },
    v = h(),
    { creatorHome: y } = w(m);
  if (s)
    return (0, Y.jsx)(ce, { eventModel: t, route: D.k_eCommunityAdminPage });
  if (v) return (0, Y.jsx)(`span`, {});
  let b = [];
  if (l !== void 0)
    for (let e = 0; e <= l; ++e)
      b.push({ label: P(`#SalePage_Admin_SaleEventDay`, e + 1), data: e });
  let x = t.GetEventType() == 36;
  return (0, Y.jsx)(je, {
    eventModel: t,
    permissions: g,
    bIsCreatorHomeVisible: x && y?.GetLinkedEventGID() == t.GID,
    additionalButtons: r,
    onDeleteRequest: n && Se() == `community` ? _ : void 0,
    saleDayControl:
      l !== void 0 &&
      b.length > 0 &&
      (0, Y.jsx)(G, {
        strDropDownClassName: `ZsXFGEgobIY-`,
        rgOptions: b,
        selectedOption: Math.min(l, u),
        onChange: (e) => {
          (d(e.data), i?.(e.data));
        },
        bDisableMouseOverlay: !0,
        contextMenuPositionOptions: { bDisableMouseOverlay: !0 },
      }),
    promotionPlanLinks:
      !!(f && Me(g)) &&
      p !== void 0 &&
      (0, Y.jsx)(gn, { clanAccountID: m, gidClanEvent: p }),
    testControls: (0, Y.jsxs)(Y.Fragment, {
      children: [
        (0, Y.jsx)(sn, { eventModel: t }),
        (0, Y.jsx)(mn, { eventModel: t }),
      ],
    }),
    bSupportsSticky: a,
  });
}
function pn(e) {
  let t;
  if (e?.BHasSaleEnabled()) {
    e.GetSaleSectionCount() > 0 &&
      e.GetSaleSections().forEach((e) => {
        u(e.section_type) &&
          !f(e) &&
          e.capsules.forEach((e) => {
            e.visibility_index !== void 0 &&
              (t === void 0 || t < e.visibility_index) &&
              (t = e.visibility_index);
          });
      });
    let n = e.jsondata.sale_num_headers ?? 0;
    n > 1 && (t === void 0 || t < n) && (t = n);
  }
  return t;
}
function mn(e) {
  let { eventModel: t } = e,
    n = o(() => t.jsondata.sale_sections),
    r = (0, J.useMemo)(
      () => n?.find((e) => e.section_type == `badge_progress`),
      [n],
    );
  return r && (r.badge_progress?.levels?.length ?? 0) > 0 && Oe.is_support
    ? (0, Y.jsx)(hn, { section: r })
    : null;
}
function hn(e) {
  let { section: t } = e,
    n = g(t.badge_progress?.event_badgeid),
    r = o(() => t.badge_progress?.levels),
    i = Math.max(...(r ?? []).map((e) => e.level ?? 0));
  if (!n) return null;
  let a = [];
  for (let e = 0; e <= i; ++e) a.push({ label: `Level ` + e, data: e });
  return (0, Y.jsx)(G, {
    strDropDownClassName: H(M, A),
    rgOptions: a,
    selectedOption: n.level,
    onChange: (e) =>
      m({ badgeid: t.badge_progress?.event_badgeid, level: e.data }),
  });
}
function gn(e) {
  let { clanAccountID: t, gidClanEvent: n } = e,
    r = rn(t, n);
  return r
    ? (0, Y.jsx)(Y.Fragment, {
        children: r.map((e) =>
          (0, Y.jsx)(
            `a`,
            {
              href: `${R.PARTNER_BASE_URL}promotion/planning/edit/${e}`,
              target: R.IN_CLIENT ? `` : `_blank`,
              rel: `noreferrer`,
              className: H(j, E, A),
              children: P(`#EventDisplay_PromotionEditor`),
            },
            e,
          ),
        ),
      })
    : null;
}
export { fn as t };
