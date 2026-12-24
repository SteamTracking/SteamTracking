/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { Rt as t, lt as n } from "./chunk~01cfc309bf.js";
import { t as r } from "./chunk~cfd048ddd7.js";
import { t as i } from "./chunk~91ffd0567f.js";
import { a, s as o, u as s } from "./chunk~1e67c3e4e4.js";
import { n as c } from "./chunk~6c2bf73948.js";
import { t as l } from "./chunk~bdc7e21194.js";
import { t as u } from "./chunk~eefd71512b.js";
import {
  $ as d,
  B as f,
  H as p,
  Nt as m,
  Q as h,
  R as g,
  Su as _,
  V as v,
  Yf as y,
  dt as b,
  jt as x,
  kp as S,
  z as C,
  zt as w,
} from "./main.js";
function T(e) {
  let { eTrustBucket: t } = e;
  return null;
}
var E = `xLywNz6knuU-`,
  D = `nA9MaZPmXRU-`,
  O = `WS9SvilWIXE-`,
  k = `aO8lOVQNngE-`,
  A = `hosEjyB9L6s-`,
  j = `QTrmbby5x-U-`,
  M = `U5fa7ynZKdY-`,
  N = `i-jXCzZsk-I-`,
  P = `WN24eWEAUSk-`,
  F = `Dm1bd-TdIjE-`,
  I = `yMtdDuggCPo-`,
  L = n(),
  R = 381131603;
function z(e) {
  return !!e && new y(e).GetAccountID() === R;
}
function B(e) {
  let { reportedContentID: t } = e;
  return t ? (0, L.jsx)(U, { ...e }) : (0, L.jsx)(V, {});
}
function V(e) {
  return (0, L.jsx)(`div`, {
    children: (0, L.jsxs)(`table`, {
      className: E,
      children: [
        (0, L.jsx)(H, {}),
        (0, L.jsx)(`tbody`, {
          children: (0, L.jsx)(`tr`, {
            children: (0, L.jsx)(`td`, {
              colSpan: 4,
              children: (0, L.jsx)(x, {
                size: `2`,
                children: h.Localize(`#subjectauditlog_noentries`),
              }),
            }),
          }),
        }),
      ],
    }),
  });
}
function H() {
  return (0, L.jsxs)(L.Fragment, {
    children: [
      (0, L.jsxs)(`colgroup`, {
        children: [
          (0, L.jsx)(`col`, { className: D }),
          (0, L.jsx)(`col`, { className: A }),
          (0, L.jsx)(`col`, { className: j }),
          (0, L.jsx)(`col`, {}),
        ],
      }),
      (0, L.jsx)(`thead`, {
        children: (0, L.jsxs)(`tr`, {
          children: [
            (0, L.jsx)(`th`, {
              children: (0, L.jsx)(x, {
                size: `2`,
                weight: `heavy`,
                contrast: `description`,
                children: `Date`,
              }),
            }),
            (0, L.jsx)(`th`, {
              children: (0, L.jsx)(x, {
                size: `2`,
                weight: `heavy`,
                contrast: `description`,
                children: `Actor`,
              }),
            }),
            (0, L.jsx)(`th`, {
              children: (0, L.jsx)(x, {
                size: `2`,
                weight: `heavy`,
                contrast: `description`,
                children: `Action`,
              }),
            }),
            (0, L.jsx)(`th`, {
              children: (0, L.jsx)(x, {
                size: `2`,
                weight: `heavy`,
                contrast: `description`,
                children: `Details`,
              }),
            }),
          ],
        }),
      }),
    ],
  });
}
function U(e) {
  let t = a(e.reportedContentID),
    n = t?.data?.entries?.length ?? 0,
    r = t.data?.entries ?? [];
  return (
    r.sort((e, t) => t.timestamp - e.timestamp),
    (0, L.jsx)(`div`, {
      children:
        n > 0 &&
        (0, L.jsxs)(`table`, {
          className: `xLywNz6knuU-`,
          children: [
            (0, L.jsx)(H, {}),
            (0, L.jsxs)(`tbody`, {
              children: [
                t === void 0 &&
                  (0, L.jsx)(`tr`, {
                    children: (0, L.jsx)(`td`, {
                      colSpan: 4,
                      children: (0, L.jsx)(x, {
                        size: `2`,
                        children: h.Localize(`#subjectauditlog_noentries`),
                      }),
                    }),
                  }),
                t &&
                  (0, L.jsxs)(L.Fragment, {
                    children: [
                      t.isLoading &&
                        (0, L.jsx)(`tr`, {
                          children: (0, L.jsx)(`td`, {
                            colSpan: 4,
                            children: (0, L.jsx)(u, {}),
                          }),
                        }),
                      t.isError &&
                        (0, L.jsx)(`tr`, {
                          children: (0, L.jsx)(`td`, {
                            colSpan: 4,
                            children: (0, L.jsx)(x, {
                              size: `2`,
                              children: h.Localize(`#subjectauditlog_error`),
                            }),
                          }),
                        }),
                      t.isSuccess &&
                        n === 0 &&
                        (0, L.jsx)(`tr`, {
                          children: (0, L.jsx)(`td`, {
                            colSpan: 4,
                            children: (0, L.jsx)(x, {
                              size: `2`,
                              children: h.Localize(
                                `#subjectauditlog_noentries`,
                              ),
                            }),
                          }),
                        }),
                      t.isSuccess &&
                        n > 0 &&
                        r.map((e) => (0, L.jsx)(K, { entry: e }, e.timestamp)),
                    ],
                  }),
              ],
            }),
          ],
        }),
    })
  );
}
function W(e) {
  let { steamid: t, strPersonaName: n, status: i } = e;
  return (0, L.jsxs)(L.Fragment, {
    children: [
      (0, L.jsxs)(`div`, {
        className: N,
        children: [
          (0, L.jsx)(`span`, {
            className: P,
            children: (0, L.jsx)(r, {
              href: `${S.COMMUNITY_BASE_URL}profiles/${t}`,
              children: (0, L.jsx)(x, {
                size: `2`,
                truncate: !0,
                title: n,
                className: F,
                children: n,
              }),
            }),
          }),
          (0, L.jsx)(T, { eTrustBucket: i?.trust_bucket }),
        ],
      }),
      !!i?.is_support &&
        (0, L.jsx)(`span`, {
          className: `yMtdDuggCPo-`,
          title: `Support or Admin account`,
          children: `Mod`,
        }),
      !!i?.is_developer &&
        (0, L.jsx)(`span`, {
          className: `yMtdDuggCPo-`,
          title: `Partner account for this item's app`,
          children: `Dev`,
        }),
    ],
  });
}
function G() {
  return (0, L.jsxs)(L.Fragment, {
    children: [
      (0, L.jsx)(x, { size: `2`, children: `Automated` }),
      (0, L.jsx)(`span`, {
        className: I,
        title: `Automated system account`,
        children: `Bot`,
      }),
    ],
  });
}
function K(e) {
  let { entry: t } = e,
    n = z(t.actor_steamid),
    i = l(n ? null : t.actor_steamid);
  if (!n && (!i.isSuccess || !i.data)) return null;
  let a = i.data?.public_data?.persona_name;
  return (0, L.jsxs)(`tr`, {
    children: [
      (0, L.jsx)(`td`, {
        children: (0, L.jsx)(x, {
          size: `2`,
          children: b(t.timestamp, !1, ``),
        }),
      }),
      (0, L.jsx)(`td`, {
        children: (0, L.jsxs)(`div`, {
          className: M,
          children: [
            n
              ? (0, L.jsx)(G, {})
              : (0, L.jsx)(W, {
                  steamid: t.actor_steamid,
                  strPersonaName: a,
                  status: t.actor_account_status,
                }),
            (0, L.jsx)(r, {
              size: `2`,
              href: `${S.COMMUNITY_BASE_URL}moderation/activity/${t.actor_steamid}`,
              children: `(activity)`,
            }),
          ],
        }),
      }),
      (0, L.jsx)(`td`, {
        children: (0, L.jsxs)(x, {
          size: `2`,
          children: [
            p(t.action),
            t.automated_action &&
              (0, L.jsx)(L.Fragment, { children: `\xA0(Automated)` }),
          ],
        }),
      }),
      (0, L.jsx)(`td`, {
        children: (0, L.jsx)(x, {
          as: `div`,
          size: `2`,
          children: (0, L.jsx)(q, {
            eAction: t.action,
            jsonData: t.additional_json_data,
          }),
        }),
      }),
    ],
  });
}
function q(e) {
  let { eAction: t, jsonData: n } = e,
    r = {};
  n && (r = JSON.parse(n));
  let i = r.report_id
    ? (0, L.jsxs)(`span`, { children: [`Report ID: `, r.report_id] })
    : null;
  switch (t) {
    case 1:
      return i;
    case 2:
      return (0, L.jsxs)(L.Fragment, {
        children: [
          `Reason: `,
          f(r.reason),
          r.resolution !== 1 &&
            r.resolution !== 14 &&
            (0, L.jsxs)(L.Fragment, {
              children: [(0, L.jsx)(`br`, {}), `Resolution: `, v(r.resolution)],
            }),
          r.sanctions &&
            (0, L.jsxs)(L.Fragment, {
              children: [
                (0, L.jsx)(`br`, {}),
                `Sanctions: `,
                r.sanctions.map(g).join(`, `),
              ],
            }),
        ],
      });
    case 4:
      return i;
    case 5:
      return (0, L.jsx)(L.Fragment, {
        children: JSON.stringify(r, null, `	`),
      });
    case 6:
      return (0, L.jsxs)(L.Fragment, { children: [`New level: `, C(r.level)] });
    case 7:
      return i;
    default:
      return null;
  }
}
function J(e) {
  let { subject: t } = e,
    n = t && t.reports && t.reports.length > 0,
    r = [...(t?.reports ?? [])].sort(
      (e, t) => (t.time_reported ?? 0) - (e.time_reported ?? 0),
    ),
    i = s(t?.reported_content_id, !0).data?.subject?.reports ?? [],
    a = new Map(i.map((e) => [e.reporter_steamid, e.reporter_account_status]));
  return (0, L.jsxs)(`table`, {
    className: E,
    children: [
      (0, L.jsxs)(`colgroup`, {
        children: [
          (0, L.jsx)(`col`, { className: D }),
          (0, L.jsx)(`col`, { className: O }),
          (0, L.jsx)(`col`, { className: k }),
          (0, L.jsx)(`col`, {}),
        ],
      }),
      (0, L.jsx)(`thead`, {
        children: (0, L.jsxs)(`tr`, {
          children: [
            (0, L.jsx)(`th`, {
              children: (0, L.jsx)(x, {
                size: `2`,
                weight: `heavy`,
                contrast: `description`,
                children: `Date`,
              }),
            }),
            (0, L.jsx)(`th`, {
              children: (0, L.jsx)(x, {
                size: `2`,
                weight: `heavy`,
                contrast: `description`,
                children: `Reporter`,
              }),
            }),
            (0, L.jsx)(`th`, {
              children: (0, L.jsx)(x, {
                size: `2`,
                weight: `heavy`,
                contrast: `description`,
                children: `Status`,
              }),
            }),
            (0, L.jsx)(`th`, {
              children: (0, L.jsx)(x, {
                size: `2`,
                weight: `heavy`,
                contrast: `description`,
                children: `Reason`,
              }),
            }),
          ],
        }),
      }),
      (0, L.jsxs)(`tbody`, {
        children: [
          !n &&
            (0, L.jsx)(`tr`, {
              children: (0, L.jsx)(`td`, {
                colSpan: 4,
                children: (0, L.jsx)(x, {
                  size: `2`,
                  children: h.Localize(`#contentreportslist_noreports`),
                }),
              }),
            }),
          n &&
            r.map((e) =>
              (0, L.jsx)(
                Y,
                { report: e, reporterStatus: a.get(e.reporter_steamid) },
                e.report_id,
              ),
            ),
        ],
      }),
    ],
  });
}
function Y(e) {
  let { report: t, reporterStatus: n } = e,
    r = z(t.reporter_steamid),
    i = l(r ? null : t.reporter_steamid);
  if (!r && !i.data?.public_data) return null;
  let a = !!t.time_disputed && t.dispute_resolved === 0,
    o = t.resolved !== 0 && (!t.time_disputed || t.dispute_resolved !== 0),
    s = t.time_dispute_resolved !== 0,
    u = t.resolved === 1;
  return (0, L.jsxs)(`tr`, {
    children: [
      (0, L.jsx)(`td`, {
        children: (0, L.jsx)(x, {
          size: `2`,
          children: b(t.time_reported, !1, ``),
        }),
      }),
      (0, L.jsx)(`td`, {
        children: (0, L.jsxs)(`div`, {
          className: M,
          children: [
            r && (0, L.jsx)(G, {}),
            !r &&
              i.data &&
              (0, L.jsxs)(L.Fragment, {
                children: [
                  (0, L.jsx)(`a`, {
                    href: `${S.COMMUNITY_BASE_URL}profiles/${t.reporter_steamid}`,
                    children: (0, L.jsx)(c, {
                      playerLinkDetails: i.data,
                      size: `X-Small`,
                      alt: `Reporter`,
                    }),
                  }),
                  (0, L.jsx)(W, {
                    steamid: t.reporter_steamid,
                    strPersonaName: i.data.public_data?.persona_name,
                    status: n,
                  }),
                ],
              }),
          ],
        }),
      }),
      (0, L.jsx)(`td`, {
        children: (0, L.jsxs)(x, {
          as: `div`,
          size: `2`,
          children: [
            !o &&
              (0, L.jsx)(`span`, {
                children: d.Localize(`#moderation_resolutionstatus_pending`),
              }),
            u &&
              !a &&
              !s &&
              (0, L.jsx)(`span`, {
                children: h.Localize(
                  `#contentreportslist_acquitted_at`,
                  b(t.time_resolved, !1, ``),
                ),
              }),
            o &&
              !u &&
              !a &&
              !s &&
              (0, L.jsx)(`span`, {
                children: h.Localize(
                  `#contentreportslist_resolved_at`,
                  b(t.time_resolved, !1, ``),
                ),
              }),
            a &&
              !s &&
              (0, L.jsx)(`span`, {
                children: h.Localize(
                  `#contentreportslist_disputed_at`,
                  b(t.time_disputed, !1, ``),
                ),
              }),
            s &&
              (0, L.jsx)(`span`, {
                children: h.Localize(
                  `#contentreportslist_dispute_resolved_at`,
                  b(t.time_dispute_resolved, !1, ``),
                ),
              }),
          ],
        }),
      }),
      (0, L.jsxs)(`td`, {
        children: [
          (0, L.jsx)(x, { as: `div`, size: `2`, children: f(t.report_reason) }),
          !!t.report_text &&
            (0, L.jsxs)(x, {
              as: `div`,
              size: `2`,
              marginTop: `1`,
              children: [
                (0, L.jsx)(x, {
                  size: `1`,
                  weight: `heavy`,
                  contrast: `description`,
                  children: `Report: `,
                }),
                t.report_text,
              ],
            }),
          !!t.time_disputed &&
            !!t.dispute_details &&
            (0, L.jsxs)(x, {
              as: `div`,
              size: `2`,
              marginTop: `1`,
              children: [
                (0, L.jsx)(x, {
                  size: `1`,
                  weight: `heavy`,
                  contrast: `description`,
                  children: `Dispute: `,
                }),
                t.dispute_details,
              ],
            }),
        ],
      }),
    ],
  });
}
var X = e(t(), 1),
  Z = `cjaqlMfwUaA-`,
  Q = `Ne8mPzs8UgE-`,
  $ = [
    [0, `#moderation_escalationlevel_any`],
    [1, `#moderation_escalationlevel_supervisor`],
    [10, `#moderation_escalationlevel_valve`],
  ];
function ee(e) {
  return (e?.required_moderator_level ?? 0) < 10;
}
function te(e) {
  let { reportedContentID: t, onClose: n } = e,
    r = e.eCurrentLevel ?? 0,
    a = $.filter(([e]) => e > r),
    [s, c] = (0, X.useState)(10),
    l = o(t),
    [u, f] = (0, X.useState)(``);
  return (0, L.jsxs)(_, {
    className: Z,
    children: [
      (0, L.jsx)(_, {
        children: h.Localize(`#moderation_escalation_description`),
      }),
      (0, L.jsx)(`select`, {
        className: Q,
        value: s,
        onChange: (e) => c(parseInt(e.target.value)),
        children: a.map(([e, t]) =>
          (0, L.jsx)(`option`, { value: e, children: h.Localize(t) }, e),
        ),
      }),
      (0, L.jsx)(`label`, {
        children: h.Localize(`#moderation_escalation_escalationnote`),
      }),
      (0, L.jsx)(i, { onTextChange: f, value: u }),
      (0, L.jsxs)(w, {
        direction: `row`,
        justify: `end`,
        gap: `2`,
        marginTop: `2`,
        children: [
          (0, L.jsx)(m, {
            color: `dull`,
            onClick: n,
            children: d.Localize(`#moderation_cancel`),
          }),
          (0, L.jsx)(m, {
            onClick: async () => {
              (await l.mutateAsync({ eNewLevel: s, strNote: u }), n());
            },
            disabled: a.length == 0,
            loading: l.isPending,
            children: h.Localize(`#moderation_escalation_escalate`),
          }),
        ],
      }),
    ],
  });
}
export { J as i, te as n, B as r, ee as t };
