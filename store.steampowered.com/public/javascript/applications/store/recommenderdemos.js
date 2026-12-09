/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, dt as n, et as r } from "./chunk~01cfc309bf.js";
import { A as i, l as a } from "./chunk~4eed35ad1f.js";
import { r as o } from "./chunk~21cdc464a1.js";
import { t as s } from "./chunk~4d16ce5d1a.js";
import { _ as c, i as l } from "./chunk~3720b337f3.js";
import { i as u } from "./chunk~fc8a9e4879.js";
import {
  AS as d,
  Fc as f,
  Hv as p,
  Wv as m,
  _t as h,
  bx as g,
  c as _,
  ex as v,
  fr as y,
  sb as b,
  vx as x,
  x as ee,
  zv as te,
} from "./main.js";
import ne from "./chunk~ec2a077c3e.js";
import { t as re } from "./chunk~4d6f892b8c.js";
import { t as ie } from "./chunk~85f65a382b.js";
var S = e(t()),
  C = e(r()),
  w = `_3qrofBB-aBQ-`,
  T = `xABO8-oxGRA-`,
  E = `fh6Buxcrbt8-`,
  D = `_2j5jZzvpJTE-`,
  O = `LuwmqeZ2qf8-`,
  k = `SqnqFBdriWw-`,
  A = `EMw4B5LOLPc-`,
  j = `CsfvVIa26qA-`,
  M = `_7oh7BX88TCE-`,
  N = `yhi-3P9hR2Y-`,
  P = `CkYKLkUv3Us-`,
  F = `j1a3E4uLIGM-`,
  I = `C-q4MxHJ97w-`,
  L = `pnpXcQv8pmY-`,
  R = `c3fxHWQQlC0-`,
  z = `eVV46lLoBq0-`,
  B = `_07uXB52HKbs-`,
  V = `OPtkpP5fmuc-`,
  H = `qaMMN0bGRU0-`,
  U = `VUSjpUSCHKo-`,
  W = `RXgTvW-0muA-`,
  G = `OZS99odXDBw-`,
  ae = `JnaKPJOaNwY-`,
  K = n();
function q(e) {
  return e.flScore === void 0
    ? e.fWeight
      ? `${(e.fWeight * 100).toFixed(2)}%`
      : ``
    : `Score ${e.flScore.toFixed(3)}`;
}
var J = (e) => {
    let t = i(e.nAppID),
      n = te(t),
      r = m(t),
      a = !!e.price || !!e.bIsFree,
      { data: o } = p(a ? void 0 : t);
    if (!n.data || !r.data) return null;
    let c = re(n.data, `header`);
    return (0, K.jsxs)(`div`, {
      className: B,
      children: [
        (0, K.jsx)(s, {
          id: t,
          children: (0, K.jsx)(`img`, { className: G, src: c }),
        }),
        (0, K.jsxs)(`div`, {
          className: U,
          children: [
            (0, K.jsx)(`div`, { className: W, children: q(e) }),
            (0, K.jsx)(oe, {
              purchaseOption: e.price ?? o,
              bIsFree: e.bIsFree ?? !!r.data.is_free,
            }),
          ],
        }),
      ],
    });
  },
  oe = (e) =>
    e.purchaseOption
      ? (0, K.jsx)(_, {
          purchaseOption: e.purchaseOption,
          size: `inline`,
          legacyStyle: !0,
        })
      : e.bIsFree
        ? (0, K.jsx)(`div`, {
            className: ae,
            children: ee.Localize(`#Price_Free`),
          })
        : null,
  se = 5,
  ce = 940,
  Y = (e) => {
    let t = a(ce);
    return (0, K.jsx)(`div`, {
      className: z,
      children: (0, K.jsx)(o, {
        visibleElements: se,
        disableEdgeWrap: !0,
        screenIsWide: t,
        children: e.children,
      }),
    });
  },
  X = (e) => {
    let [t, n] = S.useState([]),
      [r, i] = S.useState([]);
    return (
      S.useEffect(() => {
        (async () => {
          let t = {
            rec: e.strName,
            max: 40,
            exclude: +!!e.bExclude,
            accountid: e.nAccountID,
          };
          try {
            let e = await C.default.get(
              `${x.STORE_BASE_URL}recommenderdemos/getlist`,
              { params: t, timeout: 1e4 },
            );
            (n(e.data.appids), i(e.data.weights));
          } catch (e) {
            console.error(`Error fetching data`, e);
          }
        })();
      }, [e.strName, e.nAccountID, e.bExclude]),
      (0, K.jsxs)(`div`, {
        className: k,
        children: [
          (0, K.jsx)(`div`, { className: A, children: e.strTitle }),
          (0, K.jsx)(`div`, { className: j, children: e.strSubtitle }),
          (0, K.jsx)(Y, {
            children: t?.map((t, n) =>
              (0, K.jsx)(J, { nAppID: t, fWeight: r[n] }, `${e.strName}_${n}`),
            ),
          }),
        ],
      })
    );
  },
  le = (e) =>
    (0, K.jsxs)(`div`, {
      className: k,
      children: [
        (0, K.jsx)(`div`, { className: A, children: e.strName }),
        (0, K.jsx)(`div`, {
          className: j,
          children: b(`#RecommenderDemos_ReleasedGames`),
        }),
        (0, K.jsx)(Y, {
          children: e.arrPlaytimeAppIDs.map((t, n) =>
            (0, K.jsx)(J, { nAppID: t }, `${e.strName}_${n}`),
          ),
        }),
        (0, K.jsx)(`div`, { className: R }),
        (0, K.jsx)(`div`, {
          className: j,
          children: b(`#RecommenderDemos_UnreleasedGames`),
        }),
        (0, K.jsx)(Y, {
          children: e.arrWishlistAppIDs.map((t, n) =>
            (0, K.jsx)(J, { nAppID: t }, `${e.strName}_${n}`),
          ),
        }),
      ],
    }),
  ue = (e) => {
    let [t, n] = S.useState(void 0);
    return (
      S.useEffect(() => {
        (async () => {
          let t = { max: 40, exclude: +!!e.bExclude, accountid: e.nAccountID };
          try {
            let e = await C.default.get(
              `${x.STORE_BASE_URL}recommenderdemos/getfests`,
              { params: t, timeout: 1e4 },
            );
            n(e.data);
          } catch (e) {
            console.error(`Error fetching data`, e);
          }
        })();
      }, [e.bExclude, e.nAccountID]),
      (0, K.jsx)(`div`, {
        className: void 0,
        children: t?.map((e) =>
          (0, K.jsx)(
            le,
            {
              strName: e.title,
              nStartTime: e.start_date,
              nEndTime: e.end_date,
              arrPlaytimeAppIDs: e.playtime_appids,
              arrWishlistAppIDs: e.wishlist_appids,
            },
            `Fest_${e.name}`,
          ),
        ),
      })
    );
  },
  de = 1,
  fe = { 1: `Publisher`, 2: `Franchise`, 3: `Developer` },
  pe = {
    section_type: `crosspromotesalepage`,
    capsules: [],
    events: [],
    links: [],
    localized_label: [],
    default_label: ``,
  },
  me = (e) => {
    let { sale: t } = e,
      n = fe[t.host] ?? `Creator`;
    return (0, K.jsxs)(`div`, {
      children: [
        (0, K.jsxs)(`div`, {
          className: j,
          children: [
            (0, K.jsx)(`a`, { href: t.url, children: t.name || t.url }),
            ` - ${n} home - Score ${t.score.toFixed(3)}`,
          ],
        }),
        (0, K.jsx)(`div`, {
          className: H,
          children: t.appids.map((e) => (0, K.jsx)(J, { nAppID: e }, e)),
        }),
      ],
    });
  },
  he = (e) => {
    let { sale: t } = e,
      { eventModel: n } = u(t.clan_account_id, t.clan_event_gid),
      r = d(x.LANGUAGE),
      i = c(n, r),
      a = v();
    return (0, K.jsxs)(`div`, {
      children: [
        (0, K.jsx)(`div`, {
          className: j,
          children: `${t.name || t.url} - Score ${t.score.toFixed(3)}`,
        }),
        n &&
          (0, K.jsx)(l, {
            event: n,
            section: pe,
            language: r,
            bInGamepadUI: a,
            placeholderHeight: 300,
            promotedSaleEvent: i,
            nItemsToFeature: t.appids.length,
            children: (0, K.jsx)(`div`, {
              className: `qaMMN0bGRU0-`,
              children: t.appids.map((e) => (0, K.jsx)(J, { nAppID: e }, e)),
            }),
          }),
      ],
    });
  },
  ge = (e) =>
    e.sale.kind === de
      ? (0, K.jsx)(me, { sale: e.sale })
      : (0, K.jsx)(he, { sale: e.sale }),
  _e = (e) => {
    let [t, n] = S.useState(void 0),
      [r, i] = S.useState(void 0);
    return (
      S.useEffect(() => {
        (async () => {
          let t = {
            max_sales: 5,
            max_apps: 5,
            accountid: e.nAccountID,
            include_creator_homes: 1,
          };
          try {
            let e = await C.default.get(
              `${x.STORE_BASE_URL}recommenderdemos/getcreatorsales`,
              { params: t, timeout: 1e4 },
            );
            (n(e.data.sales), i(e.data.error));
          } catch (e) {
            console.error(`Error fetching data`, e);
          }
        })();
      }, [e.nAccountID]),
      (0, K.jsxs)(`div`, {
        className: k,
        children: [
          (0, K.jsx)(`div`, {
            className: A,
            children: b(`#RecommenderDemos_CreatorSales`),
          }),
          (0, K.jsx)(`div`, {
            className: j,
            children: b(`#RecommenderDemos_CreatorSales_Desc`),
          }),
          r && (0, K.jsx)(`div`, { className: `CsfvVIa26qA-`, children: r }),
          (0, K.jsx)(`div`, {
            className: V,
            children: t?.map((e) => (0, K.jsx)(ge, { sale: e }, e.url)),
          }),
        ],
      })
    );
  },
  ve = { no_scheduled: `1` },
  ye = { no_scheduled: `1`, as_anon: `1` },
  Z = (e) => {
    let t = S.useMemo(
      () =>
        e.nAccountID
          ? { ...e.switches, accountid: String(e.nAccountID) }
          : e.switches,
      [e.switches, e.nAccountID],
    );
    return (0, K.jsxs)(`div`, {
      className: k,
      children: [
        (0, K.jsx)(`div`, { className: A, children: e.strTitle }),
        (0, K.jsx)(`div`, { className: j, children: e.strSubtitle }),
        (0, K.jsx)(`div`, {
          className: P,
          children: (0, K.jsx)(ne, { switches: t }),
        }),
        e.children,
      ],
    });
  };
function be(e) {
  let [t, n] = S.useState(void 0);
  return (
    S.useEffect(() => {
      (n(void 0),
        (async () => {
          let t = { accountid: e };
          try {
            let e = await C.default.get(
              `${x.STORE_BASE_URL}recommenderdemos/getrecommendeddiscounts`,
              { params: t, timeout: 1e4 },
            );
            n(e.data);
          } catch (e) {
            console.error(`Error fetching data`, e);
          }
        })());
    }, [e]),
    t
  );
}
function Q(e) {
  return e.length ? e.reduce((e, t) => e + t.base_score, 0) / e.length : 0;
}
function $(e) {
  let t = [`Country: ${e.country_code ?? ``}`],
    n = [
      [`Full`, e.full],
      [`Mini`, e.mini],
      [`Extra`, e.extra],
    ];
  for (let [e, r] of n)
    (t.push(``, `${e} (score, reasons)`),
      r?.forEach((e, n) =>
        t.push(
          `  ${n + 1}. ${e.name} (${e.appid})  ${e.score.toFixed(3)}  ${e.reasons.join(`, `)}`,
        ),
      ));
  for (let n of e.reason_lists ?? [])
    (t.push(
      ``,
      `${n.reason} reason list (base score), average ${Q(n.apps).toFixed(3)}`,
    ),
      n.apps.forEach((e, n) =>
        t.push(
          `  ${n + 1}. ${e.name} (${e.appid})  ${e.base_score.toFixed(3)}`,
        ),
      ));
  return t.join(`
`);
}
var xe = (e) => {
    let { data: t } = e;
    return t?.error
      ? (0, K.jsx)(`div`, { className: j, children: t.error })
      : t
        ? (0, K.jsxs)(K.Fragment, {
            children: [
              (0, K.jsxs)(`details`, {
                className: I,
                children: [
                  (0, K.jsx)(`summary`, {
                    children: `Picks, with scores and reasons (before the carousel drops apps it can't draw and tops up from the reason lists)`,
                  }),
                  (0, K.jsx)(`pre`, { className: F, children: $(t) }),
                ],
              }),
              (0, K.jsxs)(`details`, {
                className: I,
                children: [
                  (0, K.jsx)(`summary`, {
                    children: `Full response, with debug apps`,
                  }),
                  (0, K.jsx)(`pre`, {
                    className: F,
                    children: JSON.stringify(t.response, null, 2),
                  }),
                ],
              }),
            ],
          })
        : null;
  },
  Se = {
    Wishlist: `#RecommenderDemos_DiscountReason_Wishlist`,
    FirstTimeOnSale: `#RecommenderDemos_DiscountReason_FirstTimeOnSale`,
    LargestDiscount: `#RecommenderDemos_DiscountReason_LargestDiscount`,
    EndingSoon: `#RecommenderDemos_DiscountReason_EndingSoon`,
    NewlyOnSale: `#RecommenderDemos_DiscountReason_NewlyOnSale`,
    WellReviewed: `#RecommenderDemos_DiscountReason_WellReviewed`,
    TopSeller: `#RecommenderDemos_DiscountReason_TopSeller`,
    HotDeal: `#RecommenderDemos_DiscountReason_HotDeal`,
    DeepDiscount: `#RecommenderDemos_DiscountReason_DeepDiscount`,
    PopularInRegion: `#RecommenderDemos_DiscountReason_PopularInRegion`,
    JustUpdated: `#RecommenderDemos_DiscountReason_JustUpdated`,
  };
function Ce(e) {
  let t = Se[e];
  return t ? b(t) : e;
}
var we = (e) => {
    let { data: t } = e;
    return (0, K.jsxs)(`div`, {
      className: k,
      children: [
        (0, K.jsx)(`div`, {
          className: A,
          children: b(`#RecommenderDemos_DiscountReasons`),
        }),
        (0, K.jsx)(`div`, {
          className: j,
          children: b(`#RecommenderDemos_DiscountReasons_Desc`),
        }),
        t?.error &&
          (0, K.jsx)(`div`, { className: `CsfvVIa26qA-`, children: t.error }),
        t?.reason_lists?.map((e) =>
          (0, K.jsxs)(
            `div`,
            {
              className: M,
              children: [
                (0, K.jsx)(`div`, {
                  className: N,
                  children: `${Ce(e.reason)} - Average score ${Q(e.apps).toFixed(3)}`,
                }),
                (0, K.jsx)(Y, {
                  children: e.apps.map((e) =>
                    (0, K.jsx)(
                      J,
                      {
                        nAppID: e.appid,
                        flScore: e.base_score,
                        price: e.price,
                        bIsFree: e.is_free,
                      },
                      e.appid,
                    ),
                  ),
                }),
              ],
            },
            e.reason,
          ),
        ),
      ],
    });
  },
  Te = () => {
    let [e, t] = S.useState(!1),
      [n, r] = S.useState(0),
      [i, a] = S.useState(``),
      [o, s] = S.useState(!0),
      c = be(n);
    return g.logged_in
      ? (0, K.jsx)(h, {
          controller: `recommenderdemos`,
          method: `default`,
          feature: `capsule`,
          children: (0, K.jsxs)(`div`, {
            className: T,
            children: [
              (0, K.jsx)(`div`, { className: w, children: `(Valve-Only)` }),
              (0, K.jsxs)(`div`, {
                className: E,
                children: [
                  (0, K.jsxs)(`div`, {
                    className: D,
                    children: [
                      (0, K.jsx)(`input`, {
                        type: `text`,
                        value: i,
                        onChange: (e) => a(e.target.value),
                      }),
                      (0, K.jsx)(y, {
                        className: O,
                        onClick: () => {
                          isNaN(parseInt(i)) || (t(!0), r(parseInt(i)));
                        },
                        children: `Use AccountID`,
                      }),
                      (0, K.jsx)(y, {
                        disabled: !e,
                        className: O,
                        onClick: () => {
                          (t(!1), r(0), a(``));
                        },
                        children: `Clear`,
                      }),
                    ],
                  }),
                  e &&
                    (0, K.jsxs)(`div`, {
                      className: `gh60-zeqs54-`,
                      children: [
                        b(`#RecommenderDemos_OverrideAccountID`),
                        (0, K.jsx)(`div`, {
                          className: `NXkGB7Y5tWc-`,
                          children: n,
                        }),
                      ],
                    }),
                  (0, K.jsxs)(`div`, {
                    className: L,
                    children: [
                      (0, K.jsx)(`input`, {
                        type: `checkbox`,
                        id: `exclude_owned_wishlisted`,
                        checked: o,
                        onChange: () => s(!o),
                      }),
                      (0, K.jsx)(`label`, {
                        htmlFor: `exclude_owned_wishlisted`,
                        children: b(`#RecommenderDemos_Exclude`),
                      }),
                    ],
                  }),
                ],
              }),
              (0, K.jsx)(X, {
                nAccountID: n,
                bExclude: o,
                strName: `WishlistsOneWeek`,
                strTitle: b(`#RecommenderDemos_HotWishlists`),
                strSubtitle: b(`#RecommenderDemos_HotWishlists_Desc`),
              }),
              (0, K.jsx)(X, {
                nAccountID: n,
                bExclude: o,
                strName: `NextFestPopular`,
                strTitle: b(`#RecommenderDemos_NextFestPopular`),
                strSubtitle: b(`#RecommenderDemos_NextFestDesc`),
              }),
              (0, K.jsx)(X, {
                nAccountID: n,
                bExclude: o,
                strName: `NextFestInversePopular`,
                strTitle: b(`#RecommenderDemos_NextFestInversePopular`),
                strSubtitle: b(`#RecommenderDemos_NextFestDesc`),
              }),
              (0, K.jsx)(ue, { nAccountID: n, bExclude: o }),
              (0, K.jsx)(_e, { nAccountID: n }),
              (0, K.jsx)(Z, {
                nAccountID: n,
                switches: ve,
                strTitle: b(`#RecommenderDemos_DiscountsNoScheduled`),
                strSubtitle: b(`#RecommenderDemos_DiscountsNoScheduled_Desc`),
                children: (0, K.jsx)(xe, { data: c }),
              }),
              (0, K.jsx)(Z, {
                switches: ye,
                strTitle: b(`#RecommenderDemos_DiscountsAnonymous`),
                strSubtitle: b(`#RecommenderDemos_DiscountsAnonymous_Desc`),
              }),
              (0, K.jsx)(we, { data: c }),
              (0, K.jsx)(X, {
                nAccountID: n,
                bExclude: o,
                strName: `RecAllTime`,
                strTitle: b(`#RecommenderDemos_RecAllTime`),
                strSubtitle: b(`#RecommenderDemos_Rec_Desc`),
              }),
              (0, K.jsx)(X, {
                nAccountID: n,
                bExclude: o,
                strName: `RecFiveYear`,
                strTitle: b(`#RecommenderDemos_RecFiveYear`),
                strSubtitle: b(`#RecommenderDemos_Rec_Desc`),
              }),
              (0, K.jsx)(X, {
                nAccountID: n,
                bExclude: o,
                strName: `RecTwoYear`,
                strTitle: b(`#RecommenderDemos_RecTwoYear`),
                strSubtitle: b(`#RecommenderDemos_Rec_Desc`),
              }),
              (0, K.jsx)(X, {
                nAccountID: n,
                bExclude: o,
                strName: `RecOneYear`,
                strTitle: b(`#RecommenderDemos_RecOneYear`),
                strSubtitle: b(`#RecommenderDemos_Rec_Desc`),
              }),
              (0, K.jsx)(X, {
                nAccountID: n,
                bExclude: o,
                strName: `RecSixMonths`,
                strTitle: b(`#RecommenderDemos_RecSixMonths`),
                strSubtitle: b(`#RecommenderDemos_Rec_Desc`),
              }),
              (0, K.jsx)(X, {
                nAccountID: n,
                bExclude: o,
                strName: `RecEmbedding`,
                strTitle: b(`#RecommenderDemos_RecEmbedding`),
                strSubtitle: ``,
              }),
            ],
          }),
        })
      : (0, K.jsx)(`div`, {
          className: void 0,
          children: (0, K.jsxs)(`div`, {
            className: void 0,
            children: [
              (0, K.jsx)(`div`, {
                className: void 0,
                children: b(`#LoginText`),
              }),
              (0, K.jsx)(`div`, {
                className: f(`btn_green_white_innerfade`, ` btn_medium`),
                onClick: ie,
                children: (0, K.jsx)(`span`, { children: b(`#LoginButton`) }),
              }),
            ],
          }),
        });
  };
export { Te as default };
