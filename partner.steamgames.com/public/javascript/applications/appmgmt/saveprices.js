/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chunk~9e91add775.js",
      "./chunk~de7f2df91c.js",
      "./chunk~1fa4b8f2ff.js",
      "./chunk~25a6634263.js",
      "./chunk~c0bc1e08f9.js",
      "./chunk~31ad425656.js",
      "./chunk~bd90a5fce7.js",
      "./chunk~44f252525d.js",
      "../../../css/applications/appmgmt/chunk~1fc66b8190.css",
      "./chunk~fa5480ab25.js",
      "./chunk~ede3e357a2.js",
      "./chunk~8fb30ea08b.js",
      "./chunk~9aa05d2c7d.js",
      "./chunk~bf46c905a4.js",
      "./chunk~38a44beba7.js",
      "./chunk~2f8c67b4de.js",
      "../../../css/applications/appmgmt/chunk~bc10934db3.css",
      "./chunk~74d773532d.js",
      "./chunk~c627bf7efa.js",
      "./chunk~f8b6a4beb3.js",
      "../../../css/applications/appmgmt/chunk~f609af6c02.css",
    ]),
) => i.map((i) => d[i]);

import {
  At as e,
  cn as t,
  j as n,
  rt as r,
  vt as i,
} from "./chunk~de7f2df91c.js";
import { O as a, et as o } from "./chunk~25a6634263.js";
import {
  Gt as s,
  Ht as c,
  Mt as l,
  Vn as u,
  Wt as d,
  _n as f,
  an as p,
  en as m,
  f as ee,
  h,
  in as te,
  jr as g,
  l as _,
  on as v,
  sn as y,
  wn as b,
  xn as x,
} from "./chunk~1fa4b8f2ff.js";
import {
  C as S,
  K as C,
  O as w,
  lt as T,
  pt as E,
  w as D,
} from "./chunk~31ad425656.js";
import { n as O } from "./chunk~a58194c5d9.js";
import {
  A as k,
  F as A,
  G as j,
  H as M,
  R as N,
  S as ne,
  T as re,
  U as P,
  b as F,
  c as ie,
  h as I,
  j as ae,
  k as oe,
  o as L,
  u as se,
  w as ce,
  z as le,
} from "./chunk~360b8fa68b.js";
import { r as R } from "./chunk~8681f5c764.js";
import { t as ue } from "./chunk~92931c6310.js";
import { t as de } from "./chunk~eefd71512b.js";
import { i as fe } from "./chunk~0111fcd096.js";
import {
  c as pe,
  i as me,
  n as he,
  t as ge,
  u as _e,
} from "./chunk~55bac8fc8b.js";
import { dt as z, h as ve, n as ye, pt as B } from "./chunk~cb393b4e7b.js";
import { t as V } from "./chunk~74d773532d.js";
var H = t(e(), 1),
  U = i(),
  W = H.lazy(() =>
    T(
      () => import(`./chunk~9e91add775.js`),
      __vite__mapDeps([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
        20,
      ]),
      import.meta.url,
    ),
  ),
  G = W
    ? function (e) {
        return (0, U.jsx)(H.Suspense, {
          fallback: null,
          children: (0, U.jsx)(W, { ...e }),
        });
      }
    : (e) => null,
  be = `beibQA383h0-`,
  xe = `L9vHNZZ9iVQ-`,
  Se = `yr05aRbkKls-`,
  Ce = `ChHauw6JZ6E-`,
  we = `HWOMrzWN1Tc-`,
  K = `Bj-cDAje8jA-`;
function Te(e) {
  let { closeModal: t, fnOnApply: n, singlePackage: i } = e,
    a = ne();
  return (0, U.jsxs)(_, {
    closeModal: t,
    bAlertDialog: !0,
    strTitle: V.Localize(`#PricingDashboard_ApplyConversion_Method`),
    onOK: () => {
      (a(), n && n());
    },
    strOKButtonText: S(
      i
        ? `#PricingDashboard_ApplyGuidelines_Button_Single`
        : `#PricingDashboard_ApplyGuidelines_Button`,
    ),
    children: [
      (0, U.jsx)(`div`, {
        className: K,
        children: V.Localize(
          `#PricingDashboard_ApplyGuidelines_Instructions_MultiOptions`,
        ),
      }),
      (0, U.jsx)(`br`, {}),
      (0, U.jsx)(`a`, {
        href: r.PARTNER_BASE_URL + `doc/store/pricing#5`,
        target: `_blank`,
        children: S(`#PricingDashboard_ApplyGuidelines_Link`),
      }),
      (0, U.jsx)(`br`, {}),
      (0, U.jsx)(`br`, {}),
      !i &&
        (0, U.jsx)(`div`, {
          className: `Bj-cDAje8jA-`,
          children: S(`#PricingDashboard_ApplyGuidelines_Instructions2`),
        }),
      (0, U.jsx)(`div`, {
        className: K,
        children: S(`#PricingDashboard_ApplyGuidelines_Assurance`),
      }),
      (0, U.jsx)(`br`, {}),
      (0, U.jsx)(G, { bHideTour: !0 }),
    ],
  });
}
var Ee = `CTciUzDmA1I-`,
  q = new l(`price-grid-cell-popout-elements`);
function J(e) {
  let { hoverKey: t, className: r, renderHover: i } = e,
    a = n(Ee, r),
    o = H.useRef(void 0),
    s = H.useCallback(() => {
      q.HideElement(o.current.ownerDocument, t);
    }, [t]);
  return (0, U.jsx)(`div`, {
    ref: o,
    tabIndex: -1,
    className: a,
    onFocus: (e) => {
      e.target.focus();
      let n = (0, U.jsx)(x, {
        target: o.current,
        direction: `top`,
        bEnablePointerEvents: !0,
        nBodyDistance: 0,
        onClick: s,
        children: i(),
      });
      q.ShowElement(o.current.ownerDocument, n, t);
    },
    onBlur: () => {
      q.HideElement(o.current.ownerDocument, t, 100);
    },
    children: (0, U.jsx)(g, {}),
  });
}
var De = `jkgPfypIl3g-`,
  Oe = `lZZ9kI2m4XE-`,
  ke = `Tgfbrh9a7xM-`,
  Ae = `iduas5SBB-M-`,
  je = `Nz97KnFhx5s-`,
  Me = `SLXEdmwQBlU-`,
  Ne = `id6f-X9evAA-`,
  Pe = `wTLGaPMbbuo-`,
  Fe = `KFTKJXXW01k-`,
  Ie = `wfA7TOLqp5Y-`,
  Le = `LRKE3JBYM9I-`,
  Re = `tIHLL-OD3Gs-`,
  ze = `idZ4p4sm8E0-`,
  Y = `CQHVqiaz0dY-`,
  Be = `_9XRS2xOl1A4-`,
  Ve = `_5wYYMpXLWKI-`,
  He = `wgrJtAuBnVo-`,
  Ue = `ApmhLbw5J-w-`,
  We = `_9-uVcACf610-`,
  Ge = `X-xPX0y9VTQ-`,
  Ke = `ggjasVwKzDg-`,
  qe = `CDfJP287RU0-`,
  Je = `K2BEBFwTOYM-`,
  Ye = `qAyHg--sDi8-`,
  Xe = `SuCGD7foB9c-`,
  Ze = `n7iJ3z9O75E-`,
  Qe = `ovxCFLyPyjY-`,
  X = `m6LIoSRASE8-`,
  $e = `wkBMybv4xw0-`,
  et = `ryBEtg-5OlI-`,
  tt = `V-J1acv8jWY-`,
  nt = `Xs4vx3d-VjA-`,
  rt = `ieRHKoMhCPk-`,
  it = `y7JuVW5N7Ks-`,
  at = `nT9r551qk-A-`,
  ot = `UCalEMrUHCE-`,
  st = `_9h68RuMTsa0-`,
  ct = `M5FxdTP2dX0-`,
  lt = `KUVnNneRkyE-`,
  ut = `Z-lk2fvvlY8-`,
  dt = `m6tQidvlwyU-`;
function Z(e) {
  let { rgLocalPriceOverrides: t } = e,
    [n, r] = H.useState(t.length < 9);
  return (0, U.jsx)(`div`, {
    className: Ue,
    children: n
      ? (0, U.jsx)(`div`, {
          className: Ge,
          children: t.map((e) =>
            (0, U.jsx)(ft, { override: e }, `${e.packageID}_${e.strPriceKey}`),
          ),
        })
      : (0, U.jsx)(s, {
          onClick: () => r(!0),
          className: We,
          children: S(`#PackageGrid_SeePendingChanges`),
        }),
  });
}
function ft(e) {
  let { override: t } = e,
    { packageID: r, strPriceKey: i, nPriceInCents: a, nOldPriceInCents: o } = t,
    s = j(r),
    [c, l, d] = L(o, i),
    [p, m, ee] = L(a, i),
    h = se(i),
    { nMinPriceInCents: te, nMaxPriceInCents: g } = I(r, i),
    _ = a < te || (!!g && a > g);
  return (0, U.jsxs)(`div`, {
    className: n(Je),
    children: [
      (0, U.jsx)(f, {
        toolTipContent: h,
        direction: `top`,
        className: Qe,
        strTooltipClassname: ot,
        children: i,
      }),
      (0, U.jsx)(f, {
        toolTipContent: `${r}: ${s}`,
        direction: `overlay`,
        className: Ye,
        strTooltipClassname: ot,
        children: s,
      }),
      _
        ? (0, U.jsx)(me, { packageID: r, strPriceKey: i })
        : (0, U.jsx)(he, { nPriceInCents: a, nSavedPriceInCents: o }),
      (0, U.jsxs)(`div`, {
        className: Ke,
        children: [
          (0, U.jsx)(`div`, { className: X, children: c }),
          (0, U.jsx)(`span`, { className: Xe, children: l }),
          (0, U.jsx)(`div`, { className: $e, children: d }),
        ],
      }),
      (0, U.jsx)(`span`, {
        className: et,
        children: (0, U.jsx)(u, { angle: 90 }),
      }),
      (0, U.jsxs)(`div`, {
        className: qe,
        children: [
          (0, U.jsx)(`div`, { className: X, children: c }),
          (0, U.jsx)(`span`, { className: Ze, children: m }),
          (0, U.jsx)(`div`, { className: $e, children: d }),
        ],
      }),
    ],
  });
}
function pt(e) {
  let { closeModal: t, packageID: n, bPackageVisible: r } = e,
    i = le(n),
    a = i.some((e) => e.nPriceInCents > e.nOldPriceInCents),
    o = ht(n, a),
    {
      fnPublish: s,
      ePublishState: c,
      strPublishError: l,
      bBlockedByCooldown: u,
    } = mt(n),
    d = o == 4 || u,
    f = H.useCallback(async () => {
      (await s()) && t?.();
    }, [s, t]),
    p;
  if (o == 3)
    p = D(
      `#PricingDashboard_PriceProposal_Publish_FailedToLoad`,
      (0, U.jsx)(`div`, {}),
      (0, U.jsx)(`div`, {}),
    );
  else if (d) {
    let e = (0, U.jsx)(b, {
      href: `https://partner.steamgames.com/doc/store/pricing`,
    });
    p = (0, U.jsxs)(U.Fragment, {
      children: [
        (0, U.jsx)(`div`, {
          children: S(`#PricingDashboard_PriceProposal_Publish_CooldownError1`),
        }),
        (0, U.jsx)(`div`, {
          children: D(
            `#PricingDashboard_PriceProposal_Publish_CooldownError2`,
            e,
          ),
        }),
        (0, U.jsx)(`div`, {
          children: S(`#PricingDashboard_PriceProposal_Publish_CooldownError3`),
        }),
        (0, U.jsx)(`div`, {
          children: (0, U.jsxs)(`ol`, {
            children: [
              (0, U.jsx)(`li`, {
                children: S(
                  `#PricingDashboard_PriceProposal_Publish_CooldownError3a`,
                ),
              }),
              (0, U.jsx)(`li`, {
                children: S(
                  `#PricingDashboard_PriceProposal_Publish_CooldownError3b`,
                ),
              }),
            ],
          }),
        }),
      ],
    });
  } else
    c == 3 &&
      (p =
        l ||
        D(
          `#PricingDashboard_PriceProposal_Publish_FailedToPublish`,
          (0, U.jsx)(`div`, {}),
          (0, U.jsx)(`div`, {}),
        ));
  if (p) {
    let e = S(
      r
        ? `#PricingDashboard_PriceProposal_Publish_Title`
        : `#PricingDashboard_StageNewPrices_title`,
    );
    return (
      d && (e = S(`#PricingDashboard_PriceProposal_Publish_CantPublishTitle`)),
      (0, U.jsx)(_, {
        strTitle: e,
        bAlertDialog: !0,
        onOK: t,
        onCancel: t,
        closeModal: t,
        children: (0, U.jsx)(`div`, { className: at, children: p }),
      })
    );
  }
  let m = o == 1 || c == 1;
  return (0, U.jsxs)(_, {
    strTitle: S(
      r
        ? `#PricingDashboard_PriceProposal_Publish_Title`
        : `#PricingDashboard_StageNewPrices_title`,
    ),
    bAlertDialog: !1,
    strOKButtonText: S(
      r
        ? `#PricingDashboard_PriceProposal_Publish_Button`
        : `#PricingDashboard_StageNewPrices_ok`,
    ),
    bOKDisabled: m,
    bCancelDisabled: m,
    bDestructiveWarning: !0,
    bCloseAfterOK: !1,
    onOK: f,
    onCancel: t,
    closeModal: t,
    children: [
      m && (0, U.jsx)(de, { position: `center` }),
      !m &&
        (0, U.jsxs)(U.Fragment, {
          children: [
            w(
              r
                ? `#PricingDashboard_PriceProposal_Publish_Explanation`
                : `#PricingDashboard_StageNewPrices_desc_Timing`,
              i.length,
            ),
            !r &&
              (0, U.jsx)(`div`, {
                className: `IOfxER8mFb4-`,
                children: S(`#PricingDashboard_StageNewPrices_NoStoreChange`),
              }),
            P(n) &&
              a &&
              (0, U.jsx)(`div`, {
                className: `Xloihdj9v2Y-`,
                children: S(
                  `#PricingDashboard_PriceProposal_Publish_CooldownWarning`,
                ),
              }),
            (0, U.jsx)(Z, { rgLocalPriceOverrides: i }),
          ],
        }),
    ],
  });
}
function mt(e) {
  let t = k(),
    [n, r] = H.useState(0),
    [i, a] = H.useState(void 0),
    [o, s] = H.useState(!1);
  return {
    fnPublish: H.useCallback(async () => {
      (r(1), a(void 0), s(!1));
      let n = await t(e);
      if (n.success != 1) {
        let e = n.success == 40;
        return (a(e ? n.msg : void 0), s(e && !!n.cooldown), r(3), !1);
      }
      return (r(2), !0);
    }, [r, t, e]),
    ePublishState: n,
    strPublishError: i,
    bBlockedByCooldown: o,
  };
}
function ht(e, t) {
  let [n, r] = H.useState(void 0),
    i = B(),
    a = fe(60);
  return (
    H.useEffect(() => {
      t &&
        (r(void 0),
        i([e], void 0, 6e4).then(async (e) => {
          r(e);
        }));
    }, [t, e, r, i]),
    t
      ? n == null
        ? 1
        : n == 1
          ? z(e).every((e) => e.rtStartDate > a + ve || e.rtEndDate < a)
            ? 2
            : 4
          : 3
      : 2
  );
}
function gt(e) {
  let { packageID: t, bShowCancel: r } = e,
    i = A(t),
    a = N(t),
    o = a && ge(a.rtSubmitted),
    [s, c] = ye(a?.submitterID),
    l = c ? c.persona_name : a?.submitterID,
    u = `PackageMore_` + t,
    d = null,
    p = null,
    m = null;
  i
    ? ((d = je),
      (m = S(`#PricingDashboard_PriceProposal_NeedsReview_ttip`)),
      (p = S(`#PricingDashboard_PriceProposal_NeedsReview`)))
    : a?.eState == 1 && a.bPartnerWillPublish
      ? ((d = Ne),
        (m = S(
          `#PricingDashboard_PriceProposal_WaitingForReview_PartnerWillPublish_ttip`,
          l,
          o,
        )),
        (p = S(
          `#PricingDashboard_PriceProposal_WaitingForReview_PartnerWillPublish`,
        )))
      : a?.eState == 1 && !a.bPartnerWillPublish
        ? ((d = Me),
          (m = S(
            `#PricingDashboard_PriceProposal_WaitingForReview_AutoPublish_ttip`,
            l,
            o,
          )),
          (p = (0, U.jsxs)(`div`, {
            children: [
              S(`#PricingDashboard_PriceProposal_WaitingForReview`),
              (0, U.jsx)(`br`, {}),
              (0, U.jsx)(`span`, {
                children: S(
                  `#PricingDashboard_PriceProposal_WaitingForReview_AutoPublish`,
                ),
              }),
            ],
          })))
        : a?.eState == 4
          ? ((d = Pe),
            (m = S(
              M(t)
                ? `#PricingDashboard_PriceProposal_Approved_ttip`
                : `#PricingDashboard_PriceProposal_Approved_Stage_ttip`,
            )),
            (p = (0, U.jsx)(bt, { packageID: t })))
          : ((d = Ae),
            (m = S(`#PricingDashboard_PriceProposal_NoneInFlight_ttip`)),
            (p = S(`#PricingDashboard_PriceProposal_NoneInFlight`)));
  let ee = () => (0, U.jsx)(xt, { packageID: t }),
    h = r && (i || !!a);
  return (0, U.jsxs)(`div`, {
    className: n(De, d),
    children: [
      (0, U.jsxs)(f, {
        toolTipContent: m,
        className: Oe,
        children: [(0, U.jsx)(`div`, { className: ke }), p],
      }),
      h && (0, U.jsx)(J, { hoverKey: u, className: void 0, renderHover: ee }),
    ],
  });
}
function _t(e) {
  let t = N(e),
    n = M(e);
  return t
    ? t.eState == 4
      ? n
        ? {
            bApproved: !0,
            strLabel: `#PricingDashboard_ProposedPrice_Status_Approved`,
            strMessage: `#PricingDashboard_ProposedPrice_CallOut_Approved`,
          }
        : {
            bApproved: !0,
            strLabel: `#PricingDashboard_ProposedPrice_Status_Approved_Stage`,
            strMessage: `#PricingDashboard_ProposedPrice_CallOut_Approved_Stage`,
          }
      : t.bPartnerWillPublish
        ? {
            bApproved: !1,
            strLabel: `#PricingDashboard_ProposedPrice_Status_InReview`,
            strMessage: n
              ? `#PricingDashboard_ProposedPrice_CallOut_InReview`
              : `#PricingDashboard_ProposedPrice_CallOut_InReview_Stage`,
          }
        : {
            bApproved: !1,
            strLabel: `#PricingDashboard_ProposedPrice_Status_InReview_AutoPublish`,
            strMessage: `#PricingDashboard_ProposedPrice_CallOut_InReview_AutoPublish`,
          }
    : null;
}
function vt(e) {
  let t = _t(e.packageID);
  return t
    ? (0, U.jsx)(O, {
        size: `4`,
        color: t.bApproved ? `text-success` : `text-warning`,
        children: S(t.strMessage),
      })
    : null;
}
function yt(e) {
  let t = _t(e.packageID);
  return t
    ? (0, U.jsx)(O, {
        size: `3`,
        color: t.bApproved ? `text-success` : `text-warning`,
        children: S(t.strLabel),
      })
    : null;
}
function bt(e) {
  let { packageID: t } = e,
    [n, r, i] = a(),
    o = M(t);
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(v, {
        onClick: r,
        children: S(
          o
            ? `#PricingDashboard_PriceProposal_PublishDialog_Button`
            : `#PricingDashboard_StageNewPrices`,
        ),
      }),
      (0, U.jsx)(R, {
        active: n,
        children: (0, U.jsx)(pt, {
          packageID: t,
          bPackageVisible: o,
          closeModal: i,
        }),
      }),
    ],
  });
}
function xt(e) {
  let { packageID: t } = e,
    n = A(t),
    r = re(t),
    i = N(t),
    a = ce(t);
  return (0, U.jsx)(`div`, {
    className: _e,
    children: (0, U.jsxs)(`div`, {
      className: pe,
      children: [
        n &&
          (0, U.jsx)(`div`, {
            className: `dIR-rFd35NQ-`,
            onClick: r,
            children: S(`#PricingDashboard_RevertAllPackage`),
          }),
        !!i &&
          (0, U.jsx)(`div`, {
            className: `dIR-rFd35NQ-`,
            onClick: a,
            children: S(`#PricingDashboard_CancelPriceProposal`),
          }),
      ],
    }),
  });
}
function St(e) {
  let { closeModal: t } = e,
    n = F(),
    r = oe();
  return (0, U.jsxs)(_, {
    strTitle: S(`#PackageGrid_DiscardChangesTitle`),
    strOKButtonText: S(`#PackageGrid_DiscardChangesButton`),
    onOK: r,
    bDestructiveWarning: !0,
    closeModal: t,
    children: [
      w(`#PricingDashboard_DiscardChangesExplanation`, n.length),
      (0, U.jsx)(Z, { rgLocalPriceOverrides: n }),
    ],
  });
}
var Q = 30,
  Ct = 40;
function wt(e) {
  let { bReloadPageOnSave: t } = e,
    r = F()?.length ?? 0,
    i = r > 0,
    [o, c, l] = a(),
    [u, d, f] = a();
  return (0, U.jsxs)(`div`, {
    className: n(Fe, i && `wfA7TOLqp5Y-`),
    children: [
      (0, U.jsx)(`div`, {
        className: Le,
        children: w(`#PackageGrid_PendingChangeCount`, r),
      }),
      (0, U.jsxs)(`div`, {
        className: ze,
        children: [
          (0, U.jsx)(s, {
            onClick: c,
            disabled: r == 0,
            className: n(Y, Be),
            children: S(`#PackageGrid_SaveChangesDialogButton`),
          }),
          (0, U.jsx)(R, {
            active: o,
            children: (0, U.jsx)($, { closeModal: l, bReloadPageOnSave: t }),
          }),
          (0, U.jsx)(s, {
            className: Y,
            onClick: d,
            children: S(`#PackageGrid_DiscardChangesDialogButton`),
          }),
          (0, U.jsx)(R, {
            active: u,
            children: (0, U.jsx)(St, { closeModal: f }),
          }),
        ],
      }),
    ],
  });
}
function Tt() {
  return H.useCallback(
    (e, t) => h((0, U.jsx)($, { strContinueUrl: t }), o(e)),
    [],
  );
}
function Et(e) {
  return e
    .filter((e) => e.nPriceInCents > e.nOldPriceInCents)
    .map((e) => e.packageID);
}
function Dt(e) {
  let [t, n] = H.useState(void 0),
    r = B(),
    i = fe(60);
  return (
    H.useEffect(() => {
      n(void 0);
      let t = Et(e);
      t.length > 0
        ? r(t, void 0, 6e4).then((e) => {
            n(e);
          })
        : n(1);
    }, [n, e, r]),
    H.useMemo(() => {
      if (t === void 0) return null;
      if (t != 1) return { days: 0, loadFailed: !0 };
      let n = 2 ** 53 - 1,
        r = Et(e);
      for (let e of r) {
        let t = z(e);
        for (let e of t) {
          if (e.rtStartDate < i) continue;
          let t = Math.floor((e.rtStartDate - i) / E.PerDay);
          n = Math.min(n, t);
        }
      }
      return { days: n, loadFailed: !1 };
    }, [t, i, e])
  );
}
var Ot = 5;
function kt(e) {
  let { rgViolations: t } = e;
  if (t.length == 0) return null;
  let n = t.slice(0, Ot),
    r = t.length - n.length,
    i = (0, U.jsx)(b, {
      href: `https://partner.steamgames.com/doc/store/pricing`,
    });
  return (0, U.jsxs)(`div`, {
    className: Ve,
    children: [
      n.map((e) =>
        (0, U.jsx)(
          `div`,
          {
            className: He,
            children: S(
              e.bTooLow
                ? `#PricingDashboard_PreviewWarning_TooLow`
                : `#PricingDashboard_PreviewWarning_TooHigh`,
              j(e.packageID),
              e.strPriceKey,
              L(e.nPriceInCents, e.strPriceKey).join(``),
              L(e.nLimitInCents, e.strPriceKey).join(``),
            ),
          },
          `${e.packageID}_${e.strPriceKey}`,
        ),
      ),
      r > 0 &&
        (0, U.jsx)(`div`, {
          className: `wgrJtAuBnVo-`,
          children: w(`#PricingDashboard_PreviewWarning_MorePriceProblems`, r),
        }),
      (0, U.jsx)(`div`, {
        className: He,
        children: D(`#PricingDashboard_PreviewWarning_SeeRules`, i),
      }),
    ],
  });
}
function $(e) {
  let { closeModal: t, strContinueUrl: n, bReloadPageOnSave: r } = e,
    i = F(),
    a = oe(),
    [o, s] = H.useState(void 0),
    l = Dt(i);
  if (!l) return null;
  let u = !!n,
    f = S(
      u
        ? `#PackageGrid_NavigationWarning_Title`
        : `#PricingDashboard_SavePricesTitle`,
    ),
    g = w(`#PricingDashboard_SavePricesExplanation`, i.length);
  if (l.loadFailed)
    return (0, U.jsx)(_, {
      strTitle: f,
      bAlertDialog: !0,
      onOK: t,
      onCancel: t,
      closeModal: t,
      children: (0, U.jsx)(`div`, {
        className: at,
        children: D(
          `#PricingDashboard_SavePrices_FailedToLoad`,
          (0, U.jsx)(`div`, {}),
          (0, U.jsx)(`div`, {}),
        ),
      }),
    });
  let v = [],
    y = new Set(),
    b = new Set(),
    x = new Set();
  for (let e of i) {
    let { packageID: t, strPriceKey: n, nPriceInCents: r } = e,
      { nMinPriceInCents: i, nMaxPriceInCents: a } = I(t, n);
    (r < i
      ? v.push({
          packageID: t,
          strPriceKey: n,
          nPriceInCents: r,
          nLimitInCents: i,
          bTooLow: !0,
        })
      : a &&
        r > a &&
        v.push({
          packageID: t,
          strPriceKey: n,
          nPriceInCents: r,
          nLimitInCents: a,
          bTooLow: !1,
        }),
      e.nPriceInCents > e.nOldPriceInCents &&
        (y.add(e.strPriceKey), P(t) && b.add(e.strPriceKey)),
      x.add(e.packageID));
  }
  let C = Array.from(y),
    T = Array.from(b),
    E = ie(x),
    O;
  if (E.length > 0) {
    let e = E.map((e) => j(e));
    O = S(`#PricingDashboad_RequiredPrices`, e.join(`, `));
  }
  let k = v.length > 0 || o === void 0 || E.length != 0,
    A = (e) => {
      n ? (window.location.href = n) : r && !e && window.location.reload();
    },
    M = () => {
      o === void 0
        ? console.error(`Pricing:SaveChangesDialog auto publish undefined`)
        : (e.closeModal(),
          h((0, U.jsx)(Pt, { bAutoPublish: o, fnOnSuccess: A }), window));
    };
  return (0, U.jsx)(ee, {
    title: f,
    onOK: M,
    onCancel: e.closeModal,
    bDestructiveWarning: u,
    closeModal: t,
    children: (0, U.jsxs)(c, {
      className: tt,
      children: [
        (0, U.jsxs)(d, {
          className: nt,
          children: [
            u &&
              (0, U.jsx)(`div`, {
                className: `ABD5cRto1DQ-`,
                children: S(`#PackageGrid_NavigationWarning`),
              }),
            g,
            (0, U.jsx)(kt, { rgViolations: v }),
            O &&
              (0, U.jsxs)(`div`, {
                className: `_5wYYMpXLWKI-`,
                children: [` `, O, ` `],
              }),
            (0, U.jsx)(Z, { rgLocalPriceOverrides: i }),
            (0, U.jsx)(At, {
              rgIncreasedPriceKeys: C,
              rgCooldownPriceKeys: T,
              nextDiscount: l.days,
            }),
            (0, U.jsx)(jt, { value: o, onChange: s, nextDiscount: l.days }),
          ],
        }),
        (0, U.jsx)(m, {
          children: u
            ? (0, U.jsx)(p, {
                strOKText: S(`#Button_Save`),
                onOK: M,
                bOKDisabled: k,
                strUpdateText: S(`#PackageGrid_NavigateWithoutSavingButton`),
                onUpdate: () => {
                  (a(), e.closeModal(), A(!0));
                },
                onCancel: e.closeModal,
              })
            : (0, U.jsx)(te, {
                strOKText: S(`#Button_Save`),
                onOK: M,
                bOKDisabled: k,
                onCancel: e.closeModal,
              }),
        }),
      ],
    }),
  });
}
function At(e) {
  let { rgIncreasedPriceKeys: t, rgCooldownPriceKeys: n, nextDiscount: r } = e,
    i;
  return (
    r < Q
      ? (i = S(`#PricingDashboard_SavePrice_FutureDiscountTooSoon`, Q))
      : r < Ct
        ? (i = S(`#PricingDashboard_SavePrice_FutureDiscountSoon`, r, Q))
        : ((i = S(`#PricingDashboard_SavePrice_CooldownWarning`, Q)), (t = n)),
    t.length == 0
      ? null
      : (0, U.jsxs)(`div`, {
          className: st,
          children: [
            (0, U.jsx)(`div`, {
              className: ct,
              children: (0, U.jsx)(u, { angle: 0 }),
            }),
            (0, U.jsxs)(`div`, {
              className: lt,
              children: [
                (0, U.jsxs)(`div`, {
                  className: void 0,
                  children: [` `, i, ` `],
                }),
                (0, U.jsx)(`div`, {
                  className: ut,
                  children: w(
                    `#PricingDashboard_SavePrice_IncreasedCurrencies`,
                    t.length,
                    t.join(`, `),
                  ),
                }),
              ],
            }),
          ],
        })
  );
}
function jt(e) {
  let { value: t, onChange: n } = e,
    r = () => n(!0),
    i = () => n(!1),
    a = e.nextDiscount <= Q;
  return (0, U.jsxs)(`div`, {
    className: rt,
    children: [
      (0, U.jsx)(y, {
        className: it,
        checked: t === !1,
        onChange: i,
        label: S(`#PricingDashboard_AutoPublish_Disabled`),
      }),
      (0, U.jsx)(y, {
        className: it,
        checked: t === !0,
        disabled: a,
        onChange: r,
        label: S(`#PricingDashboard_AutoPublish_Enabled`),
      }),
    ],
  });
}
var Mt = {
  USD_CIS: `#PricingDashboard_UnappliedProposal_PriceKeyName_USD_CIS`,
  USD_LATAM: `#PricingDashboard_UnappliedProposal_PriceKeyName_USD_LATAM`,
  USD_MENA: `#PricingDashboard_UnappliedProposal_PriceKeyName_USD_MENA`,
  USD_SASIA: `#PricingDashboard_UnappliedProposal_PriceKeyName_USD_SASIA`,
};
function Nt(e) {
  let { response: t, fnResolve: r } = e,
    { unappliedProposal: i, newProposal: a } = t,
    o = C(i.rtSubmitted),
    s = Array.from(
      new Set([
        ...Object.keys(a?.prices ?? {}),
        ...Object.keys(i.prices ?? {}),
      ]),
    );
  return (0, U.jsx)(_, {
    className: dt,
    strTitle: S(`#PricingDashboard_UnappliedProposal_Title`),
    strDescription: (0, U.jsxs)(U.Fragment, {
      children: [
        (0, U.jsx)(`p`, {
          children: S(
            `#PricingDashboard_UnappliedProposal_Description`,
            j(i.packageID),
            o,
          ),
        }),
        (0, U.jsx)(`p`, {
          children: S(`#PricingDashboard_UnappliedProposal_Instructions`),
        }),
      ],
    }),
    strOKButtonText: S(`#PricingDashboard_UnappliedProposal_Proceed`),
    strCancelButtonText: S(`#Button_Cancel`),
    onOK: () => r(!0),
    onCancel: () => r(!1),
    bDestructiveWarning: !0,
    children:
      s.length > 0 &&
      (0, U.jsxs)(`table`, {
        className: `eQGCJS38cLQ-`,
        children: [
          (0, U.jsx)(`thead`, {
            children: (0, U.jsxs)(`tr`, {
              children: [
                (0, U.jsx)(`th`, {
                  children: S(`#PricingDashboard_UnappliedProposal_PriceKey`),
                }),
                (0, U.jsx)(`th`, {
                  children: S(
                    `#PricingDashboard_UnappliedProposal_PriceKeyName`,
                  ),
                }),
                (0, U.jsxs)(`th`, {
                  className: `AJ-VLRenOm8-`,
                  children: [
                    S(`#PricingDashboard_UnappliedProposal_UnappliedPrice`),
                    (0, U.jsx)(`br`, {}),
                    S(`#PricingDashboard_UnappliedProposal_SubmittedDate`, o),
                  ],
                }),
                (0, U.jsx)(`th`, {
                  children: S(`#PricingDashboard_UnappliedProposal_NewPrice`),
                }),
              ],
            }),
          }),
          (0, U.jsx)(`tbody`, {
            children: s.map((e) => {
              let t = Number(i.prices?.[e] ?? 0),
                r = Number(a?.prices?.[e] ?? 0);
              return (0, U.jsxs)(
                `tr`,
                {
                  children: [
                    (0, U.jsx)(`td`, { children: e }),
                    (0, U.jsx)(`td`, { children: Mt[e] ? S(Mt[e]) : se(e) }),
                    (0, U.jsx)(`td`, { children: L(t, e).join(``) }),
                    (0, U.jsx)(`td`, {
                      className: n(t != r && `SDOQ9-PH82Y-`),
                      children: L(r, e).join(``),
                    }),
                  ],
                },
                e,
              );
            }),
          }),
        ],
      }),
  });
}
function Pt(e) {
  let { closeModal: t, bAutoPublish: n, fnOnSuccess: r } = e,
    i = F(),
    a = ae(),
    o = ue(`SaveProgressDialog`),
    [s, c] = H.useState(0),
    [l, u] = H.useState(null),
    [d, f] = H.useState(null),
    p = () => {
      o.cancel(`cancelled by user`);
    },
    m = !n;
  return (
    H.useEffect(() => {
      (async () => {
        let e = Array.from(new Set(i.map((e) => e.packageID)));
        for (let t = 0; t < e.length; t++) {
          c(t);
          let n = e[t],
            r = await a(n, m, !1, o);
          if (o.token.reason) return;
          if (r.unappliedProposal) {
            let e = await new Promise((e) => f({ response: r, fnResolve: e }));
            if ((f(null), !e)) {
              u(S(`#PricingDashboard_UnappliedProposal_Declined`, j(n)));
              return;
            }
            if (((r = await a(n, m, !0, o)), o.token.reason)) return;
          }
          if (r.success != 1) {
            u(
              r.msg && r.success != 10
                ? r.msg
                : S(`#PricingDashboard_SavePricesError`),
            );
            return;
          }
        }
        (c(e.length), r(), t());
      })();
    }, []),
    d
      ? (0, U.jsx)(Nt, { response: d.response, fnResolve: d.fnResolve })
      : (0, U.jsx)(_, {
          strTitle: S(`#PackageGrid_SaveInProgress`),
          bAlertDialog: !!l,
          strOKButtonText: S(l ? `#Button_Close` : `#Button_OK`),
          onOK: l ? t : r,
          onCancel: p,
          closeModal: t,
          bDestructiveWarning: !0,
          children:
            l ??
            (0, U.jsx)(de, {
              position: `center`,
              string: S(`#PricingDashboard_Progress`, s),
            }),
        })
  );
}
export {
  Ce as _,
  yt as a,
  ze as c,
  Ie as d,
  J as f,
  be as g,
  xe as h,
  gt as i,
  Re as l,
  we as m,
  wt as n,
  vt as o,
  Te as p,
  Tt as r,
  Y as s,
  $ as t,
  Fe as u,
  Se as v,
  G as y,
};
