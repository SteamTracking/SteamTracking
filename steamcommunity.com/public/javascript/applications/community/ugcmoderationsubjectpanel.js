/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { E as t, Rt as n, ct as r, lt as i } from "./chunk~01cfc309bf.js";
import { t as a } from "./chunk~cfd048ddd7.js";
import { t as o } from "./chunk~5412a9f1de.js";
import { c as s, l as c, n as l, t as u } from "./chunk~1e67c3e4e4.js";
import { i as d, n as f, r as p, t as m } from "./chunk~0f9e58b0a5.js";
import {
  B as h,
  Nt as g,
  Q as _,
  V as v,
  _t as y,
  b,
  jt as x,
  vp as S,
  xp as C,
  zt as w,
} from "./main.js";
var T = `kz--RFdqETk-`,
  E = `_37eExA4Y63U-`,
  D = `ec1nSO9hROk-`,
  O = `-NGXn8lsHRg-`,
  k = `NQvpF1uY2-0-`,
  A = e(t(), 1),
  j = i();
function M(e) {
  return !!e && e !== 3;
}
function N(e) {
  return (
    e.subject_type === 3 && !!e.reports?.some((e) => e.report_reason === 70)
  );
}
function P(e) {
  return M(e.status)
    ? (0, j.jsxs)(`span`, {
        className: (0, A.default)(T, e.className),
        children: [e.label, e.status === 1 && `?`],
      })
    : null;
}
function F(e) {
  return (0, j.jsx)(P, { status: e.status, className: E, label: `Terrorism` });
}
function I(e) {
  return (0, j.jsx)(P, { status: e.status, className: D, label: `CSAM` });
}
function L(e) {
  return (0, j.jsx)(P, {
    status: e.status,
    className: O,
    label: `Violent threat`,
  });
}
function R() {
  return (0, j.jsx)(`span`, {
    className: (0, A.default)(T, k),
    children: `Malware?`,
  });
}
function z(e) {
  let { subject: t } = e,
    n = N(t);
  return !M(t.terrorism_status) &&
    !M(t.csam_status) &&
    !M(t.credible_threat_of_violence_status) &&
    !n
    ? null
    : (0, j.jsxs)(w, {
        wrap: `wrap`,
        gap: `1`,
        children: [
          (0, j.jsx)(F, { status: t.terrorism_status }),
          (0, j.jsx)(I, { status: t.csam_status }),
          (0, j.jsx)(L, { status: t.credible_threat_of_violence_status }),
          n && (0, j.jsx)(R, {}),
        ],
      });
}
var B = `QyKPlQ4VsXM-`,
  V = `i0Uyqkg-S5o-`,
  H = `Nug0PHJEgnI-`,
  U = `TtTr5Dvwsng-`,
  W = `ltGDK3wj7iU-`,
  G = `Mb5M5Kl46Vs-`,
  K = `i-KGNaLie0w-`,
  q = e(n(), 1);
function J(e) {
  switch (e) {
    case 0:
      return W;
    case 1:
      return U;
    case 3:
    case 4:
      return;
    default:
      return H;
  }
}
function Y(e) {
  let t = c(u(e.publishedFileID)),
    [n, r] = (0, q.useState)(!1);
  if (t.isPending) return null;
  if (t.isError)
    return (0, j.jsx)(x, { children: _.Localize(`#ugcsubjectpanel_error`) });
  let i = t.data.subjects?.[0];
  if (!i) return null;
  let a = i.resolved ?? 0,
    o = i.content_moderated_reason,
    s = a !== 0 && !!o && o !== 1,
    l = i.unresolved_dispute_count ?? 0;
  return (0, j.jsxs)(w, {
    direction: `column`,
    gap: `1`,
    children: [
      (0, j.jsx)(z, { subject: i }),
      (0, j.jsxs)(`div`, {
        className: B,
        children: [
          (0, j.jsx)(`span`, {
            className: (0, A.default)(V, J(a)),
            children: v(a),
          }),
          s &&
            (0, j.jsx)(`span`, { className: `i0Uyqkg-S5o-`, children: h(o) }),
        ],
      }),
      (0, j.jsxs)(`div`, {
        className: G,
        children: [
          (0, j.jsxs)(`span`, {
            children: [
              _.Localize(`#ugcsubjectpanel_unresolved`),
              ` `,
              (0, j.jsx)(`span`, {
                className: K,
                children: y(i.unresolved_report_count ?? 0),
              }),
            ],
          }),
          l > 0 &&
            (0, j.jsxs)(`span`, {
              children: [
                _.Localize(`#ugcsubjectpanel_disputed`),
                ` `,
                (0, j.jsx)(`span`, {
                  className: `i-KGNaLie0w-`,
                  children: y(l),
                }),
              ],
            }),
        ],
      }),
      (0, j.jsxs)(w, {
        direction: `row`,
        gap: `2`,
        children: [
          (0, j.jsx)(g, {
            size: `1`,
            color: `dull`,
            onClick: () => r(!0),
            children: _.Localize(`#ugcsubjectpanel_history`),
          }),
          (0, j.jsx)(X, { subject: i }),
          (0, j.jsx)(Z, { subject: i }),
        ],
      }),
      n && (0, j.jsx)(Q, { subject: i, onClose: () => r(!1) }),
    ],
  });
}
function X(e) {
  let { subject: t } = e,
    n = s(t.reported_content_id ? [t.reported_content_id] : []),
    r = !!t.assigned_moderator_steamid && t.assigned_moderator_steamid !== `0`;
  return !t.reported_content_id ||
    !r ||
    t.assigned_moderator_steamid !== C.steamid
    ? null
    : (0, j.jsx)(g, {
        size: `1`,
        color: `dull`,
        loading: n.isPending,
        onClick: () => n.mutate(),
        children: _.Localize(`#ugcsubjectpanel_release`),
      });
}
function Z(e) {
  let { subject: t } = e,
    [n, r] = (0, q.useState)(!1);
  return !t.reported_content_id || !m(t)
    ? null
    : (0, j.jsxs)(j.Fragment, {
        children: [
          (0, j.jsx)(g, {
            size: `1`,
            color: `dull`,
            onClick: () => r(!0),
            children: _.Localize(`#moderation_escalation_escalate`),
          }),
          n &&
            (0, j.jsx)(b, {
              onClose: () => r(!1),
              strTitle: _.Localize(`#moderation_escalation_escalate`),
              children: (0, j.jsx)(f, {
                reportedContentID: t.reported_content_id,
                eCurrentLevel: t.required_moderator_level,
                onClose: () => r(!1),
              }),
            }),
        ],
      });
}
function Q(e) {
  let { subject: t, onClose: n } = e,
    [r, i] = (0, q.useState)(`reports`);
  return (0, j.jsx)(b, {
    onClose: n,
    strTitle: _.Localize(`#ugcsubjectpanel_dialogtitle`),
    children: (0, j.jsxs)(w, {
      direction: `column`,
      gap: `2`,
      children: [
        !!t.reported_content_id &&
          (0, j.jsx)(x, {
            size: `2`,
            contrast: `description`,
            children: _.LocalizeReact(
              `#ugcsubjectpanel_reportedcontentid`,
              (0, j.jsx)(a, {
                color: `text-body`,
                contrast: `title`,
                href: `${S.COMMUNITY_BASE_URL}moderation/subject/${t.reported_content_id}`,
                target: `_blank`,
                rel: `noreferrer`,
                children: t.reported_content_id,
              }),
            ),
          }),
        (0, j.jsxs)(o.Root, {
          value: r,
          onValueChange: (e) => i(e),
          children: [
            (0, j.jsx)(o.Item, {
              value: `reports`,
              children: _.Localize(`#ugcsubjectpanel_reports`),
            }),
            (0, j.jsx)(o.Item, {
              value: `history`,
              children: _.Localize(`#ugcsubjectpanel_history`),
            }),
          ],
        }),
        r === `reports` && (0, j.jsx)(d, { subject: t }),
        r === `history` &&
          (0, j.jsx)(p, { reportedContentID: t.reported_content_id }),
      ],
    }),
  });
}
function $(e) {
  let { publishedFileID: t } = e,
    n = r();
  return (
    (0, q.useEffect)(() => {
      let e = (e) => {
        e.detail?.publishedFileID == t &&
          n.invalidateQueries({ queryKey: l(t) });
      };
      return (
        window.addEventListener(`ugc-moderation-resolved`, e),
        () => window.removeEventListener(`ugc-moderation-resolved`, e)
      );
    }, [n, t]),
    (0, j.jsx)(Y, { publishedFileID: t })
  );
}
export { $ as UGCModerationSubjectPanel };
