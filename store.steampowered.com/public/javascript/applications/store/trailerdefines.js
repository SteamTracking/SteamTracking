/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, Nt as n, dt as r, ot as i } from "./chunk~01cfc309bf.js";
import { Da as a, Oa as o, Ra as s, ka as c } from "./chunk~6b8ddcaac8.js";
import { g as l, k as u, t as d, y as f } from "./chunk~4eed35ad1f.js";
import { r as p, t as m } from "./chunk~38061b7abb.js";
import { t as h } from "./chunk~4dd1695ad6.js";
import {
  Bc as g,
  Cx as _,
  Cy as v,
  Dc as y,
  Gc as b,
  Il as x,
  Jv as S,
  Md as C,
  Nd as w,
  Nx as T,
  Rc as E,
  Td as D,
  Uc as ee,
  Uv as O,
  Vc as k,
  _S as A,
  bS as j,
  bt as M,
  cu as N,
  dn as P,
  du as F,
  gS as I,
  hS as L,
  hn as R,
  ht as z,
  hx as te,
  in as B,
  ld as V,
  lx as H,
  mS as U,
  mr as ne,
  mx as re,
  oy as ie,
  pu as ae,
  rx as oe,
  sb as W,
  vS as G,
  xS as K,
  xx as se,
  yS as q,
  zb as ce,
} from "./main.js";
var J = e(t()),
  le = `tYEw8zCMszM-`,
  ue = `NCpHzW0zAz4-`,
  de = `_8LSrWZvsPDA-`,
  fe = `bUpZq7n9J9M-`,
  pe = `qXndu6aUanY-`,
  Y = r();
function me(e) {
  let {
    className: t,
    showPriorAsActive: n,
    count: r,
    selectedIndex: i,
    fnNavigate: a,
  } = e;
  return (0, Y.jsx)(b, {
    "flow-children": `row`,
    className: E(le, t),
    children: Array.from({ length: r }).map((e, t) =>
      (0, Y.jsx)(
        `div`,
        {
          className: E({ [ue]: !0, [de]: n && t < i, [fe]: t == i, [pe]: !!a }),
          onClick: a ? () => a(t) : void 0,
        },
        `dot_` + t,
      ),
    ),
  });
}
async function he(e, t) {
  let n = D(se.STORE_BASE_URL, t, _.country_code);
  return (await (await fetch(n)).json()).rgRecommendedTags || [];
}
function ge() {
  let e = v(),
    t = H.accountid;
  return i(_e(e, t));
}
function _e(e, t) {
  return {
    queryKey: ve(t),
    queryFn: async () => (t ? await he(e, t) : []),
    staleTime: 6e5,
  };
}
function ve(e) {
  return [`RecommendedTag`, e ?? 0];
}
var ye = `_1wbMyxGnGy8-`,
  be = `-D61WKs-ZxQ-`,
  xe = `XUHGRxAX2xY-`,
  Se = `NH1MEWmeFeg-`,
  Ce = `Ef3pPDTc654-`,
  we = `URoGnzLvPas-`,
  Te = `T-FsaU490gE-`,
  Ee = `rMfcun2JSm8-`,
  De = `YVFVQr81mPI-`,
  Oe = `atnaqSRaIew-`,
  ke = `LkfujtBIcfQ-`,
  Ae = `RmSUNTNiH6o-`,
  je = `nVMhmfpEhl0-`,
  Me = `D-0yhpQ3YbY-`,
  Ne = `_2J2v30O7L10-`,
  Pe = `md8klOzvRXo-`,
  Fe = `G80uW2Mpt6o-`,
  Ie = `_4KA4WmZc39M-`,
  Le = `lnv5hodvZ5U-`;
function Re(e, t) {
  J.useEffect(() => {
    if (!t || !t.onended || !e) return;
    let n = t.onended,
      r = setTimeout(() => {
        n();
      }, 6e3);
    return () => clearTimeout(r);
  }, [e, t]);
}
function ze(e, t) {
  J.useEffect(() => {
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
function Be(e, t, n, r) {
  return J.useCallback(() => {
    e == 0
      ? t(!0)
      : e == 1 && n
        ? n.paused
          ? n.play()
          : n.pause()
        : e == 2 && r && (r.IsPaused() ? r.Play() : r.Pause());
  }, [e, n, r, t]);
}
function Ve(e, t, n, r, i, a) {
  let [o, s] = J.useState(!1);
  J.useEffect(() => {
    e && !o
      ? t == 1 && n && r
        ? (n.pause(), s(!0))
        : t == 2 && i && a && (i.Pause(), s(!0))
      : !e && o && (t == 1 && n ? n.play() : t == 2 && i && i.Play(), s(!1));
  }, [t, e, o, r, a, n, i]);
}
var X = new x(`TrailerAppVideo`),
  He = `bGameHighlightAutoplayDisabled`;
function Ue(e) {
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
    [u, d] = J.useState(!1),
    [f, p] = J.useState(!1),
    h = C(),
    _ = ae(t, i, !0, c),
    { data: v } = S(t),
    { data: y } = O(t),
    x = ee(t),
    T = (c ?? !0) && _ && !_.all_ages && h == `masked`,
    D = w(),
    [A, j] = J.useState(!1),
    [M, N] = J.useState(0),
    [P, F] = (0, J.useState)(null),
    [I, L] = (0, J.useState)(null),
    { bCookieLoaded: R } = Ge(r, n, d),
    z = R;
  (J.useEffect(() => {
    n && z && u && !T && p(!0);
  }, [u, z, n, T]),
    J.useEffect(() => {
      T && f && u && D();
    }, [f, T, u, D]));
  let B = (e) => {
      (te(r ?? He, String(!e), 3650), d(e), p(e));
    },
    V = Be(M, p, I, P);
  J.useEffect(() => {
    s && (s.current = V);
  }, [V, s]);
  let H =
    a && x && x.length > 0
      ? k(x[0], `600x338`)
      : y
        ? g(y, `main_capsule`)
        : void 0;
  return (0, Y.jsxs)(b, {
    className: Oe,
    onMouseEnter: () => j(!0),
    onMouseLeave: () => j(!1),
    children: [
      (0, Y.jsx)(`button`, {
        onClick: V,
        "aria-label": ce.Localize(`#SaleTrailerCarousel_PlayPause`),
        children: (0, Y.jsx)(`img`, {
          className: E(Ie, M != 0 && void 0),
          src: H,
          alt: ``,
        }),
      }),
      v &&
        (0, Y.jsx)(Ze, {
          appID: v.appid,
          bAutoplayVideos: u,
          autoplayCheckboxPosition: o,
          fnSetAutoPlayVideos: B,
        }),
      (0, Y.jsx)(m, {
        name: v?.name ?? ``,
        trailerCategory: _?.trailer_category,
        trailerDisplay: M,
        mouseOver: A,
      }),
      (0, Y.jsx)(Ke, {
        eTrailerDisplay: M,
        setTrailerDisplay: N,
        featuredTrailer: _,
        fnSetMainTrailer: F,
        fnSetMicroTrailer: L,
        loadedAndActive: z && n,
        setVideoShouldStart: p,
        bMouseOverVideo: A,
        id: t,
        fnTogglePlayPause: V,
        bAutoplayVideos: u,
        bVideoShouldStart: f,
        ...l,
      }),
      T &&
        u &&
        (0, Y.jsxs)(`div`, {
          className: `pTTlmyp5hVo-`,
          children: [
            (0, Y.jsx)(`div`, {
              className: `ERlbHjA197s-`,
              children: W(`#StoreTrailer_AOWarning_1`),
            }),
            (0, Y.jsx)(`div`, {
              className: `ERlbHjA197s-`,
              children: W(`#StoreTrailer_AOWarning_2`),
            }),
          ],
        }),
    ],
  });
}
function We(e, t) {
  let [n, r] = J.useState(!1);
  return (
    J.useEffect(() => (e && (t(), r(!0)), () => r(!1)), [e, t]),
    { bCookieLoaded: n }
  );
}
function Ge(e, t, n) {
  return We(
    t,
    J.useCallback(() => {
      let t = re(e ?? He);
      n(!(t && t.toLowerCase() === `true`));
    }, [e, n]),
  );
}
function Ke(e) {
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
    [v, x] = J.useState(!1),
    [C, w] = J.useState(!1),
    [T, E] = J.useState(!1),
    [D, ee] = J.useState(!1),
    [O, k] = (0, J.useState)(null),
    [A, j] = (0, J.useState)(null),
    { data: M } = S(t),
    N = !!n;
  (J.useEffect(() => {
    let e = !1;
    (p && C && N && (e = c === 0 || (c === 1 && !T) || (c === 2 && !D)),
      x(e),
      a?.(g && e));
  }, [a, c, D, T, p, g, C, N]),
    ze(A, E),
    J.useEffect(() => {
      _ ||
        (l(0),
        x(!1),
        w(!1),
        A && (A.pause(), (A.currentTime = 0)),
        O && (O.Pause(), O.SeekToStart()));
    }, [_, O, A, l]));
  let P = J.useRef(!1);
  (J.useEffect(() => {
    if (p && c === 0) {
      if ((w(!0), _)) {
        if (O) {
          (X.Debug(`Starting microtrailer`), l(1));
          let e = () => Je(P, l, O);
          r || !A
            ? e()
            : (E(!0), (A.onended = e), Ye(A, `microtrailer`, () => E(!1)));
        }
      } else X.Debug(`Showing image`);
    }
  }, [p, c, r, _, s, l, O, A]),
    Re(T, A),
    J.useEffect(() => {
      p || m(!1);
    }, [p, m]),
    Ve(!!o, c, A, T, O, D));
  let F = (0, J.useCallback)((e) => {
    (d(e), j(e));
  }, []);
  return !M || !M.visible || !n
    ? null
    : (0, Y.jsxs)(Y.Fragment, {
        children: [
          v &&
            (0, Y.jsx)(b, {
              focusable: !0,
              onClick: h,
              className: `z39v7Mbdy8s-`,
              children: (0, Y.jsx)(y, {}),
            }),
          n.microtrailer &&
            (0, Y.jsx)(`video`, {
              className: Xe(!0, c),
              ref: F,
              preload: `auto`,
              playsInline: !0,
              muted: !0,
              onClick: h,
              children: (0, Y.jsx)(f, { trailer: n }),
            }),
          (0, Y.jsx)(qe, {
            trailer: n,
            onRefChange: (e) => {
              (k(e), u(e));
            },
            eTrailerDisplay: c,
            fadeRatio: i,
            onPlayPauseChange: ee,
            onPlaybackEnd: s,
          }),
        ],
      });
}
function qe(e) {
  let {
      trailer: t,
      eTrailerDisplay: n,
      fadeRatio: r,
      onPlayPauseChange: i,
      onPlaybackEnd: a,
      onRefChange: o,
    } = e,
    [s, c] = (0, J.useState)(null);
  (0, J.useEffect)(() => {
    if (r !== void 0 && s) {
      let e = s.GetVolume() * r;
      s.SetVolume(e, !0);
    }
  }, [r, s]);
  let l = n != 2,
    u = Xe(!1, n),
    d = (0, J.useMemo)(() => F(t), [t]),
    f = (0, J.useCallback)((e) => {
      (c(e), o(e));
    }, []),
    m = (0, J.useCallback)(() => {
      i(!0);
    }, [i]);
  return (0, Y.jsx)(h, {
    children: (0, Y.jsx)(`div`, {
      className: u,
      children: (0, Y.jsx)(p, {
        ref: f,
        dashManifests: d.rgDashTrailers,
        hlsManifest: d.rgHlsTrailers[0],
        captionManifest: N(t),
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
function Je(e, t, n) {
  e.current ||
    ((e.current = !0), X.Debug(`Starting main trailer`), t(2), n.Play());
}
function Ye(e, t, n) {
  e.play().catch((e) => {
    (n(), X.Warning(`Failed to play ${t}: `, e));
  });
}
function Xe(e, t) {
  return E({
    [Ae]: !0,
    [Me]: t == 2,
    [Ne]: t == 1,
    [Pe]: t == 0,
    [je]: e,
    [Fe]: !e,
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
  return (0, Y.jsx)(Y.Fragment, {
    children: (0, Y.jsx)(`div`, {
      onClick: (e) => {
        (e.preventDefault(), e.stopPropagation());
      },
      className: Le,
      children: (0, Y.jsx)(
        ne,
        {
          controlled: !0,
          checked: n,
          className: ke,
          style: a,
          label: M.Localize(`#StoreTrailer_AutoPlayVideos`),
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
    { data: g } = ie(m),
    { bIsIgnored: _ } = Z(t),
    { bIsWishlisted: v } = Q(t),
    { bIsWishlisted: y } = Q(h?.related_items?.parent_appid),
    [x, C] = R();
  return (0, Y.jsxs)(b, {
    className: E(ye, `AppVideoCtn`),
    children: [
      (0, Y.jsx)(`div`, {
        className: E(be, (v || y) && `cIdEvZnHFHs-`),
        children: W(`#Sale_OnWishlist`),
      }),
      x &&
        (0, Y.jsx)(P, {
          eDisplay: C,
          className: `ojoUrkK-4ss-`,
          storeItemPlatform: g,
        }),
      (0, Y.jsxs)(`div`, {
        className: xe,
        children: [
          (0, Y.jsx)($e, { appID: t }),
          (0, Y.jsx)(
            Ue,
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
  let t = z(e),
    n = V(),
    { mutateAsync: r } = d(e, !t, n);
  return { bIsIgnored: t, fnUpdateIgnored: r };
}
function $e(e) {
  let { appID: t } = e,
    n = oe(),
    { bIsIgnored: r, fnUpdateIgnored: i } = Z(t);
  return (0, Y.jsx)(`div`, {
    className: E(Se, r && `cIdEvZnHFHs-`),
    children: (0, Y.jsxs)(`div`, {
      className: E(Ce, r && `cIdEvZnHFHs-`),
      children: [
        (0, Y.jsx)(`div`, {
          className: we,
          children: W(`#SaleTrailerCarousel_Ignored`),
        }),
        (0, Y.jsx)(`div`, {
          className: Te,
          children: W(`#SaleTrailerCarousel_IgnoredConfirmation`),
        }),
        (0, Y.jsxs)(b, {
          className: E(De, Ee),
          onClick: i,
          children: [
            n && (0, Y.jsx)(a, { button: s.X, type: c.Light, size: o.Medium }),
            W(`#SaleTrailerCarousel_Undo`),
          ],
        }),
      ],
    }),
  });
}
function Q(e) {
  let t = !!B(e),
    n = V(),
    { mutate: r } = l(e, !t, n);
  return { bIsWishlisted: t, fnUpdateWishlist: r };
}
function et(e) {
  let { data: t } = ge(),
    n = J.useMemo(
      () => new Map((t || []).map((e) => e.tagid).map((e, t) => [e, t])),
      [t],
    ),
    r = J.useMemo(() => new Map(e.map((e, t) => [e, t])), [e]);
  return J.useMemo(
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
        e.prototype.recommendationid || U(e.M()),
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
              br: A.readUint64String,
              bw: K.writeUint64String,
            },
            review_text: { n: 2, br: A.readString, bw: K.writeString },
            voted_up: { n: 3, br: A.readBool, bw: K.writeBool },
            is_public: { n: 4, br: A.readBool, bw: K.writeBool },
            language: { n: 5, br: A.readString, bw: K.writeString },
            is_in_early_access: { n: 6, br: A.readBool, bw: K.writeBool },
            received_compensation: { n: 7, br: A.readBool, bw: K.writeBool },
            comments_disabled: { n: 8, br: A.readBool, bw: K.writeBool },
            hide_in_steam_china: { n: 9, br: A.readBool, bw: K.writeBool },
            saved_hardware_id: {
              n: 10,
              br: A.readUint64String,
              bw: K.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= G(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return j(e.M(), t, n);
    }
    static fromObject(t) {
      return I(e.M(), t);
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
      q(e.M(), t, n);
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
        e.prototype.saved_hardware_id || U(e.M()),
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
              br: A.readUint64String,
              bw: K.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= G(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return j(e.M(), t, n);
    }
    static fromObject(t) {
      return I(e.M(), t);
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
      q(e.M(), t, n);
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
        e.prototype.num_backfilled || U(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            num_backfilled: { n: 1, br: A.readUint32, bw: K.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= G(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return j(e.M(), t, n);
    }
    static fromObject(t) {
      return I(e.M(), t);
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
      q(e.M(), t, n);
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
        e.prototype.reaction_type || U(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            reaction_type: { n: 1, br: A.readUint32, bw: K.writeUint32 },
            count: { n: 2, br: A.readUint32, bw: K.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= G(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return j(e.M(), t, n);
    }
    static fromObject(t) {
      return I(e.M(), t);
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
      q(e.M(), t, n);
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
        e.prototype.id || U(e.M()),
        $.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            id: { n: 1, br: A.readEnum, bw: K.writeEnum },
            ranges: { n: 2, c: st, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= G(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return j(e.M(), t, n);
    }
    static fromObject(t) {
      return I(e.M(), t);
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
      q(e.M(), t, n);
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
        e.prototype.start || U(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            start: { n: 1, br: A.readUint32, bw: K.writeUint32 },
            end: { n: 2, br: A.readUint32, bw: K.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= G(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return j(e.M(), t, n);
    }
    static fromObject(t) {
      return I(e.M(), t);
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
      q(e.M(), t, n);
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
        e.prototype.recommendationid || U(e.M()),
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
              br: A.readUint64String,
              bw: K.writeUint64String,
            },
            steamid: { n: 2, br: A.readUint64String, bw: K.writeUint64String },
            appid: { n: 3, br: A.readUint32, bw: K.writeUint32 },
            review: { n: 4, br: A.readString, bw: K.writeString },
            time_created: { n: 5, br: A.readUint32, bw: K.writeUint32 },
            time_updated: { n: 6, br: A.readUint32, bw: K.writeUint32 },
            votes_up: { n: 7, br: A.readUint32, bw: K.writeUint32 },
            votes_down: { n: 8, br: A.readUint32, bw: K.writeUint32 },
            vote_score: { n: 9, br: A.readFloat, bw: K.writeFloat },
            language: { n: 10, br: A.readString, bw: K.writeString },
            comment_count: { n: 11, br: A.readUint32, bw: K.writeUint32 },
            voted_up: { n: 12, br: A.readBool, bw: K.writeBool },
            is_public: { n: 13, br: A.readBool, bw: K.writeBool },
            moderator_hidden: { n: 14, br: A.readBool, bw: K.writeBool },
            flagged_by_developer: { n: 15, br: A.readEnum, bw: K.writeEnum },
            report_score: { n: 16, br: A.readUint32, bw: K.writeUint32 },
            steamid_moderator: {
              n: 17,
              br: A.readUint64String,
              bw: K.writeUint64String,
            },
            steamid_developer: {
              n: 18,
              br: A.readUint64String,
              bw: K.writeUint64String,
            },
            steamid_dev_responder: {
              n: 19,
              br: A.readUint64String,
              bw: K.writeUint64String,
            },
            developer_response: { n: 20, br: A.readString, bw: K.writeString },
            time_developer_responded: {
              n: 21,
              br: A.readUint32,
              bw: K.writeUint32,
            },
            developer_flag_cleared: { n: 22, br: A.readBool, bw: K.writeBool },
            written_during_early_access: {
              n: 23,
              br: A.readBool,
              bw: K.writeBool,
            },
            votes_funny: { n: 24, br: A.readUint32, bw: K.writeUint32 },
            received_compensation: { n: 25, br: A.readBool, bw: K.writeBool },
            unverified_purchase: { n: 26, br: A.readBool, bw: K.writeBool },
            review_qualities: {
              n: 27,
              r: !0,
              q: !0,
              br: A.readEnum,
              pbr: A.readPackedEnum,
              bw: K.writeRepeatedEnum,
            },
            weighted_vote_score: { n: 28, br: A.readFloat, bw: K.writeFloat },
            moderation_note: { n: 29, br: A.readString, bw: K.writeString },
            payment_method: { n: 30, br: A.readInt32, bw: K.writeInt32 },
            playtime_2weeks: { n: 31, br: A.readInt32, bw: K.writeInt32 },
            playtime_forever: { n: 32, br: A.readInt32, bw: K.writeInt32 },
            last_playtime: { n: 33, br: A.readInt32, bw: K.writeInt32 },
            comments_disabled: { n: 34, br: A.readBool, bw: K.writeBool },
            playtime_at_review: { n: 35, br: A.readInt32, bw: K.writeInt32 },
            approved_for_china: { n: 36, br: A.readBool, bw: K.writeBool },
            ban_check_result: { n: 37, br: A.readEnum, bw: K.writeEnum },
            refunded: { n: 38, br: A.readBool, bw: K.writeBool },
            account_score_spend: { n: 39, br: A.readInt32, bw: K.writeInt32 },
            reactions: { n: 40, c: at, r: !0, q: !0 },
            ipaddress: { n: 41, br: A.readString, bw: K.writeString },
            hidden_in_steam_china: { n: 42, br: A.readBool, bw: K.writeBool },
            steam_china_location: {
              n: 43,
              br: A.readString,
              bw: K.writeString,
            },
            category_ascii_pct: { n: 44, br: A.readUint32, bw: K.writeUint32 },
            category_meme_pct: { n: 45, br: A.readUint32, bw: K.writeUint32 },
            category_offtopic_pct: {
              n: 46,
              br: A.readUint32,
              bw: K.writeUint32,
            },
            category_uninformative_pct: {
              n: 47,
              br: A.readUint32,
              bw: K.writeUint32,
            },
            category_votefarming_pct: {
              n: 48,
              br: A.readUint32,
              bw: K.writeUint32,
            },
            deck_playtime_at_review: {
              n: 49,
              br: A.readInt32,
              bw: K.writeInt32,
            },
            is_bot_review_pct: { n: 50, br: A.readUint32, bw: K.writeUint32 },
            positivity_pct: { n: 51, br: A.readUint32, bw: K.writeUint32 },
            tags_with_ranges: { n: 54, c: ot, r: !0, q: !0 },
            saved_hardware_id: {
              n: 56,
              br: A.readUint64String,
              bw: K.writeUint64String,
            },
            hardware_cluster_id: {
              n: 57,
              br: A.readUint64String,
              bw: K.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= G(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return j(e.M(), t, n);
    }
    static fromObject(t) {
      return I(e.M(), t);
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
      q(e.M(), t, n);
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
        e.prototype.appid || U(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { appid: { n: 1, br: A.readUint32, bw: K.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= G(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return j(e.M(), t, n);
    }
    static fromObject(t) {
      return I(e.M(), t);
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
      q(e.M(), t, n);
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
        e.prototype.accountids_recommended || U(e.M()),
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
              br: A.readUint32,
              pbr: A.readPackedUint32,
              bw: K.writeRepeatedUint32,
            },
            accountids_not_recommended: {
              n: 3,
              r: !0,
              q: !0,
              br: A.readUint32,
              pbr: A.readPackedUint32,
              bw: K.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= G(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return j(e.M(), t, n);
    }
    static fromObject(t) {
      return I(e.M(), t);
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
      q(e.M(), t, n);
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
        e.prototype.requests || U(e.M()),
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
      return ((e.sm_mbf ||= G(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return j(e.M(), t, n);
    }
    static fromObject(t) {
      return I(e.M(), t);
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
      q(e.M(), t, n);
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
        e.prototype.steamid || U(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: A.readUint64String, bw: K.writeUint64String },
            appid: { n: 2, br: A.readUint32, bw: K.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= G(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return j(e.M(), t, n);
    }
    static fromObject(t) {
      return I(e.M(), t);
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
      q(e.M(), t, n);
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
        e.prototype.recommendations || U(e.M()),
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
      return ((e.sm_mbf ||= G(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return j(e.M(), t, n);
    }
    static fromObject(t) {
      return I(e.M(), t);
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
      q(e.M(), t, n);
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
  me as Mt,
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
  _e as jt,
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
