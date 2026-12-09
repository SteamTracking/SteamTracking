/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, Nt as n, dt as r, ot as i } from "./chunk~01cfc309bf.js";
import { Ha as a, Ma as o, Na as s, ja as c } from "./chunk~6b8ddcaac8.js";
import { A as l, b as u, g as d, t as f } from "./chunk~4eed35ad1f.js";
import { r as p, t as m } from "./chunk~38061b7abb.js";
import { t as h } from "./chunk~4dd1695ad6.js";
import {
  Ax as g,
  Bc as _,
  Fc as v,
  Hc as y,
  Ib as b,
  Lc as x,
  Nl as S,
  Od as C,
  Rc as w,
  Sy as T,
  Wv as E,
  _S as D,
  au as O,
  bd as k,
  bt as A,
  bx as j,
  cu as M,
  dS as N,
  dn as P,
  dx as F,
  ex as I,
  fS as L,
  fx as ee,
  gS as R,
  hS as z,
  hn as te,
  ht as B,
  in as V,
  kd as ne,
  mS as H,
  ny as re,
  od as U,
  ox as ie,
  pS as W,
  pr as ae,
  sb as G,
  uu as oe,
  vS as K,
  vx as se,
  wc as ce,
  zv as le,
} from "./main.js";
var q = e(t()),
  ue = `tYEw8zCMszM-`,
  de = `NCpHzW0zAz4-`,
  fe = `_8LSrWZvsPDA-`,
  pe = `bUpZq7n9J9M-`,
  me = `qXndu6aUanY-`,
  J = r();
function he(e) {
  let {
    className: t,
    showPriorAsActive: n,
    count: r,
    selectedIndex: i,
    fnNavigate: a,
  } = e;
  return (0, J.jsx)(y, {
    "flow-children": `row`,
    className: v(ue, t),
    children: Array.from({ length: r }).map((e, t) =>
      (0, J.jsx)(
        `div`,
        {
          className: v({ [de]: !0, [fe]: n && t < i, [pe]: t == i, [me]: !!a }),
          onClick: a ? () => a(t) : void 0,
        },
        `dot_` + t,
      ),
    ),
  });
}
async function ge(e, t) {
  let n = k(se.STORE_BASE_URL, t, j.country_code);
  return (await (await fetch(n)).json()).rgRecommendedTags || [];
}
function _e() {
  let e = T(),
    t = ie.accountid;
  return i(Y(e, t));
}
function Y(e, t) {
  return {
    queryKey: ve(t),
    queryFn: async () => (t ? await ge(e, t) : []),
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
  q.useEffect(() => {
    if (!t || !t.onended || !e) return;
    let n = t.onended,
      r = setTimeout(() => {
        n();
      }, 6e3);
    return () => clearTimeout(r);
  }, [e, t]);
}
function ze(e, t) {
  q.useEffect(() => {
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
  return q.useCallback(() => {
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
  let [o, s] = q.useState(!1);
  q.useEffect(() => {
    e && !o
      ? t == 1 && n && r
        ? (n.pause(), s(!0))
        : t == 2 && i && a && (i.Pause(), s(!0))
      : !e && o && (t == 1 && n ? n.play() : t == 2 && i && i.Play(), s(!1));
  }, [t, e, o, r, a, n, i]);
}
var X = new S(`TrailerAppVideo`),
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
    [u, d] = q.useState(!1),
    [f, p] = q.useState(!1),
    h = C(),
    g = oe(t, i, !0, c),
    { data: S } = E(t),
    { data: T } = le(t),
    D = _(t),
    O = (c ?? !0) && g && !g.all_ages && h == `masked`,
    k = ne(),
    [A, j] = q.useState(!1),
    [M, N] = q.useState(0),
    [P, F] = (0, q.useState)(null),
    [I, L] = (0, q.useState)(null),
    { bCookieLoaded: R } = Ge(r, n, d),
    z = R;
  (q.useEffect(() => {
    n && z && u && !O && p(!0);
  }, [u, z, n, O]),
    q.useEffect(() => {
      O && f && u && k();
    }, [f, O, u, k]));
  let te = (e) => {
      (ee(r ?? He, String(!e), 3650), d(e), p(e));
    },
    B = Be(M, p, I, P);
  q.useEffect(() => {
    s && (s.current = B);
  }, [B, s]);
  let V =
    a && D && D.length > 0
      ? w(D[0], `600x338`)
      : T
        ? x(T, `main_capsule`)
        : void 0;
  return (0, J.jsxs)(y, {
    className: Oe,
    onMouseEnter: () => j(!0),
    onMouseLeave: () => j(!1),
    children: [
      (0, J.jsx)(`button`, {
        onClick: B,
        "aria-label": b.Localize(`#SaleTrailerCarousel_PlayPause`),
        children: (0, J.jsx)(`img`, {
          className: v(Ie, M != 0 && void 0),
          src: V,
          alt: ``,
        }),
      }),
      S &&
        (0, J.jsx)(Ze, {
          appID: S.appid,
          bAutoplayVideos: u,
          autoplayCheckboxPosition: o,
          fnSetAutoPlayVideos: te,
        }),
      (0, J.jsx)(m, {
        name: S?.name ?? ``,
        trailerCategory: g?.trailer_category,
        trailerDisplay: M,
        mouseOver: A,
      }),
      (0, J.jsx)(Ke, {
        eTrailerDisplay: M,
        setTrailerDisplay: N,
        featuredTrailer: g,
        fnSetMainTrailer: F,
        fnSetMicroTrailer: L,
        loadedAndActive: z && n,
        setVideoShouldStart: p,
        bMouseOverVideo: A,
        id: t,
        fnTogglePlayPause: B,
        bAutoplayVideos: u,
        bVideoShouldStart: f,
        ...l,
      }),
      O &&
        u &&
        (0, J.jsxs)(`div`, {
          className: `pTTlmyp5hVo-`,
          children: [
            (0, J.jsx)(`div`, {
              className: `ERlbHjA197s-`,
              children: G(`#StoreTrailer_AOWarning_1`),
            }),
            (0, J.jsx)(`div`, {
              className: `ERlbHjA197s-`,
              children: G(`#StoreTrailer_AOWarning_2`),
            }),
          ],
        }),
    ],
  });
}
function We(e, t) {
  let [n, r] = q.useState(!1);
  return (
    q.useEffect(() => (e && (t(), r(!0)), () => r(!1)), [e, t]),
    { bCookieLoaded: n }
  );
}
function Ge(e, t, n) {
  return We(
    t,
    q.useCallback(() => {
      let t = F(e ?? He);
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
      fnSetMainTrailer: d,
      fnSetMicroTrailer: f,
      loadedAndActive: p,
      setVideoShouldStart: m,
      fnTogglePlayPause: h,
      bAutoplayVideos: g,
      bVideoShouldStart: _,
    } = e,
    [v, b] = q.useState(!1),
    [x, S] = q.useState(!1),
    [C, w] = q.useState(!1),
    [T, D] = q.useState(!1),
    [O, k] = (0, q.useState)(null),
    [A, j] = (0, q.useState)(null),
    { data: M } = E(t),
    N = !!n;
  (q.useEffect(() => {
    let e = !1;
    (p && x && N && (e = c === 0 || (c === 1 && !C) || (c === 2 && !T)),
      b(e),
      a?.(g && e));
  }, [a, c, T, C, p, g, x, N]),
    ze(A, w),
    q.useEffect(() => {
      _ ||
        (l(0),
        b(!1),
        S(!1),
        A && (A.pause(), (A.currentTime = 0)),
        O && (O.Pause(), O.SeekToStart()));
    }, [_, O, A, l]));
  let P = q.useRef(!1);
  (q.useEffect(() => {
    if (p && c === 0) {
      if ((S(!0), _)) {
        if (O) {
          (X.Debug(`Starting microtrailer`), l(1));
          let e = () => Je(P, l, O);
          r || !A
            ? e()
            : (w(!0), (A.onended = e), Ye(A, `microtrailer`, () => w(!1)));
        }
      } else X.Debug(`Showing image`);
    }
  }, [p, c, r, _, s, l, O, A]),
    Re(C, A),
    q.useEffect(() => {
      p || m(!1);
    }, [p, m]),
    Ve(!!o, c, A, C, O, T));
  let F = (0, q.useCallback)((e) => {
    (f(e), j(e));
  }, []);
  return !M || !M.visible || !n
    ? null
    : (0, J.jsxs)(J.Fragment, {
        children: [
          v &&
            (0, J.jsx)(y, {
              focusable: !0,
              onClick: h,
              className: `z39v7Mbdy8s-`,
              children: (0, J.jsx)(ce, {}),
            }),
          n.microtrailer &&
            (0, J.jsx)(`video`, {
              className: Xe(!0, c),
              ref: F,
              preload: `auto`,
              playsInline: !0,
              muted: !0,
              onClick: h,
              children: (0, J.jsx)(u, { trailer: n }),
            }),
          (0, J.jsx)(qe, {
            trailer: n,
            onRefChange: (e) => {
              (k(e), d(e));
            },
            eTrailerDisplay: c,
            fadeRatio: i,
            onPlayPauseChange: D,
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
    [s, c] = (0, q.useState)(null);
  (0, q.useEffect)(() => {
    if (r !== void 0 && s) {
      let e = s.GetVolume() * r;
      s.SetVolume(e, !0);
    }
  }, [r, s]);
  let l = n != 2,
    u = Xe(!1, n),
    d = (0, q.useMemo)(() => M(t), [t]),
    f = (0, q.useCallback)((e) => {
      (c(e), o(e));
    }, []),
    m = (0, q.useCallback)(() => {
      i(!0);
    }, [i]);
  return (0, J.jsx)(h, {
    children: (0, J.jsx)(`div`, {
      className: u,
      children: (0, J.jsx)(p, {
        ref: f,
        dashManifests: d.rgDashTrailers,
        hlsManifest: d.rgHlsTrailers[0],
        captionManifest: O(t),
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
  return v({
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
  return (0, J.jsx)(J.Fragment, {
    children: (0, J.jsx)(`div`, {
      onClick: (e) => {
        (e.preventDefault(), e.stopPropagation());
      },
      className: Le,
      children: (0, J.jsx)(
        ae,
        {
          controlled: !0,
          checked: n,
          className: ke,
          style: a,
          label: A.Localize(`#StoreTrailer_AutoPlayVideos`),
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
      fnPlayPause: u,
      refTogglePlayPause: d,
      bRequestPause: f,
      fnComplete: p,
    } = e,
    m = l(t),
    { data: h } = E(m),
    { data: g } = re(m),
    { bIsIgnored: _ } = Z(t),
    { bIsWishlisted: b } = Q(t),
    { bIsWishlisted: x } = Q(h?.related_items?.parent_appid),
    [S, C] = te();
  return (0, J.jsxs)(y, {
    className: v(ye, `AppVideoCtn`),
    children: [
      (0, J.jsx)(`div`, {
        className: v(be, (b || x) && `cIdEvZnHFHs-`),
        children: G(`#Sale_OnWishlist`),
      }),
      S &&
        (0, J.jsx)(P, {
          eDisplay: C,
          className: `ojoUrkK-4ss-`,
          storeItemPlatform: g,
        }),
      (0, J.jsxs)(`div`, {
        className: xe,
        children: [
          (0, J.jsx)($e, { appID: t }),
          (0, J.jsx)(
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
              fnPlayPause: u,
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
    n = U(),
    { mutateAsync: r } = f(e, !t, n);
  return { bIsIgnored: t, fnUpdateIgnored: r };
}
function $e(e) {
  let { appID: t } = e,
    n = I(),
    { bIsIgnored: r, fnUpdateIgnored: i } = Z(t);
  return (0, J.jsx)(`div`, {
    className: v(Se, r && `cIdEvZnHFHs-`),
    children: (0, J.jsxs)(`div`, {
      className: v(Ce, r && `cIdEvZnHFHs-`),
      children: [
        (0, J.jsx)(`div`, {
          className: we,
          children: G(`#SaleTrailerCarousel_Ignored`),
        }),
        (0, J.jsx)(`div`, {
          className: Te,
          children: G(`#SaleTrailerCarousel_IgnoredConfirmation`),
        }),
        (0, J.jsxs)(y, {
          className: v(De, Ee),
          onClick: i,
          children: [
            n && (0, J.jsx)(c, { button: a.X, type: s.Light, size: o.Medium }),
            G(`#SaleTrailerCarousel_Undo`),
          ],
        }),
      ],
    }),
  });
}
function Q(e) {
  let t = !!V(e),
    n = U(),
    { mutate: r } = d(e, !t, n);
  return { bIsWishlisted: t, fnUpdateWishlist: r };
}
function et(e) {
  let { data: t } = _e(),
    n = q.useMemo(
      () => new Map((t || []).map((e) => e.tagid).map((e, t) => [e, t])),
      [t],
    ),
    r = q.useMemo(() => new Map(e.map((e, t) => [e, t])), [e]);
  return q.useMemo(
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
        e.prototype.recommendationid || N(e.M()),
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
              bw: K.writeUint64String,
            },
            review_text: { n: 2, br: H.readString, bw: K.writeString },
            voted_up: { n: 3, br: H.readBool, bw: K.writeBool },
            is_public: { n: 4, br: H.readBool, bw: K.writeBool },
            language: { n: 5, br: H.readString, bw: K.writeString },
            is_in_early_access: { n: 6, br: H.readBool, bw: K.writeBool },
            received_compensation: { n: 7, br: H.readBool, bw: K.writeBool },
            comments_disabled: { n: 8, br: H.readBool, bw: K.writeBool },
            hide_in_steam_china: { n: 9, br: H.readBool, bw: K.writeBool },
            saved_hardware_id: {
              n: 10,
              br: H.readUint64String,
              bw: K.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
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
        e.prototype.saved_hardware_id || N(e.M()),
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
              bw: K.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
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
        e.prototype.num_backfilled || N(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            num_backfilled: { n: 1, br: H.readUint32, bw: K.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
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
        e.prototype.reaction_type || N(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            reaction_type: { n: 1, br: H.readUint32, bw: K.writeUint32 },
            count: { n: 2, br: H.readUint32, bw: K.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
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
        e.prototype.id || N(e.M()),
        $.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            id: { n: 1, br: H.readEnum, bw: K.writeEnum },
            ranges: { n: 2, c: st, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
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
        e.prototype.start || N(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            start: { n: 1, br: H.readUint32, bw: K.writeUint32 },
            end: { n: 2, br: H.readUint32, bw: K.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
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
        e.prototype.recommendationid || N(e.M()),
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
              bw: K.writeUint64String,
            },
            steamid: { n: 2, br: H.readUint64String, bw: K.writeUint64String },
            appid: { n: 3, br: H.readUint32, bw: K.writeUint32 },
            review: { n: 4, br: H.readString, bw: K.writeString },
            time_created: { n: 5, br: H.readUint32, bw: K.writeUint32 },
            time_updated: { n: 6, br: H.readUint32, bw: K.writeUint32 },
            votes_up: { n: 7, br: H.readUint32, bw: K.writeUint32 },
            votes_down: { n: 8, br: H.readUint32, bw: K.writeUint32 },
            vote_score: { n: 9, br: H.readFloat, bw: K.writeFloat },
            language: { n: 10, br: H.readString, bw: K.writeString },
            comment_count: { n: 11, br: H.readUint32, bw: K.writeUint32 },
            voted_up: { n: 12, br: H.readBool, bw: K.writeBool },
            is_public: { n: 13, br: H.readBool, bw: K.writeBool },
            moderator_hidden: { n: 14, br: H.readBool, bw: K.writeBool },
            flagged_by_developer: { n: 15, br: H.readEnum, bw: K.writeEnum },
            report_score: { n: 16, br: H.readUint32, bw: K.writeUint32 },
            steamid_moderator: {
              n: 17,
              br: H.readUint64String,
              bw: K.writeUint64String,
            },
            steamid_developer: {
              n: 18,
              br: H.readUint64String,
              bw: K.writeUint64String,
            },
            steamid_dev_responder: {
              n: 19,
              br: H.readUint64String,
              bw: K.writeUint64String,
            },
            developer_response: { n: 20, br: H.readString, bw: K.writeString },
            time_developer_responded: {
              n: 21,
              br: H.readUint32,
              bw: K.writeUint32,
            },
            developer_flag_cleared: { n: 22, br: H.readBool, bw: K.writeBool },
            written_during_early_access: {
              n: 23,
              br: H.readBool,
              bw: K.writeBool,
            },
            votes_funny: { n: 24, br: H.readUint32, bw: K.writeUint32 },
            received_compensation: { n: 25, br: H.readBool, bw: K.writeBool },
            unverified_purchase: { n: 26, br: H.readBool, bw: K.writeBool },
            review_qualities: {
              n: 27,
              r: !0,
              q: !0,
              br: H.readEnum,
              pbr: H.readPackedEnum,
              bw: K.writeRepeatedEnum,
            },
            weighted_vote_score: { n: 28, br: H.readFloat, bw: K.writeFloat },
            moderation_note: { n: 29, br: H.readString, bw: K.writeString },
            payment_method: { n: 30, br: H.readInt32, bw: K.writeInt32 },
            playtime_2weeks: { n: 31, br: H.readInt32, bw: K.writeInt32 },
            playtime_forever: { n: 32, br: H.readInt32, bw: K.writeInt32 },
            last_playtime: { n: 33, br: H.readInt32, bw: K.writeInt32 },
            comments_disabled: { n: 34, br: H.readBool, bw: K.writeBool },
            playtime_at_review: { n: 35, br: H.readInt32, bw: K.writeInt32 },
            approved_for_china: { n: 36, br: H.readBool, bw: K.writeBool },
            ban_check_result: { n: 37, br: H.readEnum, bw: K.writeEnum },
            refunded: { n: 38, br: H.readBool, bw: K.writeBool },
            account_score_spend: { n: 39, br: H.readInt32, bw: K.writeInt32 },
            reactions: { n: 40, c: at, r: !0, q: !0 },
            ipaddress: { n: 41, br: H.readString, bw: K.writeString },
            hidden_in_steam_china: { n: 42, br: H.readBool, bw: K.writeBool },
            steam_china_location: {
              n: 43,
              br: H.readString,
              bw: K.writeString,
            },
            category_ascii_pct: { n: 44, br: H.readUint32, bw: K.writeUint32 },
            category_meme_pct: { n: 45, br: H.readUint32, bw: K.writeUint32 },
            category_offtopic_pct: {
              n: 46,
              br: H.readUint32,
              bw: K.writeUint32,
            },
            category_uninformative_pct: {
              n: 47,
              br: H.readUint32,
              bw: K.writeUint32,
            },
            category_votefarming_pct: {
              n: 48,
              br: H.readUint32,
              bw: K.writeUint32,
            },
            deck_playtime_at_review: {
              n: 49,
              br: H.readInt32,
              bw: K.writeInt32,
            },
            is_bot_review_pct: { n: 50, br: H.readUint32, bw: K.writeUint32 },
            positivity_pct: { n: 51, br: H.readUint32, bw: K.writeUint32 },
            tags_with_ranges: { n: 54, c: ot, r: !0, q: !0 },
            saved_hardware_id: {
              n: 56,
              br: H.readUint64String,
              bw: K.writeUint64String,
            },
            hardware_cluster_id: {
              n: 57,
              br: H.readUint64String,
              bw: K.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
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
        e.prototype.appid || N(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { appid: { n: 1, br: H.readUint32, bw: K.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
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
        e.prototype.accountids_recommended || N(e.M()),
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
              bw: K.writeRepeatedUint32,
            },
            accountids_not_recommended: {
              n: 3,
              r: !0,
              q: !0,
              br: H.readUint32,
              pbr: H.readPackedUint32,
              bw: K.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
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
        e.prototype.requests || N(e.M()),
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
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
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
        e.prototype.steamid || N(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: H.readUint64String, bw: K.writeUint64String },
            appid: { n: 2, br: H.readUint32, bw: K.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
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
        e.prototype.recommendations || N(e.M()),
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
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_GetIndividualRecommendations_Response`;
    }
  },
  mt = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || N(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: H.readUint32, bw: K.writeUint32 },
            country_code: { n: 2, br: H.readString, bw: K.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_CheckCanUserWriteReview_Request`;
    }
  },
  ht = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.eligibility || N(e.M()),
        $.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            eligibility: { n: 1, d: 0, br: H.readEnum, bw: K.writeEnum },
            playtime_minutes: { n: 2, br: H.readUint32, bw: K.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= z(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return D(e.M(), t, n);
    }
    static fromObject(t) {
      return W(e.M(), t);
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
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new $.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_CheckCanUserWriteReview_Response`;
    }
  },
  gt;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`UserReviews.Update#1`, g(tt, t, n), nt, {
      ePrivilege: 3,
    });
  }
  e.Update = t;
  function n(e, t, n) {
    return e.SendMsg(`UserReviews.BackfillSavedHardware#1`, g(rt, t, n), it, {
      ePrivilege: 1,
    });
  }
  e.BackfillSavedHardware = n;
  function r(e, t, n) {
    return e.SendMsg(
      `UserReviews.GetFriendsRecommendedApp#1`,
      g(lt, t, n),
      ut,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`store`] },
    );
  }
  e.GetFriendsRecommendedApp = r;
  function i(e, t, n) {
    return e.SendMsg(
      `UserReviews.GetIndividualRecommendations#1`,
      g(dt, t, n),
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
  function a(e, t, n) {
    return e.SendMsg(`UserReviews.CheckCanUserWriteReview#1`, g(mt, t, n), ht, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.CheckCanUserWriteReview = a;
})((gt ||= {}));
var _t = `f6ytvVy3zPE-`,
  vt = `dR6nviGksys-`,
  yt = `cHqcdcYARwo-`,
  bt = `_17ZH-YderNw-`,
  xt = `E5dDz0rMQn4-`,
  St = `zvXifbes22U-`,
  Ct = `vyD3DBFIFUc-`,
  wt = `n0EVijwEHbs-`,
  Tt = `nlcoKfY7CS8-`,
  Et = `f4g-Ypg3PLw-`,
  Dt = `bz0gWfRA4vo-`,
  Ot = `_7Nd6h2zRP0s-`,
  kt = `fjYnq0ifPfE-`,
  At = `kivEfnxaaMw-`,
  jt = `HX5vY-Q3jvw-`,
  Mt = `_0363ELeIufA-`,
  Nt = `_-6qCNJHr4Z0-`,
  Pt = `Q3mOh913Yuw-`,
  Ft = `k5tHhP269dw-`,
  It = `HZwPEaho3zY-`,
  Lt = `QGtGxOFRQ-w-`,
  Rt = `ncEgLH6OqGs-`,
  zt = `_830jPtjL2hI-`,
  Bt = `mRIBvQf4dkQ-`,
  Vt = `M9g7Z8vAw60-`,
  Ht = `GzKtbjDNI6o-`,
  Ut = `j-P2Mge5-9c-`,
  Wt = `Gcft-8jrlN4-`,
  Gt = `Ud5K2f6NQFA-`,
  Kt = `sRPPHGX-rq4-`,
  qt = `BxLuFJsRaUQ-`,
  Jt = `kjR6Qum8rRo-`,
  Yt = `d6gjRWs-cbs-`,
  Xt = `_3ZYr-Efwvg8-`,
  Zt = `_5o5y8Ev8dws-`,
  Qt = `sX1tnSkZalw-`,
  $t = `imhq51q87gg-`,
  en = `yuYfj9fDIGo-`,
  tn = `a-wHbIOxF8U-`,
  nn = `-gCgopjBEis-`,
  rn = `HpPBskZI7NE-`,
  an = `cxmUHct4Mx8-`,
  on = `aEOWko6pl2Y-`,
  sn = `qc--Gu1VOvc-`,
  cn = `GX9fmB9rByo-`,
  ln = `_622HuKrUbVg-`,
  un = `jddjtbg0dIU-`,
  dn = `V-tCdhirF0E-`,
  fn = `fCsooya3i5U-`,
  pn = `naQ5--hS5ms-`,
  mn = `_9hedOZJts3E-`,
  hn = `RJg7ZyjyMZk-`,
  gn = `VE8INnFzaCw-`,
  _n = `enD9-bmgGhA-`,
  vn = `_5spq1pOe-Sg-`,
  yn = `O4OwJvlcb2o-`,
  bn = `_4dyYanLcAPg-`,
  xn = `_9fAelXUNIEs-`,
  Sn = `-MiAmOisc-Q-`,
  Cn = `d7rsPMqqO4s-`,
  wn = `GQ2d2HGUoPA-`,
  Tn = `ASoaeJU9Iow-`,
  En = `Hw5Md-rtn-k-`,
  Dn = `VxsjojbvAqk-`,
  On = `_7qeKWap2Gvc-`,
  kn = `nd1w3QliCfE-`,
  An = `wdv04oGNxck-`,
  jn = `Vw-KXTl20bw-`,
  Mn = `RM7VDI2ue3Q-`,
  Nn = `X17vOunFzrk-`,
  Pn = `pSJl-iNXTZw-`,
  Fn = `oge6UIoFqiQ-`,
  In = `x7yACsfXkig-`,
  Ln = `Wp-fkK6n2-I-`,
  Rn = `sRQkEW1Z3IU-`,
  zn = `NyKGuXbQchs-`,
  Bn = `u6sC2PhNZss-`,
  Vn = {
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
  Ut as $,
  Pn as A,
  Q as At,
  _n as B,
  Ln as C,
  tn as Ct,
  Et as D,
  Qe as Dt,
  bn as E,
  gt as Et,
  Yt as F,
  gn as G,
  Dt as H,
  $t as I,
  yn as J,
  In as K,
  Zt as L,
  ln as M,
  he as Mt,
  un as N,
  At as O,
  et as Ot,
  cn as P,
  Vt as Q,
  Qt as R,
  xt as S,
  vn as St,
  Tt as T,
  lt as Tt,
  Sn as U,
  pn as V,
  Fn as W,
  Wt as X,
  wn as Y,
  Ht as Z,
  Ot as _,
  fn as _t,
  jn as a,
  It as at,
  _t as b,
  en as bt,
  Ft as c,
  Ct as ct,
  Tn as d,
  dn as dt,
  An as et,
  Bt as f,
  nn as ft,
  mn as g,
  vt as gt,
  Nt as h,
  zt as ht,
  Kt as i,
  xn as it,
  sn as j,
  Y as jt,
  kn as k,
  Z as kt,
  Pt as l,
  Dn as lt,
  Jt as m,
  rn as mt,
  Xt as n,
  zn as nt,
  jt as o,
  Bn as ot,
  Rt as p,
  on as pt,
  qt as q,
  Gt as r,
  kt as rt,
  Mt as s,
  Rn as st,
  Vn as t,
  Cn as tt,
  Lt as u,
  On as ut,
  hn as v,
  Mn as vt,
  bt as w,
  an as wt,
  St as x,
  En as xt,
  yt as y,
  Nn as yt,
  wt as z,
};
