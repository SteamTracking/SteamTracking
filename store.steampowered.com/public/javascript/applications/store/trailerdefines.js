/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/

import { o as e } from "./chunk~f025431ab0.js";
import { It as t, Nt as n, dt as r, ot as i } from "./chunk~01cfc309bf.js";
import { Fa as a, Ga as o, Ia as s, Pa as c } from "./chunk~6b8ddcaac8.js";
import { A as l, b as u, g as d, t as f } from "./chunk~4eed35ad1f.js";
import { r as p, t as m } from "./chunk~38061b7abb.js";
import { t as h } from "./chunk~a8caa1e785.js";
import { t as g } from "./chunk~4dd1695ad6.js";
import {
  AS as _,
  Ax as v,
  Cn as y,
  Ct as b,
  Dn as x,
  Du as S,
  Eb as C,
  FS as w,
  IS as T,
  Jd as E,
  LS as D,
  Lx as O,
  MS as k,
  NS as A,
  PS as j,
  Qc as M,
  Su as N,
  Td as P,
  Tr as F,
  Tu as I,
  Tx as L,
  Vc as R,
  Vy as ee,
  Xl as te,
  Yx as z,
  al as B,
  el as ne,
  gn as re,
  iy as ie,
  jS as V,
  jx as ae,
  ly as H,
  qd as oe,
  rl as se,
  tl as ce,
  tx as le,
  vt as ue,
  xy as de,
  yx as fe,
  zd as pe,
  zx as me,
} from "./main.js";
var U = e(t()),
  he = `tYEw8zCMszM-`,
  ge = `NCpHzW0zAz4-`,
  _e = `_8LSrWZvsPDA-`,
  ve = `bUpZq7n9J9M-`,
  ye = `qXndu6aUanY-`,
  W = r();
function be(e) {
  let {
    className: t,
    showPriorAsActive: n,
    count: r,
    selectedIndex: i,
    fnNavigate: a,
  } = e;
  return (0, W.jsx)(B, {
    "flow-children": `row`,
    className: M(he, t),
    children: Array.from({ length: r }).map((e, t) =>
      (0, W.jsx)(
        `div`,
        {
          className: M({ [ge]: !0, [_e]: n && t < i, [ve]: t == i, [ye]: !!a }),
          onClick: a ? () => a(t) : void 0,
        },
        `dot_` + t,
      ),
    ),
  });
}
async function xe(e, t) {
  let n = pe(O.STORE_BASE_URL, t, me.country_code);
  return (await (await fetch(n)).json()).rgRecommendedTags || [];
}
function Se() {
  let e = ee(),
    t = L.accountid;
  return i(G(e, t));
}
function G(e, t) {
  return {
    queryKey: Ce(t),
    queryFn: async () => (t ? await xe(e, t) : []),
    staleTime: 6e5,
  };
}
function Ce(e) {
  return [`RecommendedTag`, e ?? 0];
}
var we = `_1wbMyxGnGy8-`,
  Te = `-D61WKs-ZxQ-`,
  Ee = `XUHGRxAX2xY-`,
  De = `NH1MEWmeFeg-`,
  Oe = `Ef3pPDTc654-`,
  ke = `URoGnzLvPas-`,
  Ae = `T-FsaU490gE-`,
  je = `rMfcun2JSm8-`,
  Me = `YVFVQr81mPI-`,
  Ne = `atnaqSRaIew-`,
  Pe = `LkfujtBIcfQ-`,
  Fe = `RmSUNTNiH6o-`,
  Ie = `nVMhmfpEhl0-`,
  Le = `D-0yhpQ3YbY-`,
  Re = `_2J2v30O7L10-`,
  ze = `md8klOzvRXo-`,
  Be = `G80uW2Mpt6o-`,
  Ve = `_4KA4WmZc39M-`,
  He = `lnv5hodvZ5U-`;
function Ue(e, t) {
  U.useEffect(() => {
    if (!t || !t.onended || !e) return;
    let n = t.onended,
      r = setTimeout(() => {
        n();
      }, 6e3);
    return () => clearTimeout(r);
  }, [e, t]);
}
function We(e, t) {
  U.useEffect(() => {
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
function Ge(e, t, n, r) {
  return U.useCallback(() => {
    e == 0
      ? t(!0)
      : e == 1 && n
        ? n.paused
          ? n.play()
          : n.pause()
        : e == 2 && r && (r.IsPaused() ? r.Play() : r.Pause());
  }, [e, n, r, t]);
}
function Ke(e, t, n, r, i, a) {
  let [o, s] = U.useState(!1);
  U.useEffect(() => {
    e && !o
      ? t == 1 && n && r
        ? (n.pause(), s(!0))
        : t == 2 && i && a && (i.Pause(), s(!0))
      : !e && o && (t == 1 && n ? n.play() : t == 2 && i && i.Play(), s(!1));
  }, [t, e, o, r, a, n, i]);
}
var K = new te(`TrailerAppVideo`),
  q = `bGameHighlightAutoplayDisabled`;
function qe(e) {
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
    [u, d] = U.useState(!1),
    [f, p] = U.useState(!1),
    h = oe(),
    g = S(t, i, !0, c),
    { data: _ } = H(t),
    { data: v } = ie(t),
    y = se(t),
    b = (c ?? !0) && g && !g.all_ages && h == `masked`,
    x = E(),
    [w, T] = U.useState(!1),
    [D, O] = U.useState(0),
    [k, A] = (0, U.useState)(null),
    [j, N] = (0, U.useState)(null),
    { bCookieLoaded: P } = Ye(r, n, d),
    F = P;
  (U.useEffect(() => {
    n && F && u && !b && p(!0);
  }, [u, F, n, b]),
    U.useEffect(() => {
      b && f && u && x();
    }, [f, b, u, x]));
  let I = (e) => {
      (ae(r ?? q, String(!e), 3650), d(e), p(e));
    },
    L = Ge(D, p, j, k);
  U.useEffect(() => {
    s && (s.current = L);
  }, [L, s]);
  let R =
    a && y && y.length > 0
      ? ce(y[0], `600x338`)
      : v
        ? ne(v, `main_capsule`)
        : void 0;
  return (0, W.jsxs)(B, {
    className: Ne,
    onMouseEnter: () => T(!0),
    onMouseLeave: () => T(!1),
    children: [
      (0, W.jsx)(`button`, {
        onClick: L,
        "aria-label": le.Localize(`#SaleTrailerCarousel_PlayPause`),
        children: (0, W.jsx)(`img`, {
          className: M(Ve, D != 0 && void 0),
          src: R,
          alt: ``,
        }),
      }),
      _ &&
        (0, W.jsx)(et, {
          appID: _.appid,
          bAutoplayVideos: u,
          autoplayCheckboxPosition: o,
          fnSetAutoPlayVideos: I,
        }),
      (0, W.jsx)(m, {
        name: _?.name ?? ``,
        trailerCategory: g?.trailer_category,
        trailerDisplay: D,
        mouseOver: w,
      }),
      (0, W.jsx)(Xe, {
        eTrailerDisplay: D,
        setTrailerDisplay: O,
        featuredTrailer: g,
        fnSetMainTrailer: A,
        fnSetMicroTrailer: N,
        loadedAndActive: F && n,
        setVideoShouldStart: p,
        bMouseOverVideo: w,
        id: t,
        fnTogglePlayPause: L,
        bAutoplayVideos: u,
        bVideoShouldStart: f,
        ...l,
      }),
      b &&
        u &&
        (0, W.jsxs)(`div`, {
          className: `pTTlmyp5hVo-`,
          children: [
            (0, W.jsx)(`div`, {
              className: `ERlbHjA197s-`,
              children: C(`#StoreTrailer_AOWarning_1`),
            }),
            (0, W.jsx)(`div`, {
              className: `ERlbHjA197s-`,
              children: C(`#StoreTrailer_AOWarning_2`),
            }),
          ],
        }),
    ],
  });
}
function Je(e, t) {
  let [n, r] = U.useState(!1);
  return (
    U.useEffect(() => (e && (t(), r(!0)), () => r(!1)), [e, t]),
    { bCookieLoaded: n }
  );
}
function Ye(e, t, n) {
  return Je(
    t,
    U.useCallback(() => {
      let t = v(e ?? q);
      n(!(t && t.toLowerCase() === `true`));
    }, [e, n]),
  );
}
function Xe(e) {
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
    [v, y] = U.useState(!1),
    [b, x] = U.useState(!1),
    [S, C] = U.useState(!1),
    [w, T] = U.useState(!1),
    [E, D] = (0, U.useState)(null),
    [O, k] = (0, U.useState)(null),
    { data: A } = H(t),
    j = !!n;
  (U.useEffect(() => {
    let e = !1;
    (p && b && j && (e = c === 0 || (c === 1 && !S) || (c === 2 && !w)),
      y(e),
      a?.(g && e));
  }, [a, c, w, S, p, g, b, j]),
    We(O, C),
    U.useEffect(() => {
      _ ||
        (l(0),
        y(!1),
        x(!1),
        O && (O.pause(), (O.currentTime = 0)),
        E && (E.Pause(), E.SeekToStart()));
    }, [_, E, O, l]));
  let M = U.useRef(!1);
  (U.useEffect(() => {
    if (p && c === 0) {
      if ((x(!0), _)) {
        if (E) {
          (K.Debug(`Starting microtrailer`), l(1));
          let e = () => Qe(M, l, E);
          r || !O
            ? e()
            : (C(!0), (O.onended = e), $e(O, `microtrailer`, () => C(!1)));
        }
      } else K.Debug(`Showing image`);
    }
  }, [p, c, r, _, s, l, E, O]),
    Ue(S, O),
    U.useEffect(() => {
      p || m(!1);
    }, [p, m]),
    Ke(!!o, c, O, S, E, w));
  let N = (0, U.useCallback)((e) => {
    (f(e), k(e));
  }, []);
  return !A || !A.visible || !n
    ? null
    : (0, W.jsxs)(W.Fragment, {
        children: [
          v &&
            (0, W.jsx)(B, {
              focusable: !0,
              onClick: h,
              className: `z39v7Mbdy8s-`,
              children: (0, W.jsx)(R, {}),
            }),
          n.microtrailer &&
            (0, W.jsx)(`video`, {
              className: J(!0, c),
              ref: N,
              preload: `auto`,
              playsInline: !0,
              muted: !0,
              onClick: h,
              children: (0, W.jsx)(u, { trailer: n }),
            }),
          (0, W.jsx)(Ze, {
            trailer: n,
            onRefChange: (e) => {
              (D(e), d(e));
            },
            eTrailerDisplay: c,
            fadeRatio: i,
            onPlayPauseChange: T,
            onPlaybackEnd: s,
          }),
        ],
      });
}
function Ze(e) {
  let {
      trailer: t,
      eTrailerDisplay: n,
      fadeRatio: r,
      onPlayPauseChange: i,
      onPlaybackEnd: a,
      onRefChange: o,
    } = e,
    [s, c] = (0, U.useState)(null);
  (0, U.useEffect)(() => {
    if (r !== void 0 && s) {
      let e = s.GetVolume() * r;
      s.SetVolume(e, !0);
    }
  }, [r, s]);
  let l = n != 2,
    u = J(!1, n),
    d = (0, U.useMemo)(() => I(t), [t]),
    f = (0, U.useCallback)((e) => {
      (c(e), o(e));
    }, []),
    m = (0, U.useCallback)(() => {
      i(!0);
    }, [i]);
  return (0, W.jsx)(g, {
    children: (0, W.jsx)(`div`, {
      className: u,
      children: (0, W.jsx)(p, {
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
function Qe(e, t, n) {
  e.current ||
    ((e.current = !0), K.Debug(`Starting main trailer`), t(2), n.Play());
}
function $e(e, t, n) {
  e.play().catch((e) => {
    (n(), K.Warning(`Failed to play ${t}: `, e));
  });
}
function J(e, t) {
  return M({
    [Fe]: !0,
    [Le]: t == 2,
    [Re]: t == 1,
    [ze]: t == 0,
    [Ie]: e,
    [Be]: !e,
  });
}
function et(e) {
  let {
      appID: t,
      bAutoplayVideos: n,
      fnSetAutoPlayVideos: r,
      autoplayCheckboxPosition: i,
    } = e,
    a = { [i || `top`]: 0 };
  return (0, W.jsx)(W.Fragment, {
    children: (0, W.jsx)(`div`, {
      onClick: (e) => {
        (e.preventDefault(), e.stopPropagation());
      },
      className: He,
      children: (0, W.jsx)(
        F,
        {
          controlled: !0,
          checked: n,
          className: M(h, Pe),
          style: a,
          label: b.Localize(`#StoreTrailer_AutoPlayVideos`),
          onChange: r,
        },
        t,
      ),
    }),
  });
}
function tt(e) {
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
    { data: h } = H(m),
    { data: g } = de(m),
    { bIsIgnored: _ } = Y(t),
    { bIsWishlisted: v } = X(t),
    { bIsWishlisted: b } = X(h?.related_items?.parent_appid),
    [S, w] = x();
  return (0, W.jsxs)(B, {
    className: M(we, `AppVideoCtn`),
    children: [
      (0, W.jsx)(`div`, {
        className: M(Te, (v || b) && `cIdEvZnHFHs-`),
        children: C(`#Sale_OnWishlist`),
      }),
      S &&
        (0, W.jsx)(y, {
          eDisplay: w,
          className: `ojoUrkK-4ss-`,
          storeItemPlatform: g,
        }),
      (0, W.jsxs)(`div`, {
        className: Ee,
        children: [
          (0, W.jsx)(nt, { appID: t }),
          (0, W.jsx)(
            qe,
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
function Y(e) {
  let t = ue(e),
    n = P(),
    { mutateAsync: r } = f(e, !t, n);
  return { bIsIgnored: t, fnUpdateIgnored: r };
}
function nt(e) {
  let { appID: t } = e,
    n = fe(),
    { bIsIgnored: r, fnUpdateIgnored: i } = Y(t);
  return (0, W.jsx)(`div`, {
    className: M(De, r && `cIdEvZnHFHs-`),
    children: (0, W.jsxs)(`div`, {
      className: M(Oe, r && `cIdEvZnHFHs-`),
      children: [
        (0, W.jsx)(`div`, {
          className: ke,
          children: C(`#SaleTrailerCarousel_Ignored`),
        }),
        (0, W.jsx)(`div`, {
          className: Ae,
          children: C(`#SaleTrailerCarousel_IgnoredConfirmation`),
        }),
        (0, W.jsxs)(B, {
          className: M(Me, je),
          onClick: i,
          children: [
            n && (0, W.jsx)(c, { button: o.X, type: s.Light, size: a.Medium }),
            C(`#SaleTrailerCarousel_Undo`),
          ],
        }),
      ],
    }),
  });
}
function X(e) {
  let t = !!re(e),
    n = P(),
    { mutate: r } = d(e, !t, n);
  return { bIsWishlisted: t, fnUpdateWishlist: r };
}
function rt(e) {
  let { data: t } = Se(),
    n = U.useMemo(
      () => new Map((t || []).map((e) => e.tagid).map((e, t) => [e, t])),
      [t],
    ),
    r = U.useMemo(() => new Map(e.map((e, t) => [e, t])), [e]);
  return U.useMemo(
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
var Z = e(n(), 1),
  it = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendationid || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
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
              bw: D.writeUint64String,
            },
            review_text: { n: 2, br: A.readString, bw: D.writeString },
            voted_up: { n: 3, br: A.readBool, bw: D.writeBool },
            is_public: { n: 4, br: A.readBool, bw: D.writeBool },
            language: { n: 5, br: A.readString, bw: D.writeString },
            is_in_early_access: { n: 6, br: A.readBool, bw: D.writeBool },
            received_compensation: { n: 7, br: A.readBool, bw: D.writeBool },
            comments_disabled: { n: 8, br: A.readBool, bw: D.writeBool },
            hide_in_steam_china: { n: 9, br: A.readBool, bw: D.writeBool },
            saved_hardware_id: {
              n: 10,
              br: A.readUint64String,
              bw: D.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_Update_Request`;
    }
  },
  at = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Z.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_Update_Response`;
    }
  },
  ot = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.saved_hardware_id || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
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
              bw: D.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_BackfillSavedHardware_Request`;
    }
  },
  st = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.num_backfilled || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            num_backfilled: { n: 1, br: A.readUint32, bw: D.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_BackfillSavedHardware_Response`;
    }
  },
  ct = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.reaction_type || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            reaction_type: { n: 1, br: A.readUint32, bw: D.writeUint32 },
            count: { n: 2, br: A.readUint32, bw: D.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_Recommendation_LoyaltyReaction`;
    }
  },
  lt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.id || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            id: { n: 1, br: A.readEnum, bw: D.writeEnum },
            ranges: { n: 2, c: ut, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_Recommendation_Tag`;
    }
  },
  ut = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.start || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            start: { n: 1, br: A.readUint32, bw: D.writeUint32 },
            end: { n: 2, br: A.readUint32, bw: D.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_Recommendation_Tag_Range`;
    }
  },
  dt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendationid || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, [27, 40, 54], null));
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
              bw: D.writeUint64String,
            },
            steamid: { n: 2, br: A.readUint64String, bw: D.writeUint64String },
            appid: { n: 3, br: A.readUint32, bw: D.writeUint32 },
            review: { n: 4, br: A.readString, bw: D.writeString },
            time_created: { n: 5, br: A.readUint32, bw: D.writeUint32 },
            time_updated: { n: 6, br: A.readUint32, bw: D.writeUint32 },
            votes_up: { n: 7, br: A.readUint32, bw: D.writeUint32 },
            votes_down: { n: 8, br: A.readUint32, bw: D.writeUint32 },
            vote_score: { n: 9, br: A.readFloat, bw: D.writeFloat },
            language: { n: 10, br: A.readString, bw: D.writeString },
            comment_count: { n: 11, br: A.readUint32, bw: D.writeUint32 },
            voted_up: { n: 12, br: A.readBool, bw: D.writeBool },
            is_public: { n: 13, br: A.readBool, bw: D.writeBool },
            moderator_hidden: { n: 14, br: A.readBool, bw: D.writeBool },
            flagged_by_developer: { n: 15, br: A.readEnum, bw: D.writeEnum },
            report_score: { n: 16, br: A.readUint32, bw: D.writeUint32 },
            steamid_moderator: {
              n: 17,
              br: A.readUint64String,
              bw: D.writeUint64String,
            },
            steamid_developer: {
              n: 18,
              br: A.readUint64String,
              bw: D.writeUint64String,
            },
            steamid_dev_responder: {
              n: 19,
              br: A.readUint64String,
              bw: D.writeUint64String,
            },
            developer_response: { n: 20, br: A.readString, bw: D.writeString },
            time_developer_responded: {
              n: 21,
              br: A.readUint32,
              bw: D.writeUint32,
            },
            developer_flag_cleared: { n: 22, br: A.readBool, bw: D.writeBool },
            written_during_early_access: {
              n: 23,
              br: A.readBool,
              bw: D.writeBool,
            },
            votes_funny: { n: 24, br: A.readUint32, bw: D.writeUint32 },
            received_compensation: { n: 25, br: A.readBool, bw: D.writeBool },
            unverified_purchase: { n: 26, br: A.readBool, bw: D.writeBool },
            review_qualities: {
              n: 27,
              r: !0,
              q: !0,
              br: A.readEnum,
              pbr: A.readPackedEnum,
              bw: D.writeRepeatedEnum,
            },
            weighted_vote_score: { n: 28, br: A.readFloat, bw: D.writeFloat },
            moderation_note: { n: 29, br: A.readString, bw: D.writeString },
            payment_method: { n: 30, br: A.readInt32, bw: D.writeInt32 },
            playtime_2weeks: { n: 31, br: A.readInt32, bw: D.writeInt32 },
            playtime_forever: { n: 32, br: A.readInt32, bw: D.writeInt32 },
            last_playtime: { n: 33, br: A.readInt32, bw: D.writeInt32 },
            comments_disabled: { n: 34, br: A.readBool, bw: D.writeBool },
            playtime_at_review: { n: 35, br: A.readInt32, bw: D.writeInt32 },
            approved_for_china: { n: 36, br: A.readBool, bw: D.writeBool },
            ban_check_result: { n: 37, br: A.readEnum, bw: D.writeEnum },
            refunded: { n: 38, br: A.readBool, bw: D.writeBool },
            account_score_spend: { n: 39, br: A.readInt32, bw: D.writeInt32 },
            reactions: { n: 40, c: ct, r: !0, q: !0 },
            ipaddress: { n: 41, br: A.readString, bw: D.writeString },
            hidden_in_steam_china: { n: 42, br: A.readBool, bw: D.writeBool },
            steam_china_location: {
              n: 43,
              br: A.readString,
              bw: D.writeString,
            },
            category_ascii_pct: { n: 44, br: A.readUint32, bw: D.writeUint32 },
            category_meme_pct: { n: 45, br: A.readUint32, bw: D.writeUint32 },
            category_offtopic_pct: {
              n: 46,
              br: A.readUint32,
              bw: D.writeUint32,
            },
            category_uninformative_pct: {
              n: 47,
              br: A.readUint32,
              bw: D.writeUint32,
            },
            category_votefarming_pct: {
              n: 48,
              br: A.readUint32,
              bw: D.writeUint32,
            },
            deck_playtime_at_review: {
              n: 49,
              br: A.readInt32,
              bw: D.writeInt32,
            },
            is_bot_review_pct: { n: 50, br: A.readUint32, bw: D.writeUint32 },
            positivity_pct: { n: 51, br: A.readUint32, bw: D.writeUint32 },
            tags_with_ranges: { n: 54, c: lt, r: !0, q: !0 },
            saved_hardware_id: {
              n: 56,
              br: A.readUint64String,
              bw: D.writeUint64String,
            },
            hardware_cluster_id: {
              n: 57,
              br: A.readUint64String,
              bw: D.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `RecommendationDetails`;
    }
  },
  Q = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { appid: { n: 1, br: A.readUint32, bw: D.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_GetFriendsRecommendedApp_Request`;
    }
  },
  ft = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.accountids_recommended || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1, 3], null));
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
              bw: D.writeRepeatedUint32,
            },
            accountids_not_recommended: {
              n: 3,
              r: !0,
              q: !0,
              br: A.readUint32,
              pbr: A.readPackedUint32,
              bw: D.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_GetFriendsRecommendedApp_Response`;
    }
  },
  pt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.requests || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { requests: { n: 1, c: mt, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_GetIndividualRecommendations_Request`;
    }
  },
  mt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: { n: 1, br: A.readUint64String, bw: D.writeUint64String },
            appid: { n: 2, br: A.readUint32, bw: D.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_GetIndividualRecommendations_Request_RecommendationRequest`;
    }
  },
  ht = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.recommendations || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { recommendations: { n: 1, c: dt, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_GetIndividualRecommendations_Response`;
    }
  },
  gt = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: A.readUint32, bw: D.writeUint32 },
            country_code: { n: 2, br: A.readString, bw: D.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_CheckCanUserWriteReview_Request`;
    }
  },
  _t = class e extends Z.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.eligibility || _(e.M()),
        Z.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            eligibility: { n: 1, d: 0, br: A.readEnum, bw: D.writeEnum },
            playtime_minutes: { n: 2, br: A.readUint32, bw: D.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= j(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Z.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return V(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Z.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserReviews_CheckCanUserWriteReview_Response`;
    }
  },
  $;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`UserReviews.Update#1`, z(it, t, n), at, {
      ePrivilege: 3,
    });
  }
  e.Update = t;
  function n(e, t, n) {
    return e.SendMsg(`UserReviews.BackfillSavedHardware#1`, z(ot, t, n), st, {
      ePrivilege: 1,
    });
  }
  e.BackfillSavedHardware = n;
  function r(e, t, n) {
    return e.SendMsg(`UserReviews.GetFriendsRecommendedApp#1`, z(Q, t, n), ft, {
      bConstMethod: !0,
      ePrivilege: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.GetFriendsRecommendedApp = r;
  function i(e, t, n) {
    return e.SendMsg(
      `UserReviews.GetIndividualRecommendations#1`,
      z(pt, t, n),
      ht,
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
    return e.SendMsg(`UserReviews.CheckCanUserWriteReview#1`, z(gt, t, n), _t, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.CheckCanUserWriteReview = a;
})(($ ||= {}));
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
  X as At,
  vn as B,
  Rn as C,
  nn as Ct,
  Dt as D,
  tt as Dt,
  xn as E,
  $ as Et,
  Xt as F,
  _n as G,
  Ot as H,
  en as I,
  bn as J,
  Ln as K,
  Qt as L,
  un as M,
  be as Mt,
  dn as N,
  jt as O,
  rt as Ot,
  ln as P,
  Ht as Q,
  $t as R,
  St as S,
  yn as St,
  Et as T,
  Q as Tt,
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
  G as jt,
  An as k,
  Y as kt,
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
