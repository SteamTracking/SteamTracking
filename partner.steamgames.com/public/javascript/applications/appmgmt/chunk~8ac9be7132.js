/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  At as e,
  Q as t,
  W as n,
  X as r,
  cn as i,
  j as a,
  vt as o,
} from "./chunk~de7f2df91c.js";
import { r as s } from "./chunk~25a6634263.js";
import { on as c } from "./chunk~1fa4b8f2ff.js";
import { t as l } from "./chunk~f4e4ed5c17.js";
import { t as u } from "./chunk~c55709d290.js";
import { t as d } from "./chunk~eefd71512b.js";
import {
  M as f,
  N as p,
  R as m,
  T as h,
  f as g,
  o as _,
  r as v,
  u as y,
} from "./chunk~6110f63e8e.js";
import "./chunk~8e34816c9e.js";
import {
  c as b,
  d as x,
  f as S,
  g as C,
  l as w,
  m as T,
  s as E,
  u as D,
} from "./chunk~5ff8b33a2d.js";
var O = i(e()),
  k = i(l()),
  A = o();
function j() {
  let [e] = (0, O.useState)(t(`deadlines`, `application_config`)),
    [n] = (0, O.useState)(t(`publisher_name`, `application_config`)),
    [r] = (0, O.useState)(parseInt(t(`publisher_id`, `application_config`))),
    [i] = (0, O.useState)(
      parseInt(t(`publisher_onboarded`, `application_config`)),
    );
  return [e, n, r, i];
}
function M(e) {
  let [t, n, r, i] = j(),
    [o, c] = O.useMemo(() => {
      if (!t) return [void 0, !1];
      let e = [...t];
      return (
        e.sort((e, t) => (e.deadlineid > t.deadlineid ? -1 : 1)),
        [e, e.length > 0 && !!e.find((e) => e.data.status == 0)]
      );
    }, [t]);
  return (0, A.jsx)(s, {
    children: (0, A.jsx)(`div`, {
      className: v,
      children: (0, A.jsxs)(`div`, {
        className: g,
        children: [
          (0, A.jsxs)(`div`, {
            className: h,
            children: [
              (0, A.jsxs)(`div`, {
                className: a(y, _),
                children: [
                  `Steamworks Identity Verification`,
                  (0, A.jsx)(`div`, { className: S, children: n }),
                ],
              }),
              !c &&
                (0, A.jsx)(`div`, {
                  className: `U-DQ8MEfWkw-`,
                  children: `This identity verification requirement is closed`,
                }),
              c &&
                o.length > 0 &&
                o.map((e, t) =>
                  (0, A.jsx)(
                    P,
                    {
                      requirement: { deadline: e, index: t, onboarded: i != 0 },
                    },
                    `update_` + t,
                  ),
                ),
            ],
          }),
          (0, A.jsxs)(`div`, {
            className: f,
            children: [
              (0, A.jsx)(`div`, { className: a(y, _) }),
              (0, A.jsxs)(`div`, {
                className: p,
                children: [
                  (0, A.jsx)(`div`, {
                    className: m,
                    children: `Important Notice`,
                  }),
                  (0, A.jsx)(`div`, {
                    className: void 0,
                    children: `Information in this document does not constitute tax, legal, or other professional advice. If you have other questions, please contact your tax, legal, or other professional advisor.`,
                  }),
                ],
              }),
              (0, A.jsxs)(`div`, {
                className: p,
                children: [
                  (0, A.jsx)(`div`, {
                    className: m,
                    children: `Third-party KYC vendor`,
                  }),
                  (0, A.jsx)(`div`, {
                    className: void 0,
                    children: `Valve uses a third-party KYC provider for KYC information collection and verification.`,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    }),
  });
}
var N = {
  ADDITIONAL_DOCUMENT_REQUIRED: `Additional documents are required`,
  ADDITIONAL_DATA_REQUIRED: `Additional data is required to complete identity verification`,
  COMPANY_INCORRECT_DATA: `Data about the company is incorrect`,
  UNSATISFACTORY_PHOTOS: `There are issues with the uploaded photos`,
  WRONG_ADDRESS: `The address in the documents does not match the address provided`,
};
function P(e) {
  let { requirement: t } = e,
    n = JSON.parse(t.deadline.data.description_jsondata),
    r = t.deadline.data.status == 0,
    i = (n?.labels ?? []).map((e) => N[e]).filter((e) => !!e);
  return (0, A.jsxs)(`div`, {
    className: a(x, p),
    children: [
      (0, A.jsx)(`div`, {
        className: E,
        children: (0, A.jsx)(`div`, {
          className: b,
          children: `Your identity verification requires attention`,
        }),
      }),
      (0, A.jsx)(`div`, {
        className: T,
        children:
          i.length > 0
            ? (0, A.jsx)(`ul`, {
                children: i.map((e) => (0, A.jsx)(`li`, { children: e }, e)),
              })
            : `Please review and update your verification information.`,
      }),
      (0, A.jsxs)(`div`, {
        className: T,
        children: [
          (0, A.jsx)(`div`, { className: C, children: `Details` }),
          (0, A.jsx)(`div`, { className: w, children: n?.moderationComment }),
        ],
      }),
      r &&
        (0, A.jsx)(`div`, {
          className: `_9R2sb46knrc-`,
          children: (0, A.jsx)(F, { requirement: t }),
        }),
    ],
  });
}
function F(e) {
  let { requirement: t } = e,
    [i, a] = (0, O.useState)(``),
    [o, s] = (0, O.useState)(!1),
    l = (0, O.useCallback)(async () => {
      a(``);
      let { partnerid: e, gid: i } = t.deadline?.data ?? {};
      if (!e) {
        a(`An error occurred.  Missing partner id`);
        return;
      }
      let o = `${n.PARTNER_BASE_URL}kycrequirement/ajaxstartkycworkflow/${e}/${i}`,
        c = new FormData();
      (c.append(`sessionid`, r()), s(!0));
      try {
        let e = await k.default.post(o, c, { withCredentials: !0 });
        e?.status == 200 && e.data?.success == 1 && e.data.url
          ? window.open(e.data.url, `_blank`) ||
            a(
              `Unable to open a new window. Please allow popups for this site and try again.`,
            )
          : a(`An error occurred. ` + u(e)?.strErrorMsg);
      } catch (e) {
        a(`An error occurred. ` + u(e)?.strErrorMsg);
      }
      s(!1);
    }, [t]);
  return (0, A.jsxs)(A.Fragment, {
    children: [
      !!i && (0, A.jsx)(`div`, { className: `l2vAMaOL2lg-`, children: i }),
      (0, A.jsx)(c, {
        disabled: o,
        onClick: l,
        className: D,
        children: o ? `Opening Interview` : `Open Interview`,
      }),
      o &&
        (0, A.jsx)(d, {
          size: `small`,
          position: `center`,
          string: `Please wait, contacting our third-party identity verification provider...`,
        }),
    ],
  });
}
export { M as default };
