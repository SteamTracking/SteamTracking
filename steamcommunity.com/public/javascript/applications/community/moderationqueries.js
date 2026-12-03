/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { K as e, ot as t, q as n } from "./chunk~01cfc309bf.js";
import {
  c as r,
  d as i,
  f as a,
  i as o,
  l as s,
  m as c,
  n as l,
  o as u,
  p as d,
  r as f,
  s as p,
  t as m,
} from "./chunk~93de6fa506.js";
import {
  A as h,
  M as g,
  N as _,
  P as v,
  S as y,
  Ym as b,
  _h as x,
  j as S,
} from "./main.js";
var C = `get_reported_content`,
  w = `get_reported_content_by_id`,
  T = `get_reported_content_audit_log`,
  E = (e) => [C, JSON.stringify(e)],
  D = (e) => [w, e],
  O = (e) => [T, e];
async function k(e, t) {
  return Promise.all([
    e.invalidateQueries({ queryKey: [C], exact: !1 }),
    e.invalidateQueries({ queryKey: D(t) }),
    e.invalidateQueries({ queryKey: O(t) }),
  ]);
}
function A(e, t) {
  return {
    queryKey: E(t),
    enabled: v(t),
    queryFn: async () => {
      let n = x.Init(o);
      n.Body().set_coordinates(c.fromObject(t));
      let r = await a.GetReportedContent(e, n);
      if (!r.BSuccess())
        throw Error(`Failed in GetReportedContent, EResult: ` + r.GetEResult());
      return r.Body().toObject();
    },
  };
}
function j(e) {
  let t = b();
  return n(A(t, e));
}
function M(e) {
  return { subject_type: 3, published_file_id: e };
}
function N(e) {
  return E(M(e));
}
function P(e, t, n = !1) {
  return {
    queryKey: [...D(t), n],
    enabled: !!t,
    queryFn: async () => {
      let r = x.Init(f);
      (r.Body().set_reported_content_id(t),
        n && r.Body().set_include_reporter_account_status(!0));
      let i = await a.GetReportedContentByID(e, r);
      if (!i.BSuccess())
        throw Error(
          `Failed in GetReportedContentByID, EResult: ` + i.GetEResult(),
        );
      return i.Body().toObject();
    },
  };
}
function F(e, t = !1) {
  let r = b();
  return n(P(r, e, t));
}
function I(e, t) {
  return {
    queryKey: O(t),
    queryFn: async () => {
      if (!t) return;
      let n = x.Init(l);
      return (
        n.Body().set_reported_content_id(t),
        (await a.GetAuditLogByID(e, n)).Body().toObject()
      );
    },
  };
}
function L(e) {
  let t = b();
  return n(I(t, e));
}
function R(n) {
  let r = b(),
    i = t();
  return e({
    mutationFn: async (e) => {
      let t = x.Init(m);
      (t.Body().set_reported_content_id(n),
        t.Body().set_new_level(e.eNewLevel),
        e.eReason && t.Body().set_reason(e.eReason),
        e.strNote && t.Body().set_note(e.strNote));
      let i = await a.EscalateSubjectByID(r, t);
      if (i.GetEResult() !== 1)
        throw Error(`Failed to escalate subject: ${i.GetEMsg()}`);
    },
    onSuccess: async () => {
      await Promise.all([
        k(i, n),
        i.invalidateQueries({ queryKey: [`get_claimed`] }),
        i.invalidateQueries({ queryKey: [`get_subject_overview`] }),
      ]);
    },
  });
}
function z() {
  let n = b(),
    r = t();
  return e({
    mutationFn: async (e) => {
      let t = x.Init(s);
      t.Body().set_reported_content_id(e.reportedContentID);
      let r = await a.SustainModerationByID(n, t);
      if (!r.BSuccess()) throw Error(`EResult ` + r.GetEResult());
    },
    onSuccess: async (e, t) => {
      (await k(r, t.reportedContentID),
        await r.invalidateQueries({ queryKey: [`get_claimed`] }));
    },
  });
}
function B(n) {
  let i = t(),
    o = b();
  return e({
    mutationKey: [`release_subject`, ...n],
    mutationFn: async () => {
      let e = x.Init(r);
      for (let t of n) {
        let n = new d();
        (n.set_reported_content_id(t), e.Body().add_subjects_to_release(n));
      }
      let t = await a.ReleaseSubjects(o, e);
      if (!t.BSuccess()) throw Error(`EResult ` + t.GetEResult());
    },
    onSuccess: async () => {
      await Promise.all([
        i.invalidateQueries({ queryKey: [`get_claimed`] }),
        i.invalidateQueries({ queryKey: [`get_subject_overview`] }),
        ...n.map((e) => k(i, e)),
      ]);
    },
  });
}
function V(n, r) {
  let i = b(),
    o = t();
  return e({
    mutationFn: async () => {
      let e = x.Init(p);
      (e.Body().set_reported_content_id(n), e.Body().set_details(r));
      let t = await a.OwnerDisputeModeration(i, e);
      if (!t.BSuccess()) throw Error(`EResult ` + t.GetEResult());
    },
    onSuccess: async () => {
      await k(o, n);
    },
  });
}
function H(n, r) {
  let o = t(),
    s = b();
  return e({
    mutationFn: async () => {
      let e = x.Init(i);
      (e.Body().set_reported_content_id(n),
        e.Body().set_owner_dispute_details(r));
      let t = await a.UpdateSubjectByID(s, e);
      if (!t.BSuccess()) throw Error(`EResult ` + t.GetEResult());
    },
    onSuccess: async () => {
      await k(o, n);
    },
  });
}
function U(e, t) {
  return {
    queryKey: [`reporterstats`, t],
    queryFn: async () => {
      let n = x.Init(u);
      n.Body().set_steamid(t);
      let r = await a.GetReporterStats(e, n);
      if (!r.BSuccess()) throw Error(`EResult ` + r.GetEResult());
      return r.Body().toObject();
    },
  };
}
function W(e) {
  let t = b();
  return n(U(t, e));
}
function G(n, r, i) {
  let a = b(),
    o = t();
  return e({
    mutationFn: async (e) => {
      let t = x.Init(h);
      (t.Body().set_steamid(n),
        t.Body().set_comment_thread_id(r),
        t.Body().set_gidcomment(i),
        t.Body().set_reason(e.reason),
        t.Body().set_note(e.message));
      for (let n of e.sanctions) {
        let e = new S();
        (e.set_sanction(n.sanction),
          n.days && e.set_days(n.days),
          t.Body().add_sanctions(e));
      }
      let o = await _.SanctionComment(a, t);
      if (!o.BSuccess())
        throw Error(
          `SanctionComment failed. EResult: ${o.GetEResult()} (${o.GetErrorMessage()})`,
        );
    },
    onSuccess: async () => {
      await o.invalidateQueries({ queryKey: [`get_claimed`] });
    },
  });
}
function K(n, r, i) {
  let a = b(),
    o = t();
  return e({
    mutationFn: async () => {
      let e = x.Init(y);
      (e.Body().set_steamid(n),
        e.Body().set_comment_thread_id(r),
        e.Body().set_gidcomment(i),
        e.Body().set_report_action(1),
        e.Body().set_resolve(!0),
        await g.UpdateCommentReportState(a, e));
    },
    onSuccess: async () => {
      await o.invalidateQueries({ queryKey: [`get_claimed`] });
    },
  });
}
export {
  L as a,
  B as c,
  W as d,
  G as f,
  K as i,
  j as l,
  H as m,
  N as n,
  V as o,
  z as p,
  k as r,
  R as s,
  M as t,
  F as u,
};
