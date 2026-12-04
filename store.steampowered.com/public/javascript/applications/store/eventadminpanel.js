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
import { zt as l } from "./chunk~6b8ddcaac8.js";
import { l as u, m as d, s as f } from "./chunk~f57d770d64.js";
import {
  Ct as p,
  S as m,
  at as h,
  bt as g,
  et as _,
  ot as v,
  st as y,
  vt as b,
  x,
  xt as S,
  yt as C,
} from "./chunk~2185942436.js";
import {
  A as w,
  Bt as T,
  M as ee,
  N as te,
  O as ne,
  P as re,
  Pt as ie,
  dt as ae,
  gt as oe,
  x as E,
} from "./chunk~cf3721cc1c.js";
import { n as D, r as O, s as k } from "./chunk~673650a653.js";
import "./chunk~8681f5c764.js";
import { t as se } from "./chunk~eefd71512b.js";
import { N as A, i as j, u as M } from "./chunk~2f8c67b4de.js";
import { u as N } from "./chunk~7b4b9eb713.js";
import { c as ce, r as le } from "./chunk~95ecbf576c.js";
import {
  $b as ue,
  Bb as P,
  Ln as de,
  Nx as fe,
  PS as pe,
  Pc as me,
  Px as F,
  Rc as I,
  SS as L,
  Sx as R,
  Un as he,
  Wy as ge,
  Ya as _e,
  Yr as ve,
  Yu as ye,
  _S as z,
  bS as B,
  cb as V,
  eb as be,
  ed as xe,
  fx as Se,
  gS as H,
  hS as U,
  ir as W,
  ix as Ce,
  ml as we,
  sx as G,
  ul as Te,
  vS as K,
  wx as Ee,
  xS as q,
  xx as De,
  yS as J,
} from "./main.js";
async function Oe(e) {
  let {
      clanAccountID: t,
      forumType: n,
      forumGID: r,
      forumTopicGID: i,
      signal: a,
    } = e,
    o = G.COMMUNITY_BASE_URL + `forum/` + t + `/` + n + `/deletetopic/`;
  r != null && r != `` && (o += r + `/`);
  let s = new FormData();
  (s.append(`sessionid`, Se()), s.append(`gidforumtopic`, i));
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
function ke() {
  return i({ mutationFn: (e) => Oe(e) });
}
var Y = e(n(), 1),
  X = a();
function Ae(e) {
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
    p = Ce(),
    m = l(),
    [h, g, _, v] = o(() => [
      t.visibility_state,
      t.jsondata.bSaleEnabled,
      t.GID,
      t.clanSteamID.GetAccountID(),
    ]),
    [y, b] = Y.useState(f),
    { bVisible: x, ref: S } = we();
  if (!(n?.can_edit || n?.support_user) || p) return (0, X.jsx)(`span`, {});
  let C = ue(),
    T = C == `community`,
    ie = C == `store`,
    k = !!n.support_user,
    se = je(n),
    A = y && !x,
    M = t.GetEventType() == 36,
    N =
      (h == d.k_EEventStateVisible || h == d.k_EEventStateUnlisted) &&
      (!M || r),
    ce = h == d.k_EEventStateStaged;
  return (0, X.jsxs)(Te, {
    children: [
      (0, X.jsx)(`div`, { className: I(te, A && `FWx4hiffwLs-`) }),
      (0, X.jsxs)(`div`, {
        className: I({ [ne]: !0, [ae]: T, [oe]: A }),
        children: [
          (0, X.jsx)(`span`, {
            className: ee,
            children: P.Localize(`#EventDisplay_Admin_Title`),
          }),
          (0, X.jsxs)(`div`, {
            className: I(re, A && `FWx4hiffwLs-`),
            children: [
              i,
              i &&
                (0, X.jsx)(`span`, {
                  className: `CYRhg26l0dc-`,
                  children: ` `,
                }),
              (0, X.jsx)(O, {
                eventModel: t,
                route: D.k_eCommunityEdit,
                className: I(j, E),
                children: M
                  ? P.Localize(`#EventEditor_Edit_Page`)
                  : P.Localize(`#EventEditor_Edit`),
              }),
              a &&
                (0, X.jsx)(`span`, {
                  className: `yYL-OrX9PtQ- _09V7NXTmtlY-`,
                  role: `button`,
                  tabIndex: 0,
                  onClick: a,
                  onKeyDown: Z(a),
                  children: P.Localize(`#EventDisplay_DeleteEvent`),
                }),
              !N &&
                (0, X.jsx)(Y.Fragment, {
                  children: (0, X.jsx)(O, {
                    eventModel: t,
                    route: D.k_eCommunityPublish,
                    className: I(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`),
                    children: P.Localize(
                      ce
                        ? `#EventEditor_Publish_VisibleNow`
                        : `#Button_Publish`,
                    ),
                  }),
                }),
              (0, X.jsx)(O, {
                eventModel: t,
                route: D.k_eCommunityAdminPage,
                className: I(j, E),
                children: P.Localize(`#EventDisplay_Events`),
              }),
              s,
              !!(g && m && !M) &&
                (0, X.jsx)(O, {
                  eventModel: t,
                  route: D.k_eStoreSalePage,
                  className: I(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`),
                  children: P.Localize(`#EventDisplay_SalesPage`),
                }),
              !!(g && k && _) &&
                (0, X.jsx)(`a`, {
                  href:
                    G.STATS_BASE_URL +
                    `sales/details/?gid=` +
                    _ +
                    `&clanid=` +
                    v,
                  target: G.IN_CLIENT ? `` : `_blank`,
                  rel: `noreferrer`,
                  className: I(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`, `u6DPgTclyv4-`),
                  children: P.Localize(`#EventDisplay_StatsPage`),
                }),
              !!(g && k && _ && !M) &&
                (0, X.jsx)(`a`, {
                  href:
                    G.PARTNER_BASE_URL +
                    `promotion/invitationplanner/dashboard?saleclaneventgid=` +
                    _ +
                    `&saleclanaccountid=` +
                    v,
                  target: G.IN_CLIENT ? `` : `_blank`,
                  rel: `noreferrer`,
                  className: I(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`, `u6DPgTclyv4-`),
                  children: P.Localize(`#EventDisplay_InvitationPlannerPage`),
                }),
              c,
              !!(g && se && v == 41316928 && t.GetContentHubCategory()) &&
                (0, X.jsx)(`a`, {
                  href: `${G.PARTNER_BASE_URL}admin/store/contenthub/categories?edit=${t.GetContentHubCategory()}`,
                  target: G.IN_CLIENT ? `` : `_blank`,
                  rel: `noreferrer`,
                  className: I(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`, `u6DPgTclyv4-`),
                  children: P.Localize(`#EventDisplay_CategoryEditor`),
                }),
              !!(N && (ie || (m && !T))) &&
                (0, X.jsx)(O, {
                  eventModel: t,
                  route: g ? D.k_eCommunityPreviewSale : D.k_eCommunityView,
                  className: I(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`),
                  children: P.Localize(
                    g
                      ? `#EventDisplay_PreviewOnCommunity`
                      : `#EventDisplay_ViewOnCommunity`,
                  ),
                }),
              !!(N && T) &&
                (0, X.jsx)(O, {
                  eventModel: t,
                  route: D.k_eStoreView,
                  className: I(`yYL-OrX9PtQ-`, `_09V7NXTmtlY-`),
                  children: P.Localize(`#EventDisplay_ViewOnStore`),
                }),
              u,
              A &&
                (0, X.jsx)(`div`, {
                  className: `ZlbFAmu86SM-`,
                  role: `button`,
                  tabIndex: 0,
                  onClick: () => b(!1),
                  onKeyDown: Z(() => b(!1)),
                  children: (0, X.jsx)(ve, {
                    toolTipContent: P.Localize(
                      `#EventDisplay_Admin_Close_ttip`,
                    ),
                    children: (0, X.jsx)(me, {}),
                  }),
                }),
              !y &&
                f &&
                (0, X.jsx)(`div`, {
                  className: `ZlbFAmu86SM-`,
                  role: `button`,
                  tabIndex: 0,
                  onClick: () => b(!0),
                  onKeyDown: Z(() => b(!0)),
                  children: (0, X.jsx)(ve, {
                    toolTipContent: P.Localize(
                      `#EventDisplay_Admin_Reopen_ttip`,
                    ),
                    children: (0, X.jsx)(_e, { angle: 0 }),
                  }),
                }),
            ],
          }),
        ],
      }),
      (0, X.jsx)(`div`, { className: w, ref: S }),
    ],
  });
}
function Z(e) {
  return (t) => {
    (t.key === `Enter` || t.key === ` `) && (t.preventDefault(), e(t));
  };
}
function je(e) {
  return !!(e?.support_user && e?.valve_admin);
}
var Q = e(r(), 1),
  $ = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            admin_jsondata: { n: 2, br: K.readString, bw: L.writeString },
            partner_jsondata: { n: 3, br: K.readString, bw: L.writeString },
            input_jsondata: { n: 4, br: K.readString, bw: L.writeString },
            partner_readonly_jsondata: {
              n: 10,
              br: K.readString,
              bw: L.writeString,
            },
            partner_writable_jsondata: {
              n: 11,
              br: K.readString,
              bw: L.writeString,
            },
            assets_readonly_jsondata: {
              n: 12,
              br: K.readString,
              bw: L.writeString,
            },
            assets_writable_jsondata: {
              n: 13,
              br: K.readString,
              bw: L.writeString,
            },
            rtime32_start_time: { n: 5, br: K.readUint32, bw: L.writeUint32 },
            rtime32_end_time: { n: 6, br: K.readUint32, bw: L.writeUint32 },
            partner_id: { n: 7, br: K.readUint32, bw: L.writeUint32 },
            input_access_key: { n: 8, br: K.readString, bw: L.writeString },
            last_update_time: { n: 9, br: K.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan`;
    }
  },
  Me = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plan || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { plan: { n: 1, c: $ } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_CreatePlan_Request`;
    }
  },
  Ne = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            input_access_key: { n: 2, br: K.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_CreatePlan_Response`;
    }
  },
  Pe = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plan || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            plan: { n: 1, c: $ },
            promotion_id: {
              n: 2,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_UpdatePlan_Request`;
    }
  },
  Fe = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Q.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_UpdatePlan_Response`;
    }
  },
  Ie = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlan_Request`;
    }
  },
  Le = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plan || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { plan: { n: 1, c: $ } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlan_Response`;
    }
  },
  Re = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Q.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAllActivePlan_Request`;
    }
  },
  ze = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plan || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { plan: { n: 1, c: $, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAllActivePlan_Response`;
    }
  },
  Be = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.oldest_rtime || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            oldest_rtime: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            newest_rtime: { n: 2, br: K.readUint32, bw: L.writeUint32 },
            promotion_types: {
              n: 3,
              r: !0,
              q: !0,
              br: K.readString,
              bw: L.writeRepeatedString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlanCompletedInDateRange_Request`;
    }
  },
  Ve = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plans || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { plans: { n: 1, c: $, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlanCompletedInDateRange_Response`;
    }
  },
  He = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.type || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            type: { n: 1, br: K.readEnum, bw: L.writeEnum },
            gid: { n: 2, br: K.readFixed64String, bw: L.writeFixed64String },
            promotion_planid: {
              n: 3,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromoAssociation`;
    }
  },
  Ue = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.requested || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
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
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlanByAssociationID_Request`;
    }
  },
  We = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.matching || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            matching: { n: 1, c: He, r: !0, q: !0 },
            plans: { n: 2, c: $, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlanByAssociationID_Response`;
    }
  },
  Ge = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rtime || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rtime: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            upto_rtime: { n: 2, br: K.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlansUpdatedSince_Request`;
    }
  },
  Ke = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plans || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            plans: { n: 1, c: $, r: !0, q: !0 },
            deleted_plan_ids: {
              n: 2,
              r: !0,
              q: !0,
              br: K.readFixed64String,
              pbr: K.readPackedFixed64String,
              bw: L.writeRepeatedFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlansUpdatedSince_Response`;
    }
  },
  qe = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_DeletePlan_Request`;
    }
  },
  Je = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Q.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_DeletePlan_Response`;
    }
  },
  Ye = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.token || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { token: { n: 1, br: K.readString, bw: L.writeString } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_SearchPlan_Request`;
    }
  },
  Xe = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plan || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { plan: { n: 1, c: $, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_SearchPlan_Response`;
    }
  },
  Ze = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appids || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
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
              br: K.readUint32,
              pbr: K.readPackedUint32,
              bw: L.writeRepeatedUint32,
            },
            exclude_sales: { n: 2, br: K.readBool, bw: L.writeBool },
            exclude_direct_featuring: { n: 3, br: K.readBool, bw: L.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAllPlansForApps_Request`;
    }
  },
  Qe = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plans || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1, 2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            plans: { n: 1, c: $, r: !0, q: !0 },
            apps_included_in_sales: { n: 2, c: $e, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAllPlansForApps_Response`;
    }
  },
  $e = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appids || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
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
              br: K.readUint32,
              pbr: K.readPackedUint32,
              bw: L.writeRepeatedUint32,
            },
            clan_event_gid: {
              n: 2,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAllPlansForApps_Response_CAppIncludedInSales`;
    }
  },
  et = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.input_access_key || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            input_access_key: { n: 1, br: K.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlanByInputAccessKey_Request`;
    }
  },
  tt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plan || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= { proto: e, fields: { plan: { n: 1, c: $ } } }), e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPlanByInputAccessKey_Response`;
    }
  },
  nt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            value: { n: 2, br: K.readBool, bw: L.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_MarkLocalizationAssetComplete_Request`;
    }
  },
  rt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Q.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_MarkLocalizationAssetComplete_Response`;
    }
  },
  it = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            notification_type: { n: 2, br: K.readEnum, bw: L.writeEnum },
            only_explicit_email_addresses: {
              n: 3,
              br: K.readBool,
              bw: L.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_SendNotification_Request`;
    }
  },
  at = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Q.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_SendNotification_Response`;
    }
  },
  ot = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            notification_id: {
              n: 2,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetSentNotification_Request`;
    }
  },
  st = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.results || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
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
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetSentNotification_Response`;
    }
  },
  ct = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.notification_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            tracking_id: {
              n: 2,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            email_address: { n: 3, br: K.readString, bw: L.writeString },
            accountid: { n: 4, br: K.readUint32, bw: L.writeUint32 },
            status: { n: 5, br: K.readUint32, bw: L.writeUint32 },
            type: { n: 6, br: K.readEnum, bw: L.writeEnum },
            rt_send_time: { n: 7, br: K.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionNotificationResults`;
    }
  },
  lt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            notification_id: {
              n: 2,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_ResendNotification_Request`;
    }
  },
  ut = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Q.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_ResendNotification_Response`;
    }
  },
  dt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotion_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            add: { n: 2, br: K.readBool, bw: L.writeBool },
            email_address: { n: 3, br: K.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_SetPromotionEmailTarget_Request`;
    }
  },
  ft = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Q.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_SetPromotionEmailTarget_Response`;
    }
  },
  pt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            clan_event_gid: {
              n: 2,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            rtime_sale_start: { n: 3, br: K.readUint32, bw: L.writeUint32 },
            rtime_sale_end: { n: 4, br: K.readUint32, bw: L.writeUint32 },
            daily_deal_gid: {
              n: 5,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            promotion_gid: {
              n: 6,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            create_asset_request: { n: 7, br: K.readBool, bw: L.writeBool },
            partner_id: { n: 8, br: K.readUint32, bw: L.writeUint32 },
            advertising_appid: { n: 9, br: K.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_CreateSalePageForPromo_Request`;
    }
  },
  mt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            clan_event_gid: {
              n: 2,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            daily_deal_gid: {
              n: 3,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            promotion_gid: {
              n: 4,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            asset_request_gid: {
              n: 5,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            advertising_appid: { n: 6, br: K.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_CreateSalePageForPromo_Response`;
    }
  },
  ht = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.total_gross_sales_usdx100 || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            total_gross_returns_usdx100: {
              n: 2,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            total_net_tax_usdx100: {
              n: 3,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            steam_gross_sales_usdx100: {
              n: 4,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            steam_gross_returns_usdx100: {
              n: 5,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            steam_net_tax_usdx100: {
              n: 6,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            in_game_gross_sales_usdx100: {
              n: 7,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            in_game_gross_returns_usdx100: {
              n: 8,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            in_game_net_tax_usdx100: {
              n: 9,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            total_net_sales_usdx100: {
              n: 10,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            steam_net_sales_usdx100: {
              n: 11,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            in_game_net_sales_usdx100: {
              n: 12,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            steam_gross_units_sold: {
              n: 13,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            steam_gross_units_returned: {
              n: 14,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
            gross_units_activated: {
              n: 15,
              br: K.readInt64String,
              bw: L.writeInt64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_SummarySaleResult`;
    }
  },
  gt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotionids || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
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
              br: K.readUint64String,
              pbr: K.readPackedUint64String,
              bw: L.writeRepeatedUint64String,
            },
            partnerid: { n: 2, br: K.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_GetPromotionPlanSalesDaily_Request`;
    }
  },
  _t = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.sales || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            sales: { n: 1, c: bt, r: !0, q: !0 },
            partial_access: { n: 2, br: K.readBool, bw: L.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_GetPromotionPlanSalesDaily_Response`;
    }
  },
  vt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rtime_date || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rtime_date: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            date: { n: 2, br: K.readString, bw: L.writeString },
            summary_sales: { n: 3, c: ht },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_GetPromotionPlanSalesDaily_Response_DailyPromotionSales`;
    }
  },
  yt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            packageid: { n: 2, br: K.readUint32, bw: L.writeUint32 },
            secondary_product_id: { n: 3, br: K.readUint32, bw: L.writeUint32 },
            summary_sales: { n: 4, c: ht },
            daily_promo_sales: { n: 5, c: vt, r: !0, q: !0 },
            package_billing_type: { n: 6, br: K.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_GetPromotionPlanSalesDaily_Response_Product`;
    }
  },
  bt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.promotionid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [2, 4], null));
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
              br: K.readUint64String,
              bw: L.writeUint64String,
            },
            daily_promo_sales: { n: 2, c: vt, r: !0, q: !0 },
            summary_sales: { n: 3, c: ht },
            products: { n: 4, c: yt, r: !0, q: !0 },
            products_missing_user_rights: {
              n: 5,
              br: K.readUint32,
              bw: L.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlan_GetPromotionPlanSalesDaily_Response_PromotionSaleData`;
    }
  },
  xt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.request_list || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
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
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPromotionPlanForSalePages_Request`;
    }
  },
  St = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            gid_clan_event: {
              n: 2,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPromotionPlanForSalePages_Request_CSalePage`;
    }
  },
  Ct = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.plans || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { plans: { n: 1, c: $, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetPromotionPlanForSalePages_Response`;
    }
  },
  wt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rtstart || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rtstart: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            rtend: { n: 2, br: K.readUint32, bw: L.writeUint32 },
            include_packages: { n: 3, br: K.readBool, bw: L.writeBool },
            filter_modified_sales_rank: {
              n: 4,
              d: !0,
              br: K.readBool,
              bw: L.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetUpcomingScheduledDiscounts_Request`;
    }
  },
  Tt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.package_details || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1, 2], null));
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
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetUpcomingScheduledDiscounts_Response`;
    }
  },
  Et = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.package_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            package_id: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            discount_id: { n: 2, br: K.readUint32, bw: L.writeUint32 },
            discount_name: { n: 3, br: K.readString, bw: L.writeString },
            discount_percentage: { n: 4, br: K.readUint32, bw: L.writeUint32 },
            original_price_usd: { n: 5, br: K.readUint32, bw: L.writeUint32 },
            discount_price_usd: { n: 6, br: K.readUint32, bw: L.writeUint32 },
            rtime_discount_start: { n: 7, br: K.readUint32, bw: L.writeUint32 },
            rtime_discount_end: { n: 8, br: K.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetUpcomingScheduledDiscounts_Response_CUpcomingPackageDiscountInfo`;
    }
  },
  Dt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            cheapest_package_id: { n: 3, br: K.readUint32, bw: L.writeUint32 },
            cheapest_discount_id: { n: 4, br: K.readUint32, bw: L.writeUint32 },
            cheapest_discount_name: {
              n: 5,
              br: K.readString,
              bw: L.writeString,
            },
            package_original_price_usd: {
              n: 6,
              br: K.readUint32,
              bw: L.writeUint32,
            },
            discounted_price_usd: { n: 7, br: K.readUint32, bw: L.writeUint32 },
            discount_percentage: { n: 8, br: K.readUint32, bw: L.writeUint32 },
            rtime_discount_start: { n: 9, br: K.readUint32, bw: L.writeUint32 },
            rtime_discount_end: { n: 10, br: K.readUint32, bw: L.writeUint32 },
            num_discounted_packages: {
              n: 11,
              br: K.readUint32,
              bw: L.writeUint32,
            },
            modified_sales_rank: { n: 12, br: K.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetUpcomingScheduledDiscounts_Response_CUpcomingAppDiscountInfo`;
    }
  },
  Ot = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.account_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            account_id: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            include_published: { n: 2, br: K.readBool, bw: L.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetSalePageCandidatesForPromo_Request`;
    }
  },
  kt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clans || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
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
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetSalePageCandidatesForPromo_Response`;
    }
  },
  At = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            gid_clan_event: {
              n: 2,
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            name: { n: 3, br: K.readString, bw: L.writeString },
            published: { n: 4, br: K.readBool, bw: L.writeBool },
            start_time: { n: 5, br: K.readUint32, bw: L.writeUint32 },
            end_time: { n: 6, br: K.readUint32, bw: L.writeUint32 },
            external_sale_event_type: {
              n: 7,
              br: K.readUint32,
              bw: L.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetSalePageCandidatesForPromo_Response_salepage`;
    }
  },
  jt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.clan_account_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [4], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            clan_account_id: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            clan_name: { n: 2, br: K.readString, bw: L.writeString },
            is_creator_home: { n: 3, br: K.readBool, bw: L.writeBool },
            sale_pages: { n: 4, c: At, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetSalePageCandidatesForPromo_Response_clan`;
    }
  },
  Mt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.partner_id || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { partner_id: { n: 1, br: K.readUint32, bw: L.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAdvertisingAppsForPartner_Request`;
    }
  },
  Nt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.advertising_apps || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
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
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAdvertisingAppsForPartner_Response`;
    }
  },
  Pt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            app_name: { n: 2, br: K.readString, bw: L.writeString },
            itemid: { n: 3, br: K.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionPlanning_GetAdvertisingAppsForPartner_Response_advertising_app`;
    }
  },
  Ft = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.spotlight_due_date || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            spotlight_due_date: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            marketing_message_due_date: {
              n: 2,
              br: K.readUint32,
              bw: L.writeUint32,
            },
            discount_event_due_date: {
              n: 3,
              br: K.readUint32,
              bw: L.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionRequirements`;
    }
  },
  It = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [16], null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            appid: { n: 2, br: K.readUint32, bw: L.writeUint32 },
            invite_account: { n: 3, br: K.readUint32, bw: L.writeUint32 },
            rtinvitetime: { n: 4, br: K.readUint32, bw: L.writeUint32 },
            rtexpiretime: { n: 5, br: K.readUint32, bw: L.writeUint32 },
            type: { n: 6, br: K.readEnum, bw: L.writeEnum },
            accept_account: { n: 7, br: K.readUint32, bw: L.writeUint32 },
            rtaccepttime: { n: 8, br: K.readUint32, bw: L.writeUint32 },
            rtdatechosen: { n: 9, br: K.readUint32, bw: L.writeUint32 },
            discount_eventid: { n: 10, br: K.readUint32, bw: L.writeUint32 },
            packageid: { n: 11, br: K.readUint32, bw: L.writeUint32 },
            bundleid: { n: 12, br: K.readUint32, bw: L.writeUint32 },
            primary_partnerid: { n: 13, br: K.readUint32, bw: L.writeUint32 },
            deadlines: { n: 14, c: Ft },
            notify_partner: { n: 15, br: K.readBool, bw: L.writeBool },
            additional_email: {
              n: 16,
              r: !0,
              q: !0,
              br: K.readString,
              bw: L.writeRepeatedString,
            },
            promotion_id: { n: 17, br: K.readString, bw: L.writeString },
            cancelled: { n: 18, br: K.readBool, bw: L.writeBool },
            rtime32_cancel_time: { n: 19, br: K.readUint32, bw: L.writeUint32 },
            require_sale_page: { n: 20, br: K.readBool, bw: L.writeBool },
            require_sale_page_type: { n: 21, br: K.readEnum, bw: L.writeEnum },
            admin_notes: { n: 22, br: K.readString, bw: L.writeString },
            partner_notes: { n: 23, br: K.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvitation`;
    }
  },
  Lt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.invite || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            invite: { n: 1, c: It },
            queue_email_to_send: { n: 2, br: K.readBool, bw: L.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_SetInvite_Request`;
    }
  },
  Rt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_SetInvite_Response`;
    }
  },
  zt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            appid: { n: 2, br: K.readUint32, bw: L.writeUint32 },
            packageid: { n: 3, br: K.readUint32, bw: L.writeUint32 },
            bundleid: { n: 4, br: K.readUint32, bw: L.writeUint32 },
            partnerid: { n: 5, br: K.readUint32, bw: L.writeUint32 },
            promotion_id: { n: 6, br: K.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_GetInvite_Request`;
    }
  },
  Bt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.invites || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1], null));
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
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_GetInvite_Response`;
    }
  },
  Vt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            only_notify_additional_email: {
              n: 2,
              br: K.readBool,
              bw: L.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_ResendEmailInvite_Request`;
    }
  },
  Ht = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Q.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_ResendEmailInvite_Response`;
    }
  },
  Ut = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_GetEmailTargets_Request`;
    }
  },
  Wt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountid: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            partnerid: { n: 2, br: K.readUint32, bw: L.writeUint32 },
            email_address: { n: 3, br: K.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInviteReceive`;
    }
  },
  Gt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.targets || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1, 2, 3], null));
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
              br: K.readString,
              bw: L.writeRepeatedString,
            },
            valve_account_ids: {
              n: 3,
              r: !0,
              q: !0,
              br: K.readUint32,
              pbr: K.readPackedUint32,
              bw: L.writeRepeatedUint32,
            },
            operation_email: { n: 4, br: K.readString, bw: L.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_GetEmailTargets_Response`;
    }
  },
  Kt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
            rtdatechosen: { n: 2, br: K.readUint32, bw: L.writeUint32 },
            discount_days: { n: 3, br: K.readUint32, bw: L.writeUint32 },
            discount_info: { n: 4, br: K.readString, bw: L.writeString },
            skip_discount_event: { n: 5, br: K.readBool, bw: L.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_AcceptInvite_Request`;
    }
  },
  qt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gid: { n: 1, br: K.readFixed64String, bw: L.writeFixed64String },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_AcceptInvite_Response`;
    }
  },
  Jt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.inviteid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: K.readFixed64String,
              bw: L.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_CancelInvite_Request`;
    }
  },
  Yt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Q.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionEventInvites_CancelInvite_Response`;
    }
  },
  Xt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.opt_in_name || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            opt_in_name: { n: 1, br: K.readString, bw: L.writeString },
            partner_id: { n: 2, br: K.readUint32, bw: L.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionStats_GetOptInDemoStats_Request`;
    }
  },
  Zt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.stats || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, [1, 2], null));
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
              br: K.readUint32,
              pbr: K.readPackedUint32,
              bw: L.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionStats_GetOptInDemoStats_Response`;
    }
  },
  Qt = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || U(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: K.readUint32, bw: L.writeUint32 },
            demo_appid: { n: 2, br: K.readUint32, bw: L.writeUint32 },
            rt_start_time: { n: 3, br: K.readUint32, bw: L.writeUint32 },
            rt_end_time: { n: 4, br: K.readUint32, bw: L.writeUint32 },
            demo_player_count: { n: 5, br: K.readUint32, bw: L.writeUint32 },
            wishlist_count: { n: 6, br: K.readUint32, bw: L.writeUint32 },
            player_wishlist_count: {
              n: 7,
              br: K.readUint32,
              bw: L.writeUint32,
            },
            rt_last_update_time: { n: 9, br: K.readUint32, bw: L.writeUint32 },
            fest_page_views: { n: 10, br: K.readUint32, bw: L.writeUint32 },
            fest_period_page_views: {
              n: 11,
              br: K.readUint32,
              bw: L.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= J(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return q(e.M(), t, n);
    }
    static fromObject(t) {
      return z(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return H(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      B(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPromotionStats_GetOptInDemoStats_Response_PerAppStats`;
    }
  },
  $t;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`PromotionPlanning.CreatePlan#1`, F(Me, t, n), Ne, {
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.CreatePlan = t;
  function n(e, t, n) {
    return e.SendMsg(`PromotionPlanning.UpdatePlan#1`, F(Pe, t, n), Fe, {
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.UpdatePlan = n;
  function r(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.UpdatePlanPartnerInfo#1`,
      F(Pe, t, n),
      Fe,
      { ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.UpdatePlanPartnerInfo = r;
  function i(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.UpdatePlanInputData#1`,
      F(Pe, t, n),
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
    return e.SendMsg(`PromotionPlanning.DeletePlan#1`, F(qe, t, n), Je, {
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.DeletePlan = a;
  function o(e, t, n) {
    return e.SendMsg(`PromotionPlanning.GetPlan#1`, F(Ie, t, n), Le, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.GetPlan = o;
  function s(e, t, n) {
    return e.SendMsg(`PromotionPlanning.GetAllActivePlan#1`, F(Re, t, n), ze, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.GetAllActivePlan = s;
  function c(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetPlanCompletedInDateRange#1`,
      F(Be, t, n),
      Ve,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetPlanCompletedInDateRange = c;
  function l(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetPlanByAssociationID#1`,
      F(Ue, t, n),
      We,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetPlanByAssociationID = l;
  function u(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetPlansUpdatedSince#1`,
      F(Ge, t, n),
      Ke,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetPlansUpdatedSince = u;
  function d(e, t, n) {
    return e.SendMsg(`PromotionPlanning.SearchPlan#1`, F(Ye, t, n), Xe, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.SearchPlan = d;
  function f(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetAllPlansForApps#1`,
      F(Ze, t, n),
      Qe,
      { bConstMethod: !0, ePrivilege: 4, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetAllPlansForApps = f;
  function p(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetPlanByInputAccessKey#1`,
      F(et, t, n),
      tt,
      { bConstMethod: !0, ePrivilege: 0, eWebAPIKeyRequirement: 1 },
    );
  }
  e.GetPlanByInputAccessKey = p;
  function m(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.MarkLocalizationAssetComplete#1`,
      F(nt, t, n),
      rt,
      { ePrivilege: 1 },
    );
  }
  e.MarkLocalizationAssetComplete = m;
  function h(e, t, n) {
    return e.SendMsg(`PromotionPlanning.SendNotification#1`, F(it, t, n), at, {
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
    });
  }
  e.SendNotification = h;
  function g(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetSentNotification#1`,
      F(ot, t, n),
      st,
      { bConstMethod: !0, ePrivilege: 1 },
    );
  }
  e.GetSentNotification = g;
  function _(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.ResendNotification#1`,
      F(lt, t, n),
      ut,
      { ePrivilege: 1 },
    );
  }
  e.ResendNotification = _;
  function v(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.SetPromotionEmailTarget#1`,
      F(dt, t, n),
      ft,
      { ePrivilege: 1 },
    );
  }
  e.SetPromotionEmailTarget = v;
  function y(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetPromotionPlanSalesDaily#1`,
      F(gt, t, n),
      _t,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetPromotionPlanSalesDaily = y;
  function b(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetPromotionPlanForSalePages#1`,
      F(xt, t, n),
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
      F(pt, t, n),
      mt,
      { ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.CreateSalePageForPromo = x;
  function S(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetUpcomingScheduledDiscounts#1`,
      F(wt, t, n),
      Tt,
      { bConstMethod: !0, ePrivilege: 4 },
    );
  }
  e.GetUpcomingScheduledDiscounts = S;
  function C(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetSalePageCandidatesForPromo#1`,
      F(Ot, t, n),
      kt,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetSalePageCandidatesForPromo = C;
  function w(e, t, n) {
    return e.SendMsg(
      `PromotionPlanning.GetAdvertisingAppsForPartner#1`,
      F(Mt, t, n),
      Nt,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetAdvertisingAppsForPartner = w;
})(($t ||= {}));
var en;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`PromotionEventInvites.SetInvite#1`, F(Lt, t, n), Rt, {
      ePrivilege: 4,
    });
  }
  e.SetInvite = t;
  function n(e, t, n) {
    return e.SendMsg(`PromotionEventInvites.GetInvite#1`, F(zt, t, n), Bt, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.GetInvite = n;
  function r(e, t, n) {
    return e.SendMsg(`PromotionEventInvites.AcceptInvite#1`, F(Kt, t, n), qt, {
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.AcceptInvite = r;
  function i(e, t, n) {
    return e.SendMsg(`PromotionEventInvites.CancelInvite#1`, F(Jt, t, n), Yt, {
      ePrivilege: 4,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.CancelInvite = i;
  function a(e, t, n) {
    return e.SendMsg(
      `PromotionEventInvites.ResendEmailInvite#1`,
      F(Vt, t, n),
      Ht,
      { ePrivilege: 4, rgBrowserAPISites: [`partner`] },
    );
  }
  e.ResendEmailInvite = a;
  function o(e, t, n) {
    return e.SendMsg(
      `PromotionEventInvites.GetEmailTargets#1`,
      F(Ut, t, n),
      Gt,
      { ePrivilege: 4, rgBrowserAPISites: [`partner`] },
    );
  }
  e.GetEmailTargets = o;
})((en ||= {}));
var tn;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`PromotionStats.GetOptInDemoStats#1`, F(Xt, t, n), Zt, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`partner`],
    });
  }
  e.GetOptInDemoStats = t;
})((tn ||= {}));
function nn() {
  return be(new ge(R.WEBAPI_BASE_URL)).GetServiceTransport();
}
function rn(e, t) {
  let [n] = (0, Y.useState)(nn);
  return s({
    queryKey: [`usePromotionPlanBySalePage`, t],
    queryFn: async () => {
      let r = fe.Init(xt),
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
    [o, s] = (0, Y.useState)(i ? `waiting` : `confirmation`),
    [c, l] = (0, Y.useState)({}),
    [u, d] = (0, Y.useState)(!1),
    f = (0, Y.useRef)(void 0),
    p = (0, Y.useMemo)(() => new AbortController(), []);
  Y.useEffect(() => () => p.abort(), [p]);
  let { mutate: m } = ke(),
    h = (0, Y.useCallback)(() => {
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
    g = (0, Y.useCallback)((e) => {
      (l(xe(e)), s(`error`));
    }, []),
    _ = (0, Y.useCallback)(() => {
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
    v = (0, Y.useRef)(!1);
  Y.useEffect(() => {
    i && !v.current && ((v.current = !0), _());
  }, [i, _]);
  let y = t,
    b = ``,
    x = [];
  switch (o) {
    case `confirmation`:
      let e = n.GetNameWithFallback(pe(R.LANGUAGE)),
        i = n.BIsVisibleEvent()
          ? `#EventDisplay_AreYouSure_Visible`
          : `#EventDisplay_AreYouSure`;
      ((b = V(i, e ?? ``)),
        (y = _),
        n.BHasForumTopicGID() &&
          x.push(
            (0, X.jsxs)(
              `div`,
              {
                className: ce,
                children: [
                  (0, X.jsx)(`input`, {
                    type: `checkbox`,
                    id: `del_cmt_post`,
                    name: `del_cmt_post`,
                    defaultChecked: u,
                    onChange: () => d(!u),
                  }),
                  (0, X.jsx)(`label`, {
                    htmlFor: `del_cmt_post`,
                    children: V(`#EventDisplay_DeleteEvent_Comment`),
                  }),
                ],
              },
              `WantToDeleteCmtThread`,
            ),
          ));
      break;
    case `waiting`:
      ((b = V(`#EventDisplay_DeleteEvent_InProgress`)),
        x.push((0, X.jsx)(se, {}, `throbber`)));
      break;
    case `error`:
      ((b = V(`#EventDisplay_DeleteEvent_Error`)),
        x.push(
          (0, X.jsx)(
            `div`,
            { className: le, children: c.strErrorMsg },
            `deleteerror_` + ++an,
          ),
        ));
      break;
    case `failed_thread_delete`:
      ((b = V(`#EventDisplay_DeleteEvent_ForumTopicError`)),
        x.push(
          (0, X.jsx)(
            `div`,
            { className: le, children: c.strErrorMsg },
            `deleteerror_` + ++an,
          ),
        ),
        r &&
          (y = () => {
            (r?.(), t?.());
          }));
      break;
    case `success`:
      ((b = V(`#EventDisplay_DeleteEvent_Success`)),
        r &&
          (y = () => {
            (r?.(), t?.());
          }));
  }
  return (0, X.jsx)(de, {
    strTitle: V(`#EventDisplay_DeleteEvent`),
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
  return (0, Y.useMemo)(
    () =>
      n?.some(
        (e) =>
          (e.section_type == `quiz` && e.quiz?.track_with_cozy_cottage_doors) ||
          e.section_type == `quest` ||
          e.section_type == `rewards`,
      ),
    [n],
  )
    ? (0, X.jsx)(dn, { ...e })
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
    [r, i] = (0, Y.useState)(!1),
    a = p(),
    o = c(),
    s = S();
  if (
    ((0, Y.useEffect)(() => {
      b(o).then(() => i(!0));
    }, [o]),
    !r)
  )
    return null;
  let l = n.GetSaleSectionsByType(`quiz`),
    u = l.length > 0 ? l[0].quiz : void 0,
    d = u?.answer_categories ?? [],
    f = [],
    m = l.length > 0 ? l[0].unique_id : void 0,
    _ =
      l.length == 1 &&
      (u?.quiz_type == `scenario` || u?.quiz_type == `branching`) &&
      d.length > 0;
  if (_)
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
  let x = n.GetSaleSectionsByType(`rewards`),
    w = x.length > 0 ? x[0] : void 0,
    T = w?.rewards?.reward_items ?? [];
  return (0, X.jsxs)(X.Fragment, {
    children: [
      (0, X.jsx)(`a`, {
        className: I(j, E),
        onClick: (e) => {
          he(
            (0, X.jsx)(de, {
              strTitle: V(`#Dialog_AreYouSure`),
              strDescription: `Reload page after you hit OK; will not grant virtual reward items a second itme`,
              onOK: () => s(De.CLANACCOUNTID),
            }),
            ye(e) ?? window,
          );
        },
        children: `Reset All Doors`,
      }),
      (0, X.jsx)(W, {
        strDropDownClassName: I(M),
        rgOptions: f,
        selectedOption: a,
        label: `Minigame States:`,
        onChange: (e) => {
          let n = [];
          if (_)
            t(() => {
              if ((g(o, -1), h(o, m), e.data != -1)) {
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
                        y(o, m, t, n[i].category_ids),
                        v(o, m, t, n[i]));
                    }),
                  un(e.label).startsWith(ln) ||
                    (C(o, 0, !0), C(o, e.data, !0), n.push(0), n.push(e.data)));
              }
            });
          else {
            for (let t = 0; t <= e.data; ++t) n.push(t);
            g(o, e.data);
          }
          let r = T[0]?.appid;
          if (w && r !== void 0 && e.data > -1 && !un(e.label).startsWith(ln)) {
            let e = n.map((e) => cn(w, e)).filter(Boolean),
              t = [];
            (e.forEach((e) => t.push(...e)), ie(o, r, t));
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
    [s, c] = Y.useState(!1),
    l = o(() => pn(t)),
    [u, d] = Y.useState(t ? t.GetDayIndexFromEventStart() : 0),
    [f, p, m] = o(() => [
      t.jsondata.bSaleEnabled,
      t.GID,
      t.clanSteamID.GetAccountID(),
    ]),
    { data: h } = T(m),
    g = (e) => {
      n &&
        he(
          (0, X.jsx)(on, {
            eventModel: t,
            onDeleteSuccessAndCloseDialog: () => c(!0),
            partnerEventStore: n,
          }),
          ye(e) ?? window,
        );
    },
    v = _(),
    { creatorHome: y } = N(m);
  if (s)
    return (0, X.jsx)(k, { eventModel: t, route: D.k_eCommunityAdminPage });
  if (v) return (0, X.jsx)(`span`, {});
  let b = [];
  if (l !== void 0)
    for (let e = 0; e <= l; ++e)
      b.push({ label: V(`#SalePage_Admin_SaleEventDay`, e + 1), data: e });
  let x = t.GetEventType() == 36;
  return (0, X.jsx)(Ae, {
    eventModel: t,
    permissions: h,
    bIsCreatorHomeVisible: x && y?.GetLinkedEventGID() == t.GID,
    additionalButtons: r,
    onDeleteRequest: n && ue() == `community` ? g : void 0,
    saleDayControl:
      l !== void 0 &&
      b.length > 0 &&
      (0, X.jsx)(W, {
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
      !!(f && je(h)) &&
      p !== void 0 &&
      (0, X.jsx)(gn, { clanAccountID: m, gidClanEvent: p }),
    testControls: (0, X.jsxs)(X.Fragment, {
      children: [
        (0, X.jsx)(sn, { eventModel: t }),
        (0, X.jsx)(mn, { eventModel: t }),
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
    r = (0, Y.useMemo)(
      () => n?.find((e) => e.section_type == `badge_progress`),
      [n],
    );
  return r && (r.badge_progress?.levels?.length ?? 0) > 0 && Ee.is_support
    ? (0, X.jsx)(hn, { section: r })
    : null;
}
function hn(e) {
  let { section: t } = e,
    n = m(t.badge_progress?.event_badgeid),
    r = o(() => t.badge_progress?.levels),
    i = Math.max(...(r ?? []).map((e) => e.level ?? 0));
  if (!n) return null;
  let a = [];
  for (let e = 0; e <= i; ++e) a.push({ label: `Level ` + e, data: e });
  return (0, X.jsx)(W, {
    strDropDownClassName: I(M, A),
    rgOptions: a,
    selectedOption: n.level,
    onChange: (e) =>
      x({ badgeid: t.badge_progress?.event_badgeid, level: e.data }),
  });
}
function gn(e) {
  let { clanAccountID: t, gidClanEvent: n } = e,
    r = rn(t, n);
  return r
    ? (0, X.jsx)(X.Fragment, {
        children: r.map((e) =>
          (0, X.jsx)(
            `a`,
            {
              href: `${R.PARTNER_BASE_URL}promotion/planning/edit/${e}`,
              target: R.IN_CLIENT ? `` : `_blank`,
              rel: `noreferrer`,
              className: I(j, E, A),
              children: V(`#EventDisplay_PromotionEditor`),
            },
            e,
          ),
        ),
      })
    : null;
}
export { fn as t };
