/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, Nt as n, dt as r, ot as i } from "./chunk~01cfc309bf.js";
import { Da as a, Oa as o, Ra as s, ka as c } from "./chunk~6b8ddcaac8.js";
import { g as l, k as u, t as d, y as f } from "./chunk~4eed35ad1f.js";
import { r as p, t as m } from "./chunk~38061b7abb.js";
import { t as h } from "./chunk~4dd1695ad6.js";
import {
  Bb as g,
  Bc as _,
  Cy as v,
  Dc as y,
  Gc as b,
  Il as x,
  Jv as S,
  Md as C,
  Nd as w,
  Px as T,
  Rc as E,
  SS as D,
  Sx as O,
  Td as k,
  Uc as ee,
  Uv as A,
  Vc as te,
  _S as j,
  bS as M,
  bt as N,
  cb as P,
  cu as F,
  dn as I,
  du as ne,
  gS as L,
  gx as re,
  hS as R,
  hn as z,
  ht as B,
  hx as V,
  in as ie,
  ix as ae,
  ld as oe,
  mr as se,
  oy as ce,
  pu as le,
  ux as ue,
  vS as H,
  wx as de,
  xS as U,
  yS as W,
} from "./main.js";
var G = e(t()),
  fe = `tYEw8zCMszM-`,
  pe = `NCpHzW0zAz4-`,
  me = `_8LSrWZvsPDA-`,
  he = `bUpZq7n9J9M-`,
  ge = `qXndu6aUanY-`,
  K = r();
function _e(e) {
  let {
    className: t,
    showPriorAsActive: n,
    count: r,
    selectedIndex: i,
    fnNavigate: a,
  } = e;
  return (0, K.jsx)(b, {
    "flow-children": `row`,
    className: E(fe, t),
    children: Array.from({ length: r }).map((e, t) =>
      (0, K.jsx)(
        `div`,
        {
          className: E({ [pe]: !0, [me]: n && t < i, [he]: t == i, [ge]: !!a }),
          onClick: a ? () => a(t) : void 0,
        },
        `dot_` + t,
      ),
    ),
  });
}
async function ve(e, t) {
  let n = k(O.STORE_BASE_URL, t, de.country_code);
  return (await (await fetch(n)).json()).rgRecommendedTags || [];
}
function ye() {
  let e = v(),
    t = ue.accountid;
  return i(q(e, t));
}
function q(e, t) {
  return {
    queryKey: be(t),
    queryFn: async () => (t ? await ve(e, t) : []),
    staleTime: 6e5,
  };
}
function be(e) {
  return [`RecommendedTag`, e ?? 0];
}
var xe = `_1wbMyxGnGy8-`,
  Se = `-D61WKs-ZxQ-`,
  Ce = `XUHGRxAX2xY-`,
  we = `NH1MEWmeFeg-`,
  Te = `Ef3pPDTc654-`,
  Ee = `URoGnzLvPas-`,
  De = `T-FsaU490gE-`,
  Oe = `rMfcun2JSm8-`,
  ke = `YVFVQr81mPI-`,
  Ae = `atnaqSRaIew-`,
  je = `LkfujtBIcfQ-`,
  Me = `RmSUNTNiH6o-`,
  Ne = `nVMhmfpEhl0-`,
  Pe = `D-0yhpQ3YbY-`,
  Fe = `_2J2v30O7L10-`,
  Ie = `md8klOzvRXo-`,
  Le = `G80uW2Mpt6o-`,
  Re = `_4KA4WmZc39M-`,
  ze = `lnv5hodvZ5U-`;
function Be(e, t) {
  G.useEffect(() => {
    if (!t || !t.onended || !e) return;
    let n = t.onended,
      r = setTimeout(() => {
        n();
      }, 6e3);
    return () => clearTimeout(r);
  }, [e, t]);
}
function Ve(e, t) {
  G.useEffect(() => {
    if (!e) return;
    let n = () => t(!0),
      r = () => t(!1);
    return (
      e.addEventListener(`play`, n),
      e.addEventListener(`pause`, r),
      () => {
        (e.removeEventListener(`play`, n), e.removeEventListener(`pause`, r));
      }
    );
  }, [t, e]);
}
function He(e, t, n, r) {
  return G.useCallback(() => {
    e == 0
      ? t(!0)
      : e == 1 && n
        ? n.paused
          ? n.play()
          : n.pause()
        : e == 2 && r && (r.IsPaused() ? r.Play() : r.Pause());
  }, [e, n, r, t]);
}
function Ue(e, t, n, r, i, a) {
  let [o, s] = G.useState(!1);
  G.useEffect(() => {
    e && !o
      ? t == 1 && n && r
        ? (n.pause(), s(!0))
        : t == 2 && i && a && (i.Pause(), s(!0))
      : !e && o && (t == 1 && n ? n.play() : t == 2 && i && i.Play(), s(!1));
  }, [t, e, o, r, a, n, i]);
}
var J = new x(`TrailerAppVideo`),
  Y = `bGameHighlightAutoplayDisabled`;
function We(e) {
  let {
      id: t,
      bCurrentlyActive: n,
      autoPlayCookieName: r,
      trailerBaseID: i,
      showScreenshotInsteadOfMainCap: a,
      autoplayCheckboxPosition: o,
      refTogglePlayPause: s,
      bShowAOAutoPlayWarning: c,
      ...l
    } = e,
    [u, d] = G.useState(!1),
    [f, p] = G.useState(!1),
    h = C(),
    v = le(t, i, !0, c),
    { data: y } = S(t),
    { data: x } = A(t),
    T = ee(t),
    D = (c ?? !0) && v && !v.all_ages && h == `masked`,
    O = w(),
    [k, j] = G.useState(!1),
    [M, N] = G.useState(0),
    [F, I] = (0, G.useState)(null),
    [ne, L] = (0, G.useState)(null),
    { bCookieLoaded: R } = Ke(r, n, d),
    z = R;
  (G.useEffect(() => {
    n && z && u && !D && p(!0);
  }, [u, z, n, D]),
    G.useEffect(() => {
      D && f && u && O();
    }, [f, D, u, O]));
  let B = (e) => {
      (re(r ?? Y, String(!e), 3650), d(e), p(e));
    },
    V = He(M, p, ne, F);
  G.useEffect(() => {
    s && (s.current = V);
  }, [V, s]);
  let ie =
    a && T && T.length > 0
      ? te(T[0], `600x338`)
      : x
        ? _(x, `main_capsule`)
        : void 0;
  return (0, K.jsxs)(b, {
    className: Ae,
    onMouseEnter: () => j(!0),
    onMouseLeave: () => j(!1),
    children: [
      (0, K.jsx)(`button`, {
        onClick: V,
        "aria-label": g.Localize(`#SaleTrailerCarousel_PlayPause`),
        children: (0, K.jsx)(`img`, {
          className: E(Re, M != 0 && void 0),
          src: ie,
          alt: ``,
        }),
      }),
      y &&
        (0, K.jsx)(Ze, {
          appID: y.appid,
          bAutoplayVideos: u,
          autoplayCheckboxPosition: o,
          fnSetAutoPlayVideos: B,
        }),
      (0, K.jsx)(m, {
        name: y?.name ?? ``,
        trailerCategory: v?.trailer_category,
        trailerDisplay: M,
        mouseOver: k,
      }),
      (0, K.jsx)(qe, {
        eTrailerDisplay: M,
        setTrailerDisplay: N,
        featuredTrailer: v,
        fnSetMainTrailer: I,
        fnSetMicroTrailer: L,
        loadedAndActive: z && n,
        setVideoShouldStart: p,
        bMouseOverVideo: k,
        id: t,
        fnTogglePlayPause: V,
        bAutoplayVideos: u,
        bVideoShouldStart: f,
        ...l,
      }),
      D &&
        u &&
        (0, K.jsxs)(`div`, {
          className: `pTTlmyp5hVo-`,
          children: [
            (0, K.jsx)(`div`, {
              className: `ERlbHjA197s-`,
              children: P(`#StoreTrailer_AOWarning_1`),
            }),
            (0, K.jsx)(`div`, {
              className: `ERlbHjA197s-`,
              children: P(`#StoreTrailer_AOWarning_2`),
            }),
          ],
        }),
    ],
  });
}
function Ge(e, t) {
  let [n, r] = G.useState(!1);
  return (
    G.useEffect(() => (e && (t(), r(!0)), () => r(!1)), [e, t]),
    { bCookieLoaded: n }
  );
}
function Ke(e, t, n) {
  return Ge(
    t,
    G.useCallback(() => {
      let t = V(e ?? Y);
      n(!(t && t.toLowerCase() === `true`));
    }, [e, n]),
  );
}
function qe(e) {
  let {
      id: t,
      featuredTrailer: n,
      bSkipMicroTrailer: r,
      nFadeRatio: i,
      fnPlayPause: a,
      bRequestPause: o,
      fnComplete: s,
      eTrailerDisplay: c,
      setTrailerDisplay: l,
      fnSetMainTrailer: u,
      fnSetMicroTrailer: d,
      loadedAndActive: p,
      setVideoShouldStart: m,
      fnTogglePlayPause: h,
      bAutoplayVideos: g,
      bVideoShouldStart: _,
    } = e,
    [v, x] = G.useState(!1),
    [C, w] = G.useState(!1),
    [T, E] = G.useState(!1),
    [D, O] = G.useState(!1),
    [k, ee] = (0, G.useState)(null),
    [A, te] = (0, G.useState)(null),
    { data: j } = S(t),
    M = !!n;
  (G.useEffect(() => {
    let e = !1;
    (p && C && M && (e = c === 0 || (c === 1 && !T) || (c === 2 && !D)),
      x(e),
      a?.(g && e));
  }, [a, c, D, T, p, g, C, M]),
    Ve(A, E),
    G.useEffect(() => {
      _ ||
        (l(0),
        x(!1),
        w(!1),
        A && (A.pause(), (A.currentTime = 0)),
        k && (k.Pause(), k.SeekToStart()));
    }, [_, k, A, l]));
  let N = G.useRef(!1);
  (G.useEffect(() => {
    if (p && c === 0) {
      if ((w(!0), _)) {
        if (k) {
          (J.Debug(`Starting microtrailer`), l(1));
          let e = () => Ye(N, l, k);
          r || !A
            ? e()
            : (E(!0), (A.onended = e), Xe(A, `microtrailer`, () => E(!1)));
        }
      } else J.Debug(`Showing image`);
    }
  }, [p, c, r, _, s, l, k, A]),
    Be(T, A),
    G.useEffect(() => {
      p || m(!1);
    }, [p, m]),
    Ue(!!o, c, A, T, k, D));
  let P = (0, G.useCallback)((e) => {
    (d(e), te(e));
  }, []);
  return !j || !j.visible || !n
    ? null
    : (0, K.jsxs)(K.Fragment, {
        children: [
          v &&
            (0, K.jsx)(b, {
              focusable: !0,
              onClick: h,
              className: `z39v7Mbdy8s-`,
              children: (0, K.jsx)(y, {}),
            }),
          n.microtrailer &&
            (0, K.jsx)(`video`, {
              className: X(!0, c),
              ref: P,
              preload: `auto`,
              playsInline: !0,
              muted: !0,
              onClick: h,
              children: (0, K.jsx)(f, { trailer: n }),
            }),
          (0, K.jsx)(Je, {
            trailer: n,
            onRefChange: (e) => {
              (ee(e), u(e));
            },
            eTrailerDisplay: c,
            fadeRatio: i,
            onPlayPauseChange: O,
            onPlaybackEnd: s,
          }),
        ],
      });
}
function Je(e) {
  let {
      trailer: t,
      eTrailerDisplay: n,
      fadeRatio: r,
      onPlayPauseChange: i,
      onPlaybackEnd: a,
      onRefChange: o,
    } = e,
    [s, c] = (0, G.useState)(null);
  (0, G.useEffect)(() => {
    if (r !== void 0 && s) {
      let e = s.GetVolume() * r;
      s.SetVolume(e, !0);
    }
  }, [r, s]);
  let l = n != 2,
    u = X(!1, n),
    d = (0, G.useMemo)(() => ne(t), [t]),
    f = (0, G.useCallback)((e) => {
      (c(e), o(e));
    }, []),
    m = (0, G.useCallback)(() => {
      i(!0);
    }, [i]);
  return (0, K.jsx)(h, {
    children: (0, K.jsx)(`div`, {
      className: u,
      children: (0, K.jsx)(p, {
        ref: f,
        dashManifests: d.rgDashTrailers,
        hlsManifest: d.rgHlsTrailers[0],
        captionManifest: F(t),
        screenshot: ``,
        altText: t.trailer_name,
        forcePause: l,
        muteWhenAutoplayBlocked: !0,
        onPlaybackEnd: a,
        onPlaybackStart: m,
        onPlayPauseChange: i,
      }),
    }),
  });
}
function Ye(e, t, n) {
  e.current ||
    ((e.current = !0), J.Debug(`Starting main trailer`), t(2), n.Play());
}
function Xe(e, t, n) {
  e.play().catch((e) => {
    (n(), J.Warning(`Failed to play ${t}: `, e));
  });
}
function X(e, t) {
  return E({
    [Me]: !0,
    [Pe]: t == 2,
    [Fe]: t == 1,
    [Ie]: t == 0,
    [Ne]: e,
    [Le]: !e,
  });
}
function Ze(e) {
  let {
      appID: t,
      bAutoplayVideos: n,
      fnSetAutoPlayVideos: r,
      autoplayCheckboxPosition: i,
    } = e,
    a = { [i || `top`]: 0 };
  return (0, K.jsx)(K.Fragment, {
    children: (0, K.jsx)(`div`, {
      onClick: (e) => {
        (e.preventDefault(), e.stopPropagation());
      },
      className: ze,
      children: (0, K.jsx)(
        se,
        {
          controlled: !0,
          checked: n,
          className: je,
          style: a,
          label: N.Localize(`#StoreTrailer_AutoPlayVideos`),
          onChange: r,
        },
        t,
      ),
    }),
  });
}
function Qe(e) {
  let {
      appID: t,
      trailerBaseID: n,
      focused: r,
      skipMicroTrailer: i,
      autoPlayCookieName: a,
      showAOAutoPlayWarning: o,
      showScreenshotInsteadOfMainCap: s,
      fadeRatio: c,
      fnPlayPause: l,
      refTogglePlayPause: d,
      bRequestPause: f,
      fnComplete: p,
    } = e,
    m = u(t),
    { data: h } = S(m),
    { data: g } = ce(m),
    { bIsIgnored: _ } = Z(t),
    { bIsWishlisted: v } = Q(t),
    { bIsWishlisted: y } = Q(h?.related_items?.parent_appid),
    [x, C] = z();
  return (0, K.jsxs)(b, {
    className: E(xe, `AppVideoCtn`),
    children: [
      (0, K.jsx)(`div`, {
        className: E(Se, (v || y) && `cIdEvZnHFHs-`),
        children: P(`#Sale_OnWishlist`),
      }),
      x &&
        (0, K.jsx)(I, {
          eDisplay: C,
          className: `ojoUrkK-4ss-`,
          storeItemPlatform: g,
        }),
      (0, K.jsxs)(`div`, {
        className: Ce,
        children: [
          (0, K.jsx)($e, { appID: t }),
          (0, K.jsx)(
            We,
            {
              id: m,
              trailerBaseID: n,
              bCurrentlyActive: r && !_,
              autoplayCheckboxPosition: `top`,
              autoPlayCookieName: a,
              bShowAOAutoPlayWarning: o,
              bSkipMicroTrailer: i,
              nFadeRatio: c,
              showScreenshotInsteadOfMainCap: s,
              fnPlayPause: l,
              refTogglePlayPause: d,
              bRequestPause: f,
              fnComplete: p,
            },
            t,
          ),
        ],
      }),
    ],
  });
}
function Z(e) {
  let t = B(e),
    n = oe(),
    { mutateAsync: r } = d(e, !t, n);
  return { bIsIgnored: t, fnUpdateIgnored: r };
}
function $e(e) {
  let { appID: t } = e,
    n = ae(),
    { bIsIgnored: r, fnUpdateIgnored: i } = Z(t);
  return (0, K.jsx)(`div`, {
    className: E(we, r && `cIdEvZnHFHs-`),
    children: (0, K.jsxs)(`div`, {
      className: E(Te, r && `cIdEvZnHFHs-`),
      children: [
        (0, K.jsx)(`div`, {
          className: Ee,
          children: P(`#SaleTrailerCarousel_Ignored`),
        }),
        (0, K.jsx)(`div`, {
          className: De,
          children: P(`#SaleTrailerCarousel_IgnoredConfirmation`),
        }),
        (0, K.jsxs)(b, {
          className: E(ke, Oe),
          onClick: i,
          children: [
            n && (0, K.jsx)(a, { button: s.X, type: c.Light, size: o.Medium }),
            P(`#SaleTrailerCarousel_Undo`),
          ],
        }),
      ],
    }),
  });
}
function Q(e) {
  let t = !!ie(e),
    n = oe(),
    { mutate: r } = l(e, !t, n);
  return { bIsWishlisted: t, fnUpdateWishlist: r };
}
function et(e) {
  let { data: t } = ye(),
    n = G.useMemo(
      () => new Map((t || []).map((e) => e.tagid).map((e, t) => [e, t])),
      [t],
    ),
    r = G.useMemo(() => new Map(e.map((e, t) => [e, t])), [e]);
  return G.useMemo(
    () =>
      e
        .slice()
        .sort((e, t) =>
          n.has(e) && !n.has(t)
            ? -1
            : !n.has(e) && n.has(t)
              ? 1
              : n.has(e)
                ? n.get(e) - (n.get(t) ?? 0)
                : r.get(e) - r.get(t),
        ),
    [r, n, e],
  );
}
var $ = e(n(), 1),
  tt = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendationid || R(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            recommendationid: {
              n: 1,
              br: H.readUint64String,
              bw: D.writeUint64String,
            },
            review_text: { n: 2, br: H.readString, bw: D.writeString },
            voted_up: { n: 3, br: H.readBool, bw: D.writeBool },
            is_public: { n: 4, br: H.readBool, bw: D.writeBool },
            language: { n: 5, br: H.readString, bw: D.writeString },
            is_in_early_access: { n: 6, br: H.readBool, bw: D.writeBool },
            received_compensation: { n: 7, br: H.readBool, bw: D.writeBool },
            comments_disabled: { n: 8, br: H.readBool, bw: D.writeBool },
            hide_in_steam_china: { n: 9, br: H.readBool, bw: D.writeBool },
            saved_hardware_id: {
              n: 10,
              br: H.readUint64String,
              bw: D.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= W(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return U(e.M(), t, n);
    }
    static fromObject(t) {
      return j(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return L(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      M(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_Update_Request`;
    }
  },
  nt = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), $.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_Update_Response`;
    }
  },
  rt = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.saved_hardware_id || R(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            saved_hardware_id: {
              n: 1,
              br: H.readUint64String,
              bw: D.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= W(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return U(e.M(), t, n);
    }
    static fromObject(t) {
      return j(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return L(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      M(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_BackfillSavedHardware_Request`;
    }
  },
  it = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.num_backfilled || R(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            num_backfilled: { n: 1, br: H.readUint32, bw: D.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= W(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return U(e.M(), t, n);
    }
    static fromObject(t) {
      return j(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return L(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      M(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_BackfillSavedHardware_Response`;
    }
  },
  at = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.reaction_type || R(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            reaction_type: { n: 1, br: H.readUint32, bw: D.writeUint32 },
            count: { n: 2, br: H.readUint32, bw: D.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= W(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return U(e.M(), t, n);
    }
    static fromObject(t) {
      return j(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return L(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      M(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_Recommendation_LoyaltyReaction`;
    }
  },
  ot = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.id || R(e.M()),
        $.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            id: { n: 1, br: H.readEnum, bw: D.writeEnum },
            ranges: { n: 2, c: st, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= W(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return U(e.M(), t, n);
    }
    static fromObject(t) {
      return j(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return L(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      M(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_Recommendation_Tag`;
    }
  },
  st = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.start || R(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            start: { n: 1, br: H.readUint32, bw: D.writeUint32 },
            end: { n: 2, br: H.readUint32, bw: D.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= W(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return U(e.M(), t, n);
    }
    static fromObject(t) {
      return j(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return L(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      M(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_Recommendation_Tag_Range`;
    }
  },
  ct = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendationid || R(e.M()),
        $.Message.initialize(this, t, 0, -1, [27, 40, 54], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            recommendationid: {
              n: 1,
              br: H.readUint64String,
              bw: D.writeUint64String,
            },
            steamid: { n: 2, br: H.readUint64String, bw: D.writeUint64String },
            appid: { n: 3, br: H.readUint32, bw: D.writeUint32 },
            review: { n: 4, br: H.readString, bw: D.writeString },
            time_created: { n: 5, br: H.readUint32, bw: D.writeUint32 },
            time_updated: { n: 6, br: H.readUint32, bw: D.writeUint32 },
            votes_up: { n: 7, br: H.readUint32, bw: D.writeUint32 },
            votes_down: { n: 8, br: H.readUint32, bw: D.writeUint32 },
            vote_score: { n: 9, br: H.readFloat, bw: D.writeFloat },
            language: { n: 10, br: H.readString, bw: D.writeString },
            comment_count: { n: 11, br: H.readUint32, bw: D.writeUint32 },
            voted_up: { n: 12, br: H.readBool, bw: D.writeBool },
            is_public: { n: 13, br: H.readBool, bw: D.writeBool },
            moderator_hidden: { n: 14, br: H.readBool, bw: D.writeBool },
            flagged_by_developer: { n: 15, br: H.readEnum, bw: D.writeEnum },
            report_score: { n: 16, br: H.readUint32, bw: D.writeUint32 },
            steamid_moderator: {
              n: 17,
              br: H.readUint64String,
              bw: D.writeUint64String,
            },
            steamid_developer: {
              n: 18,
              br: H.readUint64String,
              bw: D.writeUint64String,
            },
            steamid_dev_responder: {
              n: 19,
              br: H.readUint64String,
              bw: D.writeUint64String,
            },
            developer_response: { n: 20, br: H.readString, bw: D.writeString },
            time_developer_responded: {
              n: 21,
              br: H.readUint32,
              bw: D.writeUint32,
            },
            developer_flag_cleared: { n: 22, br: H.readBool, bw: D.writeBool },
            written_during_early_access: {
              n: 23,
              br: H.readBool,
              bw: D.writeBool,
            },
            votes_funny: { n: 24, br: H.readUint32, bw: D.writeUint32 },
            received_compensation: { n: 25, br: H.readBool, bw: D.writeBool },
            unverified_purchase: { n: 26, br: H.readBool, bw: D.writeBool },
            review_qualities: {
              n: 27,
              r: !0,
              q: !0,
              br: H.readEnum,
              pbr: H.readPackedEnum,
              bw: D.writeRepeatedEnum,
            },
            weighted_vote_score: { n: 28, br: H.readFloat, bw: D.writeFloat },
            moderation_note: { n: 29, br: H.readString, bw: D.writeString },
            payment_method: { n: 30, br: H.readInt32, bw: D.writeInt32 },
            playtime_2weeks: { n: 31, br: H.readInt32, bw: D.writeInt32 },
            playtime_forever: { n: 32, br: H.readInt32, bw: D.writeInt32 },
            last_playtime: { n: 33, br: H.readInt32, bw: D.writeInt32 },
            comments_disabled: { n: 34, br: H.readBool, bw: D.writeBool },
            playtime_at_review: { n: 35, br: H.readInt32, bw: D.writeInt32 },
            approved_for_china: { n: 36, br: H.readBool, bw: D.writeBool },
            ban_check_result: { n: 37, br: H.readEnum, bw: D.writeEnum },
            refunded: { n: 38, br: H.readBool, bw: D.writeBool },
            account_score_spend: { n: 39, br: H.readInt32, bw: D.writeInt32 },
            reactions: { n: 40, c: at, r: !0, q: !0 },
            ipaddress: { n: 41, br: H.readString, bw: D.writeString },
            hidden_in_steam_china: { n: 42, br: H.readBool, bw: D.writeBool },
            steam_china_location: {
              n: 43,
              br: H.readString,
              bw: D.writeString,
            },
            category_ascii_pct: { n: 44, br: H.readUint32, bw: D.writeUint32 },
            category_meme_pct: { n: 45, br: H.readUint32, bw: D.writeUint32 },
            category_offtopic_pct: {
              n: 46,
              br: H.readUint32,
              bw: D.writeUint32,
            },
            category_uninformative_pct: {
              n: 47,
              br: H.readUint32,
              bw: D.writeUint32,
            },
            category_votefarming_pct: {
              n: 48,
              br: H.readUint32,
              bw: D.writeUint32,
            },
            deck_playtime_at_review: {
              n: 49,
              br: H.readInt32,
              bw: D.writeInt32,
            },
            is_bot_review_pct: { n: 50, br: H.readUint32, bw: D.writeUint32 },
            positivity_pct: { n: 51, br: H.readUint32, bw: D.writeUint32 },
            tags_with_ranges: { n: 54, c: ot, r: !0, q: !0 },
            saved_hardware_id: {
              n: 56,
              br: H.readUint64String,
              bw: D.writeUint64String,
            },
            hardware_cluster_id: {
              n: 57,
              br: H.readUint64String,
              bw: D.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= W(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return U(e.M(), t, n);
    }
    static fromObject(t) {
      return j(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return L(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      M(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `RecommendationDetails`;
    }
  },
  lt = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || R(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { appid: { n: 1, br: H.readUint32, bw: D.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= W(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return U(e.M(), t, n);
    }
    static fromObject(t) {
      return j(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return L(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      M(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_GetFriendsRecommendedApp_Request`;
    }
  },
  ut = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountids_recommended || R(e.M()),
        $.Message.initialize(this, t, 0, -1, [1, 3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            accountids_recommended: {
              n: 1,
              r: !0,
              q: !0,
              br: H.readUint32,
              pbr: H.readPackedUint32,
              bw: D.writeRepeatedUint32,
            },
            accountids_not_recommended: {
              n: 3,
              r: !0,
              q: !0,
              br: H.readUint32,
              pbr: H.readPackedUint32,
              bw: D.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= W(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return U(e.M(), t, n);
    }
    static fromObject(t) {
      return j(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return L(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      M(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_GetFriendsRecommendedApp_Response`;
    }
  },
  dt = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.requests || R(e.M()),
        $.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { requests: { n: 1, c: ft, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= W(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return U(e.M(), t, n);
    }
    static fromObject(t) {
      return j(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return L(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      M(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_GetIndividualRecommendations_Request`;
    }
  },
  ft = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || R(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: H.readUint64String, bw: D.writeUint64String },
            appid: { n: 2, br: H.readUint32, bw: D.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= W(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return U(e.M(), t, n);
    }
    static fromObject(t) {
      return j(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return L(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      M(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_GetIndividualRecommendations_Request_RecommendationRequest`;
    }
  },
  pt = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendations || R(e.M()),
        $.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { recommendations: { n: 1, c: ct, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= W(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return U(e.M(), t, n);
    }
    static fromObject(t) {
      return j(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new $.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return L(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      M(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_GetIndividualRecommendations_Response`;
    }
  },
  mt;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`UserReviews.Update#1`, T(tt, t, n), nt, {
      ePrivilege: 3,
    });
  }
  e.Update = t;
  function n(e, t, n) {
    return e.SendMsg(`UserReviews.BackfillSavedHardware#1`, T(rt, t, n), it, {
      ePrivilege: 1,
    });
  }
  e.BackfillSavedHardware = n;
  function r(e, t, n) {
    return e.SendMsg(
      `UserReviews.GetFriendsRecommendedApp#1`,
      T(lt, t, n),
      ut,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`store`] },
    );
  }
  e.GetFriendsRecommendedApp = r;
  function i(e, t, n) {
    return e.SendMsg(
      `UserReviews.GetIndividualRecommendations#1`,
      T(dt, t, n),
      pt,
      {
        bConstMethod: !0,
        ePrivilege: 1,
        eWebAPIKeyRequirement: 2,
        rgBrowserAPISites: [`all`],
      },
    );
  }
  e.GetIndividualRecommendations = i;
})((mt ||= {}));
var ht = `f6ytvVy3zPE-`,
  gt = `dR6nviGksys-`,
  _t = `cHqcdcYARwo-`,
  vt = `_17ZH-YderNw-`,
  yt = `E5dDz0rMQn4-`,
  bt = `zvXifbes22U-`,
  xt = `vyD3DBFIFUc-`,
  St = `n0EVijwEHbs-`,
  Ct = `nlcoKfY7CS8-`,
  wt = `f4g-Ypg3PLw-`,
  Tt = `bz0gWfRA4vo-`,
  Et = `_7Nd6h2zRP0s-`,
  Dt = `fjYnq0ifPfE-`,
  Ot = `kivEfnxaaMw-`,
  kt = `HX5vY-Q3jvw-`,
  At = `_0363ELeIufA-`,
  jt = `_-6qCNJHr4Z0-`,
  Mt = `Q3mOh913Yuw-`,
  Nt = `k5tHhP269dw-`,
  Pt = `HZwPEaho3zY-`,
  Ft = `QGtGxOFRQ-w-`,
  It = `ncEgLH6OqGs-`,
  Lt = `_830jPtjL2hI-`,
  Rt = `mRIBvQf4dkQ-`,
  zt = `M9g7Z8vAw60-`,
  Bt = `GzKtbjDNI6o-`,
  Vt = `j-P2Mge5-9c-`,
  Ht = `Gcft-8jrlN4-`,
  Ut = `Ud5K2f6NQFA-`,
  Wt = `sRPPHGX-rq4-`,
  Gt = `BxLuFJsRaUQ-`,
  Kt = `kjR6Qum8rRo-`,
  qt = `d6gjRWs-cbs-`,
  Jt = `_3ZYr-Efwvg8-`,
  Yt = `_5o5y8Ev8dws-`,
  Xt = `sX1tnSkZalw-`,
  Zt = `imhq51q87gg-`,
  Qt = `yuYfj9fDIGo-`,
  $t = `a-wHbIOxF8U-`,
  en = `-gCgopjBEis-`,
  tn = `HpPBskZI7NE-`,
  nn = `cxmUHct4Mx8-`,
  rn = `aEOWko6pl2Y-`,
  an = `qc--Gu1VOvc-`,
  on = `GX9fmB9rByo-`,
  sn = `_622HuKrUbVg-`,
  cn = `jddjtbg0dIU-`,
  ln = `V-tCdhirF0E-`,
  un = `fCsooya3i5U-`,
  dn = `naQ5--hS5ms-`,
  fn = `_9hedOZJts3E-`,
  pn = `RJg7ZyjyMZk-`,
  mn = `VE8INnFzaCw-`,
  hn = `enD9-bmgGhA-`,
  gn = `_5spq1pOe-Sg-`,
  _n = `O4OwJvlcb2o-`,
  vn = `_4dyYanLcAPg-`,
  yn = `_9fAelXUNIEs-`,
  bn = `-MiAmOisc-Q-`,
  xn = `d7rsPMqqO4s-`,
  Sn = `GQ2d2HGUoPA-`,
  Cn = `ASoaeJU9Iow-`,
  wn = `Hw5Md-rtn-k-`,
  Tn = `VxsjojbvAqk-`,
  En = `_7qeKWap2Gvc-`,
  Dn = `nd1w3QliCfE-`,
  On = `wdv04oGNxck-`,
  kn = `Vw-KXTl20bw-`,
  An = `RM7VDI2ue3Q-`,
  jn = `X17vOunFzrk-`,
  Mn = `pSJl-iNXTZw-`,
  Nn = `oge6UIoFqiQ-`,
  Pn = `x7yACsfXkig-`,
  Fn = `Wp-fkK6n2-I-`,
  In = `sRQkEW1Z3IU-`,
  Ln = `NyKGuXbQchs-`,
  Rn = `u6sC2PhNZss-`,
  zn = {
    include_assets: !0,
    include_trailers: !0,
    include_basic_info: !0,
    include_tag_count: 20,
    include_release: !0,
    include_platforms: !0,
    include_screenshots: !0,
    include_reviews: !0,
  };
export {
  Vt as $,
  Mn as A,
  Q as At,
  hn as B,
  Fn as C,
  $t as Ct,
  wt as D,
  Qe as Dt,
  vn as E,
  mt as Et,
  qt as F,
  mn as G,
  Tt as H,
  Zt as I,
  _n as J,
  Pn as K,
  Yt as L,
  sn as M,
  _e as Mt,
  cn as N,
  Ot as O,
  et as Ot,
  on as P,
  zt as Q,
  Xt as R,
  yt as S,
  gn as St,
  Ct as T,
  lt as Tt,
  bn as U,
  dn as V,
  Nn as W,
  Ht as X,
  Sn as Y,
  Bt as Z,
  Et as _,
  un as _t,
  kn as a,
  Pt as at,
  ht as b,
  Qt as bt,
  Nt as c,
  xt as ct,
  Cn as d,
  ln as dt,
  On as et,
  Rt as f,
  en as ft,
  fn as g,
  gt,
  jt as h,
  Lt as ht,
  Wt as i,
  yn as it,
  an as j,
  q as jt,
  Dn as k,
  Z as kt,
  Mt as l,
  Tn as lt,
  Kt as m,
  tn as mt,
  Jt as n,
  Ln as nt,
  kt as o,
  Rn as ot,
  It as p,
  rn as pt,
  Gt as q,
  Ut as r,
  Dt as rt,
  At as s,
  In as st,
  zn as t,
  xn as tt,
  Ft as u,
  En as ut,
  pn as v,
  An as vt,
  vt as w,
  nn as wt,
  bt as x,
  wn as xt,
  _t as y,
  jn as yt,
  St as z,
};
