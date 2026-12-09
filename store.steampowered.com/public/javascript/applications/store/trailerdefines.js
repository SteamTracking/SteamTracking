/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, Nt as n, dt as r, ot as i } from "./chunk~01cfc309bf.js";
import { Ha as a, Ma as o, Na as s, ja as c } from "./chunk~6b8ddcaac8.js";
import { A as l, b as u, g as d, t as f } from "./chunk~4eed35ad1f.js";
import { r as p, t as m } from "./chunk~38061b7abb.js";
import { t as h } from "./chunk~a8caa1e785.js";
import { t as g } from "./chunk~4dd1695ad6.js";
import {
  Ax as _,
  Bc as v,
  Fc as y,
  Hc as b,
  Ib as x,
  Lc as S,
  Nl as C,
  Od as w,
  Rc as T,
  Sy as E,
  Wv as D,
  _S as O,
  au as k,
  bd as A,
  bt as j,
  bx as M,
  cu as N,
  dS as P,
  dn as F,
  dx as I,
  ex as ee,
  fS as L,
  fx as te,
  gS as R,
  hS as z,
  hn as B,
  ht as V,
  in as ne,
  kd as re,
  mS as H,
  ny as ie,
  od as U,
  ox as ae,
  pS as W,
  pr as oe,
  sb as G,
  uu as se,
  vS as K,
  vx as ce,
  wc as le,
  zv as ue,
} from "./main.js";
var q = e(t()),
  de = `tYEw8zCMszM-`,
  fe = `NCpHzW0zAz4-`,
  pe = `_8LSrWZvsPDA-`,
  me = `bUpZq7n9J9M-`,
  he = `qXndu6aUanY-`,
  J = r();
function ge(e) {
  let {
    className: t,
    showPriorAsActive: n,
    count: r,
    selectedIndex: i,
    fnNavigate: a,
  } = e;
  return (0, J.jsx)(b, {
    "flow-children": `row`,
    className: y(de, t),
    children: Array.from({ length: r }).map((e, t) =>
      (0, J.jsx)(
        `div`,
        {
          className: y({ [fe]: !0, [pe]: n && t < i, [me]: t == i, [he]: !!a }),
          onClick: a ? () => a(t) : void 0,
        },
        `dot_` + t,
      ),
    ),
  });
}
async function _e(e, t) {
  let n = A(ce.STORE_BASE_URL, t, M.country_code);
  return (await (await fetch(n)).json()).rgRecommendedTags || [];
}
function ve() {
  let e = E(),
    t = ae.accountid;
  return i(Y(e, t));
}
function Y(e, t) {
  return {
    queryKey: ye(t),
    queryFn: async () => (t ? await _e(e, t) : []),
    staleTime: 6e5,
  };
}
function ye(e) {
  return [`RecommendedTag`, e ?? 0];
}
var be = `_1wbMyxGnGy8-`,
  xe = `-D61WKs-ZxQ-`,
  Se = `XUHGRxAX2xY-`,
  Ce = `NH1MEWmeFeg-`,
  we = `Ef3pPDTc654-`,
  Te = `URoGnzLvPas-`,
  Ee = `T-FsaU490gE-`,
  De = `rMfcun2JSm8-`,
  Oe = `YVFVQr81mPI-`,
  ke = `atnaqSRaIew-`,
  Ae = `LkfujtBIcfQ-`,
  je = `RmSUNTNiH6o-`,
  Me = `nVMhmfpEhl0-`,
  Ne = `D-0yhpQ3YbY-`,
  Pe = `_2J2v30O7L10-`,
  Fe = `md8klOzvRXo-`,
  Ie = `G80uW2Mpt6o-`,
  Le = `_4KA4WmZc39M-`,
  Re = `lnv5hodvZ5U-`;
function ze(e, t) {
  q.useEffect(() => {
    if (!t || !t.onended || !e) return;
    let n = t.onended,
      r = setTimeout(() => {
        n();
      }, 6e3);
    return () => clearTimeout(r);
  }, [e, t]);
}
function Be(e, t) {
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
function Ve(e, t, n, r) {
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
function He(e, t, n, r, i, a) {
  let [o, s] = q.useState(!1);
  q.useEffect(() => {
    e && !o
      ? t == 1 && n && r
        ? (n.pause(), s(!0))
        : t == 2 && i && a && (i.Pause(), s(!0))
      : !e && o && (t == 1 && n ? n.play() : t == 2 && i && i.Play(), s(!1));
  }, [t, e, o, r, a, n, i]);
}
var X = new C(`TrailerAppVideo`),
  Ue = `bGameHighlightAutoplayDisabled`;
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
    [u, d] = q.useState(!1),
    [f, p] = q.useState(!1),
    h = w(),
    g = se(t, i, !0, c),
    { data: _ } = D(t),
    { data: C } = ue(t),
    E = v(t),
    O = (c ?? !0) && g && !g.all_ages && h == `masked`,
    k = re(),
    [A, j] = q.useState(!1),
    [M, N] = q.useState(0),
    [P, F] = (0, q.useState)(null),
    [I, ee] = (0, q.useState)(null),
    { bCookieLoaded: L } = Ke(r, n, d),
    R = L;
  (q.useEffect(() => {
    n && R && u && !O && p(!0);
  }, [u, R, n, O]),
    q.useEffect(() => {
      O && f && u && k();
    }, [f, O, u, k]));
  let z = (e) => {
      (te(r ?? Ue, String(!e), 3650), d(e), p(e));
    },
    B = Ve(M, p, I, P);
  q.useEffect(() => {
    s && (s.current = B);
  }, [B, s]);
  let V =
    a && E && E.length > 0
      ? T(E[0], `600x338`)
      : C
        ? S(C, `main_capsule`)
        : void 0;
  return (0, J.jsxs)(b, {
    className: ke,
    onMouseEnter: () => j(!0),
    onMouseLeave: () => j(!1),
    children: [
      (0, J.jsx)(`button`, {
        onClick: B,
        "aria-label": x.Localize(`#SaleTrailerCarousel_PlayPause`),
        children: (0, J.jsx)(`img`, {
          className: y(Le, M != 0 && void 0),
          src: V,
          alt: ``,
        }),
      }),
      _ &&
        (0, J.jsx)(Qe, {
          appID: _.appid,
          bAutoplayVideos: u,
          autoplayCheckboxPosition: o,
          fnSetAutoPlayVideos: z,
        }),
      (0, J.jsx)(m, {
        name: _?.name ?? ``,
        trailerCategory: g?.trailer_category,
        trailerDisplay: M,
        mouseOver: A,
      }),
      (0, J.jsx)(qe, {
        eTrailerDisplay: M,
        setTrailerDisplay: N,
        featuredTrailer: g,
        fnSetMainTrailer: F,
        fnSetMicroTrailer: ee,
        loadedAndActive: R && n,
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
function Ge(e, t) {
  let [n, r] = q.useState(!1);
  return (
    q.useEffect(() => (e && (t(), r(!0)), () => r(!1)), [e, t]),
    { bCookieLoaded: n }
  );
}
function Ke(e, t, n) {
  return Ge(
    t,
    q.useCallback(() => {
      let t = I(e ?? Ue);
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
      fnSetMainTrailer: d,
      fnSetMicroTrailer: f,
      loadedAndActive: p,
      setVideoShouldStart: m,
      fnTogglePlayPause: h,
      bAutoplayVideos: g,
      bVideoShouldStart: _,
    } = e,
    [v, y] = q.useState(!1),
    [x, S] = q.useState(!1),
    [C, w] = q.useState(!1),
    [T, E] = q.useState(!1),
    [O, k] = (0, q.useState)(null),
    [A, j] = (0, q.useState)(null),
    { data: M } = D(t),
    N = !!n;
  (q.useEffect(() => {
    let e = !1;
    (p && x && N && (e = c === 0 || (c === 1 && !C) || (c === 2 && !T)),
      y(e),
      a?.(g && e));
  }, [a, c, T, C, p, g, x, N]),
    Be(A, w),
    q.useEffect(() => {
      _ ||
        (l(0),
        y(!1),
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
          let e = () => Ye(P, l, O);
          r || !A
            ? e()
            : (w(!0), (A.onended = e), Xe(A, `microtrailer`, () => w(!1)));
        }
      } else X.Debug(`Showing image`);
    }
  }, [p, c, r, _, s, l, O, A]),
    ze(C, A),
    q.useEffect(() => {
      p || m(!1);
    }, [p, m]),
    He(!!o, c, A, C, O, T));
  let F = (0, q.useCallback)((e) => {
    (f(e), j(e));
  }, []);
  return !M || !M.visible || !n
    ? null
    : (0, J.jsxs)(J.Fragment, {
        children: [
          v &&
            (0, J.jsx)(b, {
              focusable: !0,
              onClick: h,
              className: `z39v7Mbdy8s-`,
              children: (0, J.jsx)(le, {}),
            }),
          n.microtrailer &&
            (0, J.jsx)(`video`, {
              className: Ze(!0, c),
              ref: F,
              preload: `auto`,
              playsInline: !0,
              muted: !0,
              onClick: h,
              children: (0, J.jsx)(u, { trailer: n }),
            }),
          (0, J.jsx)(Je, {
            trailer: n,
            onRefChange: (e) => {
              (k(e), d(e));
            },
            eTrailerDisplay: c,
            fadeRatio: i,
            onPlayPauseChange: E,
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
    [s, c] = (0, q.useState)(null);
  (0, q.useEffect)(() => {
    if (r !== void 0 && s) {
      let e = s.GetVolume() * r;
      s.SetVolume(e, !0);
    }
  }, [r, s]);
  let l = n != 2,
    u = Ze(!1, n),
    d = (0, q.useMemo)(() => N(t), [t]),
    f = (0, q.useCallback)((e) => {
      (c(e), o(e));
    }, []),
    m = (0, q.useCallback)(() => {
      i(!0);
    }, [i]);
  return (0, J.jsx)(g, {
    children: (0, J.jsx)(`div`, {
      className: u,
      children: (0, J.jsx)(p, {
        ref: f,
        dashManifests: d.rgDashTrailers,
        hlsManifest: d.rgHlsTrailers[0],
        captionManifest: k(t),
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
    ((e.current = !0), X.Debug(`Starting main trailer`), t(2), n.Play());
}
function Xe(e, t, n) {
  e.play().catch((e) => {
    (n(), X.Warning(`Failed to play ${t}: `, e));
  });
}
function Ze(e, t) {
  return y({
    [je]: !0,
    [Ne]: t == 2,
    [Pe]: t == 1,
    [Fe]: t == 0,
    [Me]: e,
    [Ie]: !e,
  });
}
function Qe(e) {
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
      className: Re,
      children: (0, J.jsx)(
        oe,
        {
          controlled: !0,
          checked: n,
          className: y(h, Ae),
          style: a,
          label: j.Localize(`#StoreTrailer_AutoPlayVideos`),
          onChange: r,
        },
        t,
      ),
    }),
  });
}
function $e(e) {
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
    { data: h } = D(m),
    { data: g } = ie(m),
    { bIsIgnored: _ } = Z(t),
    { bIsWishlisted: v } = Q(t),
    { bIsWishlisted: x } = Q(h?.related_items?.parent_appid),
    [S, C] = B();
  return (0, J.jsxs)(b, {
    className: y(be, `AppVideoCtn`),
    children: [
      (0, J.jsx)(`div`, {
        className: y(xe, (v || x) && `cIdEvZnHFHs-`),
        children: G(`#Sale_OnWishlist`),
      }),
      S &&
        (0, J.jsx)(F, {
          eDisplay: C,
          className: `ojoUrkK-4ss-`,
          storeItemPlatform: g,
        }),
      (0, J.jsxs)(`div`, {
        className: Se,
        children: [
          (0, J.jsx)(et, { appID: t }),
          (0, J.jsx)(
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
  let t = V(e),
    n = U(),
    { mutateAsync: r } = f(e, !t, n);
  return { bIsIgnored: t, fnUpdateIgnored: r };
}
function et(e) {
  let { appID: t } = e,
    n = ee(),
    { bIsIgnored: r, fnUpdateIgnored: i } = Z(t);
  return (0, J.jsx)(`div`, {
    className: y(Ce, r && `cIdEvZnHFHs-`),
    children: (0, J.jsxs)(`div`, {
      className: y(we, r && `cIdEvZnHFHs-`),
      children: [
        (0, J.jsx)(`div`, {
          className: Te,
          children: G(`#SaleTrailerCarousel_Ignored`),
        }),
        (0, J.jsx)(`div`, {
          className: Ee,
          children: G(`#SaleTrailerCarousel_IgnoredConfirmation`),
        }),
        (0, J.jsxs)(b, {
          className: y(Oe, De),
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
  let t = !!ne(e),
    n = U(),
    { mutate: r } = d(e, !t, n);
  return { bIsWishlisted: t, fnUpdateWishlist: r };
}
function tt(e) {
  let { data: t } = ve(),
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
  nt = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendationid || P(e.M()),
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
      return O(e.M(), t, n);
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
  rt = class e extends $.Message {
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
  it = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.saved_hardware_id || P(e.M()),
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
      return O(e.M(), t, n);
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
  at = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.num_backfilled || P(e.M()),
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
      return O(e.M(), t, n);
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
  ot = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.reaction_type || P(e.M()),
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
      return O(e.M(), t, n);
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
  st = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.id || P(e.M()),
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
            ranges: { n: 2, c: ct, r: !0, q: !0 },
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
      return O(e.M(), t, n);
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
  ct = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.start || P(e.M()),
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
      return O(e.M(), t, n);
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
  lt = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendationid || P(e.M()),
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
            reactions: { n: 40, c: ot, r: !0, q: !0 },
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
            tags_with_ranges: { n: 54, c: st, r: !0, q: !0 },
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
      return O(e.M(), t, n);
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
  ut = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || P(e.M()),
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
      return O(e.M(), t, n);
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
  dt = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountids_recommended || P(e.M()),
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
      return O(e.M(), t, n);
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
  ft = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.requests || P(e.M()),
        $.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { requests: { n: 1, c: pt, r: !0, q: !0 } },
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
      return O(e.M(), t, n);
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
  pt = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || P(e.M()),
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
      return O(e.M(), t, n);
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
  mt = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendations || P(e.M()),
        $.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { recommendations: { n: 1, c: lt, r: !0, q: !0 } },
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
      return O(e.M(), t, n);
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
  ht = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || P(e.M()),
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
      return O(e.M(), t, n);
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
  gt = class e extends $.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.eligibility || P(e.M()),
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
      return O(e.M(), t, n);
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
  _t;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`UserReviews.Update#1`, _(nt, t, n), rt, {
      ePrivilege: 3,
    });
  }
  e.Update = t;
  function n(e, t, n) {
    return e.SendMsg(`UserReviews.BackfillSavedHardware#1`, _(it, t, n), at, {
      ePrivilege: 1,
    });
  }
  e.BackfillSavedHardware = n;
  function r(e, t, n) {
    return e.SendMsg(
      `UserReviews.GetFriendsRecommendedApp#1`,
      _(ut, t, n),
      dt,
      { bConstMethod: !0, ePrivilege: 1, rgBrowserAPISites: [`store`] },
    );
  }
  e.GetFriendsRecommendedApp = r;
  function i(e, t, n) {
    return e.SendMsg(
      `UserReviews.GetIndividualRecommendations#1`,
      _(ft, t, n),
      mt,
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
    return e.SendMsg(`UserReviews.CheckCanUserWriteReview#1`, _(ht, t, n), gt, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.CheckCanUserWriteReview = a;
})((_t ||= {}));
var vt = `f6ytvVy3zPE-`,
  yt = `dR6nviGksys-`,
  bt = `cHqcdcYARwo-`,
  xt = `_17ZH-YderNw-`,
  St = `E5dDz0rMQn4-`,
  Ct = `zvXifbes22U-`,
  wt = `vyD3DBFIFUc-`,
  Tt = `n0EVijwEHbs-`,
  Et = `nlcoKfY7CS8-`,
  Dt = `f4g-Ypg3PLw-`,
  Ot = `bz0gWfRA4vo-`,
  kt = `_7Nd6h2zRP0s-`,
  At = `fjYnq0ifPfE-`,
  jt = `kivEfnxaaMw-`,
  Mt = `HX5vY-Q3jvw-`,
  Nt = `_0363ELeIufA-`,
  Pt = `_-6qCNJHr4Z0-`,
  Ft = `Q3mOh913Yuw-`,
  It = `k5tHhP269dw-`,
  Lt = `HZwPEaho3zY-`,
  Rt = `QGtGxOFRQ-w-`,
  zt = `ncEgLH6OqGs-`,
  Bt = `_830jPtjL2hI-`,
  Vt = `mRIBvQf4dkQ-`,
  Ht = `M9g7Z8vAw60-`,
  Ut = `GzKtbjDNI6o-`,
  Wt = `j-P2Mge5-9c-`,
  Gt = `Gcft-8jrlN4-`,
  Kt = `Ud5K2f6NQFA-`,
  qt = `sRPPHGX-rq4-`,
  Jt = `BxLuFJsRaUQ-`,
  Yt = `kjR6Qum8rRo-`,
  Xt = `d6gjRWs-cbs-`,
  Zt = `_3ZYr-Efwvg8-`,
  Qt = `_5o5y8Ev8dws-`,
  $t = `sX1tnSkZalw-`,
  en = `imhq51q87gg-`,
  tn = `yuYfj9fDIGo-`,
  nn = `a-wHbIOxF8U-`,
  rn = `-gCgopjBEis-`,
  an = `HpPBskZI7NE-`,
  on = `cxmUHct4Mx8-`,
  sn = `aEOWko6pl2Y-`,
  cn = `qc--Gu1VOvc-`,
  ln = `GX9fmB9rByo-`,
  un = `_622HuKrUbVg-`,
  dn = `jddjtbg0dIU-`,
  fn = `V-tCdhirF0E-`,
  pn = `fCsooya3i5U-`,
  mn = `naQ5--hS5ms-`,
  hn = `_9hedOZJts3E-`,
  gn = `RJg7ZyjyMZk-`,
  _n = `VE8INnFzaCw-`,
  vn = `enD9-bmgGhA-`,
  yn = `_5spq1pOe-Sg-`,
  bn = `O4OwJvlcb2o-`,
  xn = `_4dyYanLcAPg-`,
  Sn = `_9fAelXUNIEs-`,
  Cn = `-MiAmOisc-Q-`,
  wn = `d7rsPMqqO4s-`,
  Tn = `GQ2d2HGUoPA-`,
  En = `ASoaeJU9Iow-`,
  Dn = `Hw5Md-rtn-k-`,
  On = `VxsjojbvAqk-`,
  kn = `_7qeKWap2Gvc-`,
  An = `nd1w3QliCfE-`,
  jn = `wdv04oGNxck-`,
  Mn = `Vw-KXTl20bw-`,
  Nn = `RM7VDI2ue3Q-`,
  Pn = `X17vOunFzrk-`,
  Fn = `pSJl-iNXTZw-`,
  In = `oge6UIoFqiQ-`,
  Ln = `x7yACsfXkig-`,
  Rn = `Wp-fkK6n2-I-`,
  zn = `sRQkEW1Z3IU-`,
  Bn = `NyKGuXbQchs-`,
  Vn = `u6sC2PhNZss-`,
  Hn = {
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
  Wt as $,
  Fn as A,
  Q as At,
  vn as B,
  Rn as C,
  nn as Ct,
  Dt as D,
  $e as Dt,
  xn as E,
  _t as Et,
  Xt as F,
  _n as G,
  Ot as H,
  en as I,
  bn as J,
  Ln as K,
  Qt as L,
  un as M,
  ge as Mt,
  dn as N,
  jt as O,
  tt as Ot,
  ln as P,
  Ht as Q,
  $t as R,
  St as S,
  yn as St,
  Et as T,
  ut as Tt,
  Cn as U,
  mn as V,
  In as W,
  Gt as X,
  Tn as Y,
  Ut as Z,
  kt as _,
  pn as _t,
  Mn as a,
  Lt as at,
  vt as b,
  tn as bt,
  It as c,
  wt as ct,
  En as d,
  fn as dt,
  jn as et,
  Vt as f,
  rn as ft,
  hn as g,
  yt as gt,
  Pt as h,
  Bt as ht,
  qt as i,
  Sn as it,
  cn as j,
  Y as jt,
  An as k,
  Z as kt,
  Ft as l,
  On as lt,
  Yt as m,
  an as mt,
  Zt as n,
  Bn as nt,
  Mt as o,
  Vn as ot,
  zt as p,
  sn as pt,
  Jt as q,
  Kt as r,
  At as rt,
  Nt as s,
  zn as st,
  Hn as t,
  wn as tt,
  Rt as u,
  kn as ut,
  gn as v,
  Nn as vt,
  xt as w,
  on as wt,
  Ct as x,
  Dn as xt,
  bt as y,
  Pn as yt,
  Tt as z,
};
