/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import {
  At as e,
  X as t,
  cn as n,
  j as r,
  rt as i,
  vt as a,
} from "./chunk~de7f2df91c.js";
import {
  Ht as o,
  Li as s,
  Pt as c,
  dn as l,
  f as u,
  fr as d,
  in as f,
  l as p,
  qt as m,
  tn as h,
} from "./chunk~1fa4b8f2ff.js";
import { t as g } from "./chunk~ede3e357a2.js";
import { t as _ } from "./chunk~9aa05d2c7d.js";
import { t as v } from "./chunk~6257ebd2d4.js";
import {
  C as y,
  H as b,
  K as x,
  b as S,
  i as C,
  j as ee,
  w,
} from "./chunk~31ad425656.js";
import { R as T } from "./chunk~a825a84845.js";
import { c as te } from "./chunk~a6402cc243.js";
import { r as E, t as ne } from "./chunk~8681f5c764.js";
import { t as re } from "./chunk~f4e4ed5c17.js";
import { t as D } from "./chunk~eefd71512b.js";
import { n as ie } from "./chunk~90fbfc6dc2.js";
import { t as ae } from "./chunk~b3f4ae92bc.js";
var O = n(e()),
  oe = `ZqSK587Dwus-`,
  k = a();
function se(e) {
  let { rgGameProfileColorDefs: t } = e,
    n = t.map((e) =>
      (0, k.jsxs)(
        `div`,
        {
          className: `form_row_flex`,
          children: [
            (0, k.jsxs)(`div`, {
              className: `form_label_flex`,
              children: [`*`, e.strProfileColorLabel],
            }),
            (0, k.jsx)(`div`, { className: `form_data_flex`, children: le(e) }),
          ],
        },
        e.strProfileColorKey,
      ),
    );
  return (0, k.jsx)(`div`, { className: void 0, children: n });
}
function ce(e) {
  let t = e.match(/rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (!t) return null;
  let [, n, r, i] = t;
  return `${n},${r},${i}`;
}
function le(e) {
  let { strKVPrepend: t, bWriteAsRGBOnly: n } = e,
    [r, i] = O.useState(e.strCurrentColor),
    a = O.useRef(void 0),
    { openColorPicker: o } = te();
  return (0, k.jsxs)(k.Fragment, {
    children: [
      (0, k.jsx)(`input`, {
        ref: a,
        type: `text`,
        name: `${t || `item[profile_colors]`}[${e.strProfileColorKey}]`,
        onChange: () => {
          i(a.current.value);
        },
        placeholder: n ? `255,255,255` : `rgba(255, 255, 255, .5)`,
        size: 20,
        value: n ? ce(r) : r,
        readOnly: !0,
      }),
      (0, k.jsx)(`div`, {
        className: oe,
        style: { backgroundColor: `${r}` },
        onClick: (e) => {
          o(e, { color: r, onChange: i, disableAlpha: n });
        },
      }),
    ],
  });
}
var ue = `Y-x6VTwvyUQ-`,
  de = `APYGegQpzRM-`,
  fe = `I-nhfTKTfqg-`,
  pe = `r7ZD2oPYZGM-`,
  me = `Kdw5C6-tBOA-`,
  he = `jBi67BkmuRo-`,
  ge = `wzmr3e5-yEs-`,
  _e = `Qhbtag9BS5U-`,
  A = `OI7RtmQ-dCM-`,
  j = `fXmHt8Nowas-`,
  M = `jcYbkPwNtpc-`,
  N = `q3kcQ5fKQuU-`,
  P = `DyupVTK4aFA-`,
  F = `ozgK83eDmzE-`,
  I = `YM5o4lQjoAA-`,
  ve = `fpGGKKGNA1Y-`,
  ye = `l-KiBaPMWDY-`,
  L = n(re()),
  R = 748,
  z = 896;
function be(e, n) {
  return v({
    mutationFn: async (r) => {
      let {
          rgEditionsToSave: a,
          rgGraphicsToDelete: o,
          mapGraphicsToUpload: s,
          mapAltText: c,
        } = r,
        l = new FormData();
      l.append(`sessionid`, t());
      let u = Math.max(n.length, a.length);
      for (let e = 0; e < u; e++)
        e >= a.length
          ? (l.append(`app[related_items][editions][${e}][packageid]`, ``),
            l.append(`app[related_items][editions][${e}][bundleid]`, ``))
          : a[e].packageid
            ? (l.append(
                `app[related_items][editions][${e}][packageid]`,
                `` + a[e].packageid,
              ),
              l.append(`app[related_items][editions][${e}][bundleid]`, ``))
            : a[e].bundleid
              ? (l.append(`app[related_items][editions][${e}][packageid]`, ``),
                l.append(
                  `app[related_items][editions][${e}][bundleid]`,
                  `` + a[e].bundleid,
                ))
              : console.log(
                  `Tried to save an edition with neither packageid or bundleid.`,
                );
      s.forEach((e, t) => {
        l.append(
          `edition_comparison|edition_comparision|assets|edition_comparison|image|${t}`,
          e,
        );
      });
      for (let e of o)
        l.append(`app[assets][edition_comparison][image][${e}]`, ``);
      c.forEach((e, t) => {
        l.append(`app[assets][edition_comparison][image_alt_text][${t}]`, e);
      });
      let d = `${i.PARTNER_BASE_URL}admin/game/quickupdateajax/${e}`;
      return L.default.post(d, l);
    },
  });
}
var B = class {
  rgSet = new Set();
  constructor(e) {
    for (let t of e) this.rgSet.add(JSON.stringify(t));
  }
  has(e) {
    let t = JSON.stringify(e);
    return this.rgSet.has(t);
  }
  add(e) {
    let t = JSON.stringify(e);
    return (this.rgSet.add(t), this);
  }
  delete(e) {
    let t = JSON.stringify(e);
    return this.rgSet.delete(t);
  }
  get size() {
    return this.rgSet.size;
  }
  *[Symbol.iterator]() {
    for (let e of this.rgSet) yield JSON.parse(e);
  }
};
function xe(e) {
  let [t, n] = (0, O.useState)(`closed`),
    a = e.rgEditions,
    [o, c] = (0, O.useState)(new B(a)),
    l = new Map();
  for (let t of Object.keys(e.rgEditionsComparisonGraphics))
    l.set(t, e.rgEditionsComparisonGraphics[t]);
  let [d, f] = (0, O.useState)(() => {
      let t = new Map();
      for (let n of Object.keys(e.rgEditionsAltText))
        t.set(n, e.rgEditionsAltText[n]);
      return t;
    }),
    [p, m] = (0, O.useState)(l),
    h = Object.keys(e.rgEditionsComparisonGraphics).length > 0,
    g = be(e.nItemId, a),
    _ = new Map();
  for (let t of e.rgCandidates) _.set(t.nId, t);
  let v = null;
  if (
    o.size > 0 &&
    e.nBasePackageId !== -1 &&
    !o.has({ packageid: e.nBasePackageId })
  ) {
    let t = e.rgCandidates.find((t) => t.nId === e.nBasePackageId);
    v = y(
      `#StoreAdmin_EditEditions_MustIncludeCheapestBasePageError`,
      t?.strName,
      e.nBasePackageId,
    );
  }
  let b = async () => {
      let e = new Map();
      p.forEach((t, n) => {
        t instanceof File && e.set(n, t);
      });
      let t = [];
      (l.forEach((e, n) => {
        p.has(n) || t.push(n);
      }),
        g.mutate({
          rgEditionsToSave: Array.from(o),
          mapGraphicsToUpload: e,
          mapAltText: d,
          rgGraphicsToDelete: t,
        }),
        n(`alert`));
    },
    x = () => {
      (c(new B(a)), n(`closed`));
    },
    S = () => {
      (n(`refreshing`), window.location.reload());
    },
    C = O.useId();
  return (0, k.jsxs)(k.Fragment, {
    children: [
      (0, k.jsx)(E, {
        active: t === `editor` || t === `alert`,
        children: (0, k.jsxs)(u, {
          "aria-labelledby": C,
          closeModal: () => n(`closed`),
          children: [
            t === `editor` &&
              (0, k.jsxs)(k.Fragment, {
                children: [
                  (0, k.jsxs)(`div`, {
                    className: `T7v-MZ4cIwI-`,
                    children: [
                      (0, k.jsx)(`h2`, {
                        id: C,
                        children: y(`#StoreAdmin_EditEditions_DialogTitle`),
                      }),
                      g.isPending && (0, k.jsx)(D, {}),
                      !g.isPending &&
                        (0, k.jsxs)(k.Fragment, {
                          children: [
                            v !== null &&
                              (0, k.jsxs)(`div`, {
                                className: `fpGGKKGNA1Y-`,
                                children: [
                                  (0, k.jsx)(s, {}),
                                  (0, k.jsx)(`div`, { children: v }),
                                ],
                              }),
                            (0, k.jsx)(Ce, {
                              rgEditions: o,
                              rgCandidates: e.rgCandidates,
                              setEditions: c,
                            }),
                            (0, k.jsx)(`div`, { className: `vIHobvnT6b0-` }),
                            (0, k.jsx)(we, {
                              mapOriginalImages: l,
                              mapImages: p,
                              setImages: m,
                              mapAltText: d,
                              setAltText: f,
                              bAppHasSteamChinaToolsEnabled:
                                e.bAppHasSteamChinaToolsEnabled,
                            }),
                          ],
                        }),
                    ],
                  }),
                  (0, k.jsxs)(`div`, {
                    className: `O-m7d-IwQ2c-`,
                    children: [
                      (0, k.jsx)(`button`, {
                        className: `btn_green_white_innerfade`,
                        disabled: v !== null,
                        onClick: b,
                        children: y(`#StoreAdmin_EditEditions_SaveButton`),
                      }),
                      (0, k.jsx)(`button`, {
                        onClick: x,
                        children: y(`#StoreAdmin_EditEditions_CancelButton`),
                      }),
                    ],
                  }),
                  (0, k.jsx)(`p`, {
                    className: `gCn-Vxi9VPw-`,
                    children: w(
                      `#StoreAdmin_EditEditions_NeedToPublishNotice`,
                      (0, k.jsx)(`a`, {
                        target: `_blank`,
                        href: `${i.PARTNER_BASE_URL}admin/game/edit/${e.nItemId}?activetab=tab_publish`,
                      }),
                    ),
                  }),
                ],
              }),
            t === `alert` &&
              (0, k.jsx)(k.Fragment, {
                children: (0, k.jsxs)(`div`, {
                  className: void 0,
                  children: [
                    (0, k.jsx)(`h2`, {
                      children: y(`#StoreAdmin_EditEditions_SavingTitle`),
                    }),
                    (0, k.jsxs)(`div`, {
                      className: `_2Euwmvsq7yw-`,
                      children: [
                        g.isPending &&
                          (0, k.jsxs)(k.Fragment, {
                            children: [
                              (0, k.jsx)(D, {}),
                              ` `,
                              y(`#StoreAdmin_EditEditions_Saving`),
                            ],
                          }),
                        !g.isPending &&
                          (0, k.jsx)(`span`, {
                            children: y(`#StoreAdmin_EditEditions_Saved`),
                          }),
                      ],
                    }),
                    (0, k.jsx)(`span`, {
                      className: `_53IA82aOGpo-`,
                      children: w(
                        `#StoreAdmin_EditEditions_NeedToPublishAlert`,
                        (0, k.jsx)(`a`, {
                          target: `_blank`,
                          href: `${i.PARTNER_BASE_URL}admin/game/edit/${e.nItemId}?activetab=tab_publish`,
                        }),
                      ),
                    }),
                    (0, k.jsx)(`div`, {
                      className: `O-m7d-IwQ2c-`,
                      children: (0, k.jsx)(`button`, {
                        onClick: S,
                        children: y(`#StoreAdmin_EditEditions_OK`),
                      }),
                    }),
                  ],
                }),
              }),
          ],
        }),
      }),
      (e.rgCandidates.length > 1 || e.rgEditions.length > 0) &&
        (0, k.jsx)(k.Fragment, {
          children: (0, k.jsxs)(`div`, {
            className: r(`-VtEdw9C43A-`, h && `pBh5PfMTwpg-`),
            children: [
              t === `closed` &&
                (0, k.jsxs)(k.Fragment, {
                  children: [
                    (0, k.jsx)(`button`, {
                      className: void 0,
                      onClick: () => n(`editor`),
                      children: y(
                        `#StoreAdmin_EditEditions_ManageEditionsButton`,
                      ),
                    }),
                    o?.size > 0
                      ? (0, k.jsx)(`span`, {
                          children: y(
                            `#StoreAdmin_EditEditions_ManageEditionsDescription`,
                            o.size,
                          ),
                        })
                      : (0, k.jsx)(`span`, {
                          children: y(
                            `#StoreAdmin_EditEditions_GroupEditionsDescription`,
                          ),
                        }),
                    (0, k.jsx)(`span`, {
                      children: h
                        ? (0, k.jsx)(`span`, {
                            className: r(`_6XZF74-pNFM-`, `icon_check_green`),
                            children: y(
                              `#StoreAdmin_EditEditions_ManageEditions_HasComparisonGraphic`,
                            ),
                          })
                        : y(
                            `#StoreAdmin_EditEditions_ManageEditions_NoComparisonGraphic`,
                          ),
                    }),
                  ],
                }),
              t === `refreshing` &&
                (0, k.jsx)(k.Fragment, {
                  children: (0, k.jsx)(D, { size: `small` }),
                }),
            ],
          }),
        }),
    ],
  });
}
var Se = (e) =>
  e.eType === `bundle` ? { bundleid: e.nId } : { packageid: e.nId };
function Ce(e) {
  let { rgEditions: t, rgCandidates: n, setEditions: a } = e,
    o = new Map();
  for (let t of e.rgCandidates) o.set(t.nId, t);
  let [s, c] = (0, O.useState)(``),
    l = (e, n) => (r) => {
      let i = new B(t);
      (r.target.checked
        ? i.add(e === `package` ? { packageid: n } : { bundleid: n })
        : i.delete(e === `package` ? { packageid: n } : { bundleid: n }),
        a(i));
    },
    u = (e) => {
      let t = e.target.value;
      c(t);
    },
    d = n.filter(
      (e) => e.strName.toLowerCase().indexOf(s.toLowerCase()) !== -1,
    );
  return (0, k.jsxs)(`div`, {
    className: ue,
    children: [
      (0, k.jsx)(`p`, {
        children: w(
          `#StoreAdmin_EditEditions_GroupEditionsIntro`,
          (0, k.jsx)(`a`, {
            target: `_blank`,
            href: `${i.PARTNER_BASE_URL}doc/store/manageeditions`,
          }),
        ),
      }),
      (0, k.jsx)(`br`, {}),
      (0, k.jsx)(`h3`, { children: y(`#StoreAdmin_EditEditions_StepNumber1`) }),
      (0, k.jsx)(`p`, {
        children: y(`#StoreAdmin_EditEditions_SelectEditionsDescription`),
      }),
      (0, k.jsx)(`div`, {
        className: de,
        children: (0, k.jsx)(`input`, {
          type: `text`,
          placeholder: y(`#StoreAdmin_EditEditions_FilterDescription`),
          value: s,
          onChange: u,
        }),
      }),
      (0, k.jsxs)(`table`, {
        children: [
          (0, k.jsx)(`thead`, {
            children: (0, k.jsxs)(`tr`, {
              children: [
                (0, k.jsx)(`td`, {
                  children: y(`#StoreAdmin_EditEditions_ColumnEdition`),
                }),
                (0, k.jsx)(`td`, {
                  children: y(`#StoreAdmin_EditEditions_ColumnPackageTitle`),
                }),
                (0, k.jsx)(`td`, {
                  children: y(`#StoreAdmin_EditEditions_ColumnState`),
                }),
                (0, k.jsx)(`td`, {
                  children: y(`#StoreAdmin_EditEditions_ColumnPrice`),
                }),
              ],
            }),
          }),
          (0, k.jsx)(`tbody`, {
            children: d.map((e) => {
              let n = t.has(Se(e)),
                i = fe;
              return (
                e.strReleaseState === `Released`
                  ? (i = pe)
                  : e.strReleaseState === `Prepurchase`
                    ? (i = me)
                    : e.strReleaseState === `Beta` && (i = he),
                (0, k.jsxs)(
                  `tr`,
                  {
                    className: r(i, void 0),
                    children: [
                      (0, k.jsx)(`td`, {
                        children: (0, k.jsx)(`input`, {
                          type: `checkbox`,
                          onChange: l(e.eType, e.nId),
                          checked: n,
                        }),
                      }),
                      (0, k.jsx)(`td`, { children: e.strName }),
                      (0, k.jsx)(`td`, {
                        children: e.strLocalizedReleaseState,
                      }),
                      (0, k.jsx)(`td`, {
                        dangerouslySetInnerHTML: { __html: e.strPricing },
                      }),
                    ],
                  },
                  e.nId,
                )
              );
            }),
          }),
        ],
      }),
    ],
  });
}
function we(e) {
  let {
      mapOriginalImages: t,
      mapImages: n,
      setImages: r,
      mapAltText: i,
      setAltText: a,
      bAppHasSteamChinaToolsEnabled: o,
    } = e,
    [c, l] = (0, O.useState)(null),
    u = S(e.bAppHasSteamChinaToolsEnabled),
    [d, f] = (0, O.useState)(`english`),
    p = (0, O.useRef)(null),
    m = null;
  if (n.has(d)) {
    let e = n.get(d);
    m = e instanceof File ? URL.createObjectURL(e) : e;
  }
  let h = async (e) => {
      if (e.target.files && e.target.files[0]) {
        let t = e.target.files[0],
          i = await createImageBitmap(t);
        if (i.width !== R || i.height !== z) {
          l(
            y(
              `#StoreAdmin_EditEditions_ImageSizeError`,
              R,
              z,
              i.width,
              i.height,
            ),
          );
          return;
        }
        let a = new Map(n);
        (a.set(d, t), r(a), l(null));
      }
    },
    g = (e) => {
      let t = new Map(i);
      (t.set(d, e.target.value), a(t));
    },
    _ = (e) => {
      (f(e.target.value), l(null));
    },
    v = () => {
      if (n.has(d)) {
        let e = new Map(n);
        (e.delete(d), r(e), l(null));
      }
    },
    b = (e) => (n.has(e) && n.get(e) instanceof File ? A : n.has(e) ? j : M);
  return (0, k.jsxs)(`div`, {
    className: ge,
    children: [
      (0, k.jsx)(`h3`, { children: y(`#StoreAdmin_EditEditions_StepNumber2`) }),
      (0, k.jsx)(`p`, {
        children: y(
          `#StoreAdmin_EditEditions_UploadComparisonGraphicsDescription`,
          R,
          z,
        ),
      }),
      (0, k.jsxs)(`div`, {
        className: _e,
        children: [
          (0, k.jsx)(`input`, {
            type: `file`,
            ref: p,
            onChange: h,
            style: { display: `none` },
          }),
          (0, k.jsx)(`select`, {
            onChange: _,
            className: b(d),
            children: ee(u, (e, t) =>
              (0, k.jsx)(
                `option`,
                { value: t, className: b(t), children: e },
                t,
              ),
            ),
          }),
        ],
      }),
      (0, k.jsx)(`p`, {
        className: ve,
        children:
          c !== null &&
          (0, k.jsxs)(k.Fragment, { children: [(0, k.jsx)(s, {}), c] }),
      }),
      (0, k.jsx)(`div`, {
        className: N,
        onClick: () => p.current?.click(),
        onDragOver: (e) => e.preventDefault(),
        onDrop: async (e) => {
          if (
            (e.preventDefault(),
            e.dataTransfer.files && e.dataTransfer.files[0])
          ) {
            let t = e.dataTransfer.files[0],
              i = await createImageBitmap(t);
            if (i.width !== R || i.height !== z) {
              l(
                y(
                  `#StoreAdmin_EditEditions_ImageSizeError`,
                  R,
                  z,
                  i.width,
                  i.height,
                ),
              );
              return;
            }
            let a = new Map(n);
            (a.set(d, t), r(a), l(null));
          }
        },
        children: m
          ? (0, k.jsxs)(k.Fragment, {
              children: [
                (0, k.jsx)(`div`, {
                  className: P,
                  children: y(`#StoreAdmin_EditEditions_DragAndDropToReplace`),
                }),
                (0, k.jsx)(`img`, { src: m }),
                (0, k.jsx)(`div`, {
                  className: I,
                  children: (0, k.jsx)(`a`, {
                    onClick: v,
                    children: y(`#StoreAdmin_EditEditions_Delete`),
                  }),
                }),
              ],
            })
          : (0, k.jsx)(`div`, {
              className: F,
              children: y(`#StoreAdmin_EditEditions_DragAndDropHere`),
            }),
      }),
      (0, k.jsx)(`h3`, { children: y(`#StoreAdmin_EditEditions_StepNumber3`) }),
      (0, k.jsx)(`label`, {
        htmlFor: `altTextArea`,
        children: (0, k.jsx)(`p`, {
          children: y(`#StoreAdmin_EditEditions_AltTextDescription`),
        }),
      }),
      (0, k.jsx)(`textarea`, {
        id: `altTextArea`,
        className: ye,
        onChange: g,
        value: i.get(d) ?? ``,
      }),
    ],
  });
}
var Te = `r3WKDT6gaqM-`,
  Ee = `_6pN4y6Eg-fg-`,
  De = `bDsnSpZllYc-`,
  V = `MsUBOesTZK0-`,
  Oe = `F2jBiG0GAeU-`,
  ke = `jUTY46ygpic-`,
  Ae = `b4Et6TWZ7Nk-`,
  je = `KcGA2QWdF-Y-`,
  Me = `sUJEEK71BpU-`,
  H = `q6E-QwrC17Q-`,
  U = `sqiADY3xqyI-`,
  Ne = [
    `date_full`,
    `date_month`,
    `date_quarter`,
    `date_year`,
    `text_comingsoon`,
    `text_tba`,
  ],
  Pe = [`date_full`, `date_month`, `date_quarter`];
function W(e) {
  let {
      rtSteamReleaseDate: t,
      value: n,
      onChange: r,
      rgComingSoonOptionOverride: i,
      bExpandedDisplay: a,
    } = e,
    o = !!t,
    s = O.useMemo(
      () => (i || Ne).map((e) => ({ label: T(e, t, null, a), data: e })),
      [t, i, a],
    ),
    l = O.useCallback(
      (e) => {
        r(e.data);
      },
      [r],
    ),
    u = y(
      t ? `#GameEdit_ComingSoon_SelectAnOption` : `#App_Landing_NoDateSelected`,
    );
  return (0, k.jsx)(c, {
    disabled: !o,
    strDefaultLabel: u,
    rgOptions: s,
    selectedOption: o ? n : null,
    onChange: l,
  });
}
var Fe = `iv9J3f-W39U-`,
  Ie = `kR4-ta-b1kc-`,
  Le = `BT0THKP3-3I-`,
  Re = `IJf0HTXRRxo-`,
  ze = `Pm-NM6eIbc0-`,
  Be = `u-ZbXfx3P5Y-`,
  Ve = `uwDMhUXmTLw-`,
  He = `mXBuBv5UBcE-`,
  Ue = `XZk7vfmYCiQ-`;
function We(e) {
  let { appid: t, onClose: n, onCommit: r } = e,
    [i, a] = O.useState(null),
    { data: o, isLoading: s, isLoadingError: c } = Ge(t),
    l = o?.strReleaseState == `prerelease`,
    u = O.useCallback(
      (e, n) => {
        (_.invalidateQueries({ queryKey: [`ReleaseRequest`, t] }), r(e, n, l));
      },
      [t, r, l],
    ),
    d = (0, k.jsx)(Ke, { setOnOKButton: a, onCommit: u });
  return (
    c
      ? (d = (0, k.jsx)(q, {
          strError: y(`#Error_ErrorCommunicatingWithNetwork`),
        }))
      : (s || !o) && (d = (0, k.jsx)(D, {})),
    (0, k.jsx)(G.Provider, {
      value: o,
      children: (0, k.jsx)(Je, { fnSubmit: i, fnCloseModal: n, children: d }),
    })
  );
}
var G = O.createContext(null);
function K() {
  return O.useContext(G);
}
function Ge(e) {
  return g({
    queryKey: [`ReleaseRequest`, e],
    queryFn: async () => {
      let t = await L.default.get(
        `${i.PARTNER_BASE_URL}apprelease/ajaxgetreleaserequest/${e}`,
      );
      if (typeof t.data == `string`) throw `Error loading release status`;
      return { appid: e, ...t?.data };
    },
  });
}
var Ke = O.memo(function (e) {
  let {
      appid: t,
      bCanUpdateComingSoonDate: n,
      rtReleaseDate: r,
      strComingSoonDisplay: a,
    } = K(),
    { setOnOKButton: o, onCommit: s } = e,
    [c, u] = O.useState(r),
    [d, f] = O.useState(a || void 0),
    [p, m] = O.useState(`none`),
    [h, g] = O.useState(),
    _ = O.useCallback((e) => {
      (g(e), m(`none`));
    }, []),
    v = O.useCallback(() => {
      c
        ? d
          ? (m(`submitting`),
            g(null),
            Ze({
              unAppID: t,
              rtReleaseDate: n ? c : null,
              strComingSoonDisplay: d,
            })
              .then(() => {
                (m(`refreshing`), s(c, d));
              })
              .catch((e) => {
                _(e);
              }))
          : _(y(`#App_Landing_ReleaseDate_Error_ComingSoonDisplay`))
        : _(y(`#App_Landing_ReleaseDate_Error_NoDate`));
    }, [t, c, d, n, s, _]);
  return (
    O.useEffect(() => {
      o(p == `none` ? () => v : null);
    }, [v, n, p, o]),
    (0, k.jsxs)(k.Fragment, {
      children: [
        h && (0, k.jsx)(q, { strError: h }),
        (0, k.jsx)(qe, {}),
        (0, k.jsxs)(l, {
          children: [
            (0, k.jsxs)(J, {
              label: y(`#App_Landing_IntendedReleaseDateTitle`),
              children: [
                (0, k.jsx)(Y, { rtSelectedDate: c, setSelectedDate: u }),
                (0, k.jsx)(Ye, {}),
              ],
            }),
            (0, k.jsxs)(J, {
              label: y(`#App_Landing_PublicDateDisplayTitle`),
              children: [
                (0, k.jsx)(W, { rtSteamReleaseDate: c, value: d, onChange: f }),
                (0, k.jsx)(`p`, {
                  children: y(`#App_Landing_ReleaseDateStorePage`),
                }),
                (0, k.jsx)(`p`, {
                  children: y(`#App_Landing_ReleaseDateStoreListing`),
                }),
              ],
            }),
          ],
        }),
        (0, k.jsx)(`div`, {
          className: ze,
          children: w(
            `#App_Landing_NeedHelpWithReleaseDates`,
            (0, k.jsx)(`a`, {
              target: `_blank`,
              href: `${i.PARTNER_BASE_URL}doc/store/coming_soon`,
            }),
            (0, k.jsx)(`a`, {
              target: `_blank`,
              href: `${C()}wizard/HelpWithPublishing`,
            }),
          ),
        }),
        (0, k.jsx)(Xe, {}),
      ],
    })
  );
});
function q(e) {
  let { strError: t } = e;
  return (0, k.jsx)(`div`, { className: Ue, children: t });
}
function qe() {
  let {
    bIsComingSoon: e,
    bIsStorePageReviewed: t,
    bIsWaitingForBuildReview: n,
    bIsFirstSelfPublishingApp: r,
    rtEarliestDate: i,
    bRequiresReleaseWaitingPeriod: a,
  } = K();
  return e && t
    ? n
      ? (0, k.jsx)(X, {
          children: y(`#App_Landing_Release_EarliestDate_BuildReview`),
        })
      : (0, k.jsx)(X, {
          children: y(`#App_Landing_Release_EarliestDate`, x(i)),
        })
    : r && a
      ? (0, k.jsx)(X, {
          children: y(`#App_Landing_Release_EarliestDate_TwoWeeks30Days`),
        })
      : a
        ? (0, k.jsx)(X, {
            children: y(`#App_Landing_Release_EarliestDate_TwoWeeks`),
          })
        : null;
}
function Je(e) {
  let { fnCloseModal: t, fnSubmit: n, children: r } = e,
    { bCanUpdateComingSoonDate: i } = K() || { bCanUpdateComingSoonDate: !0 };
  return (0, k.jsxs)(ne, {
    active: !0,
    className: Fe,
    onDismiss: t,
    children: [
      (0, k.jsx)(h, {
        children: y(
          i
            ? `#App_Landing_Set_Release_Date`
            : `#App_Landing_Change_Release_Date`,
        ),
      }),
      (0, k.jsx)(o, { className: Ie, children: r }),
      (0, k.jsx)(f, {
        bOKDisabled: !n,
        onCancel: t,
        strCancelText: y(`#App_Landing_Requested_Date_Cancel`),
        onOK: n,
        strOKText: y(`#App_Landing_Requested_Date_Update`),
      }),
    ],
  });
}
function J(e) {
  let { label: t, children: n } = e;
  return (0, k.jsxs)(m, {
    className: Le,
    children: [
      (0, k.jsxs)(`div`, { className: Re, children: [t, `:`] }),
      (0, k.jsx)(`div`, { className: Be, children: n }),
    ],
  });
}
function Y(e) {
  let { rtSelectedDate: t, setSelectedDate: n } = e,
    { bCanUpdateComingSoonDate: r, rtEarliestDate: i } = K();
  return (0, k.jsx)(k.Fragment, {
    children: (0, k.jsx)(ae, {
      bWeekdaysOnly: !0,
      bNoDefaultDate: !0,
      disabled: !r,
      nEarliestTime: i,
      fnGetTimeToUpdate: () => t,
      fnSetTimeToUpdate: n,
      className: void 0,
      bShowTimeZone: !0,
      strAlsoShowTimeZone: ie,
    }),
  });
}
function Ye(e) {
  let { bCanUpdateComingSoonDate: t, rtReleaseDate: n } = K();
  return t
    ? (0, k.jsxs)(k.Fragment, {
        children: [
          (0, k.jsx)(`p`, {
            children: y(`#App_Landing_Set_Release_Date_SetIntended`),
          }),
          (0, k.jsx)(`p`, {
            children: y(`#App_Landing_Set_Release_Date_Weekends`),
          }),
          (0, k.jsx)(`p`, {
            children: y(`#App_Landing_Set_Release_Date_PacificTime`),
          }),
        ],
      })
    : (0, k.jsx)(`p`, {
        children: w(
          y(
            `#App_Landing_Set_Release_Date_ComingSoonWarning_CantSet_Desc`,
            x(n),
          ),
          (0, k.jsx)(`a`, {
            href: `${C()}wizard/HelpWithPublishing?issueid=905`,
          }),
        ),
      });
}
function X(e) {
  return (0, k.jsx)(`span`, { className: Ve, children: e.children });
}
function Xe(e) {
  let {
    rtEarliestDate: t,
    strReleaseState: n,
    bCanUpdateComingSoonDate: r,
  } = K();
  return n != `prerelease` || r
    ? null
    : (0, k.jsx)(`div`, {
        className: He,
        children: y(
          `#App_Landing_Set_Release_Date_ComingSoonWarning_CantSet_Note`,
          x(t),
        ),
      });
}
async function Ze(e) {
  let { unAppID: n, rtReleaseDate: r, strComingSoonDisplay: a } = e,
    o = `${i.PARTNER_BASE_URL}apprelease/ajaxupdatereleaserequest/${n}`,
    s = new FormData();
  (s.append(`sessionid`, t()),
    r && s.append(`release_date`, r.toString()),
    s.append(`coming_soon_display`, a));
  let c = await L.default.post(o, s);
  if (!c.data || c.data.success != 1)
    throw y(
      `#Error_Description`,
      c.data?.success,
      c.data?.error_message || `unknown`,
    );
}
var Z = {
    GameEdit: (e, t) => `/admin/game/${e}/${t}`,
    PackageEdit: (e, t) => `/admin/store/${e}/${t}`,
    BundleEdit: (e, t) => `/bundles/${e}/${t}`,
    GameEditByAppID: (e) => `/admin/game/editbyappid/${e}`,
    ReviewPriceProposals: () => `/admin/reviewpricesubmissions/`,
    PackagePricingComparison: () => `/admin/packagepricingcomparison/`,
    PackageLanding: (e) => `/store/packagelanding/${e}`,
    FrontPageEdit: (e) => `/admin/store/pageclusteredit/frontpage/${e}`,
    FrontPageSteamChinaEdit: (e) =>
      `/admin/store/pageclusteredit/frontpage_china/${e}`,
    ContentHubEditor: (e, t) =>
      `/admin/store/pageclusteredit/content_hub_${t}/${e}`,
    StoreAdminCreatorHome: () => `/admin/creatorhome`,
  },
  Qe = [`edit`, `diff`, `revert`, `prepare`, `publish`],
  $e = [
    `package`,
    `packagesave`,
    `packagediff`,
    `packagerevert`,
    `packageprepare`,
    `packagepublish`,
  ],
  et = [`view`, `preparestore`, `revertstore`, `savestore`, `publish`];
function tt(e) {
  let { bIsGameEdit: t, unAppID: n, rgEarliestAdvancedAccessDate: i } = e,
    [a, o] = O.useState(e.rtReleaseDate),
    [s, c] = O.useState(e.strComingSoonDisplay),
    [l, u] = O.useState(!1),
    [f, p] = O.useState(!1),
    m = O.useCallback(() => u(!0), []),
    h = O.useCallback(() => u(!1), []),
    g = O.useCallback((e, t, n) => {
      (o(e), c(t), u(!1), n && p(!0));
    }, []);
  return (0, k.jsxs)(k.Fragment, {
    children: [
      l && (0, k.jsx)(We, { appid: n, onClose: h, onCommit: g }),
      f &&
        (0, k.jsx)(nt, { appid: n, bIsGameEdit: t, closeModal: () => p(!1) }),
      (0, k.jsxs)(`div`, {
        className: r(Te, t && `rWtT1JIPT9Q-`),
        children: [
          (0, k.jsxs)(`div`, {
            className: Ee,
            children: [
              (0, k.jsx)($, {
                label: y(`#App_Landing_SpecifiedReleaseDate`),
                children: (0, k.jsx)(Q, { rtReleaseDate: a }),
              }),
              (0, k.jsx)($, {
                label: y(`#App_Landing_CustomersSeeReleaseDate`),
                children: (0, k.jsx)(`div`, {
                  className: r(H, s ? U : void 0),
                  children: s ? T(s, a) : y(`#App_Landing_UnsetReleaseDate`),
                }),
              }),
            ],
          }),
          (0, k.jsxs)(`div`, {
            className: De,
            onClick: m,
            children: [
              (0, k.jsx)(`div`, { className: r(V, Oe) }),
              (0, k.jsx)(`div`, { className: Ae, children: (0, k.jsx)(d, {}) }),
              (0, k.jsx)(`div`, { className: r(V, ke) }),
            ],
          }),
        ],
      }),
      i * 1e3 > new Date().getTime() &&
        (0, k.jsx)($, {
          label: y(`#App_Landing_EarliestAdvancedAccessDate`),
          children: (0, k.jsx)(Q, { rtReleaseDate: i }),
        }),
    ],
  });
}
function Q(e) {
  let { rtReleaseDate: t } = e;
  return t
    ? (0, k.jsxs)(k.Fragment, {
        children: [
          (0, k.jsx)(`div`, { className: r(H, U), children: x(t) }),
          (0, k.jsx)(`div`, {
            className: r(void 0, U),
            children: b(t, {}, { timeZoneName: `short` }),
          }),
        ],
      })
    : (0, k.jsx)(`div`, {
        className: r(H, void 0),
        children: y(`#App_Landing_UnsetReleaseDate`),
      });
}
function $(e) {
  return (0, k.jsxs)(`div`, {
    className: je,
    children: [
      (0, k.jsx)(`div`, { className: Me, children: e.label }),
      e.children,
    ],
  });
}
function nt(e) {
  let { appid: t, bIsGameEdit: n, closeModal: r } = e,
    i = O.useCallback(() => {
      (n
        ? (window.TabSelect(`tab_publish`), window.scrollTo(0, 0))
        : (window.location.href =
            Z.GameEditByAppID(t.toString()) + `?activetab=tab_publish`),
        r());
    }, [t, n, r]);
  return (0, k.jsx)(E, {
    active: !0,
    children: (0, k.jsx)(p, {
      strTitle: y(`#App_Landing_ReleaseDate_ChangesSaved`),
      strDescription: y(`#App_Landing_Release_PublishStorePrompt`),
      strOKButtonText: y(`#App_Landing_Release_PrepareToPublish`),
      onOK: i,
      strCancelButtonText: y(`#Button_OK`),
      closeModal: r,
    }),
  });
}
export {
  Z as a,
  xe as c,
  $e as i,
  se as l,
  et as n,
  W as o,
  Qe as r,
  Pe as s,
  tt as t,
};
