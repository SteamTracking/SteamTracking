/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
/* Third-party software licenses can be found at licenses.txt */
import { o as e, r as t } from "./chunk~f025431ab0.js";
import {
  Ft as n,
  I as r,
  It as i,
  M as a,
  Nt as o,
  P as s,
  at as c,
  ct as l,
  dt as u,
  ot as d,
  tt as f,
  ut as p,
  vt as m,
} from "./chunk~01cfc309bf.js";
import {
  $i as h,
  $r as g,
  Aa as _,
  Ai as v,
  Ar as y,
  Bi as ee,
  Br as b,
  Ca as te,
  Ci as ne,
  Da as x,
  Di as re,
  Ea as ie,
  Ei as ae,
  Fi as oe,
  Fr as se,
  Gi as ce,
  Gr as le,
  Hi as ue,
  Hr as de,
  Ii as fe,
  Ir as pe,
  Ji as me,
  Jr as he,
  Ki as ge,
  Kr as _e,
  Li as ve,
  Lr as ye,
  Mi as be,
  Mr as xe,
  Ni as Se,
  Nr as Ce,
  Oa as we,
  Oi as Te,
  Pi as Ee,
  Pr as De,
  Qi as Oe,
  Qr as ke,
  Ri as Ae,
  Rr as je,
  Sa as Me,
  Si as Ne,
  Ta as Pe,
  Ti as Fe,
  Ui as Ie,
  Ur as Le,
  Vi as Re,
  Vr as ze,
  Wi as Be,
  Wr as Ve,
  Xi as He,
  Xr as Ue,
  Yi as We,
  Yr as Ge,
  Zi as Ke,
  Zr as qe,
  _a as Je,
  _i as Ye,
  aa as Xe,
  ai as Ze,
  ba as Qe,
  bi as $e,
  ca as et,
  ci as tt,
  da as S,
  di as nt,
  ea as rt,
  ei as it,
  fa as at,
  fi as ot,
  ga as st,
  gi as ct,
  ha as lt,
  hi as ut,
  ia as dt,
  ii as ft,
  ja as pt,
  ji as mt,
  jr as ht,
  ka as gt,
  ki as _t,
  la as vt,
  li as yt,
  ma as bt,
  mi as xt,
  na as St,
  ni as Ct,
  oa as wt,
  oi as Tt,
  pa as Et,
  pi as Dt,
  qi as Ot,
  qr as kt,
  ra as At,
  ri as jt,
  sa as Mt,
  si as Nt,
  ta as Pt,
  ti as Ft,
  ua as It,
  ui as Lt,
  va as Rt,
  vi as zt,
  wa as Bt,
  wi as Vt,
  xa as Ht,
  xi as Ut,
  ya as Wt,
  yi as Gt,
  zi as Kt,
  zr as qt,
} from "./chunk~6b8ddcaac8.js";
import { A as Jt, C as Yt, g as Xt, p as Zt } from "./chunk~4eed35ad1f.js";
import { t as Qt } from "./chunk~f0141d9521.js";
import { t as $t } from "./chunk~4c13037b22.js";
import { a as en, i as tn } from "./chunk~5adf866415.js";
import { t as nn } from "./chunk~b7e6359825.js";
import {
  _ as rn,
  a as an,
  c as on,
  d as sn,
  f as cn,
  g as ln,
  h as un,
  i as dn,
  l as fn,
  m as pn,
  n as mn,
  o as hn,
  p as gn,
  r as _n,
  s as vn,
  u as yn,
  y as bn,
} from "./chunk~4c65b375ad.js";
import { t as xn } from "./chunk~5412a9f1de.js";
import { r as Sn } from "./chunk~2f085f1384.js";
import { t as Cn } from "./chunk~eefd71512b.js";
import { N as wn } from "./chunk~2f8c67b4de.js";
import { n as Tn } from "./chunk~710e3cfd2f.js";
import { t as En } from "./chunk~a8b8151a67.js";
import { n as Dn } from "./chunk~5e5f1b9ccf.js";
import {
  $_ as On,
  $c as kn,
  $d as An,
  $f as jn,
  $g as Mn,
  $h as Nn,
  $m as Pn,
  $p as Fn,
  AS as C,
  A_ as In,
  Aa as Ln,
  Af as Rn,
  Ag as zn,
  Ah as Bn,
  Al as Vn,
  Am as Hn,
  Ap as Un,
  Av as Wn,
  B_ as Gn,
  Bf as Kn,
  Bg as qn,
  Bh as Jn,
  Bm as Yn,
  Bp as Xn,
  C_ as Zn,
  Cf as Qn,
  Cg as $n,
  Ch as er,
  Cl as tr,
  Cm as nr,
  Cp as rr,
  Cv as ir,
  D_ as ar,
  Df as or,
  Dg as sr,
  Dh as cr,
  Dm as lr,
  Dp as ur,
  Dt as dr,
  Dv as fr,
  E_ as pr,
  Ea as mr,
  Ef as hr,
  Eg as gr,
  Eh as _r,
  Em as vr,
  Ep as yr,
  Ev as br,
  FS as w,
  F_ as xr,
  Fa as Sr,
  Fg as Cr,
  Fh as wr,
  Fl as Tr,
  Fm as Er,
  Fp as Dr,
  G_ as Or,
  Ga as kr,
  Gf as Ar,
  Gg as jr,
  Gh as Mr,
  Gl as Nr,
  Gm as Pr,
  Gp as Fr,
  Gv as Ir,
  H_ as Lr,
  Ha as Rr,
  Hf as zr,
  Hg as Br,
  Hh as Vr,
  Hm as Hr,
  Hp as Ur,
  IS as T,
  I_ as Wr,
  If as Gr,
  Ig as Kr,
  Ih as qr,
  Im as Jr,
  Ip as Yr,
  J_ as Xr,
  Jf as Zr,
  Jg as Qr,
  Jh as $r,
  Jm as ei,
  Jp as ti,
  K_ as ni,
  Kc as ri,
  Kd as ii,
  Kf as ai,
  Kg as oi,
  Kh as si,
  Kl as ci,
  Km as li,
  Kp as ui,
  LS as E,
  L_ as di,
  Lc as fi,
  Lf as pi,
  Lg as mi,
  Lh as hi,
  Ll as gi,
  Lm as _i,
  Lp as vi,
  MS as D,
  M_ as yi,
  Ma as bi,
  Mf as xi,
  Mg as Si,
  Mh as Ci,
  Ml as wi,
  Mm as Ti,
  Mp as Ei,
  Mv as Di,
  Mx as Oi,
  NS as O,
  N_ as ki,
  Nf as Ai,
  Ng as ji,
  Nh as Mi,
  Nm as Ni,
  Np as Pi,
  Nv as Fi,
  OS as Ii,
  O_ as Li,
  Od as Ri,
  Of as zi,
  Og as Bi,
  Oh as Vi,
  Om as Hi,
  Op as Ui,
  Ov as Wi,
  PS as k,
  P_ as Gi,
  Pa as Ki,
  Pf as qi,
  Pg as Ji,
  Ph as Yi,
  Pl as Xi,
  Pm as Zi,
  Pp as Qi,
  Q_ as $i,
  Qc as ea,
  Qf as ta,
  Qg as na,
  Qh as ra,
  Qm as ia,
  Qp as aa,
  R_ as oa,
  Rf as sa,
  Rg as ca,
  Rh as la,
  Rm as ua,
  Rp as da,
  Rr as fa,
  Rs as pa,
  S_ as ma,
  Sa as ha,
  Sb as ga,
  Sf as _a,
  Sg as va,
  Sh as ya,
  Sm as ba,
  Sp as xa,
  St as Sa,
  Sv as Ca,
  Sx as A,
  T_ as wa,
  Ta,
  Td as Ea,
  Tf as Da,
  Tg as Oa,
  Th as ka,
  Tm as Aa,
  Tp as ja,
  Tt as Ma,
  Tv as Na,
  Tx as j,
  U_ as Pa,
  Ua as Fa,
  Uf as Ia,
  Ug as La,
  Uh as Ra,
  Ul as za,
  Um as Ba,
  Up as Va,
  Uv as Ha,
  V_ as Ua,
  Va as Wa,
  Vf as Ga,
  Vg as Ka,
  Vh as qa,
  Vm as Ja,
  Vp as Ya,
  Vy as Xa,
  WS as Za,
  W_ as Qa,
  Wa as $a,
  Wf as eo,
  Wg as to,
  Wh as no,
  Wm as ro,
  Wp as io,
  X_ as ao,
  Xf as oo,
  Xg as so,
  Xh as co,
  Xm as lo,
  Xp as uo,
  YS as fo,
  Y_ as po,
  Yf as mo,
  Yg as ho,
  Yh as go,
  Yl as _o,
  Ym as vo,
  Yp as yo,
  Yx as bo,
  Z_ as xo,
  Zf as So,
  Zg as Co,
  Zh as wo,
  Zm as To,
  Zp as Eo,
  Zv as Do,
  __ as Oo,
  _b as ko,
  _f as Ao,
  _g as jo,
  _h as Mo,
  _m as No,
  _p as Po,
  _u as Fo,
  _v as Io,
  a_ as Lo,
  af as Ro,
  ag as zo,
  ah as Bo,
  ai as Vo,
  al as M,
  am as Ho,
  ap as Uo,
  av as Wo,
  ay as Go,
  b_ as Ko,
  ba as N,
  bf as qo,
  bg as Jo,
  bh as Yo,
  bm as Xo,
  bp as Zo,
  bt as Qo,
  bv as $o,
  c_ as es,
  cc as ts,
  cf as ns,
  cg as rs,
  ch as is,
  ci as as,
  cm as os,
  cp as ss,
  cv as cs,
  d_ as ls,
  df as us,
  dg as ds,
  dh as fs,
  dm as ps,
  dv as ms,
  e_ as hs,
  eg as gs,
  eh as _s,
  em as vs,
  ep as ys,
  ev as bs,
  f_ as xs,
  ff as Ss,
  fg as Cs,
  fh as ws,
  fm as Ts,
  fp as Es,
  fv as Ds,
  g_ as Os,
  gf as ks,
  gg as As,
  gh as js,
  gm as Ms,
  gn as Ns,
  gp as Ps,
  gv as Fs,
  h_ as Is,
  ha as Ls,
  hd as Rs,
  hf as zs,
  hg as Bs,
  hh as Vs,
  hm as Hs,
  hp as Us,
  hv as Ws,
  i_ as Gs,
  if as Ks,
  ig as qs,
  ih as Js,
  im as Ys,
  io as Xs,
  ip as Zs,
  iv as Qs,
  jS as P,
  j_ as $s,
  jf as ec,
  jg as tc,
  jh as nc,
  jm as rc,
  jp as ic,
  jv as ac,
  k_ as oc,
  kd as sc,
  kf as cc,
  kg as lc,
  kh as uc,
  km as dc,
  kp as fc,
  ks as pc,
  kv as mc,
  kx as hc,
  l_ as gc,
  lf as _c,
  lg as vc,
  lh as yc,
  lm as bc,
  lp as xc,
  lv as Sc,
  ly as Cc,
  m_ as wc,
  mf as Tc,
  mg as Ec,
  mh as Dc,
  mm as Oc,
  mp as kc,
  mr as Ac,
  mv as jc,
  n_ as Mc,
  na as Nc,
  nf as Pc,
  ng as Fc,
  nh as Ic,
  nm as Lc,
  np as Rc,
  nv as zc,
  nx as F,
  oS as Bc,
  oa as Vc,
  of as Hc,
  og as Uc,
  oh as Wc,
  om as Gc,
  oo as Kc,
  op as qc,
  ov as Jc,
  p_ as Yc,
  pf as Xc,
  pg as Zc,
  ph as Qc,
  pm as $c,
  pp as el,
  pv as tl,
  q_ as nl,
  qc as rl,
  qd as il,
  qg as al,
  qh as ol,
  qp as sl,
  r_ as cl,
  rf as ll,
  rh as ul,
  rm as dl,
  rp as fl,
  rv as pl,
  rx as ml,
  s_ as hl,
  sf as gl,
  sg as _l,
  sh as vl,
  si as yl,
  sm as bl,
  so as xl,
  sp as Sl,
  ss as Cl,
  sv as wl,
  tC as Tl,
  t_ as El,
  ta as Dl,
  tg as Ol,
  th as kl,
  tl as Al,
  tm as jl,
  to as Ml,
  tp as Nl,
  tr as Pl,
  tv as Fl,
  tx as Il,
  u_ as Ll,
  ua as Rl,
  uf as zl,
  ug as Bl,
  uh as Vl,
  um as Hl,
  up as Ul,
  uv as Wl,
  v_ as Gl,
  vf as Kl,
  vg as ql,
  vm as Jl,
  vp as Yl,
  vv as Xl,
  vx as Zl,
  vy as Ql,
  w_ as $l,
  wd as eu,
  wf as tu,
  wg as nu,
  wh as ru,
  wl as I,
  wm as iu,
  wp as au,
  wv as ou,
  x_ as su,
  xf as cu,
  xg as lu,
  xh as uu,
  xm as du,
  xp as fu,
  xv as pu,
  y_ as mu,
  ya as hu,
  yf as gu,
  yg as _u,
  yh as vu,
  ym as yu,
  yp as bu,
  yv as xu,
  yx as Su,
  z_ as Cu,
  za as wu,
  zf as Tu,
  zg as Eu,
  zh as Du,
  zm as Ou,
  zp as ku,
  zv as Au,
} from "./main.js";
import { y as ju } from "./chunk~ec93a260ba.js";
import { t as Mu } from "./chunk~65da1d3223.js";
import { t as Nu } from "./chunk~d7992cfd18.js";
import { r as Pu, t as Fu } from "./chunk~f6ebb80c8b.js";
import { n as L, r as Iu, t as Lu } from "./chunk~c0f9f0eb46.js";
import { t as Ru } from "./chunk~10ec219681.js";
var R = e(i(), 1),
  z = e(a(), 1),
  B = u();
function zu(e) {
  let { extracted: t, remaining: n } = $a(e),
    {
      value: r,
      onTextChange: i,
      onTextClear: a,
      clearable: o,
      onChange: s,
      radius: c,
      variant: l,
      size: u,
      beforeContent: d,
      afterContent: f,
      inputRef: p,
      ref: m,
      disabled: h,
      gamepadFocusable: g = !0,
      status: _,
      ...v
    } = n,
    y = Su(),
    ee = (e) => {
      h || (i(e.target.value), s && s(e));
    },
    b = () => {
      (i(``), a && a());
    },
    te = !!r && o,
    ne = te
      ? (0, B.jsx)(Ln, { onClick: b, cursor: `pointer`, hitSlop: !0 })
      : f,
    x = Wa(`TextInput`, l),
    re = {
      ...t,
      variant: x,
      size: u,
      radius: c,
      status: _,
      beforeContent: d,
      afterContent: ne,
      ref: m,
      disabled: h,
    },
    ie = (0, R.useRef)(null),
    ae = (e) => {
      ie.current && e.target !== ie.current && ie.current.focus();
    },
    oe = g && y,
    se = oe ? Bu : `input`,
    ce =
      oe && te && !h
        ? {
            onSecondaryButton: b,
            actionDescriptionMap: { [_o.SECONDARY]: Nc.Localize(`#Clear`) },
          }
        : {};
  return (0, B.jsx)(mr, {
    cursor: `text`,
    ...re,
    onClick: ae,
    children: (0, B.jsx)(se, {
      ref: Fo(p, ie),
      type: `text`,
      "aria-disabled": h,
      readOnly: h,
      className: (0, z.default)(kr(), bn()),
      value: r || ``,
      onChange: ee,
      ...ce,
      ...v,
    }),
  });
}
function Bu(e) {
  return (0, B.jsx)(gi, { noFocusRing: !0, ...e });
}
function Vu() {
  return (
    (Vu = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Vu.apply(null, arguments)
  );
}
function Hu(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Uu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Hu(Object(n), !0).forEach(function (t) {
          Wu(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Hu(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Wu(e, t, n) {
  return (
    (t = Gu(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Gu(e) {
  var t = Ku(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Ku(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var qu = 32,
  Ju = class extends R.PureComponent {
    renderIcon(e, t) {
      var { inactiveColor: n } = this.props,
        r = qu / 2,
        i = qu / 6,
        a = qu / 3,
        o = e.inactive ? n : e.color,
        s = t ?? e.type;
      if (s === `none`) return null;
      if (s === `plainline`)
        return R.createElement(`line`, {
          strokeWidth: 4,
          fill: `none`,
          stroke: o,
          strokeDasharray: e.payload.strokeDasharray,
          x1: 0,
          y1: r,
          x2: qu,
          y2: r,
          className: `recharts-legend-icon`,
        });
      if (s === `line`)
        return R.createElement(`path`, {
          strokeWidth: 4,
          fill: `none`,
          stroke: o,
          d: `M0,${r}h${a}
            A${i},${i},0,1,1,${2 * a},${r}
            H${qu}M${2 * a},${r}
            A${i},${i},0,1,1,${a},${r}`,
          className: `recharts-legend-icon`,
        });
      if (s === `rect`)
        return R.createElement(`path`, {
          stroke: `none`,
          fill: o,
          d: `M0,${qu / 8}h${qu}v${(qu * 3) / 4}h${-qu}z`,
          className: `recharts-legend-icon`,
        });
      if (R.isValidElement(e.legendIcon)) {
        var c = Uu({}, e);
        return (delete c.legendIcon, R.cloneElement(e.legendIcon, c));
      }
      return R.createElement(Je, {
        fill: o,
        cx: r,
        cy: r,
        size: qu,
        sizeType: `diameter`,
        type: s,
      });
    }
    renderItems() {
      var {
          payload: e,
          iconSize: t,
          layout: n,
          formatter: r,
          inactiveColor: i,
          iconType: a,
        } = this.props,
        o = { x: 0, y: 0, width: qu, height: qu },
        s = {
          display: n === `horizontal` ? `inline-block` : `block`,
          marginRight: 10,
        },
        c = {
          display: `inline-block`,
          verticalAlign: `middle`,
          marginRight: 4,
        };
      return e.map((e, n) => {
        var l = e.formatter || r,
          u = pt({
            "recharts-legend-item": !0,
            [`legend-item-${n}`]: !0,
            inactive: e.inactive,
          });
        if (e.type === `none`) return null;
        var d = e.inactive ? i : e.color,
          f = l ? l(e.value, e, n) : e.value;
        return R.createElement(
          `li`,
          Vu(
            { className: u, style: s, key: `legend-item-${n}` },
            st(this.props, e, n),
          ),
          R.createElement(
            ie,
            {
              width: t,
              height: t,
              viewBox: o,
              style: c,
              "aria-label": `${f} legend icon`,
            },
            this.renderIcon(e, a),
          ),
          R.createElement(
            `span`,
            { className: `recharts-legend-item-text`, style: { color: d } },
            f,
          ),
        );
      });
    }
    render() {
      var { payload: e, layout: t, align: n } = this.props;
      if (!e || !e.length) return null;
      var r = {
        padding: 0,
        margin: 0,
        textAlign: t === `horizontal` ? n : `left`,
      };
      return R.createElement(
        `ul`,
        { className: `recharts-default-legend`, style: r },
        this.renderItems(),
      );
    }
  };
(Wu(Ju, `displayName`, `Legend`),
  Wu(Ju, `defaultProps`, {
    align: `center`,
    iconSize: 14,
    inactiveColor: `#ccc`,
    layout: `horizontal`,
    verticalAlign: `middle`,
  }));
function Yu() {
  return Et(It);
}
var Xu = e(n()),
  Zu = [`contextPayload`];
function Qu() {
  return (
    (Qu = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Qu.apply(null, arguments)
  );
}
function $u(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function ed(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? $u(Object(n), !0).forEach(function (t) {
          td(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : $u(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function td(e, t, n) {
  return (
    (t = nd(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function nd(e) {
  var t = rd(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function rd(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function id(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = ad(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function ad(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function od(e) {
  return e.value;
}
function sd(e) {
  var { contextPayload: t } = e,
    n = id(e, Zu),
    r = bt(t, e.payloadUniqBy, od),
    i = ed(ed({}, n), {}, { payload: r });
  return R.isValidElement(e.content)
    ? R.cloneElement(e.content, i)
    : typeof e.content == `function`
      ? R.createElement(e.content, i)
      : R.createElement(Ju, i);
}
function cd(e, t, n, r, i, a) {
  var { layout: o, align: s, verticalAlign: c } = t,
    l,
    u;
  return (
    (e &&
      ((e.left !== void 0 && e.left !== null) ||
        (e.right !== void 0 && e.right !== null))) ||
      (l =
        s === `center` && o === `vertical`
          ? { left: ((r || 0) - a.width) / 2 }
          : s === `right`
            ? { right: (n && n.right) || 0 }
            : { left: (n && n.left) || 0 }),
    (e &&
      ((e.top !== void 0 && e.top !== null) ||
        (e.bottom !== void 0 && e.bottom !== null))) ||
      (u =
        c === `middle`
          ? { top: ((i || 0) - a.height) / 2 }
          : c === `bottom`
            ? { bottom: (n && n.bottom) || 0 }
            : { top: (n && n.top) || 0 }),
    ed(ed({}, l), u)
  );
}
function ld(e) {
  var t = at();
  return (
    (0, R.useEffect)(() => {
      t(ce(e));
    }, [t, e]),
    null
  );
}
function ud(e) {
  var t = at();
  return (
    (0, R.useEffect)(
      () => (
        t(ge(e)),
        () => {
          t(ge({ width: 0, height: 0 }));
        }
      ),
      [t, e],
    ),
    null
  );
}
function dd(e) {
  var t = Yu(),
    n = Bt(),
    r = He(),
    { width: i, height: a, wrapperStyle: o, portal: s } = e,
    [c, l] = vt([t]),
    u = We(),
    d = me();
  if (u == null || d == null) return null;
  var f = u - (r.left || 0) - (r.right || 0),
    p = fd.getWidthOrHeight(e.layout, a, i, f),
    m = s
      ? o
      : ed(
          ed(
            {
              position: `absolute`,
              width: p?.width || i || `auto`,
              height: p?.height || a || `auto`,
            },
            cd(o, e, r, u, d, c),
          ),
          o,
        ),
    h = s ?? n;
  if (h == null) return null;
  var g = R.createElement(
    `div`,
    { className: `recharts-legend-wrapper`, style: m, ref: l },
    R.createElement(ld, {
      layout: e.layout,
      align: e.align,
      verticalAlign: e.verticalAlign,
      itemSorter: e.itemSorter,
    }),
    R.createElement(ud, { width: c.width, height: c.height }),
    R.createElement(
      sd,
      Qu({}, e, p, {
        margin: r,
        chartWidth: u,
        chartHeight: d,
        contextPayload: t,
      }),
    ),
  );
  return (0, Xu.createPortal)(g, h);
}
var fd = class extends R.PureComponent {
  static getWidthOrHeight(e, t, n, r) {
    return e === `vertical` && Ht(t)
      ? { height: t }
      : e === `horizontal`
        ? { width: n || r }
        : null;
  }
  render() {
    return R.createElement(dd, this.props);
  }
};
(td(fd, `displayName`, `Legend`),
  td(fd, `defaultProps`, {
    align: `center`,
    iconSize: 14,
    itemSorter: `value`,
    layout: `horizontal`,
    verticalAlign: `bottom`,
  }));
var pd = [`points`, `className`, `baseLinePoints`, `connectNulls`];
function md() {
  return (
    (md = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    md.apply(null, arguments)
  );
}
function hd(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = gd(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function gd(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var _d = (e) => e && e.x === +e.x && e.y === +e.y,
  vd = function () {
    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
      t = [[]];
    return (
      e.forEach((e) => {
        _d(e)
          ? t[t.length - 1].push(e)
          : t[t.length - 1].length > 0 && t.push([]);
      }),
      _d(e[0]) && t[t.length - 1].push(e[0]),
      t[t.length - 1].length <= 0 && (t = t.slice(0, -1)),
      t
    );
  },
  yd = (e, t) => {
    var n = vd(e);
    t && (n = [n.reduce((e, t) => [...e, ...t], [])]);
    var r = n
      .map((e) =>
        e.reduce((e, t, n) => `${e}${n === 0 ? `M` : `L`}${t.x},${t.y}`, ``),
      )
      .join(``);
    return n.length === 1 ? `${r}Z` : r;
  },
  bd = (e, t, n) => {
    var r = yd(e, n);
    return `${r.slice(-1) === `Z` ? r.slice(0, -1) : r}L${yd(Array.from(t).reverse(), n).slice(1)}`;
  },
  xd = (e) => {
    var { points: t, className: n, baseLinePoints: r, connectNulls: i } = e,
      a = hd(e, pd);
    if (!t || !t.length) return null;
    var o = pt(`recharts-polygon`, n);
    if (r && r.length) {
      var s = a.stroke && a.stroke !== `none`,
        c = bd(t, r, i);
      return R.createElement(
        `g`,
        { className: o },
        R.createElement(
          `path`,
          md({}, x(a), {
            fill: c.slice(-1) === `Z` ? a.fill : `none`,
            stroke: `none`,
            d: c,
          }),
        ),
        s
          ? R.createElement(`path`, md({}, x(a), { fill: `none`, d: yd(t, i) }))
          : null,
        s
          ? R.createElement(`path`, md({}, x(a), { fill: `none`, d: yd(r, i) }))
          : null,
      );
    }
    var l = yd(t, i);
    return R.createElement(
      `path`,
      md({}, x(a), {
        fill: l.slice(-1) === `Z` ? a.fill : `none`,
        className: o,
        d: l,
      }),
    );
  };
function Sd() {
  return (
    (Sd = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Sd.apply(null, arguments)
  );
}
var Cd = (e) => {
    var { cx: t, cy: n, r, className: i } = e,
      a = pt(`recharts-dot`, i);
    return t === +t && n === +n && r === +r
      ? R.createElement(
          `circle`,
          Sd({}, gt(e), lt(e), { className: a, cx: t, cy: n, r }),
        )
      : null;
  },
  wd = (e) => e.graphicalItems.polarItems,
  Td = S([mt, v], Ne),
  Ed = S([wd, Fe, Td], zt),
  Dd = S([Ed], Ye),
  Od = S([Dd, Kt], xt),
  kd = S([Od, Fe, Ed], yt);
S([Od, Fe, Ed], (e, t, n) =>
  n.length > 0
    ? e
        .flatMap((e) =>
          n.flatMap((n) => ({
            value: At(e, t.dataKey ?? n.dataKey),
            errorDomain: [],
          })),
        )
        .filter(Boolean)
    : t?.dataKey == null
      ? e.map((e) => ({ value: e, errorDomain: [] }))
      : e.map((e) => ({ value: At(e, t.dataKey), errorDomain: [] })),
);
var Ad = () => void 0,
  jd = S([Od, Fe, Ed, ne, mt], ut),
  Md = S([Fe, ae, re, Ad, jd, Ad, Ot, mt], $e),
  Nd = S([Fe, Ot, Od, kd, Ae, mt, Md], Lt),
  Pd = S([Nd, Fe, _t], Gt),
  Fd = S([Fe, Nd, Pd, mt], nt),
  Id = (e, t, n) => {
    switch (t) {
      case `angleAxis`:
        return be(e, n);
      case `radiusAxis`:
        return oe(e, n);
      default:
        throw Error(`Unexpected axis type: ${t}`);
    }
  },
  Ld = (e, t, n) => {
    switch (t) {
      case `angleAxis`:
        return Se(e, n);
      case `radiusAxis`:
        return fe(e, n);
      default:
        throw Error(`Unexpected axis type: ${t}`);
    }
  },
  Rd = S([Id, _t, Fd, Ld], Ut),
  zd = S([Ot, kd, Vt, mt], Dt),
  Bd = S([Ot, Id, _t, Rd, Pd, Ld, Te, zd, mt], ot);
S([Ot, Id, Rd, Ld, Te, zd, mt], ct);
var Vd = S([(e, t) => Bd(e, `angleAxis`, t, !1)], (e) => {
    if (e) return e.map((e) => e.coordinate);
  }),
  Hd = S([(e, t) => Bd(e, `radiusAxis`, t, !1)], (e) => {
    if (e) return e.map((e) => e.coordinate);
  }),
  Ud = [
    `gridType`,
    `radialLines`,
    `angleAxisId`,
    `radiusAxisId`,
    `cx`,
    `cy`,
    `innerRadius`,
    `outerRadius`,
  ];
function Wd(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Gd(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Gd(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Kd() {
  return (
    (Kd = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Kd.apply(null, arguments)
  );
}
function qd(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Jd(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? qd(Object(n), !0).forEach(function (t) {
          Yd(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : qd(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Yd(e, t, n) {
  return (
    (t = Xd(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Xd(e) {
  var t = Zd(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Zd(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Qd = (e, t, n, r) => {
    var i = ``;
    return (
      r.forEach((r, a) => {
        var o = et(t, n, e, r);
        i += a ? `L ${o.x},${o.y}` : `M ${o.x},${o.y}`;
      }),
      (i += `Z`),
      i
    );
  },
  $d = (e) => {
    var {
      cx: t,
      cy: n,
      innerRadius: r,
      outerRadius: i,
      polarAngles: a,
      radialLines: o,
    } = e;
    if (!a || !a.length || !o) return null;
    var s = Jd({ stroke: `#ccc` }, gt(e));
    return R.createElement(
      `g`,
      { className: `recharts-polar-grid-angle` },
      a.map((e) => {
        var a = et(t, n, r, e),
          o = et(t, n, i, e);
        return R.createElement(
          `line`,
          Kd({ key: `line-${e}` }, s, { x1: a.x, y1: a.y, x2: o.x, y2: o.y }),
        );
      }),
    );
  },
  ef = (e) => {
    var { cx: t, cy: n, radius: r } = e,
      i = Jd({ stroke: `#ccc`, fill: `none` }, gt(e));
    return R.createElement(
      `circle`,
      Kd({}, i, {
        className: pt(`recharts-polar-grid-concentric-circle`, e.className),
        cx: t,
        cy: n,
        r,
      }),
    );
  },
  tf = (e) => {
    var { radius: t } = e,
      n = Jd({ stroke: `#ccc`, fill: `none` }, gt(e));
    return R.createElement(
      `path`,
      Kd({}, n, {
        className: pt(`recharts-polar-grid-concentric-polygon`, e.className),
        d: Qd(t, e.cx, e.cy, e.polarAngles),
      }),
    );
  },
  nf = (e) => {
    var { polarRadius: t, gridType: n } = e;
    if (!t || !t.length) return null;
    var r = Math.max(...t),
      i = e.fill && e.fill !== `none`;
    return R.createElement(
      `g`,
      { className: `recharts-polar-grid-concentric` },
      i && n === `circle` && R.createElement(ef, Kd({}, e, { radius: r })),
      i && n !== `circle` && R.createElement(tf, Kd({}, e, { radius: r })),
      t.map((t, r) => {
        var i = r;
        return n === `circle`
          ? R.createElement(ef, Kd({ key: i }, e, { fill: `none`, radius: t }))
          : R.createElement(tf, Kd({ key: i }, e, { fill: `none`, radius: t }));
      }),
    );
  },
  rf = (e) => {
    var {
        gridType: t = `polygon`,
        radialLines: n = !0,
        angleAxisId: r = 0,
        radiusAxisId: i = 0,
        cx: a,
        cy: o,
        innerRadius: s,
        outerRadius: c,
      } = e,
      l = Wd(e, Ud),
      u = Et(Ee),
      d = Jd(
        {
          cx: u?.cx ?? a ?? 0,
          cy: u?.cy ?? o ?? 0,
          innerRadius: u?.innerRadius ?? s ?? 0,
          outerRadius: u?.outerRadius ?? c ?? 0,
        },
        l,
      ),
      { polarAngles: f, polarRadius: p, outerRadius: m } = d,
      h = Et((e) => Vd(e, r)),
      g = Et((e) => Hd(e, i)),
      _ = Array.isArray(f) ? f : h,
      v = Array.isArray(p) ? p : g;
    return m <= 0 || _ == null || v == null
      ? null
      : R.createElement(
          `g`,
          { className: `recharts-polar-grid` },
          R.createElement(
            nf,
            Kd({ gridType: t, radialLines: n }, d, {
              polarAngles: _,
              polarRadius: v,
            }),
          ),
          R.createElement(
            $d,
            Kd({ gridType: t, radialLines: n }, d, {
              polarAngles: _,
              polarRadius: v,
            }),
          ),
        );
  };
rf.displayName = `PolarGrid`;
var af = [`children`];
function of() {
  return (
    (of = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    of.apply(null, arguments)
  );
}
function sf(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function cf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? sf(Object(n), !0).forEach(function (t) {
          lf(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : sf(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function lf(e, t, n) {
  return (
    (t = uf(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function uf(e) {
  var t = df(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function df(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ff(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = pf(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function pf(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var mf = 1e-5,
  hf = Math.cos(Xe(45)),
  gf = `angleAxis`;
function _f(e) {
  var t = at(),
    n = (0, R.useMemo)(() => {
      var { children: t } = e;
      return ff(e, af);
    }, [e]),
    r = n === Et((e) => be(e, n.id));
  return (
    (0, R.useEffect)(
      () => (
        t(qe(n)),
        () => {
          t(ke(n));
        }
      ),
      [t, n],
    ),
    r ? e.children : null
  );
}
var vf = (e, t) => {
    var { cx: n, cy: r, radius: i, orientation: a, tickSize: o } = t,
      s = o || 8,
      c = et(n, r, i, e.coordinate),
      l = et(n, r, i + (a === `inner` ? -1 : 1) * s, e.coordinate);
    return { x1: c.x, y1: c.y, x2: l.x, y2: l.y };
  },
  yf = (e, t) => {
    var n = Math.cos(Xe(-e.coordinate));
    return n > mf
      ? t === `outer`
        ? `start`
        : `end`
      : n < -mf
        ? t === `outer`
          ? `end`
          : `start`
        : `middle`;
  },
  bf = (e) => {
    var t = Math.cos(Xe(-e.coordinate)),
      n = Math.sin(Xe(-e.coordinate));
    return Math.abs(t) <= hf ? (n > 0 ? `start` : `end`) : `middle`;
  },
  xf = (e) => {
    var { cx: t, cy: n, radius: r, axisLineType: i, axisLine: a, ticks: o } = e;
    if (!a) return null;
    var s = cf(cf({}, gt(e)), {}, { fill: `none` }, gt(a));
    if (i === `circle`)
      return R.createElement(
        Cd,
        of({ className: `recharts-polar-angle-axis-line` }, s, {
          cx: t,
          cy: n,
          r,
        }),
      );
    var c = o.map((e) => et(t, n, r, e.coordinate));
    return R.createElement(
      xd,
      of({ className: `recharts-polar-angle-axis-line` }, s, { points: c }),
    );
  },
  Sf = (e) => {
    var { tick: t, tickProps: n, value: r } = e;
    return t
      ? R.isValidElement(t)
        ? R.cloneElement(t, n)
        : typeof t == `function`
          ? t(n)
          : R.createElement(
              jt,
              of({}, n, { className: `recharts-polar-angle-axis-tick-value` }),
              r,
            )
      : null;
  },
  Cf = (e) => {
    var { tick: t, tickLine: n, tickFormatter: r, stroke: i, ticks: a } = e,
      o = gt(e),
      s = _(t),
      c = cf(cf({}, o), {}, { fill: `none` }, gt(n)),
      l = a.map((a, l) => {
        var u = vf(a, e),
          d = yf(a, e.orientation),
          f = bf(a),
          p = cf(
            cf(
              cf({}, o),
              {},
              { textAnchor: d, verticalAnchor: f, stroke: `none`, fill: i },
              s,
            ),
            {},
            { index: l, payload: a, x: u.x2, y: u.y2 },
          );
        return R.createElement(
          Pe,
          of(
            {
              className: pt(`recharts-polar-angle-axis-tick`, Mt(t)),
              key: `tick-${a.coordinate}`,
            },
            st(e, a, l),
          ),
          n &&
            R.createElement(
              `line`,
              of({ className: `recharts-polar-angle-axis-tick-line` }, c, u),
            ),
          R.createElement(Sf, {
            tick: t,
            tickProps: p,
            value: r ? r(a.value, l) : a.value,
          }),
        );
      });
    return R.createElement(
      Pe,
      { className: `recharts-polar-angle-axis-ticks` },
      l,
    );
  },
  wf = (e) => {
    var { angleAxisId: t } = e,
      n = Et(Ee),
      r = Et((e) => Rd(e, `angleAxis`, t)),
      i = Ke(),
      a = Et((e) => Bd(e, `angleAxis`, t, i));
    if (n == null || !a || !a.length) return null;
    var o = cf(
      cf(cf({}, e), {}, { scale: r }, n),
      {},
      { radius: n.outerRadius },
    );
    return R.createElement(
      Pe,
      { className: pt(`recharts-polar-angle-axis`, gf, o.className) },
      R.createElement(xf, of({}, o, { ticks: a })),
      R.createElement(Cf, of({}, o, { ticks: a })),
    );
  },
  Tf = class extends R.PureComponent {
    render() {
      return this.props.radius <= 0
        ? null
        : R.createElement(
            _f,
            {
              id: this.props.angleAxisId,
              scale: this.props.scale,
              type: this.props.type,
              dataKey: this.props.dataKey,
              unit: void 0,
              name: this.props.name,
              allowDuplicatedCategory: !1,
              allowDataOverflow: !1,
              reversed: this.props.reversed,
              includeHidden: !1,
              allowDecimals: this.props.allowDecimals,
              tickCount: this.props.tickCount,
              ticks: this.props.ticks,
              tick: this.props.tick,
              domain: this.props.domain,
            },
            R.createElement(wf, this.props),
          );
    }
  };
(lf(Tf, `displayName`, `PolarAngleAxis`),
  lf(Tf, `axisType`, gf),
  lf(Tf, `defaultProps`, ve));
function Ef(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Df(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Ef(Object(n), !0).forEach(function (t) {
          Of(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Ef(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Of(e, t, n) {
  return (
    (t = kf(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function kf(e) {
  var t = Af(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Af(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var jf = S([wd, (e, t) => t], (e, t) =>
    e.filter((e) => e.type === `pie`).find((e) => e.id === t),
  ),
  Mf = [],
  Nf = (e, t, n) => (n?.length === 0 ? Mf : n),
  Pf = S([Kt, jf, Nf], (e, t, n) => {
    var { chartData: r } = e;
    if (t != null) {
      var i = t?.data != null && t.data.length > 0 ? t.data : r;
      if (
        ((i && i.length) ||
          n == null ||
          (i = n.map((e) => Df(Df({}, t.presentationProps), e.props))),
        i != null)
      )
        return i;
    }
  }),
  Ff = S([Pf, jf, Nf], (e, t, n) => {
    if (e != null && t != null)
      return e.map((e, r) => {
        var i,
          a = At(e, t.nameKey, t.name),
          o =
            n != null && (i = n[r]) != null && (i = i.props) != null && i.fill
              ? n[r].props.fill
              : typeof e == `object` && e && `fill` in e
                ? e.fill
                : t.fill;
        return {
          value: St(a, t.dataKey),
          color: o,
          payload: e,
          type: t.legendType,
        };
      });
  }),
  If = S([Pf, jf, Nf, Oe], (e, t, n, r) => {
    if (t != null && e != null)
      return op({ offset: r, pieSettings: t, displayedData: e, cells: n });
  }),
  Lf = e(te()),
  Rf = [`onMouseEnter`, `onClick`, `onMouseLeave`],
  zf = [`id`],
  Bf = [`id`];
function Vf(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Hf(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Hf(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Uf(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function V(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Uf(Object(n), !0).forEach(function (t) {
          Wf(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Uf(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Wf(e, t, n) {
  return (
    (t = Gf(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Gf(e) {
  var t = Kf(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Kf(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function qf() {
  return (
    (qf = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    qf.apply(null, arguments)
  );
}
function Jf(e) {
  var t = (0, R.useMemo)(() => Ue(e.children, Ze), [e.children]),
    n = Et((n) => Ff(n, e.id, t));
  return n == null ? null : R.createElement(Ve, { legendPayload: n });
}
function Yf(e) {
  var {
    dataKey: t,
    nameKey: n,
    sectors: r,
    stroke: i,
    strokeWidth: a,
    fill: o,
    name: s,
    hide: c,
    tooltipType: l,
  } = e;
  return {
    dataDefinedOnItem: r.map((e) => e.tooltipPayload),
    positions: r.map((e) => e.tooltipPosition),
    settings: {
      stroke: i,
      strokeWidth: a,
      fill: o,
      dataKey: t,
      nameKey: n,
      name: St(s, t),
      hide: c,
      type: l,
      color: o,
      unit: ``,
    },
  };
}
var Xf = (e, t) => (e > t ? `start` : e < t ? `end` : `middle`),
  Zf = (e, t, n) => Rt(typeof t == `function` ? t(e) : t, n, n * 0.8),
  Qf = (e, t, n) => {
    var { top: r, left: i, width: a, height: o } = t,
      s = wt(a, o);
    return {
      cx: i + Rt(e.cx, a, a / 2),
      cy: r + Rt(e.cy, o, o / 2),
      innerRadius: Rt(e.innerRadius, s, 0),
      outerRadius: Zf(n, e.outerRadius, s),
      maxRadius: e.maxRadius || Math.sqrt(a * a + o * o) / 2,
    };
  },
  $f = (e, t) => Me(t - e) * Math.min(Math.abs(t - e), 360);
function ep(e) {
  return e &&
    typeof e == `object` &&
    `className` in e &&
    typeof e.className == `string`
    ? e.className
    : ``;
}
var tp = (e, t) => {
    if (R.isValidElement(e)) return R.cloneElement(e, t);
    if (typeof e == `function`) return e(t);
    var n = pt(
      `recharts-pie-label-line`,
      typeof e == `boolean` ? `` : e.className,
    );
    return R.createElement(Ie, qf({}, t, { type: `linear`, className: n }));
  },
  np = (e, t, n) => {
    if (R.isValidElement(e)) return R.cloneElement(e, t);
    var r = n;
    if (typeof e == `function` && ((r = e(t)), R.isValidElement(r))) return r;
    var i = pt(`recharts-pie-label-text`, ep(e));
    return R.createElement(
      jt,
      qf({}, t, { alignmentBaseline: `middle`, className: i }),
      r,
    );
  };
function rp(e) {
  var { sectors: t, props: n, showLabels: r } = e,
    { label: i, labelLine: a, dataKey: o } = n;
  if (!r || !i || !t) return null;
  var s = gt(n),
    c = _(i),
    l = _(a),
    u =
      (typeof i == `object` &&
        `offsetRadius` in i &&
        typeof i.offsetRadius == `number` &&
        i.offsetRadius) ||
      20,
    d = t.map((e, t) => {
      var n = (e.startAngle + e.endAngle) / 2,
        r = et(e.cx, e.cy, e.outerRadius + u, n),
        d = V(
          V(V(V({}, s), e), {}, { stroke: `none` }, c),
          {},
          { index: t, textAnchor: Xf(r.x, e.cx) },
          r,
        ),
        f = V(
          V(V(V({}, s), e), {}, { fill: `none`, stroke: e.fill }, l),
          {},
          {
            index: t,
            points: [et(e.cx, e.cy, e.outerRadius, n), r],
            key: `line`,
          },
        );
      return R.createElement(
        Pe,
        { key: `label-${e.startAngle}-${e.endAngle}-${e.midAngle}-${t}` },
        a && tp(a, f),
        np(i, d, At(e, o)),
      );
    });
  return R.createElement(Pe, { className: `recharts-pie-labels` }, d);
}
function ip(e) {
  var { sectors: t, props: n, showLabels: r } = e,
    { label: i } = n;
  return typeof i == `object` && i && `position` in i
    ? R.createElement(it, { label: i })
    : R.createElement(rp, { sectors: t, props: n, showLabels: r });
}
function ap(e) {
  var { sectors: t, activeShape: n, inactiveShape: r, allOtherPieProps: i } = e,
    a = Et(tt),
    { onMouseEnter: o, onClick: s, onMouseLeave: c } = i,
    l = Vf(i, Rf),
    u = kt(o, i.dataKey),
    d = he(c),
    f = _e(s, i.dataKey);
  return t == null || t.length === 0
    ? null
    : R.createElement(
        R.Fragment,
        null,
        t.map((e, o) => {
          if (e?.startAngle === 0 && e?.endAngle === 0 && t.length !== 1)
            return null;
          var s = n && String(o) === a,
            c = s ? n : a ? r : null,
            p = V(
              V({}, e),
              {},
              { stroke: e.stroke, tabIndex: -1, [rt]: o, [h]: i.dataKey },
            );
          return R.createElement(
            Pe,
            qf(
              {
                key: `sector-${e?.startAngle}-${e?.endAngle}-${e.midAngle}-${o}`,
                tabIndex: -1,
                className: `recharts-pie-sector`,
              },
              st(l, e, o),
              {
                onMouseEnter: u(e, o),
                onMouseLeave: d(e, o),
                onClick: f(e, o),
              },
            ),
            R.createElement(
              Ge,
              qf({ option: c, isActive: s, shapeType: `sector` }, p),
            ),
          );
        }),
      );
}
function op(e) {
  var { pieSettings: t, displayedData: n, cells: r, offset: i } = e,
    {
      cornerRadius: a,
      startAngle: o,
      endAngle: s,
      dataKey: c,
      nameKey: l,
      tooltipType: u,
    } = t,
    d = Math.abs(t.minAngle),
    f = $f(o, s),
    p = Math.abs(f),
    m = n.length <= 1 ? 0 : (t.paddingAngle ?? 0),
    h = n.filter((e) => At(e, c, 0) !== 0).length,
    g = (p >= 360 ? h : h - 1) * m,
    _ = p - h * d - g,
    v = n.reduce((e, t) => {
      var n = At(t, c, 0);
      return e + (Ht(n) ? n : 0);
    }, 0),
    y;
  if (v > 0) {
    var ee;
    y = n.map((e, n) => {
      var s = At(e, c, 0),
        p = At(e, l, n),
        h = Qf(t, i, e),
        g = (Ht(s) ? s : 0) / v,
        y,
        b = V(V({}, e), r && r[n] && r[n].props);
      y = n ? ee.endAngle + Me(f) * m * (s === 0 ? 0 : 1) : o;
      var te = y + Me(f) * ((s === 0 ? 0 : d) + g * _),
        ne = (y + te) / 2,
        x = (h.innerRadius + h.outerRadius) / 2,
        re = [{ name: p, value: s, payload: b, dataKey: c, type: u }],
        ie = et(h.cx, h.cy, x, ne);
      return (
        (ee = V(
          V(
            V(
              V({}, t.presentationProps),
              {},
              {
                percent: g,
                cornerRadius: a,
                name: p,
                tooltipPayload: re,
                midAngle: ne,
                middleRadius: x,
                tooltipPosition: ie,
              },
              b,
            ),
            h,
          ),
          {},
          {
            value: s,
            startAngle: y,
            endAngle: te,
            payload: b,
            paddingAngle: Me(f) * m,
          },
        )),
        ee
      );
    });
  }
  return y;
}
function sp(e) {
  var { showLabels: t, sectors: n, children: r } = e,
    i = (0, R.useMemo)(
      () =>
        !t || !n
          ? []
          : n.map((e) => ({
              value: e.value,
              payload: e.payload,
              clockWise: !1,
              parentViewBox: void 0,
              viewBox: {
                cx: e.cx,
                cy: e.cy,
                innerRadius: e.innerRadius,
                outerRadius: e.outerRadius,
                startAngle: e.startAngle,
                endAngle: e.endAngle,
                clockWise: !1,
              },
              fill: e.fill,
            })),
      [n, t],
    );
  return R.createElement(Ft, { value: t ? i : void 0 }, r);
}
function cp(e) {
  var { props: t, previousSectorsRef: n } = e,
    {
      sectors: r,
      isAnimationActive: i,
      animationBegin: a,
      animationDuration: o,
      animationEasing: s,
      activeShape: c,
      inactiveShape: l,
      onAnimationStart: u,
      onAnimationEnd: d,
    } = t,
    f = ee(t, `recharts-pie-`),
    p = n.current,
    [m, h] = (0, R.useState)(!1),
    g = (0, R.useCallback)(() => {
      (typeof d == `function` && d(), h(!1));
    }, [d]),
    _ = (0, R.useCallback)(() => {
      (typeof u == `function` && u(), h(!0));
    }, [u]);
  return R.createElement(
    sp,
    { showLabels: !m, sectors: r },
    R.createElement(
      Re,
      {
        animationId: f,
        begin: a,
        duration: o,
        isActive: i,
        easing: s,
        onAnimationStart: _,
        onAnimationEnd: g,
        key: f,
      },
      (e) => {
        var i = [],
          a = (r && r[0])?.startAngle;
        return (
          r?.forEach((t, n) => {
            var r = p && p[n],
              o = n > 0 ? (0, Lf.default)(t, `paddingAngle`, 0) : 0;
            if (r) {
              var s = Wt(
                  r.endAngle - r.startAngle,
                  t.endAngle - t.startAngle,
                  e,
                ),
                c = V(V({}, t), {}, { startAngle: a + o, endAngle: a + s + o });
              (i.push(c), (a = c.endAngle));
            } else {
              var { endAngle: l, startAngle: u } = t,
                d = Wt(0, l - u, e),
                f = V(V({}, t), {}, { startAngle: a + o, endAngle: a + d + o });
              (i.push(f), (a = f.endAngle));
            }
          }),
          (n.current = i),
          R.createElement(
            Pe,
            null,
            R.createElement(ap, {
              sectors: i,
              activeShape: c,
              inactiveShape: l,
              allOtherPieProps: t,
            }),
          )
        );
      },
    ),
    R.createElement(ip, { showLabels: !m, sectors: r, props: t }),
    t.children,
  );
}
var lp = {
  animationBegin: 400,
  animationDuration: 1500,
  animationEasing: `ease`,
  cx: `50%`,
  cy: `50%`,
  dataKey: `value`,
  endAngle: 360,
  fill: `#808080`,
  hide: !1,
  innerRadius: 0,
  isAnimationActive: !Be.isSsr,
  labelLine: !0,
  legendType: `rect`,
  minAngle: 0,
  nameKey: `name`,
  outerRadius: `80%`,
  paddingAngle: 0,
  rootTabIndex: 0,
  startAngle: 0,
  stroke: `#fff`,
};
function up(e) {
  var { id: t } = e,
    n = Vf(e, zf),
    { hide: r, className: i, rootTabIndex: a } = e,
    o = (0, R.useMemo)(() => Ue(e.children, Ze), [e.children]),
    s = Et((e) => If(e, t, o)),
    c = (0, R.useRef)(null),
    l = pt(`recharts-pie`, i);
  return r || s == null
    ? ((c.current = null), R.createElement(Pe, { tabIndex: a, className: l }))
    : R.createElement(
        R.Fragment,
        null,
        R.createElement(le, { fn: Yf, args: V(V({}, e), {}, { sectors: s }) }),
        R.createElement(
          Pe,
          { tabIndex: a, className: l },
          R.createElement(cp, {
            props: V(V({}, n), {}, { sectors: s }),
            previousSectorsRef: c,
          }),
        ),
      );
}
function dp(e) {
  var t = ue(e, lp),
    { id: n } = t,
    r = Vf(t, Bf),
    i = gt(r);
  return R.createElement(Le, { id: n, type: `pie` }, (e) =>
    R.createElement(
      R.Fragment,
      null,
      R.createElement(de, {
        type: `pie`,
        id: e,
        data: r.data,
        dataKey: r.dataKey,
        hide: r.hide,
        angleAxisId: 0,
        radiusAxisId: 0,
        name: r.name,
        nameKey: r.nameKey,
        tooltipType: r.tooltipType,
        legendType: r.legendType,
        fill: r.fill,
        cx: r.cx,
        cy: r.cy,
        startAngle: r.startAngle,
        endAngle: r.endAngle,
        paddingAngle: r.paddingAngle,
        minAngle: r.minAngle,
        innerRadius: r.innerRadius,
        outerRadius: r.outerRadius,
        cornerRadius: r.cornerRadius,
        presentationProps: i,
        maxRadius: t.maxRadius,
      }),
      R.createElement(Jf, qf({}, r, { id: e })),
      R.createElement(up, qf({}, r, { id: e })),
    ),
  );
}
dp.displayName = `Pie`;
function fp(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function pp(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? fp(Object(n), !0).forEach(function (t) {
          mp(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : fp(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function mp(e, t, n) {
  return (
    (t = hp(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function hp(e) {
  var t = gp(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function gp(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var _p = (e) => {
  var { point: t, childIndex: n, mainColor: r, activeDot: i, dataKey: a } = e;
  if (i === !1 || t.x == null || t.y == null) return null;
  var o = pp(
      pp(
        {
          index: n,
          dataKey: a,
          cx: t.x,
          cy: t.y,
          r: 4,
          fill: r ?? `none`,
          strokeWidth: 2,
          stroke: `#fff`,
          payload: t.payload,
          value: t.value,
        },
        _(i),
      ),
      lt(i),
    ),
    s = (0, R.isValidElement)(i)
      ? (0, R.cloneElement)(i, o)
      : typeof i == `function`
        ? i(o)
        : R.createElement(Cd, o);
  return R.createElement(Pe, { className: `recharts-active-dot` }, s);
};
function vp(e) {
  var { points: t, mainColor: n, activeDot: r, itemDataKey: i } = e,
    a = Et(tt),
    o = ze();
  if (t == null || o == null) return null;
  var s = t.find((e) => o.includes(e.payload));
  return Qe(s)
    ? null
    : _p({
        point: s,
        childIndex: Number(a),
        mainColor: n,
        dataKey: i,
        activeDot: r,
      });
}
function yp(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function bp(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? yp(Object(n), !0).forEach(function (t) {
          xp(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : yp(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function xp(e, t, n) {
  return (
    (t = Sp(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Sp(e) {
  var t = Cp(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Cp(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var wp = (e, t) => Rd(e, `radiusAxis`, t),
  Tp = S([wp], (e) => {
    if (e != null) return { scale: e };
  }),
  Ep = S([oe, wp], (e, t) => {
    if (e != null && t != null) return bp(bp({}, e), {}, { scale: t });
  }),
  Dp = (e, t, n, r) => Bd(e, `radiusAxis`, t, r),
  Op = (e, t, n) => be(e, n),
  kp = (e, t, n) => Rd(e, `angleAxis`, n),
  Ap = S([Op, kp], (e, t) => {
    if (e != null && t != null) return bp(bp({}, e), {}, { scale: t });
  }),
  jp = (e, t, n, r) => Bd(e, `angleAxis`, n, r),
  Mp = S([Op, kp, Ee], (e, t, n) => {
    if (n != null && t != null)
      return { scale: t, type: e.type, dataKey: e.dataKey, cx: n.cx, cy: n.cy };
  }),
  Np = (e, t, n, r, i) => i,
  Pp = S([Ot, Ep, Dp, Ap, jp], (e, t, n, r, i) =>
    dt(e, `radiusAxis`) ? Pt(t, n, !1) : Pt(r, i, !1),
  ),
  Fp = S([wd, Np], (e, t) => {
    if (e != null)
      return e.find((e) => e.type === `radar` && t === e.id)?.dataKey;
  }),
  Ip = S([Tp, Mp, Kt, Fp, Pp], (e, t, n, r, i) => {
    var { chartData: a, dataStartIndex: o, dataEndIndex: s } = n;
    if (e != null && t != null && a != null && i != null && r != null)
      return Xp({
        radiusAxis: e,
        angleAxis: t,
        displayedData: a.slice(o, s + 1),
        dataKey: r,
        bandSize: i,
      });
  }),
  Lp = e(Ct()),
  Rp = [`id`];
function zp(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Bp(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Bp(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Vp(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function H(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Vp(Object(n), !0).forEach(function (t) {
          Hp(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Vp(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Hp(e, t, n) {
  return (
    (t = Up(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Up(e) {
  var t = Wp(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Wp(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Gp() {
  return (
    (Gp = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Gp.apply(null, arguments)
  );
}
function Kp(e, t) {
  return e && e !== `none` ? e : t;
}
var qp = (e) => {
  var { dataKey: t, name: n, stroke: r, fill: i, legendType: a, hide: o } = e;
  return [
    {
      inactive: o,
      dataKey: t,
      type: a,
      color: Kp(r, i),
      value: St(n, t),
      payload: e,
    },
  ];
};
function Jp(e) {
  var {
    dataKey: t,
    stroke: n,
    strokeWidth: r,
    fill: i,
    name: a,
    hide: o,
    tooltipType: s,
  } = e;
  return {
    dataDefinedOnItem: void 0,
    positions: void 0,
    settings: {
      stroke: n,
      strokeWidth: r,
      fill: i,
      nameKey: void 0,
      dataKey: t,
      name: St(a, t),
      hide: o,
      type: s,
      color: Kp(n, i),
      unit: ``,
    },
  };
}
function Yp(e, t) {
  return R.isValidElement(e)
    ? R.cloneElement(e, t)
    : typeof e == `function`
      ? e(t)
      : R.createElement(
          Cd,
          Gp({}, t, {
            className: pt(
              `recharts-radar-dot`,
              typeof e == `boolean` ? `` : e.className,
            ),
          }),
        );
}
function Xp(e) {
  var {
      radiusAxis: t,
      angleAxis: n,
      displayedData: r,
      dataKey: i,
      bandSize: a,
    } = e,
    { cx: o, cy: s } = n,
    c = !1,
    l = [],
    u = n.type === `number` ? 0 : (a ?? 0);
  r.forEach((e, r) => {
    var a = At(e, n.dataKey, r),
      d = At(e, i),
      f = n.scale(a) + u,
      p = Array.isArray(d) ? (0, Lp.default)(d) : d,
      m = Qe(p) ? void 0 : t.scale(p);
    (Array.isArray(d) && d.length >= 2 && (c = !0),
      l.push(
        H(
          H({}, et(o, s, m, f)),
          {},
          { name: a, value: d, cx: o, cy: s, radius: m, angle: f, payload: e },
        ),
      ));
  });
  var d = [];
  return (
    c &&
      l.forEach((e) => {
        if (Array.isArray(e.value)) {
          var n = e.value[0],
            r = Qe(n) ? void 0 : t.scale(n);
          d.push(H(H({}, e), {}, { radius: r }, et(o, s, r, e.angle)));
        } else d.push(e);
      }),
    { points: l, isRange: c, baseLinePoints: d }
  );
}
function Zp(e) {
  var { points: t, props: n } = e,
    { dot: r, dataKey: i } = n;
  if (!r) return null;
  var { id: a } = n,
    o = zp(n, Rp),
    s = gt(o),
    c = we(r),
    l = t.map((e, t) =>
      Yp(
        r,
        H(
          H(H({ key: `dot-${t}`, r: 3 }, s), c),
          {},
          { dataKey: i, cx: e.x, cy: e.y, index: t, payload: e },
        ),
      ),
    );
  return R.createElement(Pe, { className: `recharts-radar-dots` }, l);
}
function Qp(e) {
  var { showLabels: t, points: n, children: r } = e,
    i = n.map((e) => {
      var t = { x: e.x, y: e.y, width: 0, height: 0 };
      return H(
        H({}, t),
        {},
        {
          value: e.value,
          payload: e.payload,
          parentViewBox: void 0,
          viewBox: t,
          fill: void 0,
        },
      );
    });
  return R.createElement(g, { value: t ? i : null }, r);
}
function $p(e) {
  var { points: t, baseLinePoints: n, props: r } = e;
  if (t == null) return null;
  var { shape: i, isRange: a, connectNulls: o } = r,
    s = R.isValidElement(i)
      ? R.cloneElement(i, H(H({}, r), {}, { points: t }))
      : typeof i == `function`
        ? i(H(H({}, r), {}, { points: t }))
        : R.createElement(
            xd,
            Gp({}, x(r), {
              onMouseEnter: (e) => {
                var { onMouseEnter: t } = r;
                t && t(r, e);
              },
              onMouseLeave: (e) => {
                var { onMouseLeave: t } = r;
                t && t(r, e);
              },
              points: t,
              baseLinePoints: a ? n : void 0,
              connectNulls: o,
            }),
          );
  return R.createElement(
    Pe,
    { className: `recharts-radar-polygon` },
    s,
    R.createElement(Zp, { props: r, points: t }),
  );
}
var em = (e, t, n) => (r, i) => {
  var a = e && e[Math.floor(i * t)];
  return a
    ? H(H({}, r), {}, { x: Wt(a.x, r.x, n), y: Wt(a.y, r.y, n) })
    : H(H({}, r), {}, { x: Wt(r.cx, r.x, n), y: Wt(r.cy, r.y, n) });
};
function tm(e) {
  var { props: t, previousPointsRef: n, previousBaseLinePointsRef: r } = e,
    {
      points: i,
      baseLinePoints: a,
      isAnimationActive: o,
      animationBegin: s,
      animationDuration: c,
      animationEasing: l,
      onAnimationEnd: u,
      onAnimationStart: d,
    } = t,
    f = n.current,
    p = r.current,
    m = f && f.length / i.length,
    h = p && p.length / a.length,
    g = ee(t, `recharts-radar-`),
    [_, v] = (0, R.useState)(!1),
    y = !_,
    b = (0, R.useCallback)(() => {
      (typeof u == `function` && u(), v(!1));
    }, [u]),
    te = (0, R.useCallback)(() => {
      (typeof d == `function` && d(), v(!0));
    }, [d]);
  return R.createElement(
    Qp,
    { showLabels: y, points: i },
    R.createElement(
      Re,
      {
        animationId: g,
        begin: s,
        duration: c,
        isActive: o,
        easing: l,
        key: `radar-${g}`,
        onAnimationEnd: b,
        onAnimationStart: te,
      },
      (e) => {
        var o = e === 1 ? i : i.map(em(f, m, e)),
          s = e === 1 ? a : a?.map(em(p, h, e));
        return (
          e > 0 && ((n.current = o), (r.current = s)),
          R.createElement($p, { points: o, baseLinePoints: s, props: t })
        );
      },
    ),
    R.createElement(it, { label: t.label }),
    t.children,
  );
}
function nm(e) {
  var t = (0, R.useRef)(void 0),
    n = (0, R.useRef)(void 0);
  return R.createElement(tm, {
    props: e,
    previousPointsRef: t,
    previousBaseLinePointsRef: n,
  });
}
var rm = {
    angleAxisId: 0,
    radiusAxisId: 0,
    hide: !1,
    activeDot: !0,
    dot: !1,
    legendType: `rect`,
    isAnimationActive: !Be.isSsr,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: `ease`,
  },
  im = class extends R.PureComponent {
    render() {
      var { hide: e, className: t, points: n } = this.props;
      if (e || n == null) return null;
      var r = pt(`recharts-radar`, t);
      return R.createElement(
        R.Fragment,
        null,
        R.createElement(Pe, { className: r }, R.createElement(nm, this.props)),
        R.createElement(vp, {
          points: n,
          mainColor: Kp(this.props.stroke, this.props.fill),
          itemDataKey: this.props.dataKey,
          activeDot: this.props.activeDot,
        }),
      );
    }
  };
function am(e) {
  var t = Ke(),
    n = Et((n) => Ip(n, e.radiusAxisId, e.angleAxisId, t, e.id));
  return R.createElement(
    im,
    Gp({}, e, {
      points: n?.points,
      baseLinePoints: n?.baseLinePoints,
      isRange: n?.isRange,
    }),
  );
}
var om = class extends R.PureComponent {
  render() {
    return R.createElement(Le, { id: this.props.id, type: `radar` }, (e) =>
      R.createElement(
        R.Fragment,
        null,
        R.createElement(de, {
          type: `radar`,
          id: e,
          data: void 0,
          dataKey: this.props.dataKey,
          hide: this.props.hide,
          angleAxisId: this.props.angleAxisId,
          radiusAxisId: this.props.radiusAxisId,
        }),
        R.createElement(Ve, { legendPayload: qp(this.props) }),
        R.createElement(le, { fn: Jp, args: this.props }),
        R.createElement(am, Gp({}, this.props, { id: e })),
      ),
    );
  }
};
(Hp(om, `displayName`, `Radar`), Hp(om, `defaultProps`, rm));
function sm(e) {
  var t = at();
  return (
    (0, R.useEffect)(() => {
      t(se(e));
    }, [t, e]),
    null
  );
}
var cm = [`layout`];
function lm() {
  return (
    (lm = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    lm.apply(null, arguments)
  );
}
function um(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = dm(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function dm(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var fm = {
    accessibilityLayer: !0,
    stackOffset: `none`,
    barCategoryGap: `10%`,
    barGap: 4,
    margin: { top: 5, right: 5, bottom: 5, left: 5 },
    reverseStackOrder: !1,
    syncMethod: `index`,
    layout: `radial`,
    responsive: !1,
  },
  pm = (0, R.forwardRef)(function (e, t) {
    var n = ue(e.categoricalChartProps, fm),
      { layout: r } = n,
      i = um(n, cm),
      {
        chartName: a,
        defaultTooltipEventType: o,
        validateTooltipEventTypes: s,
        tooltipPayloadSearcher: c,
      } = e,
      l = {
        chartName: a,
        defaultTooltipEventType: o,
        validateTooltipEventTypes: s,
        tooltipPayloadSearcher: c,
        eventEmitter: void 0,
      };
    return R.createElement(
      De,
      { preloadedState: { options: l }, reduxStoreName: n.id ?? a },
      R.createElement(qt, { chartData: n.data }),
      R.createElement(Ce, { layout: r, margin: n.margin }),
      R.createElement(xe, {
        accessibilityLayer: n.accessibilityLayer,
        barCategoryGap: n.barCategoryGap,
        maxBarSize: n.maxBarSize,
        stackOffset: n.stackOffset,
        barGap: n.barGap,
        barSize: n.barSize,
        syncId: n.syncId,
        syncMethod: n.syncMethod,
        className: n.className,
      }),
      R.createElement(sm, {
        cx: n.cx,
        cy: n.cy,
        startAngle: n.startAngle,
        endAngle: n.endAngle,
        innerRadius: n.innerRadius,
        outerRadius: n.outerRadius,
      }),
      R.createElement(ht, lm({}, i, { ref: t })),
    );
  }),
  mm = [`item`],
  hm = {
    layout: `centric`,
    startAngle: 0,
    endAngle: 360,
    cx: `50%`,
    cy: `50%`,
    innerRadius: 0,
    outerRadius: `80%`,
  },
  gm = (0, R.forwardRef)((e, t) => {
    var n = ue(e, hm);
    return R.createElement(pm, {
      chartName: `PieChart`,
      defaultTooltipEventType: `item`,
      validateTooltipEventTypes: mm,
      tooltipPayloadSearcher: Nt,
      categoricalChartProps: n,
      ref: t,
    });
  }),
  _m = [`axis`],
  vm = {
    layout: `centric`,
    startAngle: 90,
    endAngle: -270,
    cx: `50%`,
    cy: `50%`,
    innerRadius: 0,
    outerRadius: `80%`,
  },
  ym = (0, R.forwardRef)((e, t) => {
    var n = ue(e, vm);
    return R.createElement(pm, {
      chartName: `RadarChart`,
      defaultTooltipEventType: `axis`,
      validateTooltipEventTypes: _m,
      tooltipPayloadSearcher: Nt,
      categoricalChartProps: n,
      ref: t,
    });
  }),
  U = e(o(), 1),
  bm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.total_playtime_seconds || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            total_playtime_seconds: {
              n: 1,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            total_sessions: { n: 20, br: O.readUint32, bw: E.writeUint32 },
            vr_sessions: { n: 21, br: O.readUint32, bw: E.writeUint32 },
            deck_sessions: { n: 22, br: O.readUint32, bw: E.writeUint32 },
            controller_sessions: { n: 23, br: O.readUint32, bw: E.writeUint32 },
            linux_sessions: { n: 24, br: O.readUint32, bw: E.writeUint32 },
            macos_sessions: { n: 25, br: O.readUint32, bw: E.writeUint32 },
            windows_sessions: { n: 26, br: O.readUint32, bw: E.writeUint32 },
            steam_machine_sessions: {
              n: 34,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            total_playtime_percentagex100: {
              n: 27,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            vr_playtime_percentagex100: {
              n: 28,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            deck_playtime_percentagex100: {
              n: 29,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            controller_playtime_percentagex100: {
              n: 30,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            linux_playtime_percentagex100: {
              n: 31,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            macos_playtime_percentagex100: {
              n: 32,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            windows_playtime_percentagex100: {
              n: 33,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            steam_machine_playtime_percentagex100: {
              n: 35,
              br: O.readUint32,
              bw: E.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeStats`;
    }
  },
  xm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { appid: { n: 1, br: O.readUint32, bw: E.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeStreakGame`;
    }
  },
  Sm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.longest_consecutive_days || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            longest_consecutive_days: {
              n: 1,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            rtime_start: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            streak_games: { n: 3, c: xm, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeStreak`;
    }
  },
  Cm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.overall_rank || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            overall_rank: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            vr_rank: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            deck_rank: { n: 3, br: O.readUint32, bw: E.writeUint32 },
            controller_rank: { n: 4, br: O.readUint32, bw: E.writeUint32 },
            linux_rank: { n: 5, br: O.readUint32, bw: E.writeUint32 },
            mac_rank: { n: 6, br: O.readUint32, bw: E.writeUint32 },
            windows_rank: { n: 7, br: O.readUint32, bw: E.writeUint32 },
            steam_machine_rank: { n: 8, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeRanks`;
    }
  },
  wm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            stats: { n: 2, c: bm },
            playtime_streak: { n: 3, c: Sm },
            playtime_ranks: { n: 4, c: Cm },
            rtime_first_played: { n: 5, br: O.readUint32, bw: E.writeUint32 },
            relative_game_stats: { n: 6, c: bm },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGamePlaytimeStats`;
    }
  },
  Tm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            new_this_year: { n: 2, br: O.readBool, bw: E.writeBool },
            rtime_first_played_lifetime: {
              n: 3,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            demo: { n: 4, br: O.readBool, bw: E.writeBool },
            playtest: { n: 5, br: O.readBool, bw: E.writeBool },
            played_during_early_access: {
              n: 6,
              br: O.readBool,
              bw: E.writeBool,
            },
            played_vr: { n: 7, br: O.readBool, bw: E.writeBool },
            played_deck: { n: 8, br: O.readBool, bw: E.writeBool },
            played_controller: { n: 9, br: O.readBool, bw: E.writeBool },
            played_linux: { n: 10, br: O.readBool, bw: E.writeBool },
            played_mac: { n: 11, br: O.readBool, bw: E.writeBool },
            played_windows: { n: 12, br: O.readBool, bw: E.writeBool },
            total_playtime_percentagex100: {
              n: 13,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            total_sessions: { n: 14, br: O.readUint32, bw: E.writeUint32 },
            rtime_release_date: { n: 15, br: O.readUint32, bw: E.writeUint32 },
            played_steam_machine: { n: 17, br: O.readBool, bw: E.writeBool },
            parent_appid: { n: 16, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameSummary`;
    }
  },
  Em = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            total_playtime_percentagex100: {
              n: 2,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            relative_playtime_percentagex100: {
              n: 3,
              br: O.readUint32,
              bw: E.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSimpleGameSummary`;
    }
  },
  Dm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            rank: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            relative_playtime_percentagex100: {
              n: 3,
              br: O.readUint32,
              bw: E.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameRank`;
    }
  },
  Om = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.category || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            category: { n: 1, br: O.readString, bw: E.writeString },
            rankings: { n: 2, c: Dm, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CRankingCategory`;
    }
  },
  km = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.overall_ranking || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            overall_ranking: { n: 1, c: Om },
            vr_ranking: { n: 2, c: Om },
            deck_ranking: { n: 3, c: Om },
            controller_ranking: { n: 4, c: Om },
            linux_ranking: { n: 5, c: Om },
            mac_ranking: { n: 6, c: Om },
            windows_ranking: { n: 7, c: Om },
            steam_machine_ranking: { n: 8, c: Om },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameRankings`;
    }
  },
  Am = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.total_achievements || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            total_achievements: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            total_games_with_achievements: {
              n: 3,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            total_rare_achievements: {
              n: 4,
              br: O.readUint32,
              bw: E.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserPlaytimeSummaryStats`;
    }
  },
  jm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.stats || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { stats: { n: 1, c: Mm, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserTagStats`;
    }
  },
  Mm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.tag_id || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            tag_id: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            tag_weight: { n: 2, br: O.readFloat, bw: E.writeFloat },
            tag_weight_pre_selection: {
              n: 3,
              br: O.readFloat,
              bw: E.writeFloat,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserTagStats_Tag`;
    }
  },
  Nm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.screenshots_shared || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            screenshots_shared: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            gifts_sent: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            loyalty_reactions: { n: 3, br: O.readUint32, bw: E.writeUint32 },
            written_reviews: { n: 4, br: O.readUint32, bw: E.writeUint32 },
            guides_submitted: { n: 5, br: O.readUint32, bw: E.writeUint32 },
            workshop_contributions: {
              n: 6,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            badges_earned: { n: 7, br: O.readUint32, bw: E.writeUint32 },
            friends_added: { n: 8, br: O.readUint32, bw: E.writeUint32 },
            forum_posts: { n: 9, br: O.readUint32, bw: E.writeUint32 },
            workshop_subscriptions: {
              n: 10,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            guide_subscribers: { n: 11, br: O.readUint32, bw: E.writeUint32 },
            workshop_subscribers: {
              n: 12,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            games_played_pct: { n: 13, br: O.readUint32, bw: E.writeUint32 },
            achievements_pct: { n: 14, br: O.readUint32, bw: E.writeUint32 },
            game_streak_pct: { n: 15, br: O.readUint32, bw: E.writeUint32 },
            games_played_avg: { n: 16, br: O.readUint32, bw: E.writeUint32 },
            achievements_avg: { n: 17, br: O.readUint32, bw: E.writeUint32 },
            game_streak_avg: { n: 18, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeByNumbers`;
    }
  },
  Pm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.total_stats || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [2, 5, 6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            total_stats: { n: 1, c: bm },
            games: { n: 2, c: wm, r: !0, q: !0 },
            playtime_streak: { n: 3, c: Sm },
            months: { n: 5, c: Fm, r: !0, q: !0 },
            game_summary: { n: 6, c: Tm, r: !0, q: !0 },
            demos_played: { n: 7, br: O.readUint32, bw: E.writeUint32 },
            game_rankings: { n: 8, c: km },
            playtests_played: { n: 9, br: O.readUint32, bw: E.writeUint32 },
            summary_stats: { n: 10, c: Am },
            substantial: { n: 11, d: !0, br: O.readBool, bw: E.writeBool },
            tag_stats: { n: 12, c: jm },
            by_numbers: { n: 13, c: Nm },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserPlaytimeStats`;
    }
  },
  Fm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rtime_month || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [4, 6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rtime_month: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            stats: { n: 2, c: bm },
            appid: { n: 4, c: wm, r: !0, q: !0 },
            relative_monthly_stats: { n: 5, c: bm },
            game_summary: { n: 6, c: Em, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMonthlyPlaytimeStats`;
    }
  },
  Im = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.account_id || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            account_id: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            year: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            playtime_stats: { n: 3, c: Pm },
            privacy_state: { n: 4, br: O.readEnum, bw: E.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserYearInReviewStats`;
    }
  },
  Lm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.from_dbo || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            from_dbo: { n: 1, br: O.readBool, bw: E.writeBool },
            overall_time_ms: {
              n: 2,
              br: O.readUint64String,
              bw: E.writeUint64String,
            },
            dbo_load_ms: {
              n: 3,
              br: O.readUint64String,
              bw: E.writeUint64String,
            },
            query_execution_ms: {
              n: 4,
              br: O.readUint64String,
              bw: E.writeUint64String,
            },
            message_population_ms: {
              n: 5,
              br: O.readUint64String,
              bw: E.writeUint64String,
            },
            dbo_lock_load_ms: {
              n: 6,
              br: O.readUint64String,
              bw: E.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CYearInReviewPerformanceStats`;
    }
  },
  Rm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.statid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            statid: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            fieldid: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            achievement_name_internal: {
              n: 3,
              br: O.readString,
              bw: E.writeString,
            },
            rtime_unlocked: { n: 4, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAchievementDetails`;
    }
  },
  zm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            achievements: { n: 2, c: Rm, r: !0, q: !0 },
            all_time_unlocked_achievements: {
              n: 3,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            unlocked_more_in_future: { n: 4, br: O.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameAchievements`;
    }
  },
  Bm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.median_achievements || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            median_achievements: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            median_games: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            median_streak: { n: 3, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGlobalPercentiles`;
    }
  },
  Vm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.new_releases || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            new_releases: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            recent_releases: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            classic_releases: { n: 3, br: O.readUint32, bw: E.writeUint32 },
            recent_cutoff_year: { n: 4, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGlobalPlaytimeDistribution`;
    }
  },
  Hm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.games_played || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            games_played: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            unlocked_achievements: {
              n: 2,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            longest_streak: { n: 3, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPreviousYIRSummaryData`;
    }
  },
  Um = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: {
              n: 1,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
            year: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            force_regenerate: { n: 3, br: O.readBool, bw: E.writeBool },
            access_source: { n: 4, br: O.readInt32, bw: E.writeInt32 },
            fetch_previous_year_summary: {
              n: 5,
              d: !1,
              br: O.readBool,
              bw: E.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReview_Request`;
    }
  },
  Wm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.stats || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            stats: { n: 1, c: Im },
            performance_stats: { n: 2, c: Lm },
            percentiles: { n: 3, c: Bm },
            distribution: { n: 4, c: Vm },
            previous_year_summary: { n: 5, c: Hm },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReview_Response`;
    }
  },
  Gm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: {
              n: 1,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
            year: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            privacy_state: { n: 3, br: O.readEnum, bw: E.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_SetUserSharingPermissions_Request`;
    }
  },
  Km = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.privacy_state || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { privacy_state: { n: 1, br: O.readEnum, bw: E.writeEnum } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_SetUserSharingPermissions_Response`;
    }
  },
  qm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: {
              n: 1,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
            year: { n: 2, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserSharingPermissions_Request`;
    }
  },
  Jm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.privacy_state || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            privacy_state: { n: 1, br: O.readEnum, bw: E.writeEnum },
            generated_value: { n: 2, br: O.readBool, bw: E.writeBool },
            steamid: {
              n: 3,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
            rt_privacy_updated: { n: 4, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserSharingPermissions_Response`;
    }
  },
  Ym = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: {
              n: 1,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
            year: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            appids: {
              n: 3,
              r: !0,
              q: !0,
              br: O.readUint32,
              pbr: O.readPackedUint32,
              bw: E.writeRepeatedUint32,
            },
            total_only: { n: 4, br: O.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievements_Request`;
    }
  },
  Xm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.game_achievements || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            game_achievements: { n: 1, c: zm, r: !0, q: !0 },
            total_achievements: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            total_rare_achievements: {
              n: 3,
              br: O.readUint32,
              bw: E.writeUint32,
            },
            total_games_with_achievements: {
              n: 4,
              br: O.readUint32,
              bw: E.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievements_Response`;
    }
  },
  Zm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: {
              n: 1,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
            year: { n: 2, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievementSets_Request`;
    }
  },
  Qm = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.games || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            games: { n: 1, c: eh, r: !0, q: !0 },
            total_sets: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            total_base_game_sets: { n: 3, br: O.readUint32, bw: E.writeUint32 },
            total_dlc_sets: { n: 4, br: O.readUint32, bw: E.writeUint32 },
            total_games: { n: 5, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievementSets_Response`;
    }
  },
  $m = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.groupid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            groupid: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            rtime_completed: { n: 2, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievementSets_Response_CompletedSet`;
    }
  },
  eh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            base_sets_completed: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            dlc_sets_completed: { n: 3, br: O.readUint32, bw: E.writeUint32 },
            rtime_last_completed: { n: 4, br: O.readUint32, bw: E.writeUint32 },
            completed_sets: { n: 5, c: $m, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievementSets_Response_Game`;
    }
  },
  th = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [3], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: {
              n: 1,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
            year: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            appids: {
              n: 3,
              r: !0,
              q: !0,
              br: O.readUint32,
              pbr: O.readPackedUint32,
              bw: E.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearScreenshots_Request`;
    }
  },
  nh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.apps || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { apps: { n: 1, c: ih, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearScreenshots_Response`;
    }
  },
  rh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.image_url || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            image_url: { n: 1, br: O.readString, bw: E.writeString },
            preview_url: { n: 2, br: O.readString, bw: E.writeString },
            image_width: { n: 3, br: O.readUint32, bw: E.writeUint32 },
            image_height: { n: 4, br: O.readUint32, bw: E.writeUint32 },
            maybe_inappropriate_sex: { n: 5, br: O.readBool, bw: E.writeBool },
            maybe_inappropriate_violence: {
              n: 6,
              br: O.readBool,
              bw: E.writeBool,
            },
            visibility: { n: 7, br: O.readUint32, bw: E.writeUint32 },
            spoiler_tag: { n: 8, br: O.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearScreenshots_Response_Screenshot`;
    }
  },
  ih = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            screenshots: { n: 2, c: rh, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearScreenshots_Response_ScreenshotsByApp`;
    }
  },
  ah = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: {
              n: 1,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
            gid: { n: 2, br: O.readFixed64String, bw: E.writeFixed64String },
            type: { n: 3, br: O.readEnum, bw: E.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserActionData_Request`;
    }
  },
  oh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.jsondata || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { jsondata: { n: 1, br: O.readString, bw: E.writeString } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserActionData_Response`;
    }
  },
  sh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: {
              n: 1,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
            gids: {
              n: 2,
              r: !0,
              q: !0,
              br: O.readFixed64String,
              pbr: O.readPackedFixed64String,
              bw: E.writeRepeatedFixed64String,
            },
            type: { n: 3, br: O.readEnum, bw: E.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetMultipleUserActionData_Request`;
    }
  },
  ch = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.entries || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { entries: { n: 1, c: lh, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetMultipleUserActionData_Response`;
    }
  },
  lh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gid: { n: 1, br: O.readFixed64String, bw: E.writeFixed64String },
            jsondata: { n: 2, br: O.readString, bw: E.writeString },
            steamid: {
              n: 3,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetMultipleUserActionData_Response_Entry`;
    }
  },
  uh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gid: { n: 1, br: O.readFixed64String, bw: E.writeFixed64String },
            type: { n: 2, br: O.readEnum, bw: E.writeEnum },
            count: { n: 3, br: O.readUint32, bw: E.writeUint32 },
            last_account_index: { n: 4, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetAllUserActionDataForType_Request`;
    }
  },
  dh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.entries || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            entries: { n: 1, c: fh, r: !0, q: !0 },
            last_account_index: { n: 2, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetAllUserActionDataForType_Response`;
    }
  },
  fh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gid: { n: 1, br: O.readFixed64String, bw: E.writeFixed64String },
            jsondata: { n: 2, br: O.readString, bw: E.writeString },
            steamid: {
              n: 3,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetAllUserActionDataForType_Response_Entry`;
    }
  },
  ph = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: {
              n: 1,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
            year: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            return_private: { n: 3, br: O.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetFriendsSharedYearInReview_Request`;
    }
  },
  mh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: {
              n: 1,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
            privacy_state: { n: 3, br: O.readEnum, bw: E.writeEnum },
            rt_privacy_updated: { n: 4, br: O.readUint32, bw: E.writeUint32 },
            privacy_override: { n: 5, br: O.readBool, bw: E.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CFriendSharedYearInView`;
    }
  },
  hh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.friend_shares || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            friend_shares: { n: 1, c: mh, r: !0, q: !0 },
            year: { n: 2, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetFriendsSharedYearInReview_Response`;
    }
  },
  gh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: {
              n: 1,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
            year: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            language: { n: 3, br: O.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReviewShareImage_Request`;
    }
  },
  _h = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.images || C(e.M()),
        U.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { images: { n: 1, c: vh, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReviewShareImage_Response`;
    }
  },
  vh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: O.readString, bw: E.writeString },
            url_path: { n: 2, br: O.readString, bw: E.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReviewShareImage_Response_Image`;
    }
  },
  yh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            steamid: {
              n: 1,
              br: O.readFixed64String,
              bw: E.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetYIRCurrentMonthlySummary_Request`;
    }
  },
  bh = class e extends U.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.year || C(e.M()),
        U.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            year: { n: 1, br: O.readUint32, bw: E.writeUint32 },
            month: { n: 2, br: O.readUint32, bw: E.writeUint32 },
            games_played: { n: 4, br: O.readUint32, bw: E.writeUint32 },
            top_played_appid: { n: 5, br: O.readUint32, bw: E.writeUint32 },
            longest_streak_days: { n: 6, br: O.readUint32, bw: E.writeUint32 },
            rt_streak_start: { n: 7, br: O.readUint32, bw: E.writeUint32 },
            achievements: { n: 8, br: O.readUint32, bw: E.writeUint32 },
            screenshots: { n: 9, br: O.readUint32, bw: E.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= k(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return T(e.M(), t, n);
    }
    static fromObject(t) {
      return D(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new U.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return P(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      w(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new U.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetYIRCurrentMonthlySummary_Response`;
    }
  },
  xh;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`SaleFeature.GetUserYearInReview#1`, bo(Um, t, n), Wm, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.GetUserYearInReview = t;
  function n(e, t, n) {
    return e.SendMsg(
      `SaleFeature.GetUserSharingPermissions#1`,
      bo(qm, t, n),
      Jm,
      { ePrivilege: 1, eWebAPIKeyRequirement: 2 },
    );
  }
  e.GetUserSharingPermissions = n;
  function r(e, t, n) {
    return e.SendMsg(
      `SaleFeature.SetUserSharingPermissions#1`,
      bo(Gm, t, n),
      Km,
      { ePrivilege: 1, eWebAPIKeyRequirement: 2, rgBrowserAPISites: [`store`] },
    );
  }
  e.SetUserSharingPermissions = r;
  function i(e, t, n) {
    return e.SendMsg(
      `SaleFeature.GetUserYearAchievements#1`,
      bo(Ym, t, n),
      Xm,
      {
        bConstMethod: !0,
        ePrivilege: 2,
        eWebAPIKeyRequirement: 1,
        rgBrowserAPISites: [`store`],
      },
    );
  }
  e.GetUserYearAchievements = i;
  function a(e, t, n) {
    return e.SendMsg(
      `SaleFeature.GetUserYearAchievementSets#1`,
      bo(Zm, t, n),
      Qm,
      { bConstMethod: !0, ePrivilege: 2, rgBrowserAPISites: [`all`] },
    );
  }
  e.GetUserYearAchievementSets = a;
  function o(e, t, n) {
    return e.SendMsg(`SaleFeature.GetUserYearScreenshots#1`, bo(th, t, n), nh, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.GetUserYearScreenshots = o;
  function s(e, t, n) {
    return e.SendMsg(`SaleFeature.GetUserActionData#1`, bo(ah, t, n), oh, {
      bConstMethod: !0,
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
      rgBrowserAPISites: [`all`],
    });
  }
  e.GetUserActionData = s;
  function c(e, t, n) {
    return e.SendMsg(
      `SaleFeature.GetMultipleUserActionData#1`,
      bo(sh, t, n),
      ch,
      {
        bConstMethod: !0,
        ePrivilege: 1,
        eWebAPIKeyRequirement: 2,
        rgBrowserAPISites: [`partner`],
      },
    );
  }
  e.GetMultipleUserActionData = c;
  function l(e, t, n) {
    return e.SendMsg(
      `SaleFeature.GetAllUserActionDataForType#1`,
      bo(uh, t, n),
      dh,
      { bConstMethod: !0, ePrivilege: 4 },
    );
  }
  e.GetAllUserActionDataForType = l;
  function u(e, t, n) {
    return e.SendMsg(
      `SaleFeature.GetFriendsSharedYearInReview#1`,
      bo(ph, t, n),
      hh,
      {
        bConstMethod: !0,
        ePrivilege: 1,
        eWebAPIKeyRequirement: 2,
        rgBrowserAPISites: [`store`],
      },
    );
  }
  e.GetFriendsSharedYearInReview = u;
  function d(e, t, n) {
    return e.SendMsg(
      `SaleFeature.GetUserYearInReviewShareImage#1`,
      bo(gh, t, n),
      _h,
      {
        bConstMethod: !0,
        ePrivilege: 2,
        eWebAPIKeyRequirement: 1,
        rgBrowserAPISites: [`store`],
      },
    );
  }
  e.GetUserYearInReviewShareImage = d;
  function f(e, t, n) {
    return e.SendMsg(
      `SaleFeature.GetYIRCurrentMonthlySummary#1`,
      bo(yh, t, n),
      bh,
      { bConstMethod: !0, ePrivilege: 1, eWebAPIKeyRequirement: 2 },
    );
  }
  e.GetYIRCurrentMonthlySummary = f;
})((xh ||= {}));
var Sh = `GwOTkls9wBU-`,
  Ch = `_2KGKjN-sgQI-`,
  wh = `s5xhgmFvlcc-`,
  Th = `RT0zcREZx6Q-`,
  Eh = `okfAhWg-xsA-`;
function Dh(e) {
  return e.isHidden === void 0 && e.achievement.hidden
    ? (0, B.jsx)(Oh, { ...e })
    : (0, B.jsx)(kh, { ...e, isHidden: e.isHidden ?? !1 });
}
function Oh(e) {
  let { appid: t, achievement: n } = e,
    r = on(t, j.logged_in ? j.steamid : ``),
    i = r.isSuccess && r.data?.achievements?.[n.internal_key]?.unlocked === !0;
  return (0, B.jsx)(kh, { ...e, isHidden: !i });
}
function kh(e) {
  return e.globalUnlockPercent === void 0
    ? (0, B.jsx)(Ah, { ...e })
    : (0, B.jsx)(jh, { ...e });
}
function Ah(e) {
  let t = hn(e.appid, e.achievement.internal_key);
  return (0, B.jsx)(jh, { ...e, globalUnlockPercent: t });
}
function jh(e) {
  let {
      achievement: t,
      progress: n,
      isHidden: r,
      globalUnlockPercent: i,
      hideUnlockLine: a,
    } = e,
    { bForce24HourClock: o } = fn(),
    s = n?.unlocked,
    c = (s ? t.icon_achieved : t.icon_unachieved) ?? ``,
    l = pn(i),
    u = n?.unlock_time
      ? un.Localize(`#Achievements_Row_UnlockedOnDate`, yn(n.unlock_time, o))
      : un.Localize(`#Achievements_Row_UnlockedNoDate`),
    d = _n(`96`),
    { name: f, description: p } = sn(t, r);
  return (0, B.jsxs)(Rr, {
    direction: `column`,
    background: `dull-8`,
    className: Ch,
    style: d,
    children: [
      (0, B.jsx)(`div`, {
        className: wh,
        children: (0, B.jsx)(`div`, {
          className: Th,
          children: (0, B.jsx)(mn, { imgURL: c, hidden: r }),
        }),
      }),
      (0, B.jsxs)(Rr, {
        direction: `row`,
        padding: `3`,
        gap: `3`,
        minWidth: `calc(4 * var(--icon-size))`,
        maxWidth: `calc(4 * var(--icon-size))`,
        children: [
          (0, B.jsx)(mn, {
            style: { flexShrink: `0` },
            imgURL: c,
            glow: s && l,
            hidden: r,
          }),
          (0, B.jsxs)(Rr, {
            direction: `column`,
            justify: `start`,
            gap: `3`,
            flexGrow: `1`,
            children: [
              (0, B.jsx)(bi, { contrast: `title`, size: `4`, children: f }),
              (0, B.jsx)(bi, { contrast: `subtitle`, children: p }),
            ],
          }),
        ],
      }),
      (0, B.jsxs)(Rr, {
        direction: `column`,
        padding: `3`,
        gap: `2`,
        className: Eh,
        children: [
          s && !a && (0, B.jsx)(bi, { contrast: `description`, children: u }),
          i !== void 0 &&
            (0, B.jsx)(bi, {
              contrast: l ? void 0 : `subtitle`,
              color: l ? `amber-9` : void 0,
              children: gn(i),
            }),
        ],
      }),
    ],
  });
}
function Mh(e) {
  let {
      appid: t,
      achievement: n,
      progress: r,
      globalUnlockPercent: i,
      isHidden: a,
      hideUnlockLine: o,
      direction: s = `bottom`,
      strTooltipClassname: c,
      bNavStop: l = !0,
      ...u
    } = e,
    d = (0, B.jsx)(Dh, {
      appid: t,
      achievement: n,
      progress: r,
      globalUnlockPercent: i,
      isHidden: a,
      hideUnlockLine: o,
    }),
    f = ea(c, Sh);
  return (0, B.jsx)(yl, {
    direction: s,
    strTooltipClassname: f,
    toolTipContent: d,
    bNavStop: l,
    ...u,
  });
}
var Nh = `dA0EMQ-8t3w-`,
  Ph = `ljyoG-DmAzQ-`,
  Fh = `lZEi3h4e520-`,
  Ih = `DCmcOlBUfIY-`,
  Lh = `JOlv77xMG8U-`,
  Rh = `wupAQDRU0Oc-`;
function zh(e) {
  let [t, n] = R.useState(),
    r = R.useRef(null),
    i = Vn({
      onIntersectionChange: (e) => {
        ((r.current = e.target), n(e.isIntersecting));
      },
    });
  return (
    R.useEffect(() => {
      t && r.current && e?.(r.current);
    }, [t, e]),
    [i, t === !1]
  );
}
var Bh = 1,
  Vh = 0.5;
function Hh(e) {
  let t = e.ownerDocument.defaultView,
    n = e.getBoundingClientRect(),
    r = (n.left + (t?.scrollX ?? 0)) * Bh + (n.top + (t?.scrollY ?? 0)) * Vh;
  for (let t of e.getAnimations({ subtree: !0 })) t.startTime = r;
}
function Uh(e) {
  let { maskURL: t } = e;
  return (0, B.jsx)(`span`, {
    className: Nh,
    style: { maskImage: t, WebkitMaskImage: t },
    "aria-hidden": `true`,
    children: (0, B.jsx)(`span`, { className: Ph }),
  });
}
function Wh(e) {
  let {
      complete: t,
      maxComplete: n = 3,
      showCount: r = `overmax`,
      containerClassName: i,
      textSize: a = `5`,
      size: o = `36`,
      isDlc: s = !1,
      shine: c = !1,
      sparkles: l = !1,
      className: u,
    } = e,
    d = o == `36` ? `${o}px` : o,
    f = Math.min(t, n, 3),
    [p, m] = zh(Hh);
  return (0, B.jsxs)(Rr, {
    direction: `row`,
    gap: `0`,
    align: `center`,
    className: i,
    children: [
      (r == 1 || (r == `overmax` && t > n && n != 0)) &&
        (0, B.jsx)(bi, {
          marginRight: `1`,
          size: a,
          color: s ? `plum-10` : `blue-9`,
          weight: `medium`,
          children: t,
        }),
      (0, B.jsxs)(`span`, {
        ref: c || l ? p : void 0,
        className: ea(Fh, s && `TXcYUD1Db2M-`, m && `EO76OCxtjTs-`),
        style: { "--award-base": d },
        children: [
          Array.from(Array(f).keys()).map((e) =>
            (0, B.jsxs)(
              `span`,
              {
                className: ea(Ih, e > 0 && `TktgU7I-jzo-`, u),
                style: { "--shine-index": e },
                children: [
                  (0, B.jsx)(Kc, { dlc: s, cutout: Kh[e] }),
                  c && (0, B.jsx)(Uh, { maskURL: qh[e] }),
                ],
              },
              e,
            ),
          ),
          l && (0, B.jsx)(Gh, {}),
        ],
      }),
    ],
  });
}
function Gh() {
  return (0, B.jsx)(`div`, {
    className: Lh,
    "aria-hidden": `true`,
    children: [
      [35, 20, 0, 12],
      [80, 60, 0.3, 9],
      [55, 85, 0.55, 11],
      [95, 15, 0.8, 8],
    ].map(([e, t, n, r], i) => {
      let a = {
        "--sparkle-x": `${e}%`,
        "--sparkle-y": `${t}%`,
        "--sparkle-delay": `${n}`,
        "--sparkle-size": `${r}px`,
      };
      return (0, B.jsx)(
        `span`,
        { style: a, className: Rh, children: (0, B.jsx)(ts, {}) },
        i,
      );
    }),
  });
}
var Kh = [
    void 0,
    { scale: 1 / 0.875, overlap: 0.3 },
    { scale: 0.875 / 0.75, overlap: 0.3 },
  ],
  qh = Kh.map((e) => Cl(e)),
  Jh = `JEcKIoiDF1c-`,
  Yh = `cHkd0vy4qdI-`,
  Xh = `aQmSpTkc5b0-`,
  Zh = `ZvuxYwpaHpc-`,
  Qh = `ChP9iONK1h8-`,
  $h = `MJcZbNRa6Zg-`,
  eg = `-NULgSsRwxc-`,
  tg = `hIS1tSDMJJc-`,
  ng = `hfTc0l8oIC8-`,
  rg = `ohiD2hb79hE-`,
  ig = `BQDOCbGTL-s-`,
  ag = `blue-8`,
  og = `plum-10`,
  sg = Jh;
function cg(e) {
  let { icons: t, rows: n, columns: r, iconSize: i } = e,
    a = `achievement-icons-${R.useId().replace(/\W/g, ``)}`;
  if (t.length == 0) return null;
  let o = r * i,
    s = n * i,
    c = [];
  for (let e = -1; e <= n; e++)
    for (let i = -1; i <= r; i++) {
      let a = ((e + n) % n) * r + ((i + r) % r);
      c.push({ icon: t[a % t.length], column: i, row: e });
    }
  return (0, B.jsx)(`div`, {
    className: Xh,
    style: { "--tile-width": `${o}px` },
    children: (0, B.jsx)(`div`, {
      className: Zh,
      children: (0, B.jsxs)(`svg`, {
        className: Qh,
        "aria-hidden": `true`,
        children: [
          (0, B.jsx)(`defs`, {
            children: (0, B.jsx)(`pattern`, {
              id: a,
              patternUnits: `userSpaceOnUse`,
              width: o,
              height: s,
              children: (0, B.jsx)(`g`, {
                className: $h,
                children: c.map(({ icon: e, column: t, row: n }, r) =>
                  (0, B.jsx)(
                    `image`,
                    { href: e, x: t * i, y: n * i, width: i, height: i },
                    r,
                  ),
                ),
              }),
            }),
          }),
          (0, B.jsx)(`rect`, {
            width: `100%`,
            height: `100%`,
            fill: `url("#${a}")`,
          }),
        ],
      }),
    }),
  });
}
function lg(e) {
  let {
      icons: t,
      noStars: n = !1,
      className: r,
      background: i,
      dlcRatio: a,
      rows: o = 7,
      columns: s = 10,
      iconSize: c = 64,
      starCount: l = 20,
    } = e,
    [u, d] = zh();
  return (0, B.jsxs)(Fa, {
    ref: u,
    className: ea(Yh, d && `lzG-KPkGGwc-`, r),
    background: i,
    children: [
      (0, B.jsx)(cg, { icons: t, rows: o, columns: s, iconSize: c }),
      !n && (0, B.jsx)(fg, { dlcRatio: a, starCount: l }),
    ],
  });
}
var ug = [
    0.8947, 0.7895, 0.5789, 0.9474, 0.3684, 0.3158, 1, 0.1579, 0.7368, 0.002,
    0.4737, 0.2632, 0.8421, 0.4211, 0.6842, 0.1053, 0.0526, 0.6316, 0.2105,
    0.5263,
  ],
  dg = 0.618034;
function fg(e) {
  let { dlcRatio: t = 0, starCount: n } = e;
  return (0, B.jsx)(Fa, {
    className: eg,
    children: Array.from({ length: n }, (e, r) =>
      (0, B.jsx)(
        pg,
        {
          delay: (r + 0.5) / n,
          scale: ug[r % ug.length],
          jitter: (r * dg) % 1,
          color: r / n < t ? og : ag,
        },
        r,
      ),
    ),
  });
}
function pg(e) {
  let { delay: t, scale: n, jitter: r, color: i } = e,
    a = { "--delay": `${t}`, "--scale": `${n}`, "--jitter": `${r}` };
  return (0, B.jsx)(`div`, {
    style: a,
    className: tg,
    children: (0, B.jsx)(`div`, {
      className: ng,
      children: (0, B.jsx)(`div`, {
        className: ig,
        children: (0, B.jsx)(ts, { className: rg, fill: `var(--color-${i})` }),
      }),
    }),
  });
}
var mg = {
    19: [19, No, Lo, Or, rc, Tu],
    [Yi]: [Yi, au, gs, lc, Lr, Zo, wc],
    [Ll]: [Ll, cc, Ro, Ya],
    113: [113],
    21: [21, jo],
    492: [492],
    [Ol]: [Ol, Fc],
    [No]: [19, No, Lo, Ts],
    9: [9, Qr, Wl, ss, lr, Ss, Si],
    [au]: [Yi, au, gs, Bo, ja],
    122: [122, Ao, Pn, rs, fc],
    [xr]: [xr, Fc],
    [Lo]: [19, No, Lo, hr],
    599: [599, Qc, yo],
    [Ts]: [No, Ts],
    [Ja]: [Ja, Oa, Wr],
    [cl]: [cl, co, Jr],
    [cc]: [Ll, cc, ou, Ei],
    [co]: [cl, co, Jr],
    597: [597],
    [Li]: [Li, Uo, Eo, Vr],
    [Hi]: [Hi],
    [Qn]: [Qn],
    [Ro]: [Ll, Ro, es, gl],
    [Co]: [Co, ai],
    [gs]: [Yi, au, gs],
    [Oa]: [Ja, Oa],
    [Jl]: [Jl, Yl],
    [Ya]: [Ll, Ya, Jo],
    [Bs]: [Bs],
    [gr]: [gr],
    [Hl]: [Hl, qs],
    [Qa]: [Qa],
    [Mn]: [Mn, su, cu],
    128: [128, cr],
    [Fi]: [Fi],
    [Cu]: [Cu],
    [lc]: [Yi, lc],
    [dl]: [dl],
    493: [493],
    [Aa]: [Aa, $o],
    [Gc]: [Gc, ws],
    [Yl]: [Jl, Yl],
    [Lr]: [Yi, Lr],
    [yr]: [yr, Fc],
    [ai]: [Co, ai],
    [Ji]: [Ji],
    [Yr]: [Yr, oi],
    [Un]: [Un],
    [Na]: [Na, ya],
    [pu]: [pu, qs],
    [Jr]: [cl, co, Jr],
    [Wr]: [Ja, Wr],
    [As]: [As, Jo],
    [Ao]: [122, Ao],
    [ya]: [Na, ya],
    [pr]: [pr],
    [$o]: [Aa, $o],
    [Zo]: [Yi, Zo],
    [_u]: [_u],
    [Ho]: [Ho],
    [Yo]: [Yo],
    [Ul]: [Ul],
    [su]: [Mn, su, ma, Zn],
    [ir]: [ir],
    699: [699],
    [ac]: [ac],
    [Or]: [19, Or],
    [Bn]: [Bn],
    [Yn]: [Yn],
    [ou]: [cc, ou],
    [Uo]: [Li, Uo],
    [jo]: [21, jo],
    [fl]: [fl],
    [La]: [La, to, Qs, jr],
    [rc]: [19, rc],
    [Ei]: [cc, Ei],
    [Cs]: [Cs],
    [Qi]: [Qi],
    [Us]: [Us],
    [qn]: [qn],
    [qi]: [qi],
    [tu]: [tu],
    [jl]: [jl],
    [cs]: [cs],
    [vu]: [vu],
    [bc]: [bc],
    701: [701, Yc, Ms, Di],
    [Qc]: [599, Qc, yo],
    [ca]: [ca],
    [Kr]: [Kr],
    [Qr]: [9, Qr, Kl],
    [Mr]: [Mr, no],
    [cr]: [128, cr],
    [xa]: [xa],
    [ns]: [ns],
    [Bo]: [au, Bo, Wc],
    [no]: [Mr, no],
    [wr]: [wr],
    [Ic]: [Ic],
    [ps]: [ps],
    [Wl]: [9, Wl],
    [Ui]: [Ui],
    [Pn]: [122, Pn],
    [mu]: [mu],
    [Wc]: [Bo, Wc, us, vc, _l],
    [Fr]: [Fr, Ai],
    [zo]: [zo],
    [Du]: [Du],
    [ss]: [9, ss],
    [oi]: [Yr, oi],
    [Bi]: [Bi],
    [ic]: [ic],
    [uu]: [uu],
    [Br]: [Br],
    [ui]: [ui],
    [Vi]: [Vi],
    [to]: [La, to],
    [yu]: [yu],
    [ws]: [Gc, ws],
    [zs]: [zs],
    [bs]: [bs],
    [es]: [Ro, es],
    [zc]: [zc],
    [Kn]: [Kn],
    [xo]: [xo],
    [hl]: [hl],
    [sa]: [sa],
    [Zr]: [Zr],
    [Eu]: [Eu],
    [lr]: [9, lr],
    [is]: [is],
    [cu]: [Mn, cu],
    [ia]: [ia],
    [ys]: [ys],
    [gu]: [gu],
    [yo]: [599, Qc, yo],
    [Dr]: [Dr],
    [aa]: [aa],
    [qr]: [qr, Ka],
    [ku]: [ku],
    [Sc]: [Sc],
    [Ps]: [Ps],
    [ta]: [ta, pl, vi, So, Gl],
    [Fc]: [Ol, xr, yr, Fc],
    [Tu]: [19, Tu],
    [Gs]: [Gs],
    [mi]: [mi],
    [Ni]: [Ni],
    [In]: [In],
    [uc]: [uc],
    [Ou]: [Ou],
    [lu]: [lu],
    [Ur]: [Ur],
    [Bl]: [Bl],
    [gl]: [Ro, gl],
    [vl]: [vl],
    [uo]: [uo],
    [Xn]: [Xn],
    [Vl]: [Vl],
    [Oc]: [Oc],
    [Er]: [Er],
    [Hc]: [Hc],
    [ti]: [ti],
    [ka]: [ka],
    [Gi]: [Gi],
    [io]: [io],
    [sr]: [sr],
    [zl]: [zl],
    [ra]: [ra],
    [da]: [da],
    [qc]: [qc],
    [ms]: [ms],
    [Ua]: [Ua],
    [jn]: [jn],
    [xu]: [xu],
    [ar]: [ar],
    [Es]: [Es],
    [si]: [si],
    [us]: [Wc, us],
    [ll]: [ll],
    [Ka]: [qr, Ka],
    [zr]: [zr, oa],
    [xc]: [xc],
    [$i]: [$i],
    [Eo]: [Li, Eo],
    [fs]: [fs],
    [Pc]: [Pc],
    [_a]: [_a],
    [nu]: [nu],
    [Js]: [Js],
    [Ba]: [Ba],
    [ho]: [ho],
    [Sl]: [Sl],
    [ma]: [su, ma],
    [Ss]: [9, Ss],
    [Ti]: [Ti],
    [ji]: [ji],
    [Fn]: [Fn],
    [Fs]: [Fs],
    [yi]: [yi],
    [hr]: [Lo, hr],
    [Ko]: [Ko],
    [Ca]: [Ca],
    [di]: [di],
    [rs]: [122, rs],
    872: [872],
    [oo]: [oo],
    [Mo]: [Mo],
    [Ks]: [Ks],
    [Pi]: [Pi],
    [Hn]: [Hn],
    [wa]: [wa],
    [vo]: [vo],
    [$n]: [$n],
    [li]: [li],
    [ni]: [ni],
    [Xo]: [Xo],
    [Yc]: [701, Yc, Ms],
    [Wn]: [Wn],
    [ks]: [ks],
    [qo]: [qo],
    [Wi]: [Wi],
    [qa]: [qa],
    [Ec]: [Ec],
    [$l]: [$l],
    [kl]: [kl],
    [js]: [js],
    [tc]: [tc],
    [Si]: [9, Si],
    [hs]: [hs],
    [ao]: [ao],
    [Pr]: [Pr],
    [ki]: [ki],
    87: [87],
    [fc]: [122, fc],
    [Ai]: [Fr, Ai],
    84: [84],
    [ul]: [ul],
    [ja]: [au, ja],
    [nr]: [nr],
    [zn]: [zn],
    [$c]: [$c],
    [Is]: [Is],
    [br]: [br],
    [Rc]: [Rc],
    [ol]: [ol],
    [Tc]: [Tc],
    [kc]: [kc],
    [El]: [El],
    [Wo]: [Wo],
    [bu]: [bu],
    [Ms]: [701, Yc, Ms],
    [tl]: [tl],
    [qs]: [Hl, pu, qs],
    [Pa]: [Pa],
    [po]: [po],
    [Gn]: [Gn],
    [lo]: [lo],
    [yc]: [yc],
    [Nl]: [Nl],
    [Lc]: [Lc],
    [Vs]: [Vs],
    [mo]: [mo],
    [vr]: [vr],
    [oc]: [oc],
    [ls]: [ls],
    [na]: [na],
    [Uc]: [Uc],
    [Hr]: [Hr],
    [os]: [os],
    [Ra]: [Ra],
    [pl]: [ta, pl],
    [ds]: [ds],
    [go]: [go],
    [ua]: [ua],
    [Gr]: [Gr],
    [Mc]: [Mc],
    [vi]: [ta, vi, So],
    [To]: [To],
    [Mi]: [Mi],
    [fu]: [fu],
    [_i]: [_i],
    [gc]: [gc],
    [du]: [du],
    [xi]: [xi],
    [wo]: [wo],
    [Jo]: [Ya, As, Jo],
    [oa]: [zr, oa],
    [nc]: [nc],
    [Io]: [Io],
    [Xr]: [Xr],
    [On]: [On],
    [Hs]: [Hs],
    [Nn]: [Nn],
    [mc]: [mc],
    [_r]: [_r],
    [ba]: [ba],
    [Va]: [Va],
    [ro]: [ro],
    [ru]: [ru],
    [$r]: [$r],
    [Ys]: [Ys],
    [bl]: [bl],
    [al]: [al],
    [vs]: [vs],
    [vc]: [Wc, vc, _l],
    [_c]: [_c],
    [va]: [va],
    [ur]: [ur],
    [Fl]: [Fl],
    [So]: [ta, vi, So],
    [dc]: [dc],
    [Zi]: [Zi],
    [or]: [or],
    [sl]: [sl],
    [rr]: [rr],
    [so]: [so],
    784: [784],
    [el]: [el],
    [eo]: [eo],
    [Jn]: [Jn],
    [pi]: [pi],
    [wc]: [Yi, wc],
    [Ds]: [Ds],
    [Zs]: [Zs],
    [zi]: [zi],
    [ql]: [ql],
    [ec]: [ec],
    [Vr]: [Li, Vr],
    [Kl]: [Qr, Kl],
    [Xl]: [Xl],
    [nl]: [nl],
    [hi]: [hi],
    [_s]: [_s],
    [Ga]: [Ga],
    [$s]: [$s],
    [Xc]: [Xc],
    [Dc]: [Dc],
    [wl]: [wl],
    [Jc]: [Jc],
    [Rn]: [Rn],
    [Zc]: [Zc],
    [la]: [la],
    [jc]: [jc],
    [_l]: [Wc, vc, _l],
    [Ws]: [Ws],
    [Zn]: [su, Zn],
    [Po]: [Po],
    [Cr]: [Cr],
    [jr]: [La, jr],
    809: [809],
    [Oo]: [Oo],
    [ei]: [ei],
    [Ar]: [Ar],
    [fr]: [fr],
    [Os]: [Os],
    [iu]: [iu, er],
    [Gl]: [ta, Gl],
    [Da]: [Da],
    [er]: [iu, er],
    [Ci]: [Ci],
    [xs]: [xs],
    [Qs]: [La, Qs],
    [Di]: [701, Di],
    [Ia]: [Ia],
  },
  hg = [cl, co, Jr, Oa];
function gg(e, t) {
  let n = e.filter((e) => hg.findIndex((t) => t == e.nTagId) == -1),
    r = [],
    i = [],
    a = n.length,
    o = 0,
    s = 0;
  for (; o < n.length && a + s > t && s < t;) {
    let e = n[o].nTagId;
    (i.findIndex((t) => t == e) == -1 &&
      (r.push({
        nTagId: e,
        nWeight: n[o].nWeight,
        nPreSelectionWeight: n[o].nPreSelectionWeight,
      }),
      mg[e] &&
        mg[e].forEach((e) => {
          i.push(e);
        }),
      s++),
      o++,
      a--);
  }
  for (; o < n.length && s < t;)
    (r.push({
      nTagId: n[o].nTagId,
      nWeight: n[o].nWeight,
      nPreSelectionWeight: n[o].nPreSelectionWeight,
    }),
      o++,
      s++);
  return r;
}
function _g() {
  return j.country_code.toLowerCase() === `cn`;
}
function vg(e, t, n) {
  let { rgRankings: r, nTotalResultCount: i } = bg(e, t),
    a = new Set(r.map((e) => e.appid).slice(0, n));
  return {
    rgResults: e
      .GetRawStats()
      .playtime_stats.games.filter((e) => a.has(e.appid))
      .sort((e, n) => {
        let r = `${t}_rank`;
        return (e.playtime_ranks[r] ?? 0) - (n.playtime_ranks[r] ?? 0);
      }),
    nTotalResultCount: i,
  };
}
function yg(e, t, n, r) {
  let { rgRankings: i, nTotalResultCount: a } = bg(e, t, n);
  return {
    nTotalResultCount: a,
    rgResults: i.map((n) => {
      if (n.relative_playtime_percentagex100) {
        let e = 0;
        return (
          (e =
            t == `demo` || t == `playtest`
              ? r > 0
                ? (n.relative_playtime_percentagex100 * 100 * 100) / r
                : 0
              : n.relative_playtime_percentagex100),
          { appid: n.appid, parent_appid: n.parent_appid, nPercentagex100: e }
        );
      }
      let i = e
        .GetRawStats()
        .playtime_stats.games.findIndex((e) => e.appid == n.appid);
      if (i >= 0) {
        let a = xg(t, r, e.GetRawStats().playtime_stats.games[i]);
        return {
          appid: n.appid,
          parent_appid: n.parent_appid,
          nPercentagex100: a,
        };
      }
      return { appid: n.appid };
    }),
  };
}
function bg(e, t, n) {
  if (t == `demo` || t == `playtest`) {
    let r = t == `demo` ? e.GetDemoByPlaytime() : e.GetPlaytestByPlaytime();
    return {
      nTotalResultCount: r.length,
      rgRankings: r
        .slice(0, n)
        .map((e) => ({
          appid: e.appid,
          parent_appid: e.parent_appid,
          relative_playtime_percentagex100: e.total_playtime_percentagex100,
        })),
    };
  }
  let r = `${t}_ranking`,
    i = e.GetRawStats().playtime_stats.game_rankings[r]?.rankings;
  return {
    nTotalResultCount: i?.length ?? 0,
    rgRankings: i?.slice(0, n) || [],
  };
}
function xg(e, t, n) {
  let r = n.stats.total_playtime_percentagex100,
    i = `${e}_playtime_percentagex100`,
    a = n.relative_game_stats[i] ?? 0;
  return Bc((a * r) / t, 0, 1e4);
}
function Sg(e, t) {
  let n = () => !0;
  if (!e.playtime_stats?.game_summary) return [];
  switch (t) {
    case `overall`:
      n = (e) => !e.demo && !e.playtest;
      break;
    case `vr`:
      n = (e) => !e.demo && !e.playtest && e.played_vr;
      break;
    case `deck`:
      n = (e) => !e.demo && !e.playtest && e.played_deck;
      break;
    case `controller`:
      n = (e) => !e.demo && !e.playtest && e.played_controller;
      break;
    case `linux`:
      n = (e) => !e.demo && !e.playtest && e.played_linux;
      break;
    case `mac`:
      n = (e) => !e.demo && !e.playtest && e.played_mac;
      break;
    case `windows`:
      n = (e) => !e.demo && !e.playtest && e.played_windows;
      break;
    case `steam_machine`:
      n = (e) => !e.demo && !e.playtest && e.played_steam_machine;
      break;
    case `demo`:
      n = (e) => !!e.demo;
      break;
    case `playtest`:
      n = (e) => !!e.playtest;
  }
  return e.playtime_stats.game_summary.filter(n);
}
function Cg(e, t) {
  if (t != `demo` && t != `playtest`) {
    let n = `${t === `overall` ? `total` : t}_sessions`,
      r = `${t === `overall` ? `total` : t}_playtime_percentagex100`;
    return {
      nTotalGames: Sg(e, t).length || 0,
      nTotalSessions: e.playtime_stats.total_stats[n] || 0,
      nTotalPercentage: e.playtime_stats.total_stats[r] || 0,
    };
  }
  {
    let n = Sg(e, t);
    return {
      nTotalGames: n.length,
      nTotalSessions: n
        .map((e) => e.total_sessions)
        .reduce((e, t) => (e ?? 0) + (t ?? 0), 0),
      nTotalPercentage: n
        .map((e) => e.total_playtime_percentagex100)
        .reduce((e, t) => (e ?? 0) + (t ?? 0), 0),
    };
  }
}
var wg = `percentMonthOfOverall`,
  Tg = `percentOtherGamesRelativeMonth`;
function Eg(e, t, n, r) {
  let i = new Set(n),
    a = t
      .map((e, t) => {
        let n = new Date((e.rtime_month + 86400) * 1e3),
          a = {},
          o = {},
          s = {},
          c = {},
          l = e.stats.total_playtime_percentagex100,
          u = 0,
          d = 0;
        return (
          [...e.game_summary]
            .sort(
              (e, t) =>
                (t?.total_playtime_percentagex100 ?? 0) -
                (e?.total_playtime_percentagex100 ?? 0),
            )
            .filter((e) => r.has(e.appid))
            .forEach((e, t) => {
              let { appid: n } = e,
                l = e.total_playtime_percentagex100,
                f = e.relative_playtime_percentagex100;
              t < 6 && typeof f == `number` && f > 100 && i.has(n)
                ? ((a[n] = l), (o[n] = f), (u += l), (d += f))
                : (s[n] = f);
              let p = r.get(n).total_playtime_percentagex100 ?? 1;
              c[n] = (l / p) * 1e4;
            }),
          (a[wg] = l),
          (a[Tg] = l - u),
          (o[Tg] = 1e4 - d),
          {
            date: n,
            topPlayedPercentBreakdownPerMonth: a,
            topPlayedRelativePercentBreakdownForMonth: o,
            otherPlayedPercentBreakdownForMonth: s,
            playPercentBreakdownForGame: c,
          }
        );
      })
      .sort((e, t) => e.date.getTime() - t.date.getTime()),
    o = [];
  for (let t = 0; t < 12; ++t) {
    let n = a.findIndex(
      (n) => n.date.getUTCMonth() === t && n.date.getUTCFullYear() === e,
    );
    n === -1
      ? o.push({
          date: new Date(Date.UTC(e, t, 15)),
          topPlayedPercentBreakdownPerMonth: {},
          topPlayedRelativePercentBreakdownForMonth: {},
          otherPlayedPercentBreakdownForMonth: {},
          playPercentBreakdownForGame: {},
        })
      : o.push(a[n]);
  }
  return o;
}
function Dg(e) {
  e.game_summary?.length &&
    Ii(
      e.total_stats &&
        Array.isArray(e.games) &&
        Array.isArray(e.months) &&
        typeof e.demos_played == `number` &&
        e.game_rankings &&
        typeof e.playtests_played == `number` &&
        (typeof e.substantial == `boolean` ||
          typeof e.substantial == `number`) &&
        e.by_numbers,
      `YIR playtime stats missing expected fields!`,
    );
}
function Og(e) {
  return (
    Ii(
      typeof e.account_id == `number` &&
        typeof e.year == `number` &&
        typeof e.privacy_state == `number` &&
        e.playtime_stats,
      `YIR stats missing expected fields!`,
    ),
    e.playtime_stats && Dg(e.playtime_stats),
    e
  );
}
function kg(e) {
  if (typeof e?.new_releases == `number`)
    return (
      Ii(
        typeof e.recent_releases == `number` &&
          typeof e.classic_releases == `number` &&
          typeof e.recent_cutoff_year == `number`,
        `YIR global playtime distribution missing expected fields!`,
      ),
      e
    );
}
function Ag(e) {
  if (typeof e?.games_played == `number`)
    return (
      Ii(
        typeof e.unlocked_achievements == `number` &&
          typeof e.longest_streak == `number`,
        `YIR previous year summary missing expected fields!`,
      ),
      e
    );
}
function jg(e) {
  if (typeof e?.total_sets == `number`)
    return (
      Ii(
        typeof e.total_base_game_sets == `number` &&
          typeof e.total_dlc_sets == `number` &&
          typeof e.total_games == `number`,
        `YIR achievement sets missing expected fields!`,
      ),
      { ...e, games: e.games ?? [] }
    );
}
var Mg = class {
    m_allStats;
    m_steamid;
    m_mapGameSummary = new Map();
    m_mapGameStats = new Map();
    m_globalPercentiles;
    m_globalGameplayDistribution;
    m_previousYearSummary;
    m_achievementSets;
    m_mapGameAchievementSets = new Map();
    m_rgTopGamesShown = [];
    m_rgTopGameShownAppIDs = [];
    m_rgMonthChartData = [];
    m_rgTopGameMonthsChartIdsAndRanks = [];
    m_rgAggregateTagData = [];
    m_rgDemoByPlaytime = [];
    m_rgPlaytestByPlaytime = [];
    GetRawStats() {
      return this.m_allStats;
    }
    GetDemoByPlaytime() {
      return this.m_rgDemoByPlaytime;
    }
    BHasDemoByPlaytime() {
      return this.m_rgDemoByPlaytime.length > 0;
    }
    GetPlaytestByPlaytime() {
      return this.m_rgPlaytestByPlaytime;
    }
    BHasPlaytestByPlaytime() {
      return this.m_rgPlaytestByPlaytime.length > 0;
    }
    BHasPlaytimeData() {
      return this.m_allStats.playtime_stats.game_summary.length > 0;
    }
    GetPlayTimeStats() {
      return this.m_allStats.playtime_stats;
    }
    GetSteamID() {
      return this.m_steamid;
    }
    GetYear() {
      return this.m_allStats.year;
    }
    GetGameSummaryForApp(e) {
      return this.m_mapGameSummary.get(e);
    }
    GetAccountID() {
      return new ko(this.m_steamid).GetAccountID();
    }
    GetFilteredGameSummary() {
      return this.m_allStats.playtime_stats.game_summary.filter(
        (e) => !e.demo && !e.playtest,
      );
    }
    GetGameStats(e) {
      return this.m_mapGameStats.get(e);
    }
    GetTopGamesShown() {
      return this.m_rgTopGamesShown;
    }
    GetTopGamesShownAppIDs() {
      return this.m_rgTopGameShownAppIDs;
    }
    GetChartMonthlyData() {
      return this.m_rgMonthChartData;
    }
    GetTopGameIdsAndRanks() {
      return this.m_rgTopGameMonthsChartIdsAndRanks;
    }
    GetGlobalPercentiles() {
      return this.m_globalPercentiles;
    }
    GetGlobalGameplayDistribition() {
      return this.m_globalGameplayDistribution;
    }
    GetPreviousYearSummary() {
      return this.m_previousYearSummary;
    }
    GetAchievementSets() {
      return this.m_achievementSets;
    }
    GetAchievementSetsForApp(e) {
      return this.m_mapGameAchievementSets.get(e);
    }
    GetChartMonthlyDataForApp(e) {
      return {
        gameChartData: this.m_rgMonthChartData.map((t) => ({
          date: t.date,
          percent: t.playPercentBreakdownForGame[e],
        })),
        rank: this.m_rgTopGameMonthsChartIdsAndRanks.find((t) => t.appid === e)
          ?.rank,
      };
    }
    GetUserAggregateTagData() {
      return this.m_rgAggregateTagData;
    }
    constructor(e, t, n, r, i) {
      let a = Og(e);
      if (
        ((this.m_allStats = a),
        (this.m_steamid = ko
          .InitFromAccountID(a.account_id, A.EUNIVERSE)
          .ConvertTo64BitString()),
        (this.m_globalPercentiles = t ?? void 0),
        (this.m_globalGameplayDistribution = kg(n)),
        (this.m_previousYearSummary = Ag(r)),
        (this.m_achievementSets = jg(i)),
        this.m_achievementSets?.games.forEach((e) =>
          this.m_mapGameAchievementSets.set(e.appid, e),
        ),
        this.BHasPlaytimeData() &&
          a.playtime_stats.total_stats.total_sessions > 0)
      ) {
        (a.playtime_stats.game_summary.forEach((e) => {
          (Ii(
            !this.m_mapGameSummary.has(e.appid),
            `Found at least two record of appid ${e.appid} in stats.playtime_stats.game_summary`,
          ),
            this.m_mapGameSummary.set(e.appid, e));
        }),
          a.playtime_stats.games.forEach((e) => {
            (Ii(
              !this.m_mapGameStats.has(e.appid),
              `Found at least two record of appid ${e.appid} in stats.playtime_stats.games`,
            ),
              this.m_mapGameStats.set(e.appid, e));
          }));
        let { rgResults: e } = vg(this, `overall`, 8),
          t = e.map((e) => e.appid);
        ((this.m_rgTopGameMonthsChartIdsAndRanks = t.map((e, t) => ({
          appid: e,
          rank: t,
        }))),
          (this.m_rgTopGamesShown = e.slice(0, 5)),
          (this.m_rgTopGameShownAppIDs = this.m_rgTopGamesShown.map(
            (e) => e.appid,
          )),
          (this.m_rgMonthChartData = Eg(
            this.GetYear(),
            this.GetPlayTimeStats().months,
            t,
            this.m_mapGameSummary,
          )));
      }
      if (
        a.playtime_stats.tag_stats &&
        a.playtime_stats.tag_stats.stats.length > 0
      ) {
        let e = a.playtime_stats.tag_stats.stats.map((e) => ({
          nTagId: e.tag_id,
          nWeight: parseFloat(e.tag_weight.toString()),
          nPreSelectionWeight: parseFloat(
            e.tag_weight_pre_selection
              ? e.tag_weight_pre_selection.toString()
              : `0.0`,
          ),
        }));
        this.m_rgAggregateTagData = gg(e, 6);
      }
      a &&
        ((this.m_rgDemoByPlaytime = a.playtime_stats.game_summary
          .filter((e) => !!e.demo)
          .sort(
            (e, t) =>
              t.total_playtime_percentagex100 - e.total_playtime_percentagex100,
          )),
        (this.m_rgPlaytestByPlaytime = a.playtime_stats.game_summary
          .filter((e) => !!e.playtest)
          .sort(
            (e, t) =>
              t.total_playtime_percentagex100 - e.total_playtime_percentagex100,
          )));
    }
    GetGameAgeCounts(e) {
      let t = this.m_allStats.playtime_stats?.game_summary || [];
      if (e.length == 0) return [t.length];
      let n = Date.UTC(this.GetYear(), 11, 15) / 1e3,
        r = Array(e.length + 1).fill(0);
      for (let i of t) {
        let t = i.rtime_release_date || n;
        if (t >= n) {
          r[0] += i.total_playtime_percentagex100;
          continue;
        }
        let a = (n - t) / hu.PerYear,
          o = e.findIndex((e) => a < e);
        o >= 0
          ? (r[o] += i.total_playtime_percentagex100)
          : (r[r.length - 1] += i.total_playtime_percentagex100);
      }
      return r;
    }
  },
  Ng = `0px 0px 100% 0px`,
  Pg = e(f(), 1);
function Fg(e, t) {
  let {
    stats: n,
    percentiles: r,
    distribution: i,
    previous_year_summary: a,
  } = t;
  return {
    eResult: e,
    privacy_state: n?.privacy_state,
    stats: n,
    percentiles: r,
    distribution: i,
    previous_year_summary: a,
  };
}
function Ig(e, t) {
  return [`YIR`, `Get`, e, t];
}
function Lg(e, t, n, r = {}) {
  return {
    queryKey: Ig(t, n),
    queryFn: async () => {
      let i = await xh.GetUserYearInReview(e, {
        steamid: t,
        year: n,
        fetch_previous_year_summary: !0,
        access_source: r.eAccessSource,
        force_regenerate: r.bForceRegenerate,
      });
      return Fg(i.GetEResult(), i.Body().toObject());
    },
    staleTime: 1 / 0,
  };
}
function Rg(e, t) {
  return d(Lg(Xa(), e, t));
}
function zg(e, t, n) {
  return {
    queryKey: [`YIR`, `achievementsets`, t, n],
    queryFn: async () => {
      let r = await xh.GetUserYearAchievementSets(e, { steamid: t, year: n }),
        i = r.GetEResult();
      if (i == 1) return r.Body().toObject();
      if (i == 80 || i == 15) return null;
      throw Error(`GetUserYearAchievementSets failed: ${i}`);
    },
    staleTime: 1 / 0,
  };
}
function Bg(e, t) {
  let { data: n, isLoading: r } = Rg(e, t),
    {
      eResult: i,
      stats: a,
      percentiles: o,
      distribution: s,
      previous_year_summary: c,
    } = n ?? {},
    { data: l } = d({ ...zg(Xa(), e, t), enabled: i == 1 });
  return {
    userYearInReview: R.useMemo(() => {
      if (i == 1 && a) return new Mg(a, o, s, c, l);
    }, [i, a, o, s, c, l]),
    bNoReplay: i == 42 || i == 18,
    isLoading: r,
  };
}
function Vg(e, t) {
  return Rg(e, t).data?.privacy_state;
}
function Hg(e, t) {
  let n = Xa(),
    r = p();
  return c({
    mutationFn: async (r) => {
      let i = await xh.SetUserSharingPermissions(n, {
        steamid: e,
        year: t,
        privacy_state: r,
      });
      return {
        eResult: i.GetEResult(),
        privacy_state: i.Body().privacy_state(),
      };
    },
    onSuccess: ({ eResult: n, privacy_state: i }) => {
      n == 1 &&
        i !== void 0 &&
        r.setQueryData(Ig(e, t), (e) => e && { ...e, privacy_state: i });
    },
  });
}
function Ug(e, t, n) {
  return {
    steamid: t,
    nYear: n,
    achievements: new Pg.default((r) => Kg(e, t, n, r), { cache: !1 }),
    screenshots: new Pg.default((r) => Zg(e, t, n, r), { cache: !1 }),
  };
}
var Wg = R.createContext(void 0);
function Gg() {
  let e = R.useContext(Wg);
  return (
    Ii(e, `Cannot use YIR data loaders outside of Steam Replay page!`), e
  );
}
async function Kg(e, t, n, r) {
  try {
    let i = await xh.GetUserYearAchievements(e, {
      steamid: t,
      year: n,
      appids: [...r],
      total_only: !1,
    });
    if (i.GetEResult() == 1) {
      let { game_achievements: e = [] } = i.Body().toObject(),
        t = e.reduce((e, t) => ((e[t.appid] = t), e), {});
      return r.map((e) => {
        let n = t[e];
        return {
          ...n,
          appid: e,
          achievements: (n?.achievements ?? []).map((e) => ({
            ...e,
            achievement_name_internal: (
              e.achievement_name_internal ?? ``
            ).toLowerCase(),
          })),
        };
      });
    }
    console.error(`GetUserYearAchievements failed: ` + i.GetEResult());
  } catch (e) {
    console.error(`GetUserYearAchievements failed`, e);
  }
  return r.map((e) => ({ appid: e, achievements: [] }));
}
function qg(e, t) {
  return {
    queryKey: [`YIR`, `achievements`, `apps`, e.steamid, e.nYear, t],
    queryFn: () => e.achievements.load(t),
    staleTime: 1 / 0,
  };
}
function Jg(e) {
  let t = Gg();
  l({ queries: e.GetTopGamesShownAppIDs().map((e) => qg(t, e)) });
}
function Yg(e) {
  let { data: t } = d({ ...qg(Gg(), e), enabled: !!e });
  return t;
}
function Xg(e) {
  let { data: t } = dn(e);
  return R.useMemo(() => {
    let e = new Map();
    for (let n of t?.groups ?? [])
      for (let t of n.achievements) e.set(t.api_name.toLowerCase(), t);
    return e;
  }, [t]);
}
async function Zg(e, t, n, r) {
  let i = await xh.GetUserYearScreenshots(e, {
    steamid: t,
    year: n,
    appids: [...r],
  });
  if (!i.BSuccess()) throw `Load Screenshots failed: ${i.GetErrorMessage()}`;
  let { apps: a = [] } = i.Body().toObject(),
    o = a.reduce((e, t) => ((e[t.appid] = t), e), {});
  return r.map((e) => o[e]?.screenshots);
}
function Qg(e, t) {
  return {
    queryKey: [`YIR`, `Screenshots`, e.steamid, e.nYear, t],
    queryFn: async () => (await e.screenshots.load(t)) ?? null,
    staleTime: 1 / 0,
  };
}
function $g(e) {
  let { data: t } = d({ ...Qg(Gg(), e), enabled: !!e });
  return t ?? void 0;
}
function e_(e, t, n, r) {
  return {
    queryKey: [`YIR`, `Friends`, t, n, r],
    queryFn: async () => {
      let i = await xh.GetFriendsSharedYearInReview(e, {
        steamid: t,
        year: n,
        return_private: r,
      });
      if (i.GetEResult() != 1)
        throw `error friend sharing information ` + i.GetEResult();
      let { friend_shares: a = [] } = i.Body().toObject();
      return a
        .filter((e) => !!e.steamid)
        .map(
          ({
            steamid: e,
            privacy_state: t,
            rt_privacy_updated: n,
            privacy_override: r,
          }) => ({
            steamid: e,
            privacy_state: t ?? 0,
            rt_privacy_updated: n ?? 0,
            privacy_override: !!r,
          }),
        );
    },
    staleTime: 1 / 0,
  };
}
function t_(e, t) {
  return d(e_(Xa(), e, t, j.is_support));
}
function n_(e, t) {
  return {
    queryKey: [`YIR`, `FamilyGroup`, t],
    queryFn: async () => {
      let n = await ju.GetFamilyGroupForUser(e, {
        steamid: t,
        include_family_group_response: !0,
      });
      if (n.GetEResult() != 1)
        throw `error loading family group ` + n.GetEResult();
      return n.Body().toObject();
    },
    staleTime: 1 / 0,
  };
}
function r_(e) {
  return d(n_(Xa(), e));
}
function i_(e, t, n, r) {
  return {
    queryKey: [`YIR`, `ShareImages`, t, n, r],
    queryFn: async () => {
      let i = await xh.GetUserYearInReviewShareImage(e, {
        steamid: t,
        year: n,
        language: r,
      });
      if (i.GetEResult() != 1)
        throw `Load social images failed: ${i.GetErrorMessage()}`;
      return i.Body().toObject().images ?? [];
    },
    staleTime: 1 / 0,
  };
}
function a_(e, t, n) {
  return d(i_(Xa(), e, t, n));
}
function o_(e) {
  let t = Xa();
  return d({
    queryKey: [`YIR`, `communityappname`, e, A.LANGUAGE],
    queryFn: async () => {
      let n = await tr.GetApps(t, { appids: [e], language: fo(A.LANGUAGE) });
      if (n.GetEResult() != 1)
        throw `Load app name failed: ${n.GetErrorMessage()}`;
      return (
        n
          .Body()
          .toObject()
          .apps?.find((t) => t.appid === e)?.name || null
      );
    },
    staleTime: 1 / 0,
    enabled: !!e,
  });
}
var s_ = R.createContext(void 0);
function c_() {
  let e = R.useContext(s_);
  return (Ii(e, `Cannot use YIR page data outside of Steam Replay page!`), e);
}
function l_(e) {
  return e?.success === 1 || e?.success === 15;
}
function u_(e) {
  let t = e ? { appid: e } : void 0,
    { data: n, isLoading: r } = Cc(t),
    { data: i, isLoading: a } = Go(t),
    o = !!n && !n.name,
    { data: s, isLoading: c } = o_(o ? e : void 0);
  return {
    item: R.useMemo(
      () =>
        n && o && s
          ? { info: { ...n, name: s }, assets: i ?? null }
          : l_(n)
            ? { info: n, assets: i ?? null }
            : void 0,
      [n, i, o, s],
    ),
    bLoading: r || a || c,
  };
}
function d_(e, t = !1) {
  return d({ ...f_(p(), Au(), e, t), placeholderData: m });
}
function f_(e, t, n, r = !1) {
  return {
    queryKey: [`YIR`, `storeitems`, n, r],
    queryFn: async () => {
      let i = await Promise.all(
          n.map(async (n) => {
            let [i, a] = await Promise.allSettled([
              e.fetchQuery(Ir(t, { appid: n })),
              e.fetchQuery(Ha(t, { appid: n })),
              r && e.fetchQuery(Do(t, { appid: n })),
            ]);
            return i.status === `rejected` || !l_(i.value)
              ? null
              : {
                  appid: n,
                  info: i.value,
                  assets: a.status === `fulfilled` ? a.value : null,
                };
          }),
        ),
        a = new Map();
      for (let e of i) e && a.set(e.appid, e);
      if (a.size === 0 && n.length > 0)
        throw Error(`Error loading store items!`);
      return a;
    },
    staleTime: 0,
  };
}
var W = {};
((W.arabic = () =>
  F(() => import(`./chunk~e848daa62e.js`), [], import.meta.url)),
  (W.brazilian = () =>
    F(() => import(`./chunk~c38582be51.js`), [], import.meta.url)),
  (W.bulgarian = () =>
    F(() => import(`./chunk~ccfa18fa3d.js`), [], import.meta.url)),
  (W.czech = () =>
    F(() => import(`./chunk~1f89df6a13.js`), [], import.meta.url)),
  (W.danish = () =>
    F(() => import(`./chunk~fc2bbceb5d.js`), [], import.meta.url)),
  (W.dutch = () =>
    F(() => import(`./chunk~da5799f81f.js`), [], import.meta.url)),
  (W.english = () =>
    F(() => import(`./chunk~2516855c32.js`), [], import.meta.url)),
  (W.finnish = () =>
    F(() => import(`./chunk~d587003d0a.js`), [], import.meta.url)),
  (W.french = () =>
    F(() => import(`./chunk~ed4ff863ac.js`), [], import.meta.url)),
  (W.german = () =>
    F(() => import(`./chunk~81227c1f72.js`), [], import.meta.url)),
  (W.greek = () =>
    F(() => import(`./chunk~8e60606527.js`), [], import.meta.url)),
  (W.hungarian = () =>
    F(() => import(`./chunk~75ebecc6b1.js`), [], import.meta.url)),
  (W.indonesian = () =>
    F(() => import(`./chunk~0098d8b0af.js`), [], import.meta.url)),
  (W.italian = () =>
    F(() => import(`./chunk~957a796a0a.js`), [], import.meta.url)),
  (W.japanese = () =>
    F(() => import(`./chunk~7629d9c89e.js`), [], import.meta.url)),
  (W.koreana = () =>
    F(() => import(`./chunk~b6086b9c24.js`), [], import.meta.url)),
  (W.latam = () =>
    F(() => import(`./chunk~7e7a28ac3e.js`), [], import.meta.url)),
  (W.malay = () =>
    F(() => import(`./chunk~4ee96a1953.js`), [], import.meta.url)),
  (W.norwegian = () =>
    F(() => import(`./chunk~da887fc950.js`), [], import.meta.url)),
  (W.polish = () =>
    F(() => import(`./chunk~c56820d9a8.js`), [], import.meta.url)),
  (W.portuguese = () =>
    F(() => import(`./chunk~e06c119adf.js`), [], import.meta.url)),
  (W.romanian = () =>
    F(() => import(`./chunk~369394c631.js`), [], import.meta.url)),
  (W.russian = () =>
    F(() => import(`./chunk~d7addddcd5.js`), [], import.meta.url)),
  (W.sc_schinese = () =>
    F(() => import(`./chunk~c3ba49c415.js`), [], import.meta.url)),
  (W.schinese = () =>
    F(() => import(`./chunk~8b81f35864.js`), [], import.meta.url)),
  (W.spanish = () =>
    F(() => import(`./chunk~050cba1d23.js`), [], import.meta.url)),
  (W.swedish = () =>
    F(() => import(`./chunk~052acd148b.js`), [], import.meta.url)),
  (W.tchinese = () =>
    F(() => import(`./chunk~bb59787bf8.js`), [], import.meta.url)),
  (W.thai = () =>
    F(() => import(`./chunk~e8f199b312.js`), [], import.meta.url)),
  (W.turkish = () =>
    F(() => import(`./chunk~6cc30891b5.js`), [], import.meta.url)),
  (W.ukrainian = () =>
    F(() => import(`./chunk~75429e242c.js`), [], import.meta.url)),
  (W.vietnamese = () =>
    F(() => import(`./chunk~96e64272d7.js`), [], import.meta.url)));
async function p_(e) {
  if (W[e]) return await W[e]();
}
var m_ = ml(p_),
  G = {};
((G.arabic = () =>
  F(() => import(`./chunk~2a9ee28e4f.js`), [], import.meta.url)),
  (G.brazilian = () =>
    F(() => import(`./chunk~f8d7ac36da.js`), [], import.meta.url)),
  (G.bulgarian = () =>
    F(() => import(`./chunk~aaa9c40b3c.js`), [], import.meta.url)),
  (G.czech = () =>
    F(() => import(`./chunk~a1b78a4c90.js`), [], import.meta.url)),
  (G.danish = () =>
    F(() => import(`./chunk~a91207123e.js`), [], import.meta.url)),
  (G.dutch = () =>
    F(() => import(`./chunk~435b527bf1.js`), [], import.meta.url)),
  (G.english = () =>
    F(() => import(`./chunk~d172c03b1c.js`), [], import.meta.url)),
  (G.finnish = () =>
    F(() => import(`./chunk~bfb6237bed.js`), [], import.meta.url)),
  (G.french = () =>
    F(() => import(`./chunk~2c42f52255.js`), [], import.meta.url)),
  (G.german = () =>
    F(() => import(`./chunk~ad973f8cdb.js`), [], import.meta.url)),
  (G.greek = () =>
    F(() => import(`./chunk~8d234bc224.js`), [], import.meta.url)),
  (G.hungarian = () =>
    F(() => import(`./chunk~b331777e11.js`), [], import.meta.url)),
  (G.indonesian = () =>
    F(() => import(`./chunk~618ee32f14.js`), [], import.meta.url)),
  (G.italian = () =>
    F(() => import(`./chunk~f1ffa65450.js`), [], import.meta.url)),
  (G.japanese = () =>
    F(() => import(`./chunk~76a55c4c25.js`), [], import.meta.url)),
  (G.koreana = () =>
    F(() => import(`./chunk~cdde58a513.js`), [], import.meta.url)),
  (G.latam = () =>
    F(() => import(`./chunk~8b4e3972ff.js`), [], import.meta.url)),
  (G.malay = () =>
    F(() => import(`./chunk~2595da3066.js`), [], import.meta.url)),
  (G.norwegian = () =>
    F(() => import(`./chunk~5afd320c84.js`), [], import.meta.url)),
  (G.polish = () =>
    F(() => import(`./chunk~9282844403.js`), [], import.meta.url)),
  (G.portuguese = () =>
    F(() => import(`./chunk~c163bd573d.js`), [], import.meta.url)),
  (G.romanian = () =>
    F(() => import(`./chunk~09a2963a34.js`), [], import.meta.url)),
  (G.russian = () =>
    F(() => import(`./chunk~e3d6765cd6.js`), [], import.meta.url)),
  (G.sc_schinese = () =>
    F(() => import(`./chunk~a0a45dd693.js`), [], import.meta.url)),
  (G.schinese = () =>
    F(() => import(`./chunk~3893a6c80f.js`), [], import.meta.url)),
  (G.spanish = () =>
    F(() => import(`./chunk~685c663764.js`), [], import.meta.url)),
  (G.swedish = () =>
    F(() => import(`./chunk~1ba18ad10d.js`), [], import.meta.url)),
  (G.tchinese = () =>
    F(() => import(`./chunk~6765789f0d.js`), [], import.meta.url)),
  (G.thai = () =>
    F(() => import(`./chunk~0ebe7e9b63.js`), [], import.meta.url)),
  (G.turkish = () =>
    F(() => import(`./chunk~3b6d72df14.js`), [], import.meta.url)),
  (G.ukrainian = () =>
    F(() => import(`./chunk~0c6c7fcccd.js`), [], import.meta.url)),
  (G.vietnamese = () =>
    F(() => import(`./chunk~c45856eefb.js`), [], import.meta.url)));
async function h_(e) {
  if (G[e]) return await G[e]();
}
var g_ = ml(h_),
  K = {};
((K.arabic = () =>
  F(() => import(`./chunk~2fe7aa2317.js`), [], import.meta.url)),
  (K.brazilian = () =>
    F(() => import(`./chunk~5e4fd7dc0f.js`), [], import.meta.url)),
  (K.bulgarian = () =>
    F(() => import(`./chunk~88092a0904.js`), [], import.meta.url)),
  (K.czech = () =>
    F(() => import(`./chunk~1b633fa830.js`), [], import.meta.url)),
  (K.danish = () =>
    F(() => import(`./chunk~5ef149ef0c.js`), [], import.meta.url)),
  (K.dutch = () =>
    F(() => import(`./chunk~6e9c13f2b2.js`), [], import.meta.url)),
  (K.english = () =>
    F(() => import(`./chunk~ab24f40556.js`), [], import.meta.url)),
  (K.finnish = () =>
    F(() => import(`./chunk~6152752886.js`), [], import.meta.url)),
  (K.french = () =>
    F(() => import(`./chunk~6b67b676cb.js`), [], import.meta.url)),
  (K.german = () =>
    F(() => import(`./chunk~fbf253d943.js`), [], import.meta.url)),
  (K.greek = () =>
    F(() => import(`./chunk~3428bc53a5.js`), [], import.meta.url)),
  (K.hungarian = () =>
    F(() => import(`./chunk~3cfb626910.js`), [], import.meta.url)),
  (K.indonesian = () =>
    F(() => import(`./chunk~f2ddcf973a.js`), [], import.meta.url)),
  (K.italian = () =>
    F(() => import(`./chunk~7bf1420f7c.js`), [], import.meta.url)),
  (K.japanese = () =>
    F(() => import(`./chunk~83852f9c50.js`), [], import.meta.url)),
  (K.koreana = () =>
    F(() => import(`./chunk~f6b67c2a99.js`), [], import.meta.url)),
  (K.latam = () =>
    F(() => import(`./chunk~0e50e7bbbb.js`), [], import.meta.url)),
  (K.malay = () =>
    F(() => import(`./chunk~c4ff866828.js`), [], import.meta.url)),
  (K.norwegian = () =>
    F(() => import(`./chunk~8b1d1eb8bd.js`), [], import.meta.url)),
  (K.polish = () =>
    F(() => import(`./chunk~62e22aebed.js`), [], import.meta.url)),
  (K.portuguese = () =>
    F(() => import(`./chunk~5bd109855c.js`), [], import.meta.url)),
  (K.romanian = () =>
    F(() => import(`./chunk~25da5b8e6d.js`), [], import.meta.url)),
  (K.russian = () =>
    F(() => import(`./chunk~0d8846738b.js`), [], import.meta.url)),
  (K.sc_schinese = () =>
    F(() => import(`./chunk~c68b2602f6.js`), [], import.meta.url)),
  (K.schinese = () =>
    F(() => import(`./chunk~724571da0c.js`), [], import.meta.url)),
  (K.spanish = () =>
    F(() => import(`./chunk~293f64f382.js`), [], import.meta.url)),
  (K.swedish = () =>
    F(() => import(`./chunk~19cb7f6cba.js`), [], import.meta.url)),
  (K.tchinese = () =>
    F(() => import(`./chunk~42b1a18a7a.js`), [], import.meta.url)),
  (K.thai = () =>
    F(() => import(`./chunk~75c28cc2a3.js`), [], import.meta.url)),
  (K.turkish = () =>
    F(() => import(`./chunk~d8552b3afe.js`), [], import.meta.url)),
  (K.ukrainian = () =>
    F(() => import(`./chunk~e6018f1bdb.js`), [], import.meta.url)),
  (K.vietnamese = () =>
    F(() => import(`./chunk~5e649757bf.js`), [], import.meta.url)));
async function __(e) {
  if (K[e]) return await K[e]();
}
var v_ = ml(__),
  q = {};
((q.arabic = () =>
  F(() => import(`./chunk~2ccce839d9.js`), [], import.meta.url)),
  (q.brazilian = () =>
    F(() => import(`./chunk~a4b02e3aec.js`), [], import.meta.url)),
  (q.bulgarian = () =>
    F(() => import(`./chunk~323e3dd751.js`), [], import.meta.url)),
  (q.czech = () =>
    F(() => import(`./chunk~ab1c53a7a8.js`), [], import.meta.url)),
  (q.danish = () =>
    F(() => import(`./chunk~d7df11c444.js`), [], import.meta.url)),
  (q.dutch = () =>
    F(() => import(`./chunk~499b67db82.js`), [], import.meta.url)),
  (q.english = () =>
    F(() => import(`./chunk~f9dcc7ae33.js`), [], import.meta.url)),
  (q.finnish = () =>
    F(() => import(`./chunk~8e3265a9b2.js`), [], import.meta.url)),
  (q.french = () =>
    F(() => import(`./chunk~65bde88826.js`), [], import.meta.url)),
  (q.german = () =>
    F(() => import(`./chunk~7558ac0638.js`), [], import.meta.url)),
  (q.greek = () =>
    F(() => import(`./chunk~80d5e98417.js`), [], import.meta.url)),
  (q.hungarian = () =>
    F(() => import(`./chunk~7cfa6da95d.js`), [], import.meta.url)),
  (q.indonesian = () =>
    F(() => import(`./chunk~f523ee529d.js`), [], import.meta.url)),
  (q.italian = () =>
    F(() => import(`./chunk~a9dcad5016.js`), [], import.meta.url)),
  (q.japanese = () =>
    F(() => import(`./chunk~8f28cd54ad.js`), [], import.meta.url)),
  (q.koreana = () =>
    F(() => import(`./chunk~4db0d8d0b7.js`), [], import.meta.url)),
  (q.latam = () =>
    F(() => import(`./chunk~ba0a093efb.js`), [], import.meta.url)),
  (q.malay = () =>
    F(() => import(`./chunk~8ee08d7313.js`), [], import.meta.url)),
  (q.norwegian = () =>
    F(() => import(`./chunk~ed2c9b4b07.js`), [], import.meta.url)),
  (q.polish = () =>
    F(() => import(`./chunk~be96f85c04.js`), [], import.meta.url)),
  (q.portuguese = () =>
    F(() => import(`./chunk~9623731241.js`), [], import.meta.url)),
  (q.romanian = () =>
    F(() => import(`./chunk~aea2485f2f.js`), [], import.meta.url)),
  (q.russian = () =>
    F(() => import(`./chunk~229cf520cb.js`), [], import.meta.url)),
  (q.sc_schinese = () =>
    F(() => import(`./chunk~f3360eb1b0.js`), [], import.meta.url)),
  (q.schinese = () =>
    F(() => import(`./chunk~95fc239b12.js`), [], import.meta.url)),
  (q.spanish = () =>
    F(() => import(`./chunk~33841c653b.js`), [], import.meta.url)),
  (q.swedish = () =>
    F(() => import(`./chunk~89ccff5b84.js`), [], import.meta.url)),
  (q.tchinese = () =>
    F(() => import(`./chunk~6ff3439c0c.js`), [], import.meta.url)),
  (q.thai = () =>
    F(() => import(`./chunk~116fb5962a.js`), [], import.meta.url)),
  (q.turkish = () =>
    F(() => import(`./chunk~30207c52bc.js`), [], import.meta.url)),
  (q.ukrainian = () =>
    F(() => import(`./chunk~7ab9abd8ae.js`), [], import.meta.url)),
  (q.vietnamese = () =>
    F(() => import(`./chunk~58fcf52d61.js`), [], import.meta.url)));
async function y_(e) {
  if (q[e]) return await q[e]();
}
var b_ = ml(y_),
  J = {};
((J.arabic = () =>
  F(() => import(`./chunk~d804f6dcda.js`), [], import.meta.url)),
  (J.brazilian = () =>
    F(() => import(`./chunk~4191d5af62.js`), [], import.meta.url)),
  (J.bulgarian = () =>
    F(() => import(`./chunk~2f04021a68.js`), [], import.meta.url)),
  (J.czech = () =>
    F(() => import(`./chunk~f5f12ca446.js`), [], import.meta.url)),
  (J.danish = () =>
    F(() => import(`./chunk~fb54908928.js`), [], import.meta.url)),
  (J.dutch = () =>
    F(() => import(`./chunk~9bb7ccbc76.js`), [], import.meta.url)),
  (J.english = () =>
    F(() => import(`./chunk~b9d62fbd7e.js`), [], import.meta.url)),
  (J.finnish = () =>
    F(() => import(`./chunk~3fbbf629ec.js`), [], import.meta.url)),
  (J.french = () =>
    F(() => import(`./chunk~b43160e2ca.js`), [], import.meta.url)),
  (J.german = () =>
    F(() => import(`./chunk~dbedd3f76b.js`), [], import.meta.url)),
  (J.greek = () =>
    F(() => import(`./chunk~7605dc34ec.js`), [], import.meta.url)),
  (J.hungarian = () =>
    F(() => import(`./chunk~c3780ed3cf.js`), [], import.meta.url)),
  (J.indonesian = () =>
    F(() => import(`./chunk~d3ef075754.js`), [], import.meta.url)),
  (J.italian = () =>
    F(() => import(`./chunk~171f769ac5.js`), [], import.meta.url)),
  (J.japanese = () =>
    F(() => import(`./chunk~75fb08c344.js`), [], import.meta.url)),
  (J.koreana = () =>
    F(() => import(`./chunk~e3bd2e0604.js`), [], import.meta.url)),
  (J.latam = () =>
    F(() => import(`./chunk~8a2a6de143.js`), [], import.meta.url)),
  (J.malay = () =>
    F(() => import(`./chunk~a2b83447c5.js`), [], import.meta.url)),
  (J.norwegian = () =>
    F(() => import(`./chunk~cb0302e1b8.js`), [], import.meta.url)),
  (J.polish = () =>
    F(() => import(`./chunk~26cf88962b.js`), [], import.meta.url)),
  (J.portuguese = () =>
    F(() => import(`./chunk~e3d5737899.js`), [], import.meta.url)),
  (J.romanian = () =>
    F(() => import(`./chunk~c5f1215a51.js`), [], import.meta.url)),
  (J.russian = () =>
    F(() => import(`./chunk~6851e38546.js`), [], import.meta.url)),
  (J.sc_schinese = () =>
    F(() => import(`./chunk~e4392f2d2a.js`), [], import.meta.url)),
  (J.schinese = () =>
    F(() => import(`./chunk~ac186eda3b.js`), [], import.meta.url)),
  (J.spanish = () =>
    F(() => import(`./chunk~882a4a42f7.js`), [], import.meta.url)),
  (J.swedish = () =>
    F(() => import(`./chunk~4e3aa8bd5d.js`), [], import.meta.url)),
  (J.tchinese = () =>
    F(() => import(`./chunk~985042a538.js`), [], import.meta.url)),
  (J.thai = () =>
    F(() => import(`./chunk~ee990a53ec.js`), [], import.meta.url)),
  (J.turkish = () =>
    F(() => import(`./chunk~1d68991529.js`), [], import.meta.url)),
  (J.ukrainian = () =>
    F(() => import(`./chunk~d26c6d9aed.js`), [], import.meta.url)),
  (J.vietnamese = () =>
    F(() => import(`./chunk~7f437f8f3d.js`), [], import.meta.url)));
async function x_(e) {
  if (J[e]) return await J[e]();
}
var S_ = ml(x_),
  C_ = new Map([
    [2022, m_],
    [2023, g_],
    [2024, v_],
    [2025, b_],
    [2026, S_],
  ]);
function w_(e) {
  return C_.get(e);
}
function T_() {
  let e = dr(L),
    t = dr(m_),
    n = dr(g_),
    r = dr(v_),
    i = dr(b_),
    a = dr(S_);
  return e && t && n && r && i && a;
}
var E_ = new URL(
    `../../../images/applications/store/defaultappimage.png?v=valveisgoodatcaching`,
    import.meta.url,
  ).href,
  D_ = t({
    AddToWishlist: () => sv,
    AnimateCap: () => Kv,
    Appear: () => Cv,
    AuroraBlob: () => Rv,
    AuroraDrift0: () => zv,
    AuroraDrift1: () => Bv,
    AuroraDrift2: () => Vv,
    BackgroundImage: () => nv,
    BackgroundImageFull: () => ev,
    BadgeBarFiller: () => ay,
    BadgeBoxIntro: () => iy,
    BigNum: () => uv,
    CapRow: () => Wv,
    CapsuleCtn: () => xv,
    ChartStuff: () => dv,
    ChartWidthHelper: () => hv,
    ContentWrapper: () => $v,
    DemoPlayDetails: () => Ev,
    ElementFadeIn: () => tv,
    EvenGradient: () => Q_,
    FirstPlayCtn: () => wv,
    FlipX: () => Pv,
    FullWidth: () => M_,
    GameChart: () => pv,
    GameChartCtn: () => fv,
    GameChartFirstPlayed: () => mv,
    GameContentCtn: () => gv,
    GameCtn: () => _v,
    GameDetailsPopup: () => Zv,
    GameItemDetails: () => vv,
    GameLink: () => ov,
    GameLinks: () => av,
    GamePlayDetails: () => yv,
    GameTitle: () => Xv,
    GameWrapper: () => ey,
    GamepadUI: () => ty,
    GraphTitle: () => Iv,
    HoursPlayed: () => A_,
    InfoContainer: () => iv,
    InfoContentSpacing: () => rv,
    IntroLine: () => Y_,
    LoadingCtn: () => G_,
    LongestStreak: () => Gv,
    LongestStreakGamesWrapper: () => Uv,
    MoreButtonContainer: () => ny,
    NumSubtitle: () => J_,
    OddGradient: () => K_,
    PieCtn: () => jv,
    PieCursorTooltip: () => Nv,
    PieTooltipCtn: () => Mv,
    PlatformAurora: () => Lv,
    PlatformChartsCtn: () => Ov,
    PlatformChartsRow: () => Av,
    PlatformDetailsSetup: () => Hv,
    PlatformSpacing: () => kv,
    PlaytestPlayDetails: () => Dv,
    Reverse: () => H_,
    SelectedInfoCtn: () => $_,
    ShowMoreBtn: () => ry,
    SpecialFlags: () => Tv,
    StandardInfoCtn: () => q_,
    StatContainer: () => lv,
    StatsGroup: () => Z_,
    SteamDeckGameCapRow: () => bv,
    SteamMachineGameCapRow: () => Sv,
    StreakCtn: () => qv,
    TimePlayed: () => Jv,
    Title: () => X_,
    TitleLongName: () => cv,
    TopGameBlockContainer: () => W_,
    TopGameTitle: () => I_,
    TopGameTitleCtn: () => P_,
    TopGamesArt: () => L_,
    TopGamesArtGlow: () => R_,
    TopGamesArtRow: () => B_,
    TopGamesArtRows: () => z_,
    TopGamesArtSlide: () => V_,
    TopGamesArtTile: () => U_,
    TopGamesContainer: () => N_,
    TotalHoursContainer: () => k_,
    TotalHoursSubtitle: () => j_,
    Touch: () => Fv,
    UnavailableGame: () => Yv,
    Visible: () => Qv,
    WithArt: () => F_,
    default: () => oy,
    strGameDetailsTransitionTimeMS: () => O_,
  }),
  O_ = `300ms`,
  k_ = `wIYiBzezGYc-`,
  A_ = `VnoH-uQh03Y-`,
  j_ = `-NNdNMK5dTk-`,
  M_ = `nFWRruBwpxI-`,
  N_ = `JM6qKRW4grY-`,
  P_ = `_4RT2F1qWDf0-`,
  F_ = `UUeXtD-PSYU-`,
  I_ = `mNRC0alPlMM-`,
  L_ = `qdTUIIjBKoE-`,
  R_ = `BV8ZmVxBQPQ-`,
  z_ = `_1HN1mGCc7Dw-`,
  B_ = `qdyw3k57I7A-`,
  V_ = `Z4xKKi2LoNI-`,
  H_ = `_71j-P4t16FA-`,
  U_ = `sokzK8lieR8-`,
  W_ = `ZUs2MlmX1nw-`,
  G_ = `xsI-Ph4IYTU-`,
  K_ = `EunXAzl3zkY-`,
  q_ = `orlaFahxAKc-`,
  J_ = `ao7jCFf5gSI-`,
  Y_ = `GfwKvHYeK18-`,
  X_ = `Y3O3VXtp-D8-`,
  Z_ = `XGhwjejL9wI-`,
  Q_ = `_9nzY-F9xpiE-`,
  $_ = `_3-uTrEiiMzE-`,
  ev = `Qh0Qui4WgT0-`,
  tv = `itZDEq-F1CU-`,
  nv = `QSp4obZnVo0-`,
  rv = `_3o5wxwNyWus-`,
  iv = `idhrMs53sfk-`,
  av = `ulgSRWu9qlw-`,
  ov = `_3zY6l-RwMbM-`,
  sv = `mlF-EqS-dRc-`,
  cv = `FKqdvD3uF8E-`,
  lv = `XEHQVJnV1Do-`,
  uv = `Jsbe84OZILs-`,
  dv = `QJCEe-O2tKI-`,
  fv = `v6AigbmQ0CY-`,
  pv = `xPrgBVyuYEE-`,
  mv = `_1X4tYa2ADHY-`,
  hv = `AJaOL928lBE-`,
  gv = `YDlYx-AV0BQ-`,
  _v = `WWkwetmW1kk-`,
  vv = `w-Y5hex-hO4-`,
  yv = `v6qwr186rUA-`,
  bv = `AdwjekHqa-w-`,
  xv = `I9igJfhUSos-`,
  Sv = `iiRocSmBlQM-`,
  Cv = `_4mSZbBPxm6s-`,
  wv = `SjRQa1Q12OA-`,
  Tv = `onO-DMSltE0-`,
  Ev = `qEnvz1uXbQU-`,
  Dv = `pvLpzVIEyJQ-`,
  Ov = `FrX7CkXY94E-`,
  kv = `MAfKrCX7pZU-`,
  Av = `_8yz-q4EfKbc-`,
  jv = `finR-g0jShM-`,
  Mv = `FxJ1PC05C2Q-`,
  Nv = `F0A-MKaEBpQ-`,
  Pv = `jJlWbDTErdA-`,
  Fv = `mWOJ906XyS0-`,
  Iv = `zt5AycfIbtY-`,
  Lv = `_7fcS6bv5CJE-`,
  Rv = `KjZpnI6zUqs-`,
  zv = `JzRtMkeIaVs-`,
  Bv = `FspsuP7sOrY-`,
  Vv = `-tjRXhp4pmQ-`,
  Hv = `_2fuIOljIHpg-`,
  Uv = `hvOxlXCSt2s-`,
  Wv = `X6gvHabLLJk-`,
  Gv = `mcYlyLIeBhs-`,
  Kv = `c42w8bI3Dx0-`,
  qv = `yVvCXO9ZLwg-`,
  Jv = `x6rpHBjxzTg-`,
  Yv = `_--0ITpMloRU-`,
  Xv = `h9g2oo0APag-`,
  Zv = `_9tm73MPUptI-`,
  Qv = `eAjysxH-TgY-`,
  $v = `eFHWwCj3bVQ-`,
  ey = `_2y76lTJ5USE-`,
  ty = `maE92CVTDsk-`,
  ny = `z4JPVbkRELk-`,
  ry = `dUBouRPf5BM-`,
  iy = `i798-6QCweY-`,
  ay = `_6FvqHneqGds-`,
  oy = {
    strGameDetailsTransitionTimeMS: O_,
    TotalHoursContainer: k_,
    HoursPlayed: A_,
    TotalHoursSubtitle: j_,
    FullWidth: M_,
    TopGamesContainer: N_,
    TopGameTitleCtn: P_,
    WithArt: F_,
    TopGameTitle: I_,
    TopGamesArt: L_,
    TopGamesArtGlow: R_,
    TopGamesArtRows: z_,
    TopGamesArtRow: B_,
    TopGamesArtSlide: V_,
    Reverse: H_,
    TopGamesArtTile: U_,
    TopGameBlockContainer: W_,
    LoadingCtn: G_,
    OddGradient: K_,
    StandardInfoCtn: q_,
    NumSubtitle: J_,
    IntroLine: Y_,
    Title: X_,
    StatsGroup: Z_,
    EvenGradient: Q_,
    SelectedInfoCtn: $_,
    BackgroundImageFull: ev,
    ElementFadeIn: tv,
    BackgroundImage: nv,
    InfoContentSpacing: rv,
    InfoContainer: iv,
    GameLinks: av,
    GameLink: ov,
    AddToWishlist: sv,
    TitleLongName: cv,
    StatContainer: lv,
    BigNum: uv,
    ChartStuff: dv,
    GameChartCtn: fv,
    GameChart: pv,
    GameChartFirstPlayed: mv,
    ChartWidthHelper: hv,
    GameContentCtn: gv,
    GameCtn: _v,
    GameItemDetails: vv,
    GamePlayDetails: yv,
    SteamDeckGameCapRow: bv,
    CapsuleCtn: xv,
    SteamMachineGameCapRow: Sv,
    Appear: Cv,
    FirstPlayCtn: wv,
    SpecialFlags: Tv,
    DemoPlayDetails: Ev,
    PlaytestPlayDetails: Dv,
    PlatformChartsCtn: Ov,
    PlatformSpacing: kv,
    PlatformChartsRow: Av,
    PieCtn: jv,
    PieTooltipCtn: Mv,
    PieCursorTooltip: Nv,
    FlipX: Pv,
    Touch: Fv,
    GraphTitle: Iv,
    PlatformAurora: Lv,
    AuroraBlob: Rv,
    AuroraDrift0: zv,
    AuroraDrift1: Bv,
    AuroraDrift2: Vv,
    PlatformDetailsSetup: Hv,
    LongestStreakGamesWrapper: Uv,
    CapRow: Wv,
    LongestStreak: Gv,
    AnimateCap: Kv,
    StreakCtn: qv,
    TimePlayed: Jv,
    UnavailableGame: Yv,
    GameTitle: Xv,
    GameDetailsPopup: Zv,
    Visible: Qv,
    ContentWrapper: $v,
    GameWrapper: ey,
    GamepadUI: ty,
    MoreButtonContainer: ny,
    ShowMoreBtn: ry,
    BadgeBoxIntro: iy,
    BadgeBarFiller: ay,
  },
  sy = R.createContext({
    bIsUser: !1,
    persona_name: ``,
    avatar_url: ``,
    themeStyle: {},
  });
function cy() {
  return !Ml(`(prefers-reduced-motion: reduce)`);
}
function ly() {
  return (0, R.useContext)(sy).bIsUser;
}
function Y() {
  return (0, R.useContext)(sy).themeStyle;
}
function uy(e) {
  let t = j.logged_in,
    n = e?.content_descriptorids ?? [],
    r = ly(),
    i = p(),
    { data: a } = sc(),
    o = a ?? Ri(i),
    s =
      !!e &&
      (n.some((e) => o.setExcludedContentDescriptors.has(e)) ||
        (!!e.appid && o.mapIgnoredApps.has(e.appid)));
  return t ? !r && s : n.length > 0;
}
function dy() {
  return (0, R.useContext)(sy).persona_name;
}
function X() {
  let { persona_name: e, bIsUser: t } = (0, R.useContext)(sy);
  return R.useCallback((n, ...r) => Lu(L, n, t, e, ...r) ?? n, [t, e]);
}
function fy() {
  let { persona_name: e, bIsUser: t } = (0, R.useContext)(sy);
  return R.useCallback(
    (n, r, ...i) => {
      let a = w_(n);
      return a && Lu(a, r, t, e, ...i);
    },
    [t, e],
  );
}
function py(e) {
  return e < 100
    ? L.Localize(`#YIR_Percent_Low`, `1`)
    : L.Localize(`#YIR_Percent`, Math.round(e / 100).toFixed(0));
}
function my() {
  return !0;
}
function hy() {
  let e = my(),
    t = ha();
  return R.useCallback(
    (n) =>
      Rl(n, { weekday: `short`, year: e ? void 0 : `numeric`, timeZone: t }),
    [e, t],
  );
}
var gy = { index: void 0, appids: [] },
  _y = R.createContext(gy),
  vy = R.createContext(() => {});
function yy(e) {
  let [t, n] = R.useState(gy);
  return (0, B.jsx)(vy.Provider, {
    value: n,
    children: (0, B.jsx)(_y.Provider, { value: t, children: e.children }),
  });
}
function by(e) {
  return typeof e.index == `number` && e.appids.length > e.index
    ? e.appids[e.index]
    : null;
}
function xy() {
  let e = R.useContext(_y);
  return { unAppID: by(e), length: e.appids.length, index: e.index };
}
function Sy() {
  let e = R.useContext(vy);
  return R.useCallback((t, n) => e({ index: t, appids: n }), [e]);
}
function Cy(e, t) {
  let n = Sy();
  return R.useCallback(() => n(e, t), [n, e, t]);
}
function wy(e) {
  let t = R.useContext(vy);
  return R.useCallback(() => {
    t((t) => (e >= 0 && e < t.appids.length ? { ...t, index: e } : t));
  }, [t, e]);
}
function Ty() {
  let e = R.useContext(vy);
  return R.useCallback(
    (t) => {
      e((e) => (by(e) == t ? gy : e));
    },
    [e],
  );
}
var Ey = t({
    AchievementSetsCtn: () => Lb,
    Achievements: () => _b,
    AllFirstPlayedCtn: () => Vb,
    AllPlayedContentCtn: () => Bb,
    AllPlayedCtn: () => zb,
    Answer: () => ex,
    Appear: () => By,
    ArrowDownCtn: () => Mb,
    ArrowUpCtn: () => jb,
    AvatarName: () => Fy,
    BackgroundImage: () => Qy,
    BackgroundImageCover: () => gb,
    BadgeBarFiller: () => ix,
    BadgeBoxIntro: () => rx,
    Big: () => bb,
    BigNum: () => tb,
    BottomCtn: () => tx,
    CompareArrow: () => kb,
    CompareCtn: () => Ob,
    CompareText: () => Ab,
    ConclusionCtn: () => Yb,
    ContentCtn: () => sb,
    ControllerPortion: () => ub,
    DevToggle: () => Hb,
    DeviceBlock: () => rb,
    DeviceSummary: () => Nb,
    ElementFadeIn: () => nx,
    ErrorMsg: () => qb,
    FAQSection: () => Zb,
    Game0: () => Jy,
    Game1: () => Yy,
    Game2: () => Xy,
    GenericBackground: () => Gb,
    GraphRelatedCtn: () => Fb,
    GridItem: () => qy,
    HardwareBlock: () => nb,
    HardwareStats: () => Pb,
    HardwareSummary: () => ob,
    HeaderCtn: () => Ny,
    HeaderShareCtn: () => Jb,
    InlineUserName: () => Ry,
    KeyboardPortion: () => cb,
    Large: () => fb,
    LogInCtn: () => Wb,
    LoginButtonCtn: () => Kb,
    LongestStreakStat: () => Cb,
    MissingUserCtn: () => Ub,
    OverviewBlock: () => Zy,
    Question: () => $b,
    QuestionCtn: () => Qb,
    Questions: () => Xb,
    RewindHeader: () => Py,
    SectionSubTitle: () => Vy,
    SectionTitle: () => zy,
    SixNumbers: () => Eb,
    Small: () => db,
    SmallLightText: () => Db,
    SmallText: () => wb,
    Stat: () => lb,
    StatBox: () => xb,
    StreakBlock: () => $y,
    SubSummaryCtn: () => Sb,
    Subtitle: () => pb,
    SubtleBorder: () => ab,
    SummaryArea: () => Hy,
    SummaryBlockExtrasCtn: () => hb,
    SummaryBlockGameName: () => mb,
    SummaryBlockHugeNumCtn: () => eb,
    SummaryBlockTitle: () => vb,
    SummaryCtn: () => ib,
    SummaryCtnShadow: () => Wy,
    SummaryGridCtn: () => Uy,
    SummaryGridSparse: () => Ky,
    SummaryGridStandard: () => Gy,
    Tab: () => My,
    TabBar: () => jy,
    TabCtn: () => Ay,
    ThreeNumbers: () => Tb,
    TimeRelatedCtn: () => Ib,
    TopAreaSizer: () => Oy,
    TopHonorsContent: () => ky,
    TopHonorsSection: () => Rb,
    UserAvatar: () => Iy,
    UserName: () => Ly,
    YearInReviewContainer: () => Dy,
    YearInReviewContent: () => Z,
    YearSubtitle: () => yb,
    default: () => ax,
  }),
  Dy = `KoPRGmgJJqo-`,
  Z = `hJYEynQkmdU-`,
  Oy = `wbSwZ4ddIBM-`,
  ky = `_06vjX6-LZ3o-`,
  Ay = `rb53CfOiFDE-`,
  jy = `vK7--H0SAkw-`,
  My = `gMb-gEMJz-o-`,
  Ny = `ubb8Zl0avoo-`,
  Py = `f5HUQVPUdec-`,
  Fy = `skidEiMf2PY-`,
  Iy = `_6BJlyLcB6b0-`,
  Ly = `EzNrIbLqFyI-`,
  Ry = `D317B3qRUg4-`,
  zy = `jKX9urC1MxY-`,
  By = `_4nPP92NisYg-`,
  Vy = `bXtzee8AefM-`,
  Hy = `zn9KZEp--BA-`,
  Uy = `xJQGByL-21g-`,
  Wy = `Ir5Sa8Wyk54-`,
  Gy = `Du1AFzeoCqQ-`,
  Ky = `DtJ29CA3-5w-`,
  qy = `gIuYhaWQ4fc-`,
  Jy = `fKe87BWrvfQ-`,
  Yy = `_-5OsCs7YPk8-`,
  Xy = `Zg95Ba7p3Qw-`,
  Zy = `_8Y3H4R2pQus-`,
  Qy = `GAtCzNnRjO8-`,
  $y = `dEuc93cpmYk-`,
  eb = `nZ9-nfKNk0k-`,
  tb = `ERwgqbs67Y0-`,
  nb = `e6T89MsSCU4-`,
  rb = `PSZWXs0q2BA-`,
  ib = `ojW6P77M2CU-`,
  ab = `gq51gWeAGwg-`,
  ob = `y29Eo6crp1Y-`,
  sb = `lVezcGtu14c-`,
  cb = `XrqoWcWOWto-`,
  lb = `nuUlfFr-4go-`,
  ub = `BJLPLEcobNA-`,
  db = `pM0nmAh-JmE-`,
  fb = `czEXrqIBjoY-`,
  pb = `V22nqpPVUDE-`,
  mb = `r7SaWklbiLk-`,
  hb = `WQbJEJwrh6A-`,
  gb = `yhKq8JqyhHU-`,
  _b = `NFRRVbS6gNQ-`,
  vb = `quOp3zDhs0Q-`,
  yb = `WtmqBEWwXUU-`,
  bb = `OiCGsb3ZVjo-`,
  xb = `-DExq33nuLc-`,
  Sb = `iO7bySBmLDQ-`,
  Cb = `rakWUwgngNs-`,
  wb = `Ro3m9drEqnI-`,
  Tb = `L57SkFUBplo-`,
  Eb = `YLnkFjFOQOs-`,
  Db = `_0XQzOjcNRaw-`,
  Ob = `kCKbop9CpRg-`,
  kb = `_9tAN2yCIirs-`,
  Ab = `kK5H6hWa6D4-`,
  jb = `BEY87Y5nD4o-`,
  Mb = `HaiVKIU8Khw-`,
  Nb = `qg0kxFOh1tk-`,
  Pb = `qK-bv0Ju3ZE-`,
  Fb = `Tyh9FPCHRrc-`,
  Ib = `xan-F7AKHTg-`,
  Lb = `EsP2uoTBMDw-`,
  Rb = `msW7t3zPawc-`,
  zb = `zWuJ9eO1deE-`,
  Bb = `HguwBviDKIo-`,
  Vb = `_2m4YMjqffsc-`,
  Hb = `GDQOIFoBCP4-`,
  Ub = `GM1A55ZEulI-`,
  Wb = `jvwbuCbEfxI-`,
  Gb = `tGzVeFXNEfc-`,
  Kb = `CTJEahoyd2c-`,
  qb = `gHS2We-nxiI-`,
  Jb = `-vTPvlHUL7g-`,
  Yb = `ofmH8EfaBy4-`,
  Xb = `fGLzTigSNnY-`,
  Zb = `_6ALXCVcszOs-`,
  Qb = `X-87SlZ9MKU-`,
  $b = `_38wDSMap-gY-`,
  ex = `bXJ94GBFl3U-`,
  tx = `DALsnbbp3sE-`,
  nx = `VgC9GOlWj28-`,
  rx = `XJWfnQSYNt8-`,
  ix = `FlPXt8CIBlI-`,
  ax = {
    YearInReviewContainer: Dy,
    YearInReviewContent: Z,
    TopAreaSizer: Oy,
    TopHonorsContent: ky,
    TabCtn: Ay,
    TabBar: jy,
    Tab: My,
    HeaderCtn: Ny,
    RewindHeader: Py,
    AvatarName: Fy,
    UserAvatar: Iy,
    UserName: Ly,
    InlineUserName: Ry,
    SectionTitle: zy,
    Appear: By,
    SectionSubTitle: Vy,
    SummaryArea: Hy,
    SummaryGridCtn: Uy,
    SummaryCtnShadow: Wy,
    SummaryGridStandard: Gy,
    SummaryGridSparse: Ky,
    GridItem: qy,
    Game0: Jy,
    Game1: Yy,
    Game2: Xy,
    OverviewBlock: Zy,
    BackgroundImage: Qy,
    StreakBlock: $y,
    SummaryBlockHugeNumCtn: eb,
    BigNum: tb,
    HardwareBlock: nb,
    DeviceBlock: rb,
    SummaryCtn: ib,
    SubtleBorder: ab,
    HardwareSummary: ob,
    ContentCtn: sb,
    KeyboardPortion: cb,
    Stat: lb,
    ControllerPortion: ub,
    Small: db,
    Large: fb,
    Subtitle: pb,
    SummaryBlockGameName: mb,
    SummaryBlockExtrasCtn: hb,
    BackgroundImageCover: gb,
    Achievements: _b,
    SummaryBlockTitle: vb,
    YearSubtitle: yb,
    Big: bb,
    StatBox: xb,
    SubSummaryCtn: Sb,
    LongestStreakStat: Cb,
    SmallText: wb,
    ThreeNumbers: Tb,
    SixNumbers: Eb,
    SmallLightText: Db,
    CompareCtn: Ob,
    CompareArrow: kb,
    CompareText: Ab,
    ArrowUpCtn: jb,
    ArrowDownCtn: Mb,
    DeviceSummary: Nb,
    HardwareStats: Pb,
    GraphRelatedCtn: Fb,
    TimeRelatedCtn: Ib,
    AchievementSetsCtn: Lb,
    TopHonorsSection: Rb,
    AllPlayedCtn: zb,
    AllPlayedContentCtn: Bb,
    AllFirstPlayedCtn: Vb,
    DevToggle: Hb,
    MissingUserCtn: Ub,
    LogInCtn: Wb,
    GenericBackground: Gb,
    LoginButtonCtn: Kb,
    ErrorMsg: qb,
    HeaderShareCtn: Jb,
    ConclusionCtn: Yb,
    Questions: Xb,
    FAQSection: Zb,
    QuestionCtn: Qb,
    Question: $b,
    Answer: ex,
    BottomCtn: tx,
    ElementFadeIn: nx,
    BadgeBoxIntro: rx,
    BadgeBarFiller: ix,
  },
  ox = `C5cdndOEHt4-`,
  sx = `-q0-kXkWN9U-`,
  cx = `TB8Ftf6yNUE-`,
  lx = `EOEvelxRXZw-`,
  ux = `vCsbBq7knm8-`,
  dx = `_4hgWT24Sdeo-`,
  fx = `_7yIZmyI8qQk-`,
  px = `omJUDnVgRY4-`,
  mx = `bAEra0XJfE4-`,
  hx = `XkJDYZQGVW8-`,
  gx = `wqTsvDkdQRg-`,
  _x = `HJLVd81kwnI-`,
  vx = `TwAc8u5RE4g-`,
  yx = `_2dQ-fNFsnAo-`,
  bx = `nDPpMWikWgc-`,
  xx = `_6qFV0psARg8-`,
  Sx = `Di5p4F2SHus-`,
  Cx = `p34Ga9p9kxA-`,
  wx = `_6dXzDQP9ksI-`,
  Tx = `_8-zKy--vwkI-`,
  Ex = `iKMpkIE2CyM-`,
  Dx = `S9H5nON1Nw0-`,
  Ox = `-c1ti2-skhU-`,
  kx = `uvBrTjofppg-`,
  Q = {
    Section: ox,
    Windows: sx,
    Linux: cx,
    Controller: lx,
    Mac: ux,
    Deck: dx,
    CapRow: fx,
    PlatformContentsCtn: px,
    SteamMachine: mx,
    SteamMachineBacklight: hx,
    VR: gx,
    SectionTitle: _x,
    BackgroundImage: vx,
    Playtest: yx,
    BG_Playtest: bx,
    Demo: xx,
    BG_Demo: Sx,
    GameImage: Cx,
    SectionSubTitle: wx,
    ElementFadeIn: Tx,
    StatsRow: Ex,
    StatBlock: Dx,
    BigNum: Ox,
    StatDescription: kx,
    DemoSash: `WwCfmup4R-o-`,
    BadgeBoxIntro: `XGtVJBBHDi4-`,
    BadgeBarFiller: `_-0RNm-50A-I-`,
    Appear: `_52VPPk07IBk-`,
  };
function $(e) {
  let {
      className: t,
      children: n,
      strClassOnFirstVisible: r,
      bPauseAnimationsOffscreen: i,
    } = e,
    [a, o] = (0, R.useState)(!1),
    [s, c] = (0, R.useState)(!1),
    l = (e) => {
      (c(e), e && o(!0));
    },
    u = i && !s ? { "--yir-animation-play-state": `paused` } : void 0;
  return (0, B.jsx)(Sa, {
    trigger: i ? `repeated` : `once`,
    onVisibilityChange: l,
    className: (0, z.default)(t, a ? r || `NowVisible` : void 0),
    style: u,
    children: n,
  });
}
function Ax(e) {
  let {
      category: t,
      userYearInReview: n,
      strClassName: r,
      bgImageURL: i,
      title: a,
      subTitle: o,
      disclaimer: s,
      subTitleTokenIfMax: c,
    } = e,
    l = n.GetRawStats(),
    {
      nTotalGames: u,
      nTotalSessions: d,
      nTotalPercentage: f,
    } = (0, R.useMemo)(() => Cg(l, t), [l, t]),
    p = t == `demo` || t == `playtest`,
    { rgResults: m, nTotalResultCount: h } = (0, R.useMemo)(
      () => yg(n, t, p ? 1 / 0 : 5, f),
      [n, t, p, f, 5],
    ),
    g = (0, R.useMemo)(
      () => (p ? m.filter((e) => !!e.parent_appid) : m),
      [m, p],
    ),
    _ = (0, R.useMemo)(() => g.map((e) => e.parent_appid || e.appid), [g]),
    [v, y] = (0, R.useState)(
      g.length > 0 ? g[0].parent_appid || g[0].appid : 0,
    ),
    { isLoading: ee, data: b } = d_(_, t == `vr`),
    te = (0, R.useMemo)(
      () =>
        p
          ? g
              .filter(
                (e) =>
                  !!e.parent_appid && !!b?.get(e.parent_appid)?.info.visible,
              )
              .slice(0, 5)
          : g,
      [g, p, b, 5],
    ),
    ne = jx(te, t, ee, b),
    x = t === `overall` || t === `controller` || t == `demo` || t == `playtest`;
  return (0, B.jsxs)(`div`, {
    className: (0, z.default)(r, t, px),
    children: [
      (0, B.jsx)(`div`, { className: _x, children: a }),
      !!i && (0, B.jsx)(`img`, { alt: ``, src: i, className: `TwAc8u5RE4g-` }),
      t === `vr` && v > 0 && (0, B.jsx)(Mx, { appid: v }),
      (0, B.jsxs)(`div`, {
        className: (0, z.default)(Z, Ex),
        children: [
          (0, B.jsxs)(`div`, {
            className: Dx,
            children: [
              (0, B.jsx)(`div`, { className: Ox, children: N(u) }),
              (0, B.jsx)(`div`, {
                className: kx,
                children: L.LocalizePlural(`#YIR_NewLine_Games`, u),
              }),
            ],
          }),
          (0, B.jsxs)(`div`, {
            className: Dx,
            children: [
              (0, B.jsx)(`div`, { className: Ox, children: N(d) }),
              (0, B.jsx)(`div`, {
                className: kx,
                children: L.LocalizePlural(`#YIR_NewLine_Session`, d),
              }),
            ],
          }),
          !x && (0, B.jsx)(Ix, { percentVal: f, subToken: `#YIR_NewLine` }),
        ],
      }),
      !!o && (0, B.jsx)(`div`, { className: `_6dXzDQP9ksI-`, children: o }),
      !o &&
        !!c &&
        h > 5 &&
        ne > 0 &&
        (0, B.jsx)(`div`, {
          className: `_6dXzDQP9ksI-`,
          children: L.Localize(c, ne),
        }),
      !!s && (0, B.jsx)(`div`, { className: void 0, children: s }),
      (0, B.jsx)($, {
        className: bv,
        children: (0, B.jsx)(Nx, {
          rgGamePercentages: te,
          category: t,
          fnOnHoverApp: y,
        }),
      }),
    ],
  });
}
function jx(e, t, n, r) {
  return (0, R.useMemo)(
    () =>
      n || !r
        ? 0
        : e.reduce((e, n) => {
            let i = n.parent_appid || n.appid,
              a = r.get(i)?.info.visible,
              o = (t != `demo` && t != `playtest`) || n.parent_appid;
            return e + (a && o ? 1 : 0);
          }, 0),
    [e, n, r, t],
  );
}
function Mx(e) {
  let { appid: t } = e,
    { data: n } = Ql({ appid: t }),
    r = il();
  if (!n) return null;
  let i = n.all_ages_screenshots ?? [],
    a = (
      r == `blocked`
        ? i
        : [...i, ...(n.mature_content_screenshots ?? [])].sort(
            (e, t) => e.ordinal - t.ordinal,
          )
    )[1];
  if (!a) return null;
  let o = r == `masked` && !i.includes(a);
  return (0, B.jsx)(`img`, {
    alt: ``,
    src: Al(a),
    className: (0, z.default)({ [Cx]: !0, [void 0]: o }),
  });
}
function Nx(e) {
  let { rgGamePercentages: t, category: n, fnOnHoverApp: r } = e,
    i;
  switch (n) {
    case `demo`:
      i = 1;
      break;
    case `playtest`:
      i = 12;
  }
  let a = (e) => (i === void 0 ? e.appid : e.parent_appid),
    o = [];
  for (let e of t) {
    let t = a(e);
    t && o.push(t);
  }
  let { data: s } = d_(o),
    c = t.filter((e) => {
      let t = a(e);
      return t ? !!s?.get(t)?.info.visible : !1;
    }),
    l = c.map((e) => e.appid);
  return (0, B.jsx)(M, {
    "flow-children": `grid`,
    className: (0, z.default)(Z, fx, Wv),
    children: c.map((e, t) =>
      (0, B.jsx)(
        Px,
        {
          appid: e.appid,
          strInfo:
            e.nPercentagex100 === void 0 ? void 0 : py(e.nPercentagex100),
          nParentAppID: e.parent_appid,
          eChildType: i,
          index: t,
          loading: `eager`,
          rgAppIDs: l,
          fnOnMouseEvent: () => r && r(e.appid),
        },
        n + `_` + e.appid,
      ),
    ),
  });
}
function Px(e) {
  let {
      appid: t,
      strInfo: n,
      rgAppIDs: r,
      index: i,
      loading: a,
      fnOnMouseEvent: o,
      nParentAppID: s,
      eChildType: c,
    } = e,
    { item: l, bLoading: u } = u_(c == null ? t : s),
    d = Cy(i, r);
  if (u) return null;
  if (!l || !l.info.visible)
    return s && (c == 1 || c == 12)
      ? (0, B.jsx)(Px, { ...e, nParentAppID: s, eChildType: 0 })
      : null;
  let f = kn(l.assets, `library_capsule`);
  return (0, B.jsxs)(M, {
    className: xv,
    onActivate: d,
    onMouseEnter: o,
    children: [
      f
        ? (0, B.jsxs)(B.Fragment, {
            children: [
              (0, B.jsxs)(`div`, {
                className: Tv,
                children: [
                  s &&
                    c == 1 &&
                    (0, B.jsx)(`div`, {
                      className: `qEnvz1uXbQU-`,
                      children: L.Localize(`#YIR_Played_Demo`),
                    }),
                  s &&
                    c == 12 &&
                    (0, B.jsx)(`div`, {
                      className: `pvLpzVIEyJQ-`,
                      children: L.Localize(`#YIR_Played_PlayTest`),
                    }),
                ],
              }),
              (0, B.jsx)(`img`, { loading: a, src: f, alt: l.info.name }),
            ],
          })
        : (0, B.jsx)(Fx, { item: l.info }),
      !!n && (0, B.jsx)(`div`, { className: `x6rpHBjxzTg-`, children: n }),
    ],
  });
}
function Fx(e) {
  let { item: t } = e;
  return (0, B.jsxs)(`div`, {
    className: Yv,
    children: [
      (0, B.jsx)(`img`, { src: E_, alt: t.name || `` + t.appid }),
      (0, B.jsx)(`div`, { className: Xv, children: t.name }),
    ],
  });
}
function Ix(e) {
  let { percentVal: t, subToken: n } = e,
    r = py(t),
    i = `${n}_Percent`;
  return (0, B.jsxs)(`div`, {
    className: Dx,
    children: [
      (0, B.jsx)(`div`, { className: Ox, children: r }),
      (0, B.jsx)(`div`, { className: kx, children: L.Localize(i) }),
    ],
  });
}
var Lx = `_1zHgawHGZQ8-`,
  Rx = `maZLLs320ng-`,
  zx = `FBNO-i1eCDU-`,
  Bx = `lvInkGaT6tc-`,
  Vx = `CdHUHmprZLc-`,
  Hx = `_0Di7EGWRhhg-`,
  Ux = `xhff4YTQuUs-`,
  Wx = `KxbX2VmSNpY-`;
function Gx(e) {
  let { userYearInReview: t, nYear: n } = e,
    r = Y(),
    i = (0, R.useMemo)(() => {
      let e = new Set();
      return (
        t.GetPlayTimeStats().game_summary.forEach((t) => {
          !t.demo && !t.playtest
            ? e.add(t.appid)
            : t.parent_appid && e.add(t.parent_appid);
        }),
        Array.from(e)
      );
    }, [t]),
    { isLoading: a } = d_(i),
    o = X(),
    s = [
      {
        name: L.Localize(`#YIR_FirstTime_Tab_MonthlyGrid`),
        key: `firsttimebymonth`,
        contents: (0, B.jsx)(I, {
          children: (0, B.jsx)(`div`, {
            className: Lx,
            children: (0, B.jsx)(Yx, { userYearInReview: t, nYear: n }),
          }),
        }),
      },
      {
        name: L.Localize(`#YIR_FirstTime_Tab_Grid`),
        key: `firsttimegrid`,
        contents: (0, B.jsx)(I, {
          children: (0, B.jsx)(Jx, { userYearInReview: t, nYear: n }),
        }),
      },
    ];
  return i.length == 0
    ? null
    : (0, B.jsxs)($, {
        className: Vb,
        children: [
          (0, B.jsx)(`div`, {
            className: (0, z.default)(Hx, r.AllGamesBGImage),
          }),
          (0, B.jsxs)(`div`, {
            className: Z,
            children: [
              (0, B.jsx)(`div`, {
                className: zy,
                children: o(`#YIR_FirstTime_Title`, i.length),
              }),
              a
                ? (0, B.jsx)(Cn, {
                    size: `medium`,
                    position: `center`,
                    string: Il.Localize(`#Loading`),
                  })
                : (0, B.jsx)(`div`, {
                    className: Ay,
                    children: (0, B.jsx)(Kx, {
                      className: jy,
                      classNameTab: (0, z.default)(My, r.Tab),
                      tabs: s,
                    }),
                  }),
            ],
          }),
        ],
      });
}
function Kx(e) {
  let { className: t, classNameTab: n, tabs: r } = e,
    [i, a] = (0, R.useState)(r[0]?.key);
  if (!r.length) return null;
  let o = r.find(({ key: e }) => e === i) ?? r[0];
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(M, {
        className: (0, z.default)(Ux, t),
        navEntryPreferPosition: Nr.FIRST,
        children: r.map((e) =>
          (0, B.jsx)(
            qx,
            {
              className: n,
              active: e.key === o.key,
              onActivate: () => a(e.key),
              children: e.name,
            },
            e.key,
          ),
        ),
      }),
      (0, B.jsx)(M, { children: o.contents }),
    ],
  });
}
function qx(e) {
  let { className: t, active: n, onActivate: r, children: i } = e;
  return (0, B.jsx)(M, {
    className: (0, z.default)(Wx, n && `_2Nz6-T0g-zc-`, n && `ActiveTab`, t),
    onActivate: r,
    children: i,
  });
}
function Jx(e) {
  let { nYear: t, userYearInReview: n } = e,
    r = n.GetPlayTimeStats().game_summary,
    i = X(),
    [a, o] = R.useState(!1),
    { bShouldShowMore: s, rgGamesInOrderOfPlaytime: c } = (0, R.useMemo)(() => {
      let e = new Set(),
        t = r
          .filter(
            (t) =>
              !e.has(t.appid) &&
              (e.add(t.appid), t.parent_appid || (!t.demo && !t.playtest)),
          )
          .sort(
            (e, t) =>
              t.total_playtime_percentagex100 - e.total_playtime_percentagex100,
          )
          .map((e) => ({
            appid: e.appid,
            nPercentagex100: e.total_playtime_percentagex100,
            bNewThisYear: !!e.new_this_year,
            bIsDemo: !!e.demo,
            bIsPlaytest: !!e.playtest,
            nParentAppID: e.parent_appid,
          })),
        n = r.length > 100 && !a;
      return {
        bShouldShowMore: n,
        rgGamesInOrderOfPlaytime: n ? t.slice(0, 100) : t,
      };
    }, [r, a]);
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(Zx, {
        nYear: t,
        rgGamesInOrderOfPlaytime: c,
        strTooltip: i(`#YIR_FirstTime_Percentages`),
      }),
      s &&
        (0, B.jsx)(`div`, {
          className: `z4JPVbkRELk-`,
          children: (0, B.jsx)(Tr, {
            type: `button`,
            className: `dUBouRPf5BM-`,
            onClick: () => o(!0),
            children: L.Localize(`#YIR_ShowMore`),
          }),
        }),
    ],
  });
}
function Yx(e) {
  let { nYear: t, userYearInReview: n } = e,
    r = n.GetRawStats().playtime_stats.months;
  return (0, B.jsx)(B.Fragment, {
    children: r
      .filter((e) => e.stats.total_sessions > 0)
      .map((e) =>
        (0, B.jsx)(
          Xx,
          { month: e, userYearInReview: n, nYear: t },
          `outermonth` + e.rtime_month,
        ),
      ),
  });
}
function Xx(e) {
  let { nYear: t, userYearInReview: n, month: r } = e,
    i = my(),
    a = X(),
    [o, s] = R.useState(!1),
    { bShouldShowMore: c, rgGameStats: l } = (0, R.useMemo)(() => {
      let e = r.game_summary
          .filter((e) => {
            let t = n.GetGameSummaryForApp(e.appid);
            return (
              Ii(
                t,
                `Displaying Month Data ${r.rtime_month} missing summary for appid: ${e.appid}`,
              ),
              t && (t.parent_appid || (!t.demo && !t.playtest))
            );
          })
          .sort(
            (e, t) =>
              t.relative_playtime_percentagex100 -
              e.relative_playtime_percentagex100,
          )
          .map((e) => {
            let t = n.GetGameSummaryForApp(e.appid);
            return {
              appid: t.appid,
              nPercentagex100: e.relative_playtime_percentagex100,
              bNewThisYear: !!t.new_this_year,
              bIsDemo: !!t.demo,
              bIsPlaytest: !!t.playtest,
              nParentAppID: t.parent_appid,
            };
          }),
        t = e.length > 8 && !o;
      return { bShouldShowMore: t, rgGameStats: t ? e.slice(0, 8) : e };
    }, [r.game_summary, r.rtime_month, o, n]);
  if (l.length == 0) return null;
  let u = new Date((r.rtime_month + 86400) * 1e3);
  return (0, B.jsxs)(
    `div`,
    {
      className: Rx,
      children: [
        (0, B.jsx)(`div`, {
          className: Bx,
          children: i
            ? L.Localize(
                `#YIR_MonthlyGrid_MonthSingular_${u.getUTCMonth() + 1}`,
              )
            : Vc(u),
        }),
        (0, B.jsx)(Zx, {
          rgGamesInOrderOfPlaytime: l,
          nYear: t,
          strTooltip: a(`#YIR_FirstTime_MonthlyPercentages`),
        }),
        c &&
          (0, B.jsx)(`div`, {
            className: `z4JPVbkRELk-`,
            children: (0, B.jsx)(Tr, {
              type: `button`,
              className: `dUBouRPf5BM-`,
              onClick: () => s(!0),
              children: L.Localize(`#YIR_ShowMore`),
            }),
          }),
      ],
    },
    `monthgroup_` + r.rtime_month,
  );
}
function Zx(e) {
  let { nYear: t, rgGamesInOrderOfPlaytime: n, strTooltip: r } = e,
    i = Sy(),
    { data: a } = d_(
      (0, R.useMemo)(() => n.map((e) => e.nParentAppID || e.appid), [n]),
    ),
    o = n.filter((e) => a?.has(e.nParentAppID || e.appid)),
    s = o.map((e) => e.appid),
    c = o.map((e, n) =>
      (0, B.jsx)(
        Qx,
        {
          appid: e.nParentAppID || e.appid,
          bNewThisYear: e.bNewThisYear,
          fnOnClick: () => i(n, s),
          nYear: t,
          strPercentage:
            e.nPercentagex100 === void 0 ? void 0 : py(e.nPercentagex100),
          strTooltip: r,
          bIsDemo: e.bIsDemo,
          bIsPlayTest: e.bIsPlaytest,
        },
        e.appid,
      ),
    );
  return (0, B.jsx)(M, {
    "flow-children": `grid`,
    className: (0, z.default)(wv, zx),
    children: c,
  });
}
function Qx(e) {
  let {
      nYear: t,
      appid: n,
      bNewThisYear: r,
      fnOnClick: i,
      strPercentage: a,
      strTooltip: o,
      bIsDemo: s,
      bIsPlayTest: c,
    } = e,
    { item: l } = u_(n),
    u = eu(l && $t(l.info)) || ``,
    d = Y();
  if (!l || !l.info.visible) return null;
  let f = kn(l.assets, `library_capsule`);
  return (0, B.jsx)(M, {
    className: (0, z.default)({ [_v]: !0, [Vx]: !0, [void 0]: r }),
    onActivate: i,
    children: (0, B.jsx)(Zt, {
      appid: n,
      children: (0, B.jsxs)(`a`, {
        href: i ? void 0 : u,
        className: xv,
        children: [
          (!!r || !!s || !!c) &&
            (0, B.jsxs)(`div`, {
              className: `onO-DMSltE0-`,
              children: [
                !!r &&
                  (0, B.jsx)(`div`, {
                    className: (0, z.default)(
                      `v6qwr186rUA-`,
                      d.GamePlayDetails,
                    ),
                    children: L.Localize(`#YIR_FirstTime_Played`, t),
                  }),
                !!s &&
                  (0, B.jsx)(`div`, {
                    className: (0, z.default)(
                      `qEnvz1uXbQU-`,
                      d.DemoPlayDetails,
                    ),
                    children: L.Localize(`#YIR_Played_Demo`),
                  }),
                !!c &&
                  (0, B.jsx)(`div`, {
                    className: (0, z.default)(
                      `pvLpzVIEyJQ-`,
                      d.PlaytestPlayDetails,
                    ),
                    children: L.Localize(`#YIR_Played_PlayTest`),
                  }),
              ],
            }),
          f
            ? (0, B.jsx)(`img`, { alt: ``, loading: `lazy`, src: f })
            : (0, B.jsx)(Fx, { item: l.info }),
          !!a &&
            (0, B.jsx)(as, {
              toolTipContent: o,
              className: `x6rpHBjxzTg-`,
              children: a,
            }),
        ],
      }),
    }),
  });
}
var $x = `-mIgF6AA5LY-`,
  eS = `_6-qe6OwxbGw-`,
  tS = `Vi83-LkMtoI-`,
  nS = `YXohyZxdvfQ-`,
  rS = `-XC-c1uz0Ko-`,
  iS = `zZFozEpTZI0-`,
  aS = `xUqkAY4Oj3o-`,
  oS = `rwGMj4tdqJs-`,
  sS = `j0W76427BJs-`,
  cS = `-F6YVRDK5LU-`,
  lS = `Y--QEtA1ZRM-`,
  uS = `vhVXp-NJd5Y-`,
  dS = `yqFgGpjFdcE-`,
  fS = `-ZlfMJZNVtw-`,
  pS = `F6KTgf9lssw-`,
  mS = 9e3,
  hS = 1,
  gS = 50;
function _S(e) {
  let t = e
    .GetPlayTimeStats()
    .games.map((t) => e.GetGameSummaryForApp(t.appid))
    .filter((e) => e && (e.parent_appid || (!e.demo && !e.playtest)));
  if (t.length == 0) return { eType: `basic` };
  let n = t[0].total_playtime_percentagex100 ?? 0;
  return e.GetPlayTimeStats().game_summary.length < hS || n >= mS
    ? { eType: `single`, appid: t[0].parent_appid || t[0].appid }
    : {
        eType: `tiles`,
        rgAppIDs: Array.from(
          new Set(
            e
              .GetPlayTimeStats()
              .game_summary.filter(
                (e) => e.parent_appid || (!e.demo && !e.playtest),
              )
              .sort(
                (e, t) =>
                  t.total_playtime_percentagex100 -
                  e.total_playtime_percentagex100,
              )
              .slice(0, gS)
              .map((e) => e.parent_appid || e.appid),
          ),
        ),
      };
}
var vS = `ugL-G4FTy2w-`,
  yS = `c8-WfKGtCq8-`,
  bS = `OsIwsZtSRZQ-`,
  xS = `_1RZIc4-Ydv8-`,
  SS = `_4Q73gvvwSoU-`,
  CS = `_6LO5BaihEDc-`,
  wS = `bV66XEiP5a8-`;
function TS(e) {
  let {
    children: t,
    className: n,
    squareClassName: r,
    gridClassName: i,
    bEvenTiles: a,
    bFadeInTiles: o,
    bDrift: s,
  } = e;
  return (0, B.jsx)(`div`, {
    className: ea(vS, n),
    children: (0, B.jsx)(`div`, {
      className: ea(yS, !o && `dXaS0YLAPWg-`),
      children: (0, B.jsx)(`div`, {
        className: ea(bS, s && `dKtBrMD331I-`, r),
        children: (0, B.jsx)(`div`, {
          className: ea({ [xS]: !0, [CS]: !a, [wS]: o }, i),
          children: t,
        }),
      }),
    }),
  });
}
function ES(e) {
  return (0, B.jsx)(`img`, {
    className: ea(SS, e.className),
    src: e.strImageURL,
    alt: ``,
    loading: e.bLazy ? `lazy` : void 0,
  });
}
function DS(e) {
  let { userYearInReview: t, children: n } = e,
    r = (0, R.useMemo)(() => _S(t), [t]);
  return r.eType == `basic`
    ? (0, B.jsx)(MS, { children: n })
    : r.eType == `single`
      ? (0, B.jsx)(jS, { appid: r.appid, children: n })
      : (0, B.jsx)(kS, { rgAppIDs: r.rgAppIDs, children: n });
}
var OS = 24;
function kS(e) {
  let { rgAppIDs: t, children: n } = e,
    r = Y(),
    { data: i } = d_(t),
    { rgStoreItems: a, rgImageURLs: o } = (0, R.useMemo)(() => {
      if (!i) return { rgStoreItems: null, rgImageURLs: null };
      let e = t.map((e) => i.get(e)).filter((e) => !!e && !!e.assets);
      return { rgStoreItems: e, rgImageURLs: AS(e) };
    }, [t, i]);
  return a
    ? (0, B.jsxs)(B.Fragment, {
        children: [
          (0, B.jsx)(`div`, { className: (0, z.default)($x, r.ImagesCtn) }),
          (0, B.jsx)(TS, {
            className: (0, z.default)(eS, r.TilesCtn),
            squareClassName: tS,
            gridClassName: (0, z.default)({
              [nS]: !0,
              [aS]: a.length <= 10,
              [iS]: a.length <= 20,
              [rS]: a.length <= 40,
            }),
            bFadeInTiles: !0,
            bDrift: !0,
            children: o.map((e, t) => {
              let n = t >= OS;
              return (0, B.jsx)(
                ES,
                {
                  strImageURL: e,
                  className: (0, z.default)(oS, n && `tdOGbG7nMnQ-`),
                  bLazy: n,
                },
                t,
              );
            }),
          }),
          (0, B.jsxs)(`div`, {
            className: sS,
            children: [
              (0, B.jsx)(`div`, {
                className: (0, z.default)(cS, lS, r.ImagesCtn),
              }),
              (0, B.jsx)(`div`, {
                className: (0, z.default)(cS, uS, r.ImagesCtn),
              }),
              (0, B.jsx)(`div`, {
                className: (0, z.default)(cS, dS, r.ImagesCtn),
              }),
            ],
          }),
          n,
        ],
      })
    : (0, B.jsx)(MS, { children: n });
}
function AS(e) {
  let t = (e) => (
      Ii(e.assets, `Cannot get image without assets`),
      kn(e.assets, `library_hero`, `main_capsule`)
    ),
    n = (e) => (
      Ii(e.assets, `Cannot get image without assets`),
      kn(e.assets, `raw_page_background`, `main_capsule`)
    ),
    r = e.map(t);
  return (
    e.length <= 50 && r.push(...e.map(n)),
    e.length <= 20 && r.push(...e.map(t)),
    r
  );
}
function jS(e) {
  let { appid: t, children: n } = e,
    { item: r } = u_(t),
    i = Y();
  return r
    ? (0, B.jsxs)(B.Fragment, {
        children: [
          (0, B.jsx)(`div`, {
            className: (0, z.default)($x, i.ImagesCtn),
            children: (0, B.jsx)(`div`, {
              className: (0, z.default)(fS, i.SingleGame),
              children: (0, B.jsx)(`div`, {
                className: (0, z.default)(pS, i.ImageTint),
                children: (0, B.jsx)(`img`, {
                  alt: ``,
                  src: kn(r.assets, `library_hero`),
                }),
              }),
            }),
          }),
          n,
        ],
      })
    : (0, B.jsx)(MS, { children: n });
}
function MS(e) {
  return (0, B.jsx)(`div`, { className: void 0, children: e.children });
}
var NS = `uCIgYz-9ebQ-`,
  PS = `Eyayn3r-nME-`,
  FS = `_9NwW08WwHSA-`,
  IS = `did7czdIs5M-`,
  LS = `IHBF00PNkmE-`,
  RS = `_9bDNT-blDuQ-`,
  zS = `NvE8Opox2MU-`,
  BS = `TbskqAESNmw-`,
  VS = `SbJpOKZlAoU-`,
  HS = `HEvG9-oZXSE-`,
  US = `r0zjhcG6tMs-`,
  WS = `F4mAC98Q-xc-`,
  GS = 7,
  KS = 10,
  qS = 128,
  JS = 40;
function YS(e) {
  let { userYearInReview: t, icons: n, children: r } = e,
    i = t.GetAchievementSets(),
    a = i?.total_sets ? i.total_dlc_sets / i.total_sets : 0;
  return (0, B.jsxs)(`div`, {
    className: (0, z.default)(VS, sg),
    children: [
      (0, B.jsx)(`div`, {
        className: HS,
        children: (0, B.jsx)(lg, {
          className: US,
          icons: n,
          dlcRatio: a,
          rows: GS,
          columns: KS,
          iconSize: qS,
          starCount: JS,
        }),
      }),
      (0, B.jsx)(`div`, { className: WS, children: r }),
    ],
  });
}
var XS = 10;
function ZS(e) {
  let { userYearInReview: t } = e,
    n = t.GetAchievementSets(),
    r = n?.total_sets ?? 0,
    [i, a] = R.useState(!1),
    o = X(),
    s = R.useMemo(
      () =>
        (n?.games ?? [])
          .flatMap((e) =>
            (e.completed_sets ?? []).map((t) => ({ appid: e.appid, ...t })),
          )
          .sort((e, t) => t.rtime_completed - e.rtime_completed),
      [n],
    ),
    c = R.useMemo(() => (i ? s : s.slice(0, XS)), [s, i]),
    l = R.useMemo(() => Array.from(new Set(c.map((e) => e.appid))), [c]),
    u = an(l),
    d = R.useMemo(
      () =>
        c
          .map((e) => {
            let t = u[l.indexOf(e.appid)];
            return {
              set: { ...e, group: t?.groups.find((t) => t.id === e.groupid) },
              isSchemaLoaded: !!t,
            };
          })
          .filter(({ set: e, isSchemaLoaded: t }) => !t || e.group)
          .map(({ set: e }) => e),
      [c, u, l],
    ),
    f = R.useMemo(() => d.slice(0, XS), [d]),
    p = R.useMemo(
      () =>
        $S(
          f.map((e) =>
            (e.group?.achievements ?? [])
              .map((e) => e.icon_achieved)
              .filter((e) => !!e),
          ),
        ),
      [f],
    );
  return r == 0
    ? null
    : (0, B.jsx)(YS, {
        userYearInReview: t,
        icons: p,
        children: (0, B.jsxs)(`div`, {
          className: (0, z.default)(Z, NS),
          children: [
            (0, B.jsx)(`div`, {
              className: zy,
              children: o(
                r > 1
                  ? `#YIR_CompletedSets_Title`
                  : `#YIR_CompletedSets_Title_Singular`,
                N(r),
              ),
            }),
            (0, B.jsx)(M, {
              "flow-children": `grid`,
              className: PS,
              children: d.map((e) =>
                (0, B.jsx)(
                  QS,
                  { set: e, drawerAppIDs: l },
                  `${e.appid}_${e.groupid}`,
                ),
              ),
            }),
            !i &&
              s.length > XS &&
              (0, B.jsx)(`div`, {
                className: `z4JPVbkRELk-`,
                children: (0, B.jsx)(Tr, {
                  type: `button`,
                  className: `dUBouRPf5BM-`,
                  onClick: () => a(!0),
                  children: L.Localize(`#YIR_ShowMore`),
                }),
              }),
          ],
        }),
      });
}
function QS(e) {
  let { set: t, drawerAppIDs: n } = e,
    r = hy(),
    i = Cy(n.indexOf(t.appid), n),
    { item: a, bLoading: o } = u_(t.appid),
    s = a?.info.name || void 0,
    { item: c, bLoading: l } = u_(t.group?.dlcappid || void 0),
    u = o || l,
    d = R.useMemo(
      () =>
        [c?.assets, a?.assets]
          .flatMap((e) => [kn(e, `header`), kn(e, `small_capsule`)])
          .filter((e) => !!e),
      [c, a],
    ),
    f = d.join(`|`),
    [p, m] = R.useState(),
    h = d.length > 0 && p !== f,
    g = c?.info.name ?? s,
    _ = t.groupid === 0 && (o || s) ? s : t.group?.name;
  return (0, B.jsxs)(M, {
    className: FS,
    onActivate: i,
    children: [
      (0, B.jsxs)(`div`, {
        className: IS,
        children: [
          h &&
            (0, B.jsx)(Qt, {
              loading: `lazy`,
              rgSources: d,
              strAltText: g ?? ``,
              onError: () => m(f),
            }),
          !h &&
            g &&
            (0, B.jsx)(`div`, { className: `Ing2FUTokDQ-`, children: g }),
          !h && !g && !u && (0, B.jsx)(`img`, { src: Sn, alt: `` }),
        ],
      }),
      (0, B.jsx)(Wh, {
        containerClassName: LS,
        complete: 1,
        isDlc: !!t.group?.dlcappid,
        showCount: !1,
        size: `var(--award-height)`,
        shine: !0,
        sparkles: !0,
      }),
      (0, B.jsxs)(`div`, {
        className: RS,
        children: [
          (0, B.jsx)(`div`, { className: zS, children: _ }),
          (0, B.jsx)(`div`, {
            className: BS,
            children: L.Localize(
              `#YIR_CompletedSets_CompletedOn`,
              r(t.rtime_completed),
            ),
          }),
        ],
      }),
    ],
  });
}
function $S(e) {
  let t = [],
    n = Math.max(0, ...e.map((e) => e.length));
  for (let r = 0; r < n; r++) for (let n of e) r < n.length && t.push(n[r]);
  return t;
}
var eC = t({
    Active: () => lw,
    Appear: () => QC,
    BadgeBarFiller: () => _C,
    BadgeBox: () => nC,
    BadgeBoxIntro: () => rC,
    BadgeContents: () => iC,
    BadgeDesc: () => xC,
    BadgeGetBtn: () => SC,
    BadgeImgCtn: () => bC,
    BadgeName: () => yC,
    BadgeRarity_common: () => aC,
    BadgeRarity_epic: () => lC,
    BadgeRarity_legendary: () => uC,
    BadgeRarity_rare: () => cC,
    BadgeRarity_uncommon: () => sC,
    DataBox: () => pw,
    DataBoxArrow: () => gw,
    DataBoxesContainer: () => dw,
    Disabled: () => IC,
    ElementFadeIn: () => vw,
    FillerBar: () => hC,
    FillerDots: () => FC,
    FlavorLabel: () => fw,
    GameNewnessComparisonContainer: () => aw,
    GameNewnessDataCnt: () => ow,
    GameNewnessTitle: () => _w,
    Glitter: () => UC,
    GlitterBox: () => VC,
    GlitterSecond: () => HC,
    GraphBox: () => EC,
    HalfwidthColumn: () => wC,
    NumbersLabel: () => NC,
    NumbersRow: () => MC,
    NumbersRowsCnt: () => jC,
    NumbersValue: () => PC,
    PercentageDescriptionLabel: () => hw,
    PercentageLabel: () => mw,
    PlayBehaviorContainer: () => zC,
    PlayBehaviorSectionSubTitle: () => KC,
    PlayNewnessContainer: () => iw,
    PlayerBehaviorProgressCnt: () => qC,
    ProgressBar: () => nw,
    ProgressBarFilled: () => BC,
    ProgressBarWrapper: () => JC,
    ProgressIcon: () => $C,
    ProgressIconSVG: () => ew,
    ProgressLabel: () => rw,
    ProgressLabelsCnt: () => YC,
    ProgressRightSide: () => tw,
    ProgressSteamAvgLabel: () => XC,
    RadarChartLegend: () => AC,
    RadarText: () => DC,
    RadarTextContainer: () => OC,
    RarityBar: () => pC,
    RarityBarSegment: () => mC,
    RarityDesc: () => vC,
    RarityInfoCtn: () => fC,
    RarityText: () => oC,
    RightCol: () => dC,
    RightSideContainer: () => uw,
    SectionDesc: () => RC,
    SectionLabel: () => LC,
    SegmentCap: () => gC,
    SpiderAndNumbersCnt: () => CC,
    SpiderResponsiveContainer: () => kC,
    SpidergraphContainer: () => TC,
    TopHonorsCtn: () => tC,
    WheelArc: () => cw,
    WheelChart: () => sw,
    default: () => yw,
    glitterMove: () => WC,
    glitterMove2: () => GC,
    progressBar: () => ZC,
  }),
  tC = `_8MMZZOMlBHA-`,
  nC = `kjlSrD84bUs-`,
  rC = `CnBmGiFtNT0-`,
  iC = `_2H6regBFr4A-`,
  aC = `xMSIrz8QNm4-`,
  oC = `IveJy5QZXYo-`,
  sC = `_571YhehUkx4-`,
  cC = `-nnBxrwGwuc-`,
  lC = `J6oM-PiOKAA-`,
  uC = `KSTPULVW5bQ-`,
  dC = `gUjbsGPoR4E-`,
  fC = `x3GiOuwvZgI-`,
  pC = `_2z5eG5DUYNA-`,
  mC = `OcZxMthyO1Q-`,
  hC = `dogr49iCxO0-`,
  gC = `xIw4nr0zmDU-`,
  _C = `hrrpNs-t5os-`,
  vC = `d2u0-poYQ6Q-`,
  yC = `RP9sAnKzwq4-`,
  bC = `YCkJBRdHX74-`,
  xC = `wsZ4D5OBXxA-`,
  SC = `VbvjmHdYZUs-`,
  CC = `PMUu6aR8bT0-`,
  wC = `NTDxIz9hpZQ-`,
  TC = `-LL-rRwXHvQ-`,
  EC = `udPMl22PhSc-`,
  DC = `URBSKU-uKts-`,
  OC = `p7VrPSl4acM-`,
  kC = `xPpu-EhMrzM-`,
  AC = `e5EFq580oLg-`,
  jC = `lkrsOd-pN7M-`,
  MC = `gdGCZIz-fdM-`,
  NC = `_2AcQ3eLZpqQ-`,
  PC = `aBL1S716KHI-`,
  FC = `_9kf74DPWJHs-`,
  IC = `MvmFmRp0gao-`,
  LC = `qFjJzWZ5t6U-`,
  RC = `lBH0gHt22Fc-`,
  zC = `EcABZ-m3zvk-`,
  BC = `ntvLkao7PkE-`,
  VC = `NJBuZKTDzAE-`,
  HC = `n62MYB6VP4U-`,
  UC = `FVHCXXtwkMc-`,
  WC = `FZJGl5gD9TA-`,
  GC = `_9WKfAIJ7GYg-`,
  KC = `_0jnwL-HxS8o-`,
  qC = `r-PiY57GlY8-`,
  JC = `E8dRIfC8z8U-`,
  YC = `qffLKsSHu0M-`,
  XC = `aKnZAgIhrq0-`,
  ZC = `MAhYpOkM9Zs-`,
  QC = `_4xkdBuilUW8-`,
  $C = `_1paAUH9-U80-`,
  ew = `QwRTqCa5RJI-`,
  tw = `_54a2wTltSQo-`,
  nw = `ACraqmlP6JQ-`,
  rw = `Em-W-2-scx4-`,
  iw = `_93HCZZaF-GQ-`,
  aw = `Lj6zc-CzUcI-`,
  ow = `PPF1V2vagl4-`,
  sw = `Os1d9o6QJ48-`,
  cw = `ncAmk-wH-LE-`,
  lw = `DXcvT92GGo8-`,
  uw = `AaHMu4lT7dk-`,
  dw = `xBfnjHBm-1E-`,
  fw = `mJeXM2yr-2Q-`,
  pw = `RRGyT0y5ixE-`,
  mw = `GKnUCAKm6-M-`,
  hw = `_3mHbUC3OZ1w-`,
  gw = `eeacvOJIz2s-`,
  _w = `TUUDCjzjuow-`,
  vw = `f5WBpNOlO1E-`,
  yw = {
    TopHonorsCtn: tC,
    BadgeBox: nC,
    BadgeBoxIntro: rC,
    BadgeContents: iC,
    BadgeRarity_common: aC,
    RarityText: oC,
    BadgeRarity_uncommon: sC,
    BadgeRarity_rare: cC,
    BadgeRarity_epic: lC,
    BadgeRarity_legendary: uC,
    RightCol: dC,
    RarityInfoCtn: fC,
    RarityBar: pC,
    RarityBarSegment: mC,
    FillerBar: hC,
    SegmentCap: gC,
    BadgeBarFiller: _C,
    RarityDesc: vC,
    BadgeName: yC,
    BadgeImgCtn: bC,
    BadgeDesc: xC,
    BadgeGetBtn: SC,
    SpiderAndNumbersCnt: CC,
    HalfwidthColumn: wC,
    SpidergraphContainer: TC,
    GraphBox: EC,
    RadarText: DC,
    RadarTextContainer: OC,
    SpiderResponsiveContainer: kC,
    RadarChartLegend: AC,
    NumbersRowsCnt: jC,
    NumbersRow: MC,
    NumbersLabel: NC,
    NumbersValue: PC,
    FillerDots: FC,
    Disabled: IC,
    SectionLabel: LC,
    SectionDesc: RC,
    PlayBehaviorContainer: zC,
    ProgressBarFilled: BC,
    GlitterBox: VC,
    GlitterSecond: HC,
    Glitter: UC,
    glitterMove: WC,
    glitterMove2: GC,
    PlayBehaviorSectionSubTitle: KC,
    PlayerBehaviorProgressCnt: qC,
    ProgressBarWrapper: JC,
    ProgressLabelsCnt: YC,
    ProgressSteamAvgLabel: XC,
    progressBar: ZC,
    Appear: QC,
    ProgressIcon: $C,
    ProgressIconSVG: ew,
    ProgressRightSide: tw,
    ProgressBar: nw,
    ProgressLabel: rw,
    PlayNewnessContainer: iw,
    GameNewnessComparisonContainer: aw,
    GameNewnessDataCnt: ow,
    WheelChart: sw,
    WheelArc: cw,
    Active: lw,
    RightSideContainer: uw,
    DataBoxesContainer: dw,
    FlavorLabel: fw,
    DataBox: pw,
    PercentageLabel: mw,
    PercentageDescriptionLabel: hw,
    DataBoxArrow: gw,
    GameNewnessTitle: _w,
    ElementFadeIn: vw,
  },
  bw = ({
    spaceAroundCount: e,
    endValue: t,
    maxValue: n,
    duration: r = 1e3,
    startAnimation: i = !1,
    stopAnimation: a = !1,
    onAnimationStart: o,
    onAnimationStop: s,
    delay: c = 0,
    className: l,
  }) => {
    let [u, d] = (0, R.useState)(0),
      f = R.useRef(null),
      p = (e) => (e < 0.5 ? 4 * e ** 3 : 1 - (-2 * e + 2) ** 3 / 2);
    return (
      (0, R.useEffect)(() => {
        let e = null,
          l = () => {
            if (!e) return;
            let i = Date.now() - e,
              a = Math.min(1, i / r),
              o = p(a),
              s = Math.round((n ?? t) * o);
            s <= t ? (d(s), (f.current = requestAnimationFrame(l))) : d(t);
          };
        return (
          i &&
            (o && o(),
            window.setTimeout(() => {
              ((e = Date.now()),
                o && o(),
                (f.current = requestAnimationFrame(l)));
            }, c)),
          () => {
            (f.current && cancelAnimationFrame(f.current), a && s && s());
          }
        );
      }, [t, r, i, a, o, s, c, n]),
      e
        ? (0, B.jsxs)(B.Fragment, { children: [`\xA0`, Ma(u), `\xA0`] })
        : (0, B.jsx)(B.Fragment, { children: Ma(u) })
    );
  };
function xw() {
  typeof ft == `function`
    ? ft({
        measureText: (e, t) => {
          let n = e.toString(),
            r = typeof t?.fontSize == `number` ? t.fontSize : 13;
          return { width: n.length * 8, height: r * 1.3 };
        },
      })
    : console.error(
        `Cannot find configureTextMeasurement. Recharts not patched correctly for this context.`,
      );
}
function Sw(e) {
  let {
      nCount: t,
      nIndex: n,
      onIndexChange: r,
      bReversed: i,
      bWrap: a,
      ...o
    } = e,
    s = (e) => {
      let o = (n ?? 0) + (i ? -e : e);
      return (a && (o = (o + t) % t), o < 0 || o >= t ? !1 : (r(o), !0));
    };
  return (0, B.jsx)(M, {
    ...o,
    focusable: !0,
    noFocusRing: !0,
    onMoveLeft: () => s(-1),
    onMoveRight: () => s(1),
  });
}
function Cw(e, t) {
  return (t - e) % t;
}
xw();
var ww = () => {
    let e = Y();
    return (0, B.jsxs)(`svg`, {
      className: (0, z.default)(ew, void 0, e.IconStreak),
      x: `0px`,
      y: `0px`,
      width: `100px`,
      height: `100px`,
      viewBox: `0 0 220 256`,
      fill: `none`,
      xmlns: `http://www.w3.org/2000/svg`,
      children: [
        (0, B.jsx)(`path`, {
          d: `M62.8236 111.578C62.8236 118.539 57.1801 124.183 50.2186 124.183C43.257 124.183 37.6135 118.539 37.6135 111.578C37.6135 104.616 43.257 98.9728 50.2186 98.9728C57.1801 98.9728 62.8236 104.616 62.8236 111.578Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          d: `M104.84 111.578C104.84 118.539 99.197 124.183 92.2354 124.183C85.2738 124.183 79.6304 118.539 79.6304 111.578C79.6304 104.616 85.2738 98.9728 92.2354 98.9728C99.197 98.9728 104.84 104.616 104.84 111.578Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          d: `M146.857 111.578C146.857 118.539 141.214 124.183 134.252 124.183C127.29 124.183 121.647 118.539 121.647 111.578C121.647 104.616 127.29 98.9728 134.252 98.9728C141.214 98.9728 146.857 104.616 146.857 111.578Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          d: `M188.874 111.578C188.874 118.539 183.23 124.183 176.269 124.183C169.307 124.183 163.664 118.539 163.664 111.578C163.664 104.616 169.307 98.9728 176.269 98.9728C183.23 98.9728 188.874 104.616 188.874 111.578Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          d: `M62.8236 153.595C62.8236 160.556 57.1801 166.2 50.2186 166.2C43.257 166.2 37.6135 160.556 37.6135 153.595C37.6135 146.633 43.257 140.99 50.2186 140.99C57.1801 140.99 62.8236 146.633 62.8236 153.595Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          d: `M104.84 153.595C104.84 160.556 99.197 166.2 92.2354 166.2C85.2738 166.2 79.6304 160.556 79.6304 153.595C79.6304 146.633 85.2738 140.99 92.2354 140.99C99.197 140.99 104.84 146.633 104.84 153.595Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          d: `M146.857 153.595C146.857 160.556 141.214 166.2 134.252 166.2C127.29 166.2 121.647 160.556 121.647 153.595C121.647 146.633 127.29 140.99 134.252 140.99C141.214 140.99 146.857 146.633 146.857 153.595Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          d: `M188.874 153.595C188.874 160.556 183.23 166.2 176.269 166.2C169.307 166.2 163.664 160.556 163.664 153.595C163.664 146.633 169.307 140.99 176.269 140.99C183.23 140.99 188.874 146.633 188.874 153.595Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          d: `M62.8236 195.611C62.8236 202.573 57.1801 208.216 50.2186 208.216C43.257 208.216 37.6135 202.573 37.6135 195.611C37.6135 188.65 43.257 183.006 50.2186 183.006C57.1801 183.006 62.8236 188.65 62.8236 195.611Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          d: `M104.84 195.611C104.84 202.573 99.197 208.216 92.2354 208.216C85.2738 208.216 79.6304 202.573 79.6304 195.611C79.6304 188.65 85.2738 183.006 92.2354 183.006C99.197 183.006 104.84 188.65 104.84 195.611Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          d: `M146.857 195.611C146.857 202.573 141.214 208.216 134.252 208.216C127.29 208.216 121.647 202.573 121.647 195.611C121.647 188.65 127.29 183.006 134.252 183.006C141.214 183.006 146.857 188.65 146.857 195.611Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M216.696 196.876C218.637 198.84 218.617 202.006 216.653 203.947L197.527 222.839C194.78 225.552 190.355 225.529 187.636 222.787L177.266 212.324C175.322 210.363 175.336 207.197 177.297 205.253C179.258 203.309 182.424 203.323 184.368 205.284L192.63 213.62L209.625 196.832C211.59 194.892 214.755 194.911 216.696 196.876Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M169.538 8H156.974V44.6175L169.538 44.6175V8ZM156.974 0C152.556 0 148.974 3.58172 148.974 7.99999V12.8068H78.3153V8C78.3153 3.58172 74.7335 0 70.3153 0H57.7515C53.3332 0 49.7515 3.58172 49.7515 7.99999V12.8068H12C5.37258 12.8068 0 18.1794 0 24.8068V108.777C0 110.986 1.79086 112.777 4 112.777C6.20914 112.777 8 110.986 8 108.777V77.7627H162.73C164.939 77.7627 166.73 75.9718 166.73 73.7627C166.73 71.5536 164.939 69.7627 162.73 69.7627H8V24.8068C8 22.5976 9.79086 20.8068 12 20.8068H49.7515V44.6175C49.7515 49.0358 53.3332 52.6175 57.7515 52.6175H70.3153C74.7335 52.6175 78.3153 49.0358 78.3153 44.6175V20.8068H148.974V44.6175C148.974 49.0358 152.556 52.6175 156.974 52.6175H169.538C173.956 52.6175 177.538 49.0358 177.538 44.6175V20.8068H214.487C216.696 20.8068 218.487 22.5976 218.487 24.8068V69.7627H181.404C179.195 69.7627 177.404 71.5536 177.404 73.7627C177.404 75.9718 179.195 77.7627 181.404 77.7627H218.487V174.637C212.078 170.481 204.434 168.067 196.227 168.067C173.602 168.067 155.26 186.408 155.26 209.034C155.26 216.458 157.235 223.421 160.689 229.426H12C9.79086 229.426 8 227.636 8 225.426V127.918C8 125.709 6.20914 123.918 4 123.918C1.79086 123.918 0 125.709 0 127.918V225.426C0 232.054 5.37256 237.426 12 237.426H166.695C174.149 245.177 184.625 250 196.227 250C218.852 250 237.193 231.659 237.193 209.034C237.193 198.394 233.137 188.702 226.487 181.419V24.8068C226.487 18.1794 221.115 12.8068 214.487 12.8068H177.538V8C177.538 3.58172 173.956 0 169.538 0H156.974ZM229.193 209.034C229.193 227.24 214.434 242 196.227 242C178.02 242 163.26 227.24 163.26 209.034C163.26 190.827 178.02 176.067 196.227 176.067C214.434 176.067 229.193 190.827 229.193 209.034ZM57.7515 8H70.3153V44.6175L57.7515 44.6175V8Z`,
          fill: `#E5E5E5`,
        }),
      ],
    });
  },
  Tw = () => {
    let e = Y();
    return (0, B.jsxs)(`svg`, {
      className: (0, z.default)(ew, void 0, e.IconGamesPlayed),
      x: `0px`,
      y: `0px`,
      width: `100px`,
      height: `100px`,
      viewBox: `0 0 215 215`,
      fill: `none`,
      xmlns: `http://www.w3.org/2000/svg`,
      children: [
        (0, B.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M37.6146 37.7144C-0.630497 75.9444 -0.631195 137.928 37.6151 176.159C66.7056 205.238 109.551 212.205 145.234 197.037C147.268 196.173 149.617 197.12 150.481 199.153C151.345 201.186 150.397 203.534 148.364 204.399C109.781 220.8 63.4338 213.28 31.9583 181.817C-9.41226 140.463 -9.41295 73.4128 31.9588 32.0574C33.5213 30.4955 36.0541 30.4957 37.6159 32.0578C39.1777 33.6199 39.1771 36.1525 37.6146 37.7144Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M57.6852 17.4447C56.6914 15.4719 57.4852 13.0669 59.4583 12.0728C99.1749 -7.93684 148.868 -1.37195 182.042 31.7888C223.412 73.143 223.413 140.193 182.041 181.548C180.479 183.11 177.946 183.11 176.384 181.548C174.822 179.986 174.823 177.453 176.385 175.891C214.63 137.661 214.631 75.6779 176.385 37.4467C145.724 6.79791 99.7824 0.714176 63.0573 19.2167C61.0842 20.2108 58.679 19.4174 57.6852 17.4447Z`,
          fill: `#E5E5E5`,
        }),
        (0, B.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M106.838 188.612C152.036 188.612 188.676 151.986 188.676 106.806C188.676 61.6257 152.036 25 106.838 25C61.6402 25 25 61.6257 25 106.806C25 151.986 61.6402 188.612 106.838 188.612ZM142.994 113.577C148.329 110.499 148.329 102.799 142.994 99.7197L93.9972 71.4425C88.6639 68.3645 81.9984 72.2136 81.9984 78.3714L81.9984 134.926C81.9984 141.084 88.6639 144.933 93.9972 141.855L142.994 113.577Z`,
          fill: `#E5E5E5`,
        }),
      ],
    });
  },
  Ew = () => {
    let e = Y();
    return (0, B.jsx)(`svg`, {
      className: (0, z.default)(ew, void 0, e.IconAchievement),
      x: `0px`,
      y: `0px`,
      width: `100px`,
      height: `120px`,
      viewBox: `0 0 240 276`,
      fill: `none`,
      xmlns: `http://www.w3.org/2000/svg`,
      children: (0, B.jsx)(`path`, {
        fillRule: `evenodd`,
        clipRule: `evenodd`,
        d: `M107.636 23.0644L120.478 8.96963L133.319 23.0644C137.003 27.1077 142.704 28.6353 147.916 26.9756L166.085 21.19L170.159 39.8174C171.327 45.1608 175.501 49.3343 180.844 50.5029L199.472 54.5768L193.686 72.7455C192.026 77.9573 193.554 83.6585 197.597 87.3422L211.692 100.184L197.597 113.026C193.554 116.709 192.026 122.411 193.686 127.622L199.472 145.791L180.844 149.865C175.501 151.034 171.327 155.207 170.159 160.551L166.085 179.178L147.916 173.392C142.704 171.733 137.003 173.26 133.319 177.303L120.478 191.398L107.636 177.303C103.952 173.26 98.251 171.733 93.0392 173.392L74.8705 179.178L70.7966 160.551C69.628 155.207 65.4545 151.034 60.1111 149.865L41.4837 145.791L47.2693 127.622C48.929 122.411 47.4014 116.709 43.3581 113.026L29.2633 100.184L43.3581 87.3422C47.4014 83.6584 48.929 77.9573 47.2693 72.7455L41.4837 54.5768L60.1111 50.5029C65.4545 49.3343 69.628 45.1608 70.7966 39.8174L74.8705 21.19L93.0391 26.9756C98.251 28.6353 103.952 27.1077 107.636 23.0644ZM116.042 1.95909C118.422 -0.653032 122.533 -0.653031 124.913 1.9591L139.233 17.6766C140.812 19.4094 143.255 20.0641 145.489 19.3528L165.749 12.9011C169.116 11.8289 172.676 13.8842 173.431 17.3363L177.974 38.1081C178.475 40.3982 180.263 42.1868 182.553 42.6877L203.325 47.2305C206.777 47.9855 208.833 51.5454 207.76 54.9125L201.309 75.1729C200.598 77.4065 201.252 79.8499 202.985 81.4286L218.703 95.7488C221.315 98.1287 221.315 102.239 218.703 104.619L202.985 118.939C201.252 120.518 200.598 122.961 201.309 125.195L207.76 145.455C208.833 148.823 206.777 152.382 203.325 153.137L190.801 155.876L239.847 236.34C242.331 240.415 239.521 245.659 234.753 245.849L206.74 246.963C204.683 247.045 202.798 248.133 201.698 249.874L186.727 273.576C184.178 277.611 178.232 277.422 175.945 273.234L131.275 191.426L124.913 198.409C122.533 201.021 118.422 201.021 116.042 198.409L109.564 191.298L64.8244 273.234C62.5373 277.422 56.5913 277.611 54.0427 273.576L39.0711 249.874C37.9718 248.133 36.0867 247.045 34.0298 246.963L6.01687 245.849C1.24829 245.659 -1.56099 240.415 0.922882 236.34L49.9904 155.841L37.63 153.137C34.1779 152.382 32.1226 148.823 33.1948 145.455L39.6465 125.195C40.3578 122.961 39.7031 120.518 37.9703 118.939L22.2528 104.619C19.6407 102.239 19.6407 98.1286 22.2528 95.7487L37.9703 81.4286C39.7031 79.8499 40.3578 77.4065 39.6465 75.1729L33.1948 54.9125C32.1226 51.5454 34.1779 47.9855 37.63 47.2305L58.4018 42.6877C60.6919 42.1868 62.4805 40.3982 62.9814 38.1081L67.5242 17.3363C68.2792 13.8842 71.8391 11.8289 75.2062 12.9011L95.4666 19.3528C97.7002 20.0641 100.144 19.4094 101.722 17.6766L116.042 1.95909ZM58.2574 157.649L9.29666 237.973L34.3478 238.969C39.0346 239.156 43.3299 241.636 45.8348 245.601L59.2235 266.798L103.865 185.043L101.722 182.691C100.144 180.959 97.7002 180.304 95.4666 181.015L75.2062 187.467C71.8391 188.539 68.2792 186.484 67.5242 183.032L62.9814 162.26C62.4805 159.97 60.6919 158.181 58.4018 157.68L58.2574 157.649ZM136.974 185.17L181.546 266.798L194.935 245.601C197.44 241.636 201.735 239.156 206.422 238.969L231.473 237.973L182.534 157.684C180.253 158.191 178.473 159.976 177.974 162.26L173.431 183.032C172.676 186.484 169.116 188.539 165.749 187.467L145.489 181.015C143.255 180.304 140.812 180.959 139.233 182.691L136.974 185.17ZM146.738 53.2766C121.119 38.4858 88.3612 47.2633 73.5704 72.8818C62.3219 92.3648 64.7011 115.986 77.7705 132.691C79.1317 134.431 78.8247 136.945 77.0848 138.307C75.3449 139.668 72.8309 139.361 71.4697 137.621C56.4587 118.434 53.7068 91.2865 66.6422 68.8818C83.6422 39.437 121.293 29.3484 150.738 46.3484C152.651 47.453 153.307 49.8993 152.202 51.8125C151.097 53.7257 148.651 54.3812 146.738 53.2766ZM167.979 60.9959C166.588 59.2794 164.069 59.0153 162.353 60.406C160.636 61.7967 160.372 64.3156 161.763 66.032C175.326 82.7723 177.936 106.79 166.527 126.551C151.737 152.169 118.978 160.947 93.3599 146.156C91.4467 145.051 89.0003 145.707 87.8957 147.62C86.7912 149.533 87.4467 151.98 89.3599 153.084C118.805 170.084 156.456 159.996 173.456 130.551C186.575 107.827 183.558 80.2246 167.979 60.9959Z`,
        fill: `#E5E5E5`,
      }),
    });
  };
function Dw(e) {
  let { userYearInReview: t } = e,
    n = Y();
  return (0, B.jsx)($, {
    className: (0, z.default)(Rb, n.TopHonorsSection),
    children: (0, B.jsx)(`div`, {
      className: (0, z.default)(Z, ky),
      children: (0, B.jsxs)(`div`, {
        className: tC,
        children: [
          (0, B.jsx)(Ow, { userYearInReview: t }),
          (0, B.jsxs)(`div`, {
            className: CC,
            children: [
              (0, B.jsx)(Mw, { userYearInReview: t }),
              (0, B.jsx)(Iw, { userYearInReview: t }),
            ],
          }),
        ],
      }),
    }),
  });
}
function Ow(e) {
  let { userYearInReview: t } = e;
  t.GetYear();
  let n = X(),
    r = Y(),
    i = cy(),
    a = t.GetPlayTimeStats().summary_stats?.total_achievements || 0,
    o = t.GetFilteredGameSummary()?.length || 0,
    s = t.GetPlayTimeStats().playtime_streak?.longest_consecutive_days || 0,
    c = t.GetPlayTimeStats().by_numbers?.achievements_pct || 0,
    l = t.GetPlayTimeStats().by_numbers?.games_played_pct || 0,
    u = t.GetPlayTimeStats().by_numbers?.game_streak_pct || 0,
    d = s > 0 && u > 0 && !_g();
  (c >= 99 && (c = 100),
    l >= 99 && (l = 100),
    u >= 99 && (u = 100),
    a == t.GetPlayTimeStats().by_numbers?.achievements_avg && (c = 50),
    o == t.GetPlayTimeStats().by_numbers?.games_played_avg && (l = 50),
    s == t.GetPlayTimeStats().by_numbers?.game_streak_avg && (u = 50),
    a == 0 && (c = 0),
    o == 0 && (l = 0),
    s == 0 && (u = 0));
  let [f, p] = R.useState(!1),
    [m, h] = R.useState(!1),
    [g, _] = R.useState(!1),
    v = R.useCallback(async (e) => {
      e && (p(!0), h(!0), _(!0));
    }, []),
    y = (0, B.jsx)(bw, {
      endValue: a,
      maxValue: (a * 100) / c,
      duration: i ? 2e3 : 0,
      startAnimation: f,
      delay: 500,
    }),
    ee = (0, B.jsx)(bw, {
      endValue: o,
      maxValue: (o * 100) / l,
      duration: i ? 2e3 : 0,
      startAnimation: m,
      delay: 700,
    }),
    b = (0, B.jsx)(bw, {
      endValue: s,
      maxValue: (s * 100) / u,
      duration: i ? 2e3 : 0,
      startAnimation: g,
      delay: 900,
    });
  return (0, B.jsxs)(`div`, {
    className: (0, z.default)(zC, r.PlayBehaviorContainer),
    children: [
      (0, B.jsx)(`div`, {
        className: zy,
        children: n(`#YIR_Compare_Title_Label`),
      }),
      (0, B.jsx)(`div`, {
        className: (0, z.default)(Vy, KC),
        children: n(`#YIR_Compare_Subtitle_Label`),
      }),
      (0, B.jsxs)(Sa, {
        onVisibilityChange: v,
        children: [
          (0, B.jsx)(kw, {
            progressLabel: n(
              a == 1
                ? `#YIR_Compare_PlayerProgress_Achievements_Single`
                : `#YIR_Compare_PlayerProgress_Achievements_Label`,
              y,
            ),
            userPercent: c,
            steamAverage: t.GetPlayTimeStats().by_numbers?.achievements_avg,
            progressIcon: (0, B.jsx)(Ew, {}),
          }),
          (0, B.jsx)(kw, {
            progressLabel: n(
              o == 1
                ? `#YIR_Compare_PlayerProgress_PlayedGames_Single`
                : `#YIR_Compare_PlayerProgress_PlayedGames_Label`,
              ee,
            ),
            userPercent: l,
            steamAverage: t.GetPlayTimeStats().by_numbers?.games_played_avg,
            progressIcon: (0, B.jsx)(Tw, {}),
          }),
          d &&
            (0, B.jsx)(kw, {
              progressLabel: n(
                s == 1
                  ? `#YIR_Compare_PlayerProgress_LongestStreak_Single`
                  : `#YIR_Compare_PlayerProgress_LongestStreak_Label`,
                b,
              ),
              userPercent: u,
              steamAverage: t.GetPlayTimeStats().by_numbers?.game_streak_avg,
              progressIcon: (0, B.jsx)(ww, {}),
            }),
        ],
      }),
      (0, B.jsx)(`div`, {
        className: iw,
        children: (0, B.jsx)(jw, { userYearInReview: t }),
      }),
    ],
  });
}
function kw(e) {
  let {
      progressLabel: t,
      steamAverage: n,
      progressIcon: r,
      userPercent: i,
    } = e,
    a = Y();
  return (
    (i = Bc(i, 0, 100)),
    (0, B.jsxs)($, {
      className: qC,
      bPauseAnimationsOffscreen: !0,
      children: [
        (0, B.jsx)(`div`, { className: $C, children: r }),
        (0, B.jsxs)(`div`, {
          className: tw,
          children: [
            (0, B.jsx)(`div`, {
              className: (0, z.default)(rw, a.ProgressLabel),
              children: t,
            }),
            (0, B.jsx)(`div`, {
              className: nw,
              children: (0, B.jsx)(`div`, {
                className: JC,
                children: (0, B.jsx)(`div`, {
                  className: (0, z.default)(
                    BC,
                    a.ProgressBarFilled,
                    a.ProgressBarFilledGradient,
                  ),
                  style: {
                    clipPath:
                      `polygon(0% 0, ` + i + `% 0%, ` + i + `% 100%, 0% 100%)`,
                  },
                  children: (0, B.jsxs)(`div`, {
                    className: VC,
                    children: [
                      (0, B.jsx)(`div`, { className: UC }),
                      (0, B.jsx)(`div`, { className: (0, z.default)(UC, HC) }),
                    ],
                  }),
                }),
              }),
            }),
            (0, B.jsx)(`div`, {
              className: YC,
              children:
                n &&
                (0, B.jsx)(`div`, {
                  className: `aKnZAgIhrq0-`,
                  children: L.Localize(
                    `#YIR_Compare_PlayerProgress_Steam_Avg`,
                    n,
                  ),
                }),
            }),
          ],
        }),
      ],
    })
  );
}
var Aw = {
  NewActive: `#YIR_Compare_NewGames_Flavor`,
  UsedActive: `#YIR_Compare_ComfortGames_Flavor`,
  OldActive: `#YIR_Compare_OldGames_Flavor`,
};
function jw(e) {
  let { userYearInReview: t } = e,
    n = t.GetYear(),
    r = Y(),
    i = cy(),
    a = r.new_games_color,
    o = r.used_games_color,
    s = r.old_games_color,
    [c, l] = (0, R.useState)(`NewActive`),
    u = [`NewActive`, `UsedActive`, `OldActive`],
    d = X(),
    f = t.GetGlobalGameplayDistribition(),
    p = {
      NewActive: f?.new_releases || 0,
      UsedActive: f?.recent_releases || 0,
      OldActive: f?.classic_releases || 0,
    },
    m = f && f.new_releases ? f.recent_cutoff_year : 7,
    h = m + 1,
    [g, _, v] = R.useMemo(() => {
      let e = t.GetGameAgeCounts([1, h]),
        n = e.reduce((e, t) => t + e, 0);
      if (n == 0) return [0, 0, 0];
      let r = e.map((e) => Math.floor((e * 100) / n)),
        i = 100 - r.reduce((e, t) => t + e, 0),
        a = e.map((e, t) => ({ decimal: ((e * 100) / n) % 1, index: t }));
      for (
        a = a.sort((e, t) => e.decimal - t.decimal);
        i > 0 && a.length > 0;
      ) {
        let e = a.pop();
        ((r[e.index] += 1), --i);
      }
      return r;
    }, [t, h]),
    y = { NewActive: g, UsedActive: _, OldActive: v },
    ee = {
      NewActive: d(`#YIR_Compare_NewGames_Desc_User`, n),
      UsedActive: d(`#YIR_Compare_ComfortGames_Desc_User`, m),
      OldActive: d(`#YIR_Compare_OldGames_Desc_User`, h),
    },
    b = {
      NewActive: L.Localize(`#YIR_Compare_NewGames_Desc_AvgSteam`, n),
      UsedActive: L.Localize(`#YIR_Compare_ComfortGames_Desc_AvgSteam`, m),
      OldActive: L.Localize(`#YIR_Compare_OldGames_Desc_AvgSteam`, h),
    },
    te = (0, R.useMemo)(() => {
      let e = [];
      return (
        e.push({ name: `new`, value: g > 0 ? g : 1 }),
        e.push({ name: `used`, value: _ > 0 ? _ : 1 }),
        e.push({ name: `old`, value: v > 0 ? v : 1 }),
        e
      );
    }, [g, _, v]);
  return (0, B.jsxs)(`div`, {
    className: (0, z.default)(aw, eC[c], r[c]),
    children: [
      (0, B.jsx)(`div`, {
        className: (0, z.default)(_w, r.GameNewnessTitle),
        children: L.LocalizeReact(
          `#YIR_Compare_Flavor_Title`,
          (0, B.jsx)(`div`, {}),
        ),
      }),
      (0, B.jsxs)(`div`, {
        className: ow,
        children: [
          (0, B.jsx)(Sw, {
            className: sw,
            bWrap: !0,
            nCount: u.length,
            nIndex: Cw(u.indexOf(c), u.length),
            onIndexChange: (e) => l(u[Cw(e, u.length)]),
            children: (0, B.jsx)(gm, {
              responsive: !0,
              style: { width: `100%`, aspectRatio: 1 },
              children: (0, B.jsxs)(dp, {
                data: te,
                dataKey: `value`,
                nameKey: `name`,
                cx: `50%`,
                cy: `50%`,
                innerRadius: `48%`,
                outerRadius: `92%`,
                fill: `#8884d8`,
                paddingAngle: 3,
                minAngle: 2,
                startAngle: 45,
                endAngle: 405,
                isAnimationActive: i,
                children: [
                  (0, B.jsx)(
                    Ze,
                    {
                      onMouseEnter: () => l(`NewActive`),
                      className: (0, z.default)(
                        cw,
                        c === `NewActive` && `DXcvT92GGo8-`,
                      ),
                      fill: a,
                      style:
                        c === `NewActive`
                          ? { opacity: `1` }
                          : { opacity: `0.75` },
                    },
                    `cell-1`,
                  ),
                  (0, B.jsx)(
                    Ze,
                    {
                      onMouseEnter: () => l(`UsedActive`),
                      className: (0, z.default)(
                        cw,
                        c === `UsedActive` && `DXcvT92GGo8-`,
                      ),
                      fill: o,
                      style:
                        c === `UsedActive`
                          ? { opacity: `1` }
                          : { opacity: `0.75` },
                    },
                    `cell-2`,
                  ),
                  (0, B.jsx)(
                    Ze,
                    {
                      onMouseEnter: () => l(`OldActive`),
                      className: (0, z.default)(
                        cw,
                        c === `OldActive` && `DXcvT92GGo8-`,
                      ),
                      fill: s,
                      style:
                        c === `OldActive`
                          ? { opacity: `1` }
                          : { opacity: `0.75` },
                    },
                    `cell-3`,
                  ),
                ],
              }),
            }),
          }),
          (0, B.jsx)(`div`, {
            className: uw,
            children: (0, B.jsxs)(`div`, {
              className: dw,
              children: [
                (0, B.jsxs)(`div`, {
                  className: (0, z.default)(
                    void 0,
                    r.UserData,
                    pw,
                    r.DataBox,
                    r.Background,
                  ),
                  children: [
                    (0, B.jsx)(`div`, {
                      className: (0, z.default)(
                        gw,
                        r.DataBoxArrow,
                        r.Background,
                      ),
                    }),
                    (0, B.jsxs)(`div`, {
                      className: (0, z.default)(mw, r.PercentageLabel, r.Color),
                      children: [
                        L.Localize(`#YIR_Compare_Percentage`, y[c]),
                        (0, B.jsx)(`div`, {
                          className: fw,
                          children: L.Localize(Aw[c]),
                        }),
                      ],
                    }),
                    (0, B.jsx)(`div`, {
                      className: (0, z.default)(
                        hw,
                        r.PercentageDescriptionLabel,
                        r.Color,
                      ),
                      children: ee[c],
                    }),
                  ],
                }),
                (0, B.jsxs)(`div`, {
                  className: (0, z.default)(
                    void 0,
                    r.SteamData,
                    pw,
                    r.DataBox,
                    r.Border,
                  ),
                  children: [
                    (0, B.jsx)(`div`, {
                      className: (0, z.default)(mw, r.PercentageLabel, r.Color),
                      children: L.Localize(`#YIR_Compare_Percentage`, p[c]),
                    }),
                    (0, B.jsx)(`div`, {
                      className: (0, z.default)(
                        hw,
                        r.PercentageDescriptionLabel,
                        r.Color,
                      ),
                      children: b[c],
                    }),
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
function Mw(e) {
  let { userYearInReview: t } = e,
    n = t.GetUserAggregateTagData(),
    r = cy(),
    { data: i } = An(A.LANGUAGE),
    a = X(),
    o = Y(),
    s = Nw(),
    c = n.map((e) => e.nPreSelectionWeight).sort((e, t) => t - e),
    l = n.map((e, t) => {
      let n = c.findIndex((t) => t - e.nPreSelectionWeight < 1e-5);
      return { subject: i && i[e.nTagId], A: (6 - n) * 10 + 2 * t + 0.5 };
    });
  if (l.length == 0) return null;
  let u = l.map((e, t) => (0, B.jsx)(`li`, { children: e.subject }, t));
  return (0, B.jsxs)(`div`, {
    className: (0, z.default)(TC, wC),
    children: [
      (0, B.jsx)(`div`, {
        className: LC,
        children: L.Localize(`#YIR_Spider_Title`),
      }),
      (0, B.jsx)(`div`, {
        className: (0, z.default)(RC, o.SectionDesc),
        children: a(`#YIR_Spider_Desc`, t.GetYear()),
      }),
      (0, B.jsx)(`div`, {
        className: EC,
        children: (0, B.jsxs)(ym, {
          responsive: !0,
          className: kC,
          style: { width: `100%`, height: `100%` },
          cx: `50%`,
          cy: `50%`,
          outerRadius: `70%`,
          data: l,
          children: [
            (0, B.jsx)(rf, {}),
            (0, B.jsx)(Tf, {
              tick: (0, B.jsx)(Pw, { bNumberedLabels: s }),
              dataKey: `subject`,
            }),
            (0, B.jsx)(om, {
              name: `tempRadar`,
              dataKey: `A`,
              stroke: `#8884d8`,
              fill: `#8884d8`,
              fillOpacity: 1,
              animationDuration: 2e3,
              isAnimationActive: r,
            }),
          ],
        }),
      }),
      s &&
        (0, B.jsxs)(`ol`, {
          className: `e5EFq580oLg-`,
          children: [` `, u, ` `],
        }),
    ],
  });
}
function Nw() {
  let [e, t] = (0, R.useState)(!1);
  return ((0, R.useEffect)(() => t(Oi() || window.innerWidth <= 300), []), e);
}
function Pw(e) {
  let { payload: t, x: n, verticalAnchor: r, bNumberedLabels: i, ...a } = e;
  return i
    ? (0, B.jsx)(`text`, {
        x: n,
        ...a,
        children: (0, B.jsx)(`tspan`, {
          x: n,
          dy: `20px`,
          children: t.index + 1,
        }),
      })
    : (0, B.jsx)(`svg`, {
        x: n - 85,
        ...a,
        width: `170px`,
        height: `100%`,
        children: (0, B.jsx)(`foreignObject`, {
          className: OC,
          dy: `20px`,
          width: `170`,
          height: `150`,
          children: (0, B.jsx)(`div`, { className: DC, children: t.value }),
        }),
      });
}
function Fw(e) {
  let t = e.GetRawStats().playtime_stats?.by_numbers;
  return t
    ? [
        [`#YIR_ByTheNum_Friends`, t.friends_added || 0],
        [`#YIR_ByTheNum_GiftsSent`, t.gifts_sent || 0],
        [`#YIR_ByTheNum_AwardsGiven`, t.loyalty_reactions || 0],
        [`#YIR_ByTheNum_Badges`, t.badges_earned || 0],
        [`#YIR_ByTheNum_Screenshots`, t.screenshots_shared || 0],
        [`#YIR_ByTheNum_Reviews`, t.written_reviews || 0],
        [`#YIR_ByTheNum_Posts`, t.forum_posts || 0],
        [`#YIR_ByTheNum_Guides`, t.guides_submitted || 0],
        [`#YIR_ByTheNum_GuideSubs`, t.guide_subscribers || 0],
        [`#YIR_ByTheNum_Workshops`, t.workshop_contributions || 0],
        [`#YIR_ByTheNum_WorkshopSubscribers`, t.workshop_subscribers || 0],
        [`#YIR_ByTheNum_WorkshopSubscriptions`, t.workshop_subscriptions || 0],
      ].sort((e, t) => t[1] - e[1])
    : [];
}
function Iw(e) {
  let { userYearInReview: t } = e,
    n = Fw(t);
  if (n.length == 0) return null;
  let r = n.map(([e, t]) =>
    (0, B.jsx)(Lw, { label: L.Localize(e), value: t }, e),
  );
  return (0, B.jsxs)(`div`, {
    className: (0, z.default)(void 0, wC),
    children: [
      (0, B.jsx)(`div`, {
        className: LC,
        children: L.Localize(`#YIR_ByTheNum_Title`),
      }),
      (0, B.jsx)(`div`, { className: jC, children: r }),
    ],
  });
}
function Lw(e) {
  let { label: t, value: n } = e,
    r = n ? N(n) : `-`;
  return (0, B.jsxs)(`div`, {
    className: (0, z.default)(MC, n == 0 && `MvmFmRp0gao-`),
    children: [
      (0, B.jsx)(`div`, { className: NC, children: t }),
      (0, B.jsx)(`div`, { className: FC }),
      (0, B.jsx)(`div`, { className: PC, children: r }),
    ],
  });
}
var Rw = `Wdvtmz-DIUA-`,
  zw = `_30hJH5z6jtk-`,
  Bw = `nFsP-fXNWUA-`,
  Vw = `c1gySWWvs3I-`;
function Hw(e) {
  let { userYearInReview: t } = e;
  if (j.is_support || j.accountid == t.GetAccountID()) {
    let e = t.GetSteamID(),
      n = t.GetYear();
    return (0, B.jsxs)(Tn, {
      rootMargin: `0px 0px 100% 0px`,
      children: [
        (0, B.jsx)(Uw, { steamid: e, year: n }),
        (0, B.jsx)(Gw, { steamid: e, year: n }),
      ],
    });
  }
  return null;
}
function Uw(e) {
  let { steamid: t, year: n } = e,
    { data: r } = r_(t);
  if (!r || r.is_not_member_of_any_group || !r.family_group) return null;
  let i = (r.family_group.members ?? [])
    .map((e) => e.steamid)
    .filter((e) => !!e && e !== t);
  return i.length == 0
    ? null
    : (0, B.jsxs)(`div`, {
        className: zw,
        children: [
          (0, B.jsx)(`div`, {
            className: Bw,
            children: L.Localize(`#YIR_FamilyShared`),
          }),
          (0, B.jsx)(`div`, {
            className: Vw,
            children: i.map((e) =>
              (0, B.jsx)(
                Kw,
                { steamid: e, year: n, ePrivacy: 3, bPrivacyOverride: !1 },
                `family_` + e,
              ),
            ),
          }),
        ],
      });
}
var Ww = 50;
function Gw(e) {
  let { steamid: t, year: n } = e,
    { isLoading: r, data: i } = t_(t, n),
    a = (0, R.useMemo)(
      () =>
        i
          ? [...i]
              .sort(
                (e, t) =>
                  (t.rt_privacy_updated ?? 0) - (e.rt_privacy_updated ?? 0),
              )
              .slice(0, Ww)
          : [],
      [i],
    ),
    o = (0, R.useMemo)(
      () => a.map((e) => new ko(e.steamid).GetAccountID()),
      [a],
    ),
    s = Pu(o);
  if (r || o?.length == 0 || !s) return null;
  let c = new Map();
  for (let e of s) e && e.steamid && c.set(e.steamid, e.persona_name ?? ``);
  return (
    a.sort((e, t) => c.get(e.steamid).localeCompare(c.get(t.steamid))),
    (0, B.jsxs)(`div`, {
      className: zw,
      children: [
        (0, B.jsx)(`div`, {
          className: Bw,
          children: L.Localize(`#YIR_FriendShared`),
        }),
        (0, B.jsx)(M, {
          className: Vw,
          "flow-children": `grid`,
          children: a
            .slice(0, Ww)
            .map((e) =>
              (0, B.jsx)(
                Kw,
                {
                  steamid: e.steamid,
                  ePrivacy: e.privacy_state,
                  year: n,
                  bPrivacyOverride: e.privacy_override,
                },
                `friendshare_` + e.steamid + `_` + n,
              ),
            ),
        }),
        !!j.is_support &&
          (0, B.jsx)(`div`, {
            style: {
              backgroundColor: `#461F28`,
              border: `1px solid #761F28`,
              padding: `4px`,
            },
            children: L.Localize(`#YIR_FriendShared_support`),
          }),
      ],
    })
  );
}
function Kw(e) {
  let { steamid: t, year: n, ePrivacy: r } = e,
    i = Y();
  return (0, B.jsx)(Xi, {
    href: `${A.STORE_BASE_URL}replay/${t}/${n}`,
    className: (0, z.default)({
      [void 0]: r == 1,
      [Rw]: !0,
      [i.FriendCtn]: !0,
    }),
    children: (0, B.jsx)(Ru, {
      accountID: new ko(t).GetAccountID(),
      bHideWhenNotAvailable: !0,
      bLink: !1,
    }),
  });
}
function qw(e) {
  return `${A.STORE_CDN_URL}public/images/yearinreview/${e}`;
}
var Jw = `cQe-oob-ixY-`,
  Yw = `O0T8iAiqtVc-`,
  Xw = `-HSFNuNAxB0-`,
  Zw = `pPwpUEnDT40-`,
  Qw = `WybyBqAhG6c-`,
  $w = `HQCtBTIpbLk-`,
  eT = `wM-niaYjtH0-`,
  tT = `r9Wf9Jk0-PQ-`,
  nT = `_5yy7oNmx6uo-`,
  rT = `tv7SmCaHL8c-`,
  iT = `QEvd6eyhjtk-`,
  aT = `D9ns95UQol0-`,
  oT = `VKJxuXZg9J4-`,
  sT = `_8fQsxmA8PSo-`,
  cT = `UNBAK8TydWc-`,
  lT = `qxLHCRfIBjM-`;
xw();
var uT = 100;
function dT(e) {
  let { userYearInReview: t } = e,
    n = cy(),
    r = t.GetPlayTimeStats(),
    i = r.total_stats,
    a = r.game_summary,
    o = X(),
    s = Y(),
    c = (0, R.useMemo)(() => {
      let e = [];
      return (
        typeof i.windows_playtime_percentagex100 == `number` &&
          i.windows_playtime_percentagex100 > uT &&
          e.push({
            id: `windows`,
            name: L.Localize(`#YIR_Platform_windows`),
            value: i.windows_playtime_percentagex100,
          }),
        typeof i.linux_playtime_percentagex100 == `number` &&
          i.linux_playtime_percentagex100 > uT &&
          e.push({
            id: `linux`,
            name: L.Localize(`#YIR_Platform_linux`),
            value: i.linux_playtime_percentagex100,
          }),
        typeof i.macos_playtime_percentagex100 == `number` &&
          i.macos_playtime_percentagex100 > uT &&
          e.push({
            id: `mac`,
            name: L.Localize(`#YIR_Platform_macos`),
            value: i.macos_playtime_percentagex100,
          }),
        typeof i.vr_playtime_percentagex100 == `number` &&
          i.vr_playtime_percentagex100 > uT &&
          e.push({
            id: `vr`,
            name: L.Localize(`#YIR_Platform_vr`),
            value: i.vr_playtime_percentagex100,
          }),
        typeof i.deck_playtime_percentagex100 == `number` &&
          i.deck_playtime_percentagex100 > uT &&
          e.push({
            id: `deck`,
            name: L.Localize(`#YIR_Platform_deck`),
            value: i.deck_playtime_percentagex100,
          }),
        typeof i.steam_machine_playtime_percentagex100 == `number` &&
          i.steam_machine_playtime_percentagex100 > uT &&
          e.push({
            id: `steam_machine`,
            name: L.Localize(`#YIR_Platform_steam_machine`),
            value: i.steam_machine_playtime_percentagex100,
          }),
        e
      );
    }, [i]),
    l = (0, R.useMemo)(() => {
      let e = [];
      return (
        typeof i.windows_playtime_percentagex100 == `number` &&
          i.windows_playtime_percentagex100 > uT &&
          e.push({
            id: `windows`,
            name: L.Localize(`#YIR_Platform_windows`),
            value: a.filter((e) => e.played_windows).length,
          }),
        typeof i.linux_playtime_percentagex100 == `number` &&
          i.linux_playtime_percentagex100 > uT &&
          e.push({
            id: `linux`,
            name: L.Localize(`#YIR_Platform_linux`),
            value: a.filter((e) => e.played_linux).length,
          }),
        typeof i.macos_playtime_percentagex100 == `number` &&
          i.macos_playtime_percentagex100 > uT &&
          e.push({
            id: `mac`,
            name: L.Localize(`#YIR_Platform_macos`),
            value: a.filter((e) => e.played_mac).length,
          }),
        typeof i.vr_playtime_percentagex100 == `number` &&
          i.vr_playtime_percentagex100 > uT &&
          e.push({
            id: `vr`,
            name: L.Localize(`#YIR_Platform_vr`),
            value: a.filter((e) => e.played_vr).length,
          }),
        typeof i.deck_playtime_percentagex100 == `number` &&
          i.deck_playtime_percentagex100 > uT &&
          e.push({
            id: `deck`,
            name: L.Localize(`#YIR_Platform_deck`),
            value: a.filter((e) => e.played_deck).length,
          }),
        typeof i.steam_machine_playtime_percentagex100 == `number` &&
          i.steam_machine_playtime_percentagex100 > uT &&
          e.push({
            id: `steam_machine`,
            name: L.Localize(`#YIR_Platform_steam_machine`),
            value: a.filter((e) => e.played_steam_machine).length,
          }),
        e
      );
    }, [i, a]);
  if (c.length < 2) return null;
  let u = xT(i);
  return (0, B.jsxs)($, {
    className: (0, z.default)(Ov, s.PlatformChartsCtn),
    bPauseAnimationsOffscreen: !0,
    children: [
      !!s.platform_aurora && (0, B.jsx)(gT, { rgData: c, themeStyles: s }),
      (0, B.jsxs)(`div`, {
        className: (0, z.default)(Z, kv),
        children: [
          (0, B.jsx)(`div`, { className: zy, children: o(`#YIR_Platform`) }),
          (0, B.jsxs)(`div`, {
            className: Av,
            children: [
              (0, B.jsxs)(`div`, {
                className: jv,
                children: [
                  (0, B.jsx)(`div`, {
                    className: Iv,
                    children: L.Localize(`#YIR_Platform_playtime`),
                  }),
                  (0, B.jsx)(hT, {
                    rgData: c,
                    fnRenderTooltip: pT,
                    children: (e, t, r) =>
                      (0, B.jsxs)(gm, {
                        responsive: !0,
                        style: { width: `100%`, aspectRatio: 1 },
                        children: [
                          (0, B.jsx)(dp, {
                            data: c,
                            dataKey: `value`,
                            nameKey: `name`,
                            cx: `50%`,
                            cy: `50%`,
                            innerRadius: `40%`,
                            outerRadius: `80%`,
                            fill: `#8884d8`,
                            paddingAngle: 1,
                            onMouseEnter: e,
                            onMouseLeave: t,
                            isAnimationActive: n,
                            children: c.map((e, t) =>
                              (0, B.jsx)(
                                Ze,
                                { fill: s[`pie_${e.id}`], style: fT(t, r) },
                                `cell-${t}`,
                              ),
                            ),
                          }),
                          (0, B.jsx)(fd, {}),
                        ],
                      }),
                  }),
                ],
              }),
              (0, B.jsxs)(`div`, {
                className: jv,
                children: [
                  (0, B.jsx)(`div`, {
                    className: Iv,
                    children: L.Localize(`#YIR_Platform_games`),
                  }),
                  (0, B.jsx)(hT, {
                    rgData: l,
                    fnRenderTooltip: mT,
                    children: (e, t, r) =>
                      (0, B.jsxs)(gm, {
                        responsive: !0,
                        style: { width: `100%`, aspectRatio: 1 },
                        children: [
                          (0, B.jsx)(dp, {
                            data: l,
                            dataKey: `value`,
                            nameKey: `name`,
                            cx: `50%`,
                            cy: `50%`,
                            innerRadius: `40%`,
                            outerRadius: `80%`,
                            fill: `#82ca9d`,
                            paddingAngle: 1,
                            onMouseEnter: e,
                            onMouseLeave: t,
                            isAnimationActive: n,
                            children: l.map((e, t) =>
                              (0, B.jsx)(
                                Ze,
                                { fill: s[`pie_${e.id}`], style: fT(t, r) },
                                `cell-${t}`,
                              ),
                            ),
                          }),
                          (0, B.jsx)(fd, {}),
                        ],
                      }),
                  }),
                ],
              }),
            ],
          }),
          (u.bDeck || u.bSteamMachine || u.bVR) &&
            (0, B.jsx)(`div`, {
              className: (0, z.default)(`jKX9urC1MxY-`, `_2fuIOljIHpg-`),
              children: o(`#YIR_Platform_DiveIn`),
            }),
        ],
      }),
    ],
  });
}
function fT(e, t) {
  return {
    opacity: t === null || e === t ? 1 : 0.35,
    transition: `opacity 0.15s ease`,
  };
}
function pT(e) {
  return (0, B.jsxs)(B.Fragment, {
    children: [e.name, `: `, L.Localize(`#YIR_Percent_Playtime`, py(e.value))],
  });
}
function mT(e) {
  return (0, B.jsx)(B.Fragment, {
    children: L.Localize(
      e.value === 1
        ? `#YIR_Platform_gamesplays_tooltip`
        : `#YIR_Platform_gamesplays_tooltip_Plural`,
      N(e.value),
      e.name,
    ),
  });
}
function hT(e) {
  let { rgData: t, fnRenderTooltip: n, children: r } = e,
    [i, a] = (0, R.useState)(null),
    [o, s] = (0, R.useState)(`mouse`),
    c = (0, R.useRef)(null),
    l = (e) => {
      let t = c.current;
      if (!t || e.pointerType !== `mouse`) return;
      s(`mouse`);
      let n = e.currentTarget.getBoundingClientRect(),
        r = e.clientX - n.left;
      (t.style.setProperty(`--x`, `${r}px`),
        t.style.setProperty(`--y`, `${e.clientY - n.top}px`),
        t.classList.toggle(Pv, r > n.width / 2));
    },
    u = i === null ? void 0 : t[i],
    d = o === `touch` && !!u;
  return (
    (0, R.useEffect)(() => {
      if (!d) return;
      let e = () => a(null);
      return (
        window.addEventListener(`scroll`, e, { passive: !0, once: !0 }),
        () => window.removeEventListener(`scroll`, e)
      );
    }, [d]),
    (0, B.jsxs)(Sw, {
      className: Mv,
      bWrap: !0,
      nCount: t.length,
      nIndex: i === null ? null : Cw(i, t.length),
      onIndexChange: (e) => a(Cw(e, t.length)),
      onGamepadFocus: () => {
        (s(`gamepad`), a(0));
      },
      onGamepadBlur: () => a(null),
      onPointerDown: (e) => s(e.pointerType === `mouse` ? `mouse` : `touch`),
      onPointerMove: l,
      onMouseLeave: () => a(null),
      children: [
        r(
          (e, t) => a(t),
          () => a(null),
          i,
        ),
        (0, B.jsx)(`div`, {
          ref: c,
          className: (0, z.default)(Nv, o !== `mouse` && `mWOJ906XyS0-`),
          hidden: !u,
          children: u && (0, B.jsx)(Vo, { children: n(u) }),
        }),
      ],
    })
  );
}
function gT(e) {
  let { rgData: t, themeStyles: n } = e,
    r = t.reduce((e, t) => e + t.value, 0),
    i = [...t].sort((e, t) => t.value - e.value);
  return (0, B.jsx)(`div`, {
    className: Lv,
    "aria-hidden": !0,
    children: i.map((e, t) => {
      let i = _T[t % _T.length],
        a = r > 0 ? e.value / r : 0,
        o = {
          "--color": n[`pie_${e.id}`],
          "--size": `${30 + 60 * Math.sqrt(a)}vw`,
          "--left": `${i.left}%`,
          "--top": `${i.top}%`,
          animationDuration: `${24 + t * 7}s`,
          animationDelay: `${-t * 5}s`,
        };
      return (0, B.jsx)(
        `div`,
        { className: (0, z.default)(Rv, D_[`AuroraDrift${t % 3}`]), style: o },
        e.id,
      );
    }),
  });
}
var _T = [
  { left: 28, top: 40 },
  { left: 74, top: 62 },
  { left: 55, top: 18 },
  { left: 18, top: 82 },
  { left: 86, top: 22 },
  { left: 48, top: 88 },
];
function vT(e) {
  let { userYearInReview: t } = e;
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(dT, { userYearInReview: t }),
      (0, B.jsx)(ST, { userYearInReview: t }),
    ],
  });
}
function yT(e) {
  let { userYearInReview: t, strClassName: n, nYear: r } = e,
    i = t.GetRawStats(),
    a = X(),
    o = a(`#YIR_TopGames_deck_subtitle`),
    {
      nTotalGames: s,
      nTotalSessions: c,
      nTotalPercentage: l,
    } = (0, R.useMemo)(() => Cg(i, `deck`), [i]),
    { rgResults: u } = (0, R.useMemo)(() => yg(t, `deck`, 5, l), [t, l]),
    d = Number(Math.round(l / 100).toFixed(0)),
    f = a(`#YIR_TopGames_deck_new`);
  d > 50 && (f = a(`#YIR_TopGames_deck_mostly`));
  let p = (0, R.useRef)(null),
    m = wi((e) => {
      p.current &&
        p.current.style.setProperty(
          `--contentSize`,
          `${e.contentRect.width}px`,
        );
    }),
    [h, g] = R.useState(!1),
    _ = cy(),
    v = R.useCallback((e) => {
      e && g(!0);
    }, []),
    y = (0, B.jsx)(bw, {
      endValue: s,
      duration: _ ? 2e3 : 0,
      startAnimation: h,
    }),
    ee = (0, B.jsx)(bw, {
      endValue: c,
      duration: _ ? 2e3 : 0,
      startAnimation: h,
    }),
    b = (0, R.useRef)(null);
  return (
    Nu(b),
    (0, R.useEffect)(() => {
      _ ? b.current?.play().catch(() => {}) : b.current?.pause();
    }, [_]),
    (0, B.jsxs)(`div`, {
      className: (0, z.default)(n, Q.PlatformContentsCtn, iT),
      ref: p,
      children: [
        (0, B.jsx)(`div`, {
          className: (0, z.default)(Q.SectionTitle, cT),
          children: f,
        }),
        (0, B.jsxs)(`div`, {
          className: lT,
          ref: m,
          children: [
            (0, B.jsxs)(`div`, {
              className: rT,
              children: [
                (0, B.jsxs)(Sa, {
                  onVisibilityChange: v,
                  className: (0, z.default)(Z, Q.StatsRow, oT),
                  children: [
                    (0, B.jsxs)(`div`, {
                      className: Q.StatBlock,
                      children: [
                        (0, B.jsx)(`div`, { className: Q.BigNum, children: y }),
                        (0, B.jsx)(`div`, {
                          className: Q.StatDescription,
                          children: L.LocalizePlural(`#YIR_NewLine_Games`, s),
                        }),
                      ],
                    }),
                    (0, B.jsxs)(`div`, {
                      className: Q.StatBlock,
                      children: [
                        (0, B.jsx)(`div`, {
                          className: Q.BigNum,
                          children: ee,
                        }),
                        (0, B.jsx)(`div`, {
                          className: Q.StatDescription,
                          children: L.LocalizePlural(`#YIR_NewLine_Session`, c),
                        }),
                      ],
                    }),
                    (0, B.jsx)(Ix, { percentVal: l, subToken: `#YIR_NewLine` }),
                  ],
                }),
                !1,
                (0, B.jsx)($, {
                  className: bv,
                  children: (0, B.jsx)(Nx, {
                    rgGamePercentages: u,
                    category: `deck`,
                  }),
                }),
              ],
            }),
            (0, B.jsxs)(`video`, {
              className: Jw,
              poster: `https://cdn.akamai.steamstatic.com/store/promo/replay2023/yirDeckGamesPoster.jpg`,
              playsInline: !0,
              loop: !0,
              muted: !0,
              autoPlay: _,
              controls: !1,
              ref: b,
              children: [
                (0, B.jsx)(`source`, {
                  src: `https://cdn.akamai.steamstatic.com/store/promo/replay2023/yirDeckGamesExport.webm`,
                  type: `video/webm`,
                }),
                (0, B.jsx)(`source`, {
                  src: `https://cdn.akamai.steamstatic.com/store/promo/replay2023/yirDeckGamesExport.mp4`,
                  type: `video/mp4`,
                }),
              ],
            }),
          ],
        }),
        (0, B.jsx)(`div`, {
          className: (0, z.default)(Q.Disclaimer, sT),
          children: o,
        }),
      ],
    })
  );
}
function bT(e) {
  let { userYearInReview: t } = e,
    n = t.GetRawStats(),
    r = X(),
    {
      nTotalGames: i,
      nTotalSessions: a,
      nTotalPercentage: o,
    } = (0, R.useMemo)(() => Cg(n, `steam_machine`), [n]),
    { rgResults: s } = (0, R.useMemo)(
      () => yg(t, `steam_machine`, 5, o),
      [t, o],
    ),
    c = Number(Math.round(o / 100).toFixed(0)),
    l = r(`#YIR_TopGames_steam_machine_new`);
  c > 50 && (l = r(`#YIR_TopGames_steam_machine_mostly`));
  let u = (0, R.useRef)(null),
    d = wi((e) => {
      u.current &&
        u.current.style.setProperty(
          `--contentSize`,
          `${e.contentRect.width}px`,
        );
    }),
    [f, p] = R.useState(!1),
    m = cy(),
    h = R.useCallback((e) => {
      e && p(!0);
    }, []),
    g = (0, B.jsx)(bw, {
      endValue: i,
      duration: m ? 2e3 : 0,
      startAnimation: f,
    }),
    _ = (0, B.jsx)(bw, {
      endValue: a,
      duration: m ? 2e3 : 0,
      startAnimation: f,
    });
  return (0, B.jsxs)(`div`, {
    className: (0, z.default)(Q.PlatformContentsCtn, aT),
    children: [
      (0, B.jsx)(`div`, {
        className: (0, z.default)(Q.SectionTitle, cT),
        children: l,
      }),
      (0, B.jsxs)(`div`, {
        className: lT,
        ref: d,
        children: [
          (0, B.jsxs)(Sa, {
            onVisibilityChange: h,
            className: (0, z.default)(Z, Q.StatsRow),
            children: [
              (0, B.jsxs)(`div`, {
                className: Q.StatBlock,
                children: [
                  (0, B.jsx)(`div`, { className: Q.BigNum, children: g }),
                  (0, B.jsx)(`div`, {
                    className: Q.StatDescription,
                    children: L.LocalizePlural(`#YIR_NewLine_Games`, i),
                  }),
                ],
              }),
              (0, B.jsxs)(`div`, {
                className: Q.StatBlock,
                children: [
                  (0, B.jsx)(`div`, { className: Q.BigNum, children: _ }),
                  (0, B.jsx)(`div`, {
                    className: Q.StatDescription,
                    children: L.LocalizePlural(`#YIR_NewLine_Session`, a),
                  }),
                ],
              }),
              (0, B.jsx)(Ix, { percentVal: o, subToken: `#YIR_NewLine` }),
            ],
          }),
          (0, B.jsx)($, {
            className: Sv,
            children: (0, B.jsx)(Nx, {
              rgGamePercentages: s,
              category: `steam_machine`,
            }),
          }),
        ],
      }),
      (0, B.jsxs)(`div`, {
        className: Xw,
        children: [
          (0, B.jsx)(`img`, { src: qw(`SteamMachineDevice.png?v=2`), alt: `` }),
          (0, B.jsxs)(`div`, {
            className: Zw,
            children: [
              (0, B.jsx)(`div`, {
                className: Qw,
                children: (0, B.jsx)(`div`, { className: tT }),
              }),
              (0, B.jsx)(`div`, {
                className: $w,
                children: (0, B.jsx)(`div`, {
                  className: eT,
                  children: (0, B.jsx)(`div`, { className: nT }),
                }),
              }),
            ],
          }),
        ],
      }),
      (0, B.jsx)(`img`, {
        className: (0, z.default)(Jw, Yw),
        src: qw(`SteamMachineBackground.png?v=2`),
        alt: ``,
      }),
    ],
  });
}
function xT(e) {
  return {
    bDeck:
      typeof e.deck_playtime_percentagex100 == `number` &&
      e.deck_playtime_percentagex100 > 100,
    bSteamMachine:
      typeof e.steam_machine_playtime_percentagex100 == `number` &&
      e.steam_machine_playtime_percentagex100 > 100,
    bVR:
      typeof e.vr_playtime_percentagex100 == `number` &&
      e.vr_playtime_percentagex100 > 100,
  };
}
function ST(e) {
  let { userYearInReview: t } = e,
    n = t.GetYear(),
    r = X(),
    i = t.GetPlayTimeStats().total_stats,
    a = i.controller_playtime_percentagex100,
    o = i.controller_sessions,
    s = !1;
  a > 7e3 && (s = !0);
  let c = xT(i);
  return (0, B.jsxs)(Tn, {
    rootMargin: `0px 0px 100% 0px`,
    children: [
      !!c.bDeck &&
        (0, B.jsx)($, {
          className: (0, z.default)(Q.Section, Q.Deck),
          children: (0, B.jsx)(yT, { userYearInReview: t, nYear: n }),
        }),
      !!c.bSteamMachine &&
        (0, B.jsx)($, {
          className: (0, z.default)(Q.Section, Q.SteamMachine),
          bPauseAnimationsOffscreen: !0,
          children: (0, B.jsx)(bT, { userYearInReview: t }),
        }),
      !!c.bVR &&
        (0, B.jsx)($, {
          className: (0, z.default)(Q.Section, Q.VR),
          children: (0, B.jsx)(Ax, {
            category: `vr`,
            userYearInReview: t,
            bgImageURL: qw(`vr_background6.webp`),
            title: r(`#YIR_TopGames_vr`),
            subTitle: void 0,
          }),
        }),
      (a > 1e3 || (a >= 100 && o >= 10)) &&
        (0, B.jsx)($, {
          className: (0, z.default)(Q.Section, Q.Controller),
          children: (0, B.jsx)(Ax, {
            category: `controller`,
            userYearInReview: t,
            title: r(
              s ? `#YIR_TopGames_controllerMost` : `#YIR_TopGames_controller`,
              py(a),
            ),
            subTitle: r(
              `#YIR_Platform_subtitle_controller`,
              L.Localize(`#YIR_Platform_controller_forsubtitle`),
            ),
          }),
        }),
      n >= 2024 &&
        (0, B.jsx)(I, { children: (0, B.jsx)(CT, { userYearInReview: t }) }),
    ],
  });
}
function CT(e) {
  let { userYearInReview: t } = e,
    n = X(),
    [r, i] = (0, R.useMemo)(
      () => [
        t
          .GetDemoByPlaytime()
          .filter(Boolean)
          .map((e) => e.total_playtime_percentagex100)
          .reduce((e, t) => e + t, 0),
        t
          .GetPlaytestByPlaytime()
          .filter(Boolean)
          .map((e) => e.total_playtime_percentagex100)
          .reduce((e, t) => e + t, 0),
      ],
      [t],
    );
  return (0, B.jsxs)(B.Fragment, {
    children: [
      r > 100 &&
        (0, B.jsxs)($, {
          className: (0, z.default)(Q.Section, Q.Demo),
          children: [
            (0, B.jsx)(`div`, { className: Q.BG_Demo }),
            (0, B.jsx)(Ax, {
              category: `demo`,
              userYearInReview: t,
              title: n(`#YIR_TopGames_demo`),
              subTitleTokenIfMax: `#YIR_TopGames_demoMax`,
            }),
          ],
        }),
      i > 100 &&
        (0, B.jsxs)($, {
          className: (0, z.default)(Q.Section, Q.Playtest),
          children: [
            (0, B.jsx)(`div`, { className: Q.BG_Playtest }),
            (0, B.jsx)(Ax, {
              category: `playtest`,
              userYearInReview: t,
              title: n(`#YIR_TopGames_playtest`),
              subTitleTokenIfMax: `#YIR_TopGames_playtestMax`,
            }),
          ],
        }),
    ],
  });
}
var wT = `Zyx-HjZHUjo-`,
  TT = `_1lcI3rMkINQ-`,
  ET = `qHBQax2jUhc-`,
  DT = `O1K2KPMCdBU-`,
  OT = `vNi0RlyomPM-`,
  kT = `TX-ZbWuG6nU-`,
  AT = `IrsybK-NCqg-`,
  jT = `-cwbu3H1bWI-`,
  MT = `N6MvnixTrWs-`,
  NT = `jYZcHfHVJ7Q-`,
  PT = `pMnJje5ddJk-`,
  FT = `_2hCwBXP7Dak-`,
  IT = `yvIttucwtMQ-`,
  LT = `yy3vzELgSfc-`,
  RT = `SOTrGkaPWt0-`,
  zT = `ttuzGl2s44c-`;
function BT(e) {
  let { userYearInReview: t } = e;
  if (_g()) return null;
  let n = t.GetPlayTimeStats().playtime_streak;
  return !n ||
    (typeof n.longest_consecutive_days == `number` &&
      n.longest_consecutive_days < 5)
    ? null
    : (0, B.jsx)(VT, { ...e, longestStreak: n });
}
function VT(e) {
  let { userYearInReview: t, longestStreak: n } = e,
    r = X(),
    i = hy(),
    a = Y(),
    o = cy(),
    [s, c] = R.useState(!1),
    l = R.useCallback((e) => {
      e && c(!0);
    }, []),
    [u, d] = R.useState(!1),
    f = R.useCallback((e) => {
      e &&
        window.setTimeout(() => {
          d(!0);
        }, 30);
    }, []),
    [p, m] = R.useState(!1),
    h = n.streak_games.length > 12 && !p,
    g = h
      ? n.streak_games.sort((e, t) => e.appid - t.appid).slice(0, 12)
      : n.streak_games.sort((e, t) => e.appid - t.appid),
    _ = g.map((e) => e.appid),
    v = n.streak_games.length,
    y = n.longest_consecutive_days ?? 0,
    ee = v === 1 ? n.streak_games[0] : void 0,
    b = ee ? t.GetGameSummaryForApp(ee.appid) : void 0,
    te = HT(b),
    { item: ne } = u_(te == null ? ee?.appid : b?.parent_appid),
    x = ne?.info.visible ? ne.info.name : void 0;
  x && te == 1
    ? (x = L.Localize(
        `#YIR_Longest_Streak_Game_ChildType`,
        x,
        L.Localize(`#YIR_Played_Demo`),
      ))
    : x &&
      te == 12 &&
      (x = L.Localize(
        `#YIR_Longest_Streak_Game_ChildType`,
        x,
        L.Localize(`#YIR_Played_PlayTest`),
      ));
  let re;
  return (
    (re =
      v > 1
        ? r(`#YIR_Longest_Streak_Games`, N(v))
        : x
          ? r(`#YIR_Longest_Streak_Games_Singular_Name`, x)
          : r(`#YIR_Longest_Streak_Games_Singular`)),
    (0, B.jsxs)(`div`, {
      className: (0, z.default)(qv, MT, wT, a.Section),
      children: [
        (0, B.jsx)(`div`, {
          className: (0, z.default)(zT, a.LongestStreakBgImage),
        }),
        (0, B.jsxs)(`div`, {
          className: Z,
          children: [
            (0, B.jsxs)(`div`, {
              className: TT,
              children: [
                (0, B.jsx)(Sa, {
                  className: ET,
                  onVisibilityChange: l,
                  children: r(
                    `#YIR_Longest_Streak_Title`,
                    (0, B.jsx)(bw, {
                      className: OT,
                      endValue: y,
                      duration: o ? 2e3 : 0,
                      startAnimation: s,
                    }),
                  ),
                }),
                (0, B.jsxs)($, {
                  className: PT,
                  children: [
                    (0, B.jsx)(`div`, { className: DT }),
                    (0, B.jsx)(`div`, {
                      className: (0, z.default)(FT, a.StreakSizeFullBar),
                    }),
                    (0, B.jsx)(`div`, {
                      className: (0, z.default)({ [LT]: !0, [RT]: y < 40 }),
                      children: (0, B.jsx)(UT, { nDays: y - 1 }),
                    }),
                    (0, B.jsx)(`div`, { className: DT }),
                  ],
                }),
                (0, B.jsxs)($, {
                  className: kT,
                  children: [
                    (0, B.jsx)(`div`, {
                      className: void 0,
                      children: i(n.rtime_start ?? 0),
                    }),
                    (0, B.jsx)(`div`, {
                      className: void 0,
                      children: i((n.rtime_start ?? 0) + y * 24 * 60 * 60),
                    }),
                  ],
                }),
              ],
            }),
            (0, B.jsxs)(Sa, {
              onVisibilityChange: f,
              className: (0, z.default)(Uv, AT),
              children: [
                (0, B.jsx)(`div`, {
                  className: (0, z.default)(jT, u && `JoDLfdcjJPY-`),
                  children: re,
                }),
                (0, B.jsx)(`div`, {
                  className: (0, z.default)(NT),
                  children: (0, B.jsx)(M, {
                    "flow-children": `grid`,
                    className: (0, z.default)(Wv, Gv, u && `c42w8bI3Dx0-`),
                    children: g.map((e, n) => {
                      let r = t.GetGameSummaryForApp(e.appid);
                      return (0, B.jsx)(
                        Px,
                        {
                          appid: e.appid,
                          index: n,
                          loading: `lazy`,
                          rgAppIDs: _,
                          nParentAppID: r?.parent_appid,
                          eChildType: HT(r),
                        },
                        `longest_` + e.appid,
                      );
                    }),
                  }),
                }),
              ],
            }),
            h &&
              (0, B.jsx)(`div`, {
                className: `z4JPVbkRELk-`,
                children: (0, B.jsx)(Tr, {
                  type: `button`,
                  className: `dUBouRPf5BM-`,
                  onClick: () => m(!0),
                  children: L.Localize(`#YIR_ShowMore`),
                }),
              }),
          ],
        }),
      ],
    })
  );
}
function HT(e) {
  if (e?.demo) return 1;
  if (e?.playtest) return 12;
}
function UT(e) {
  let { nDays: t } = e,
    n = [];
  if (t > 0) {
    for (let e = 0; e < t + 2; ++e)
      n.push((0, B.jsx)(`div`, { className: IT }, `DrawNDivForStreakDays` + e));
    return (0, B.jsx)(B.Fragment, { children: n });
  }
  return null;
}
var WT = `qdYD-Nli-BU-`,
  GT = `ocrq1-0nW8Y-`,
  KT = `uvsrpXUQL6E-`,
  qT = `JSoZ402xLkY-`;
function JT(e) {
  let { steamid: t, year: n } = e,
    r = Y(),
    { rgOtherYears: i } = c_(),
    a = X();
  return i.length === 0
    ? null
    : (0, B.jsxs)(`div`, {
        className: WT,
        children: [
          (0, B.jsx)(`div`, {
            className: (0, z.default)(GT, r.OtherYearsHeader),
            children: a(`#YearInReview_OtherYearLinks_Header`),
          }),
          (0, B.jsx)(`div`, {
            className: (0, z.default)(KT, r.OtherYearLinks),
            children: i.map((e) =>
              (0, B.jsx)(
                Xi,
                {
                  href: `${A.STORE_BASE_URL}replay/${t}/${e}?src=8`,
                  className: (0, z.default)(qT, r.OtherYearLink),
                  children: e,
                },
                e,
              ),
            ),
          }),
        ],
      });
}
var YT = `ql9xSqCdaH0-`,
  XT = `_4VGlfPCdHxg-`,
  ZT = `j8A4NpxJ0t0-`,
  QT = `wzkr-U2Espw-`,
  $T = `_3K3tDOC4GJc-`,
  eE = `F8tObD0Db8k-`,
  tE = `_74rjTvdFGHA-`,
  nE = `PzQjhUmqibw-`,
  rE = `IvgYPzwuDSc-`,
  iE = `_2-Cr-SQJps0-`,
  aE = `CnI2waDfQ34-`,
  oE = `0123456789abcdef`,
  sE = `bcdfghjkmnpqrtvw`;
function cE(e, t, n) {
  return Array.from(e, (e) => {
    let r = t.indexOf(e);
    return r >= 0 ? n[r] : e;
  }).join(``);
}
function lE(e) {
  return e ? cE(new ko(e).GetAccountID().toString(16), oE, sE) : ``;
}
var uE = `_4l4anUhp9Yk-`,
  dE = `usmhQgb8mT8-`,
  fE = `QHlcNutGAY8-`,
  pE = `NBE1u5ejot0-`,
  mE = `d8A-ufOpK8U-`,
  hE = `Gj-rYsdvndw-`;
function gE(e, t) {
  let n = Vg(e, t),
    { mutateAsync: r } = Hg(e, t),
    [i, a] = (0, R.useState)(``);
  return {
    privacyState: n,
    bCanShare: n === 3 || n === 2,
    fnSetPrivacyState: async (e) => {
      if (e === n) return;
      a(``);
      let { eResult: t } = await r(e);
      t != 1 && a(vE(t));
    },
    strError: i,
  };
}
var _E = [
  { eState: 1, strToken: `#YIR_ShareVisbility_Private` },
  { eState: 2, strToken: `#YIR_ShareVisbility_FriendsOnly` },
  { eState: 3, strToken: `#YIR_ShareVisbility_Public` },
];
function vE(e) {
  switch (e) {
    case 10:
      return `Servers are busy, please try again later`;
    default:
      return ``;
  }
}
function yE(e) {
  return `y${e % 100}`;
}
function bE(e) {
  Reflect.get(window, `ReactNativeWebView`)?.postMessage?.(JSON.stringify(e));
}
function xE(e) {
  let { steamid: t, nYear: n, onClose: r } = e,
    [i, a] = (0, R.useState)(() => fo(A.LANGUAGE)),
    [o, s] = (0, R.useState)(null),
    c = Za(i),
    { isLoading: l, data: u } = a_(t, n, c),
    d = gE(t, n),
    f = (0, R.useMemo)(() => {
      let e = new URL(`https://s.team/${yE(n)}/${lE(t)}`);
      return (e.searchParams.set(`l`, c), e.href);
    }, [n, t, c]),
    p = (0, R.useMemo)(() => u?.map((e) => e.name ?? ``) ?? [], [u]),
    m = u?.find((e) => e.name === o) ?? u?.[0],
    h = m ? `${A.BASE_URL_SHARED_CDN}social_sharing/${m.url_path}` : void 0,
    g = () => {
      (r(),
        Pl((0, B.jsx)(En, { eventLink: f }), window, {
          strTitle: L.Localize(`#YIR_ShareModal_ShareOnFriendsActivity`),
        }));
    },
    _ = (e) => {
      if (!p.length || !m) return;
      let t = p.indexOf(m.name ?? ``);
      s(p[(t + e + p.length) % p.length]);
    };
  return (0, B.jsx)(nn, {
    onClose: r,
    navID: `YIRShareModal`,
    strTitle: L.Localize(`#YIR_ShareModal_Title`),
    className: uE,
    children: (0, B.jsxs)(Fa, {
      className: dE,
      navProps: {
        onButtonDown: ({ detail: { button: e } }) => {
          e === _o.BUMPER_LEFT ? _(-1) : e === _o.BUMPER_RIGHT && _(1);
        },
      },
      children: [
        (0, B.jsxs)(Rr, {
          direction: `column`,
          gap: `3`,
          className: fE,
          children: [
            (0, B.jsxs)(Rr, {
              className: hE,
              align: `center`,
              justify: `center`,
              children: [
                l && (0, B.jsx)(wu, {}),
                !l &&
                  !h &&
                  (0, B.jsx)(bi, {
                    align: `center`,
                    contrast: `description`,
                    children: L.Localize(
                      `#YIR_ShareModal_FailedToGenerateImages`,
                    ),
                  }),
                !l &&
                  h &&
                  (0, B.jsx)(
                    `img`,
                    { className: `bNxNyhTNU4I-`, src: h, alt: CE(m?.name) },
                    h,
                  ),
                p.length > 1 &&
                  (0, B.jsxs)(B.Fragment, {
                    children: [
                      (0, B.jsx)(`div`, {
                        className: (0, z.default)(
                          `j2-nyWninRI-`,
                          `HnQ8wx65uNM-`,
                        ),
                        children: (0, B.jsx)(rn, {
                          color: `dull`,
                          focusable: !1,
                          title: L.Localize(`#YIR_ShareModal_PrevFormat`),
                          onClick: () => _(-1),
                          children: (0, B.jsx)(Ta, { direction: `left` }),
                        }),
                      }),
                      (0, B.jsx)(`div`, {
                        className: (0, z.default)(
                          `j2-nyWninRI-`,
                          `LXlI8Qhz-5k-`,
                        ),
                        children: (0, B.jsx)(rn, {
                          color: `dull`,
                          focusable: !1,
                          title: L.Localize(`#YIR_ShareModal_NextFormat`),
                          onClick: () => _(1),
                          children: (0, B.jsx)(Ta, { direction: `right` }),
                        }),
                      }),
                    ],
                  }),
              ],
            }),
            p.length > 1 &&
              (0, B.jsx)(Rr, {
                justify: `center`,
                children: (0, B.jsx)(DE, {
                  options: p,
                  value: m?.name ?? null,
                  onValueChange: s,
                  getOptionLabel: SE,
                }),
              }),
            m &&
              (0, B.jsx)(`div`, {
                className: `IOvJyQCy1vA-`,
                children: p.map((e) =>
                  (0, B.jsx)(
                    bi,
                    {
                      as: `div`,
                      size: `1`,
                      align: `center`,
                      contrast: `description`,
                      className: e === m.name ? void 0 : `qc-9rz4oRx0-`,
                      "aria-hidden": e !== m.name,
                      children: CE(e),
                    },
                    e,
                  ),
                ),
              }),
          ],
        }),
        (0, B.jsxs)(Rr, {
          direction: `column`,
          gap: `5`,
          className: pE,
          children: [
            (0, B.jsx)(OE, { privacy: d }),
            (0, B.jsx)(kE, { shareUrl: f, bCanShare: d.bCanShare }),
            (0, B.jsxs)(Rr, {
              direction: `column`,
              gap: `2`,
              children: [
                (0, B.jsx)(AE, { shareUrl: f, bCanShare: d.bCanShare }),
                (0, B.jsx)(Ki, {
                  width: `100%`,
                  color: `dull`,
                  disabled: !d.bCanShare,
                  onClick: g,
                  children: L.Localize(
                    `#YIR_ShareModal_ShareOnFriendsActivity`,
                  ),
                }),
                (0, B.jsx)(Sr, {
                  width: `100%`,
                  color: `dull`,
                  disabled: !d.bCanShare,
                  href: `${A.COMMUNITY_BASE_URL}profiles/${j.steamid}/edit/showcases`,
                  children: L.Localize(`#YIR_ShareModal_AddShowcase`),
                }),
              ],
            }),
          ],
        }),
        (0, B.jsxs)(Rr, {
          gap: `2`,
          justify: `end`,
          className: mE,
          children: [
            (0, B.jsx)(wE, { eLanguage: i, onChange: a }),
            h && (0, B.jsx)(EE, { strImageURL: h, shareUrl: f }),
          ],
        }),
      ],
    }),
  });
}
function SE(e) {
  let t = `#YIR_ShareModal_Format_${e}`;
  return L.HasKey(t) ? L.Localize(t) : e;
}
function CE(e) {
  return e ? L.Localize(`#YIR_ShareModal_ImageCaption_${e}`) : ``;
}
function wE(e) {
  let { eLanguage: t, onChange: n } = e,
    r = (0, R.useMemo)(
      () =>
        ga
          .GetLanguageListForRealms([Tl.k_ESteamRealmGlobal])
          .filter((e) => e !== 25)
          .sort((e, t) => TE(e).localeCompare(TE(t))),
      [],
    );
  return (0, B.jsx)(Dl, {
    options: r,
    selectedValue: t,
    onSelectionChange: n,
    getOptionLabel: TE,
    "aria-label": L.Localize(`#YIR_ShareModal_LanguagePicker`),
  });
}
function TE(e) {
  return Il.Localize(`#Language_${Za(e)}`);
}
function EE(e) {
  let { strImageURL: t, shareUrl: n } = e;
  return A.IN_MOBILE_WEBVIEW
    ? (0, B.jsx)(Ki, {
        onClick: () =>
          bE({
            event_name: `shareimage`,
            link: t,
            url: t,
            subject: L.Localize(`#YIR_ShareModal_MobileSubject`),
            message: n,
            title: L.Localize(`#YIR_ShareModal_MobileMessage`),
          }),
        children: L.Localize(`#YIR_ShareModal_ShareImage`),
      })
    : A.IN_CLIENT
      ? null
      : (0, B.jsx)(Ki, {
          onClick: async () => {
            let e = await (await fetch(t)).blob(),
              n = URL.createObjectURL(e),
              r = document.createElement(`a`);
            ((r.href = n),
              (r.download = ``),
              r.click(),
              URL.revokeObjectURL(n));
          },
          children: L.Localize(`#YIR_ShareModal_SaveImage`),
        });
}
function DE(e) {
  let { options: t, value: n, onValueChange: r, getOptionLabel: i } = e,
    a = n === null ? -1 : t.indexOf(n),
    o = (e) => {
      let n = a + e;
      return a < 0 || n < 0 || n >= t.length ? !1 : (r(t[n]), !0);
    };
  return (0, B.jsx)(Fa, {
    navProps: {
      focusable: !0,
      onMoveLeft: () => o(-1),
      onMoveRight: () => o(1),
    },
    children: (0, B.jsx)(xn, {
      options: t,
      value: n,
      onValueChange: r,
      getOptionLabel: i,
      radius: `sm`,
    }),
  });
}
function OE(e) {
  let {
      privacyState: t,
      bCanShare: n,
      fnSetPrivacyState: r,
      strError: i,
    } = e.privacy,
    a = _E.map(({ eState: e }) => String(e)),
    o = String(t);
  return (0, B.jsxs)(Rr, {
    direction: `column`,
    gap: `2`,
    children: [
      (0, B.jsx)(bi, {
        as: `div`,
        weight: `medium`,
        contrast: `title`,
        children: L.Localize(`#YIR_ShareVisbility`),
      }),
      (0, B.jsx)(DE, {
        options: a,
        value: a.includes(o) ? o : null,
        onValueChange: (e) => r(Number(e)),
        getOptionLabel: (e) => L.Localize(_E[a.indexOf(e)].strToken),
      }),
      !n &&
        (0, B.jsx)(bi, {
          as: `div`,
          size: `1`,
          contrast: `description`,
          children: L.Localize(`#YIR_ShareModal_DisabledShareTtp`),
        }),
      i &&
        (0, B.jsx)(bi, {
          as: `div`,
          size: `1`,
          color: `text-error`,
          children: i,
        }),
    ],
  });
}
function kE(e) {
  let { shareUrl: t, bCanShare: n } = e,
    [r, i] = (0, R.useState)(!1);
  return (
    (0, R.useEffect)(() => {
      if (!r) return;
      let e = setTimeout(() => i(!1), 2e3);
      return () => clearTimeout(e);
    }, [r]),
    (0, B.jsxs)(Rr, {
      direction: `column`,
      gap: `2`,
      children: [
        (0, B.jsx)(bi, {
          as: `div`,
          weight: `medium`,
          contrast: `title`,
          children: L.Localize(`#YIR_ShareModal_YourLink`),
        }),
        (0, B.jsxs)(Rr, {
          gap: `2`,
          align: `center`,
          children: [
            (0, B.jsx)(Fa, {
              flexGrow: `1`,
              minWidth: `0`,
              children: (0, B.jsx)(zu, {
                value: t,
                onTextChange: () => {},
                readOnly: !0,
                disabled: !n,
                onFocus: (e) => e.target.select(),
                "aria-label": L.Localize(`#YIR_ShareModal_YourLink`),
              }),
            }),
            (0, B.jsx)(Ki, {
              minWidth: `8.5em`,
              disabled: !n,
              onClick: () => {
                (navigator.clipboard.writeText(t), i(!0));
              },
              children: L.Localize(
                r
                  ? `#YIR_ShareModal_CopyLink_Success`
                  : `#YIR_ShareModal_CopyLink`,
              ),
            }),
          ],
        }),
      ],
    })
  );
}
function AE(e) {
  let { shareUrl: t, bCanShare: n } = e;
  return !A.IN_MOBILE_WEBVIEW &&
    (A.IN_CLIENT || typeof navigator > `u` || !navigator.share)
    ? null
    : (0, B.jsx)(Ki, {
        width: `100%`,
        color: `dull`,
        disabled: !n,
        onClick: () => {
          let e = L.Localize(`#YIR_ShareModal_MobileMessage`);
          A.IN_MOBILE_WEBVIEW
            ? bE({
                event_name: `share`,
                link: t,
                url: t,
                subject: L.Localize(`#YIR_ShareModal_MobileSubject`),
                message: e,
                title: e,
              })
            : navigator.share({ title: e, url: t }).catch(() => {});
        },
        children: L.Localize(`#YIR_ShareModal_ShareLink`),
      });
}
function jE(e) {
  let { steamid: t, nYear: n } = e,
    r = ly(),
    i = Y(),
    [a, o] = (0, R.useState)(!1);
  return j.logged_in
    ? !r && j.logged_in
      ? (0, B.jsx)(Xi, {
          className: (0, z.default)(eE, i.SeeRewindButton),
          href: `${A.STORE_BASE_URL}replay/${j.steamid}/${n}?src=9`,
          children: L.Localize(`#YIR_SeeYourRewind`),
        })
      : (0, B.jsxs)(M, {
          className: YT,
          children: [
            (0, B.jsx)(ME, { steamid: t, nYear: n }),
            (0, B.jsxs)(M, {
              className: ZT,
              onActivate: () => o(!0),
              children: [
                (0, B.jsx)(pa, { className: (0, z.default)(aE) }),
                (0, B.jsx)(`span`, {
                  className: (0, z.default)(iE),
                  children: Il.Localize(`#Button_Share`),
                }),
              ],
            }),
            a &&
              Xu.createPortal(
                (0, B.jsx)(xE, { steamid: t, nYear: n, onClose: () => o(!1) }),
                document.body,
              ),
          ],
        })
    : null;
}
function ME(e) {
  let { steamid: t, nYear: n } = e,
    {
      privacyState: r,
      bCanShare: i,
      fnSetPrivacyState: a,
      strError: o,
    } = gE(t, n),
    s = _E.map(({ eState: e, strToken: t }) => ({
      data: e,
      label: L.Localize(t),
    }));
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(`div`, {
        className: (0, z.default)(QT, i ? tE : ``),
        children: i
          ? L.Localize(`#YIR_ShareVisbility`)
          : L.Localize(`#YIR_ShareModal_DisabledShareTtp`),
      }),
      (0, B.jsxs)(M, {
        "flow-children": `column`,
        className: XT,
        children: [
          (0, B.jsx)(`div`, {
            className: $T,
            children: (0, B.jsx)(Ac, {
              strDropDownButtonClassName: nE,
              strDropDownClassName: rE,
              rgOptions: s,
              selectedOption: r,
              onChange: (e) => a(e.data),
            }),
          }),
          o && (0, B.jsx)(`div`, { className: `n1Fb28gGkQA-`, children: o }),
        ],
      }),
    ],
  });
}
function NE(e) {
  return e >= 2024;
}
function PE(e) {
  let { userYearInReview: t } = e,
    n = t.GetYear(),
    r = t.GetPlayTimeStats().total_stats,
    i = t.GetPlayTimeStats().demos_played || 0,
    a = t.GetPlayTimeStats().playtests_played || 0,
    o = t.GetFilteredGameSummary(),
    s = t.GetPlayTimeStats().summary_stats?.total_achievements || 0,
    c = o.filter((e) => e.new_this_year).length || 0,
    l = t.GetPlayTimeStats().playtime_streak,
    u = t.GetTopGamesShown(),
    d = X(),
    f = (0, R.useMemo)(() => u.slice(0, 5), [u]),
    { data: p } = d_((0, R.useMemo)(() => f.map((e) => e.appid), [f])),
    m = f
      .map((e, t) =>
        p?.has(e.appid)
          ? (0, B.jsx)(
              KE,
              { gameStat: e, gridClass: `Game${t}` },
              `${t}_${e.appid}`,
            )
          : null,
      )
      .filter((e) => e !== null),
    h = [
      IE(s, t),
      zE(n, r),
      LE(n, l, NE(n) ? t.GetPreviousYearSummary()?.longest_streak : void 0),
    ].filter((e) => e !== null),
    g = (0, B.jsx)(
      VE,
      {
        rgGamesLength: o.length,
        nNewGames: c,
        nDemoPlayed: i,
        nPlaytestPlayed: a,
        nYear: t.GetYear(),
        nPreviousYearsGames: NE(n)
          ? t.GetPreviousYearSummary()?.games_played
          : void 0,
      },
      `overview`,
    );
  return (0, B.jsx)($, {
    children: (0, B.jsxs)(`div`, {
      className: (0, z.default)(Z, Hy),
      children: [
        (0, B.jsx)(BE, {
          rgGamesLength: o.length,
          nNewGames: c,
          totalAchievementUnlocked: s,
          nTotalPlaytimeSeconds: r.total_playtime_seconds || 0,
          nTotalPercentagePlaytimex100: r.total_playtime_percentagex100,
        }),
        o.length !== 1 &&
          (0, B.jsx)(B.Fragment, {
            children: (0, B.jsxs)(`div`, {
              className: `xJQGByL-21g-`,
              children: [
                (0, B.jsx)(`div`, {
                  className: `bXtzee8AefM-`,
                  children: d(`#YIR_YourSummary_SubTitle`),
                }),
                (0, B.jsx)(FE, { overview: g, statFillers: h, gameFillers: m }),
              ],
            }),
          }),
      ],
    }),
  });
}
function FE(e) {
  let { statFillers: t, gameFillers: n, overview: r } = e;
  return n.length > 2 && t.length > 1
    ? (0, B.jsx)(`div`, {
        className: Gy,
        children: [r, t[0], t[1], n[0], n[1], n[2]],
      })
    : n.length > 1 && t.length > 2
      ? (0, B.jsx)(`div`, {
          className: Gy,
          children: [r, t[1], t[2], t[0], n[0], n[1]],
        })
      : t.length == 1 && n.length > 3
        ? (0, B.jsx)(`div`, {
            className: Gy,
            children: [r, t[0], n[0], n[1], n[2], n[3]],
          })
        : n.length > 1
          ? (0, B.jsx)(`div`, { className: Ky, children: [r, n[0], n[1]] })
          : null;
}
function IE(e, t) {
  return e > 0
    ? (0, B.jsx)(UE, { userYearInReview: t }, `totalAchievements`)
    : null;
}
function LE(e, t, n) {
  return t &&
    typeof t.longest_consecutive_days == `number` &&
    typeof n == `number` &&
    t.longest_consecutive_days <= 1 &&
    n <= 1
    ? null
    : t &&
        typeof t.longest_consecutive_days == `number` &&
        t.longest_consecutive_days > 0 &&
        !_g()
      ? (0, B.jsx)(
          WE,
          { oLongestStreak: t, nYear: e, nPrevLongestStreamDays: n },
          `longestStreak`,
        )
      : null;
}
var RE = 1e3;
function zE(e, t) {
  let n = t.controller_playtime_percentagex100 + t.deck_playtime_percentagex100,
    r =
      t.total_playtime_percentagex100 -
      t.controller_playtime_percentagex100 -
      t.vr_playtime_percentagex100 -
      t.deck_playtime_percentagex100;
  return n < RE || r < RE
    ? null
    : (0, B.jsx)(GE, { oTotalStats: t, nYear: e }, `hardwareTime`);
}
function BE(e) {
  let {
      rgGamesLength: t,
      nNewGames: n,
      totalAchievementUnlocked: r,
      nTotalPlaytimeSeconds: i,
      nTotalPercentagePlaytimex100: a,
    } = e,
    o = X(),
    s;
  return (
    (s =
      n > 50 && r > 100
        ? o(`#YIR_YourSummary_GamesTonNewAchievements`)
        : n > 20 && r > 100
          ? o(`#YIR_YourSummary_GamesNewAchievements`)
          : n > 20 && i > 36e4
            ? o(`#YIR_YourSummary_GamesNew`)
            : t > 10 && n < 5
              ? o(`#YIR_YourSummary_GamesManyTriedNew`)
              : t > 10
                ? o(`#YIR_YourSummary_GamesMany`)
                : n > 1 &&
                    n < 5 &&
                    (i > 36e4 || (i == 0 && typeof a == `number` && a > 5e3))
                  ? o(`#YIR_YourSummary_HoursManyTriedNew`)
                  : t < 2 && i > 36e4
                    ? o(`#YIR_YourSummary_HoursManySingleGame`)
                    : t < 2
                      ? o(`#YIR_YourSummary_SingleGame`)
                      : t < 5
                        ? o(`#YIR_YourSummary_GamesFew`)
                        : i > 36e4
                          ? o(`#YIR_YourSummary_HoursMany`)
                          : null),
    (0, B.jsx)(`div`, { className: zy, children: s })
  );
}
function VE(e) {
  let t = dy(),
    {
      rgGamesLength: n,
      nNewGames: r,
      nDemoPlayed: i,
      nPlaytestPlayed: a,
      nYear: o,
      nPreviousYearsGames: s,
    } = e,
    c = Y(),
    l = qw(`bg_2023.svg`),
    u;
  return (
    n > 99999 ? (u = Eb) : n > 99 && (u = Tb),
    (0, B.jsx)(`div`, {
      className: (0, z.default)(Wy, c.SummaryCtnShadow),
      children: (0, B.jsxs)(`div`, {
        className: (0, z.default)(ib, qy, c.GridItem, Zy, c.SummaryCtn),
        children: [
          (0, B.jsx)(`div`, { className: ab }),
          (0, B.jsx)(`div`, {
            className: (0, z.default)(Qy, gb),
            style: { backgroundImage: `url(${l})` },
          }),
          (0, B.jsxs)(`div`, {
            className: vb,
            children: [
              (0, B.jsx)(`div`, {
                className: Py,
                children: L.LocalizeReact(
                  `#YearInReview_SteamRewindHeader`,
                  (0, B.jsx)(`span`, {
                    className: (0, z.default)(Ly, c.UserName),
                    children: L.Localize(`#YearInReview_PossessiveUserName`, t),
                  }),
                  Il.Localize(`#date_year`, o),
                ),
              }),
              (0, B.jsxs)(`div`, {
                className: (0, z.default)(xb, bb),
                children: [
                  (0, B.jsx)(`div`, {
                    className: (0, z.default)(tb, u),
                    children: N(n),
                  }),
                  (0, B.jsx)(`div`, {
                    className: wb,
                    children: L.LocalizePlural(`#YIR_YourSummary_Games`, n),
                  }),
                  (0, B.jsx)(HE, {
                    strTokenPrefix: `#YIR_YourSummary_PrevYear_Game`,
                    nCurValue: n,
                    nPrevValue: s,
                  }),
                ],
              }),
            ],
          }),
          (0, B.jsxs)(`div`, {
            className: Sb,
            children: [
              !!r &&
                (0, B.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, B.jsx)(`div`, {
                      className: `ERwgqbs67Y0-`,
                      children: N(r),
                    }),
                    (0, B.jsx)(`div`, {
                      className: `Ro3m9drEqnI-`,
                      children: L.LocalizePlural(
                        `#YIR_YourSummary_GamesFirst`,
                        r,
                      ),
                    }),
                  ],
                }),
              !!i &&
                (0, B.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, B.jsx)(`div`, {
                      className: `ERwgqbs67Y0-`,
                      children: N(i),
                    }),
                    (0, B.jsx)(`div`, {
                      className: `Ro3m9drEqnI-`,
                      children: L.LocalizePlural(`#YIR_YourSummary_Demos`, i),
                    }),
                  ],
                }),
              !!a &&
                (0, B.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, B.jsx)(`div`, {
                      className: `ERwgqbs67Y0-`,
                      children: N(a),
                    }),
                    (0, B.jsx)(`div`, {
                      className: `Ro3m9drEqnI-`,
                      children: L.LocalizePlural(
                        `#YIR_YourSummary_PlayTests`,
                        a,
                      ),
                    }),
                  ],
                }),
            ],
          }),
        ],
      }),
    })
  );
}
function HE(e) {
  let { strTokenPrefix: t, nCurValue: n, nPrevValue: r } = e;
  if (r != null && r !== 0 && n !== 0)
    return n == r
      ? null
      : n < r
        ? (0, B.jsxs)(`div`, {
            className: Ob,
            children: [
              (0, B.jsx)(`div`, { className: (0, z.default)(kb, Mb) }),
              (0, B.jsx)(`div`, {
                className: Ab,
                children: L.LocalizePlural(`${t}Less`, r - n, N(r - n)),
              }),
            ],
          })
        : (0, B.jsxs)(`div`, {
            className: Ob,
            children: [
              (0, B.jsx)(`div`, { className: (0, z.default)(kb, jb) }),
              (0, B.jsx)(`div`, {
                className: Ab,
                children: L.LocalizePlural(`${t}More`, n - r, N(n - r)),
              }),
            ],
          });
}
function UE(e) {
  let { userYearInReview: t } = e,
    n = t.GetPlayTimeStats().summary_stats;
  t.GetFilteredGameSummary();
  let r = t.GetYear(),
    i = Y();
  if (!n) return null;
  let a = t.GetAchievementSets(),
    o = a && a.total_sets > 0,
    s = qw(`achievement_grid_02.webp`),
    c;
  return (
    typeof n.total_achievements == `number` && n.total_achievements > 99999
      ? (c = Eb)
      : typeof n.total_achievements == `number` &&
        n.total_achievements > 99 &&
        (c = Tb),
    (0, B.jsx)(`div`, {
      className: (0, z.default)(Wy, i.SummaryCtnShadow),
      children: (0, B.jsxs)(`div`, {
        className: (0, z.default)(
          ib,
          qy,
          i.GridItem,
          _b,
          void 0,
          i.SummaryCtn,
          i.AchievementBlock,
        ),
        children: [
          (0, B.jsx)(`div`, { className: ab }),
          (0, B.jsx)(`div`, {
            className: (0, z.default)(Qy, gb),
            style: { backgroundImage: `url(${s})` },
          }),
          (0, B.jsxs)(`div`, {
            className: (0, z.default)(xb, eb),
            children: [
              (0, B.jsx)(`div`, {
                className: (0, z.default)(tb, c),
                children: N(n.total_achievements),
              }),
              (0, B.jsx)(`div`, {
                className: wb,
                children: L.LocalizePlural(
                  `#YIR_YourSummary_Achievement`,
                  n.total_achievements,
                ),
              }),
              (0, B.jsx)(HE, {
                strTokenPrefix: `#YIR_YourSummary_PrevYear_Ach`,
                nCurValue: n.total_achievements,
                nPrevValue: NE(r)
                  ? t.GetPreviousYearSummary()?.unlocked_achievements
                  : void 0,
              }),
            ],
          }),
          (0, B.jsxs)(`div`, {
            className: hb,
            children: [
              !o &&
                (0, B.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, B.jsx)(`div`, {
                      className: (0, z.default)(`ERwgqbs67Y0-`),
                      children: N(n.total_games_with_achievements || 0),
                    }),
                    (0, B.jsx)(`div`, {
                      className: `Ro3m9drEqnI-`,
                      children: L.LocalizePlural(
                        `#YIR_YourSummary_Achievement_Games`,
                        n.total_games_with_achievements,
                      ),
                    }),
                  ],
                }),
              (0, B.jsxs)(`div`, {
                className: xb,
                children: [
                  (0, B.jsx)(`div`, {
                    className: tb,
                    children: N(n.total_rare_achievements || 0),
                  }),
                  (0, B.jsx)(`div`, {
                    className: wb,
                    children: L.LocalizePlural(
                      `#YIR_YourSummary_Achievement_Rare`,
                      n.total_rare_achievements,
                    ),
                  }),
                ],
              }),
              o &&
                (0, B.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, B.jsx)(`div`, {
                      className: `ERwgqbs67Y0-`,
                      children: N(a.total_sets),
                    }),
                    (0, B.jsx)(`div`, {
                      className: `Ro3m9drEqnI-`,
                      children: L.Localize(
                        `#YIR_YourSummary_Achievement_Sets_Completed`,
                      ),
                    }),
                  ],
                }),
            ],
          }),
        ],
      }),
    })
  );
}
function WE(e) {
  let { oLongestStreak: t, nPrevLongestStreamDays: n } = e,
    r = t.rtime_start ?? 0,
    i = t.longest_consecutive_days ?? 0,
    a = hy(),
    o = a(r),
    s = a(r + i * 24 * 60 * 60),
    c = Y();
  if (_g()) return null;
  let l = qw(`streak_bg.jpg`);
  return (0, B.jsx)(`div`, {
    className: (0, z.default)(Wy, c.SummaryCtnShadow),
    children: (0, B.jsxs)(`div`, {
      className: (0, z.default)(
        ib,
        qy,
        c.GridItem,
        $y,
        c.SummaryCtn,
        c.StreakBlock,
      ),
      children: [
        (0, B.jsx)(`div`, { className: ab }),
        (0, B.jsx)(`div`, {
          className: (0, z.default)(Qy, gb),
          style: { backgroundImage: `url(${l})` },
        }),
        (0, B.jsxs)(`div`, {
          className: (0, z.default)(xb, eb),
          children: [
            (0, B.jsx)(`div`, {
              className: tb,
              children: L.LocalizePlural(
                `#YIR_Game_LongestStreak_DaysPlayed`,
                i,
              ),
            }),
            (0, B.jsx)(`div`, {
              className: wb,
              children: L.Localize(`#YIR_YourSummary_Stat_Streak`),
            }),
            (0, B.jsx)(`div`, {
              className: Db,
              children: L.Localize(
                `#YIR_Game_LongestStreak_FromDateToDate`,
                o,
                s,
              ),
            }),
            (0, B.jsx)(HE, {
              strTokenPrefix: `#YIR_YourSummary_PrevYear_Day`,
              nCurValue: i,
              nPrevValue: n,
            }),
          ],
        }),
        (0, B.jsx)(`div`, {
          className: hb,
          children: (0, B.jsxs)(`div`, {
            className: (0, z.default)(xb, Cb),
            children: [
              (0, B.jsx)(`div`, {
                className: tb,
                children: N(t.streak_games.length),
              }),
              (0, B.jsx)(`div`, {
                className: wb,
                children: L.LocalizePlural(
                  `#YIR_YourSummary_Games`,
                  t.streak_games.length,
                ),
              }),
            ],
          }),
        }),
      ],
    }),
  });
}
function GE(e) {
  let { oTotalStats: t, nYear: n } = e,
    r = py(
      t.total_playtime_percentagex100 -
        t.controller_playtime_percentagex100 -
        t.vr_playtime_percentagex100 -
        t.deck_playtime_percentagex100,
    ),
    i = t.controller_playtime_percentagex100 + t.deck_playtime_percentagex100,
    a = py(i),
    o = qw(`keyboard.png?v=3`),
    s = qw(`controllers.png?v=2`),
    c = Y(),
    l,
    u,
    d;
  return (
    Math.floor(i / 100) < 40
      ? ((l = 40), (u = db), (d = fb))
      : Math.floor(i / 100) > 60
        ? ((l = 60), (u = fb), (d = db))
        : (l = i / 100),
    (0, B.jsx)(`div`, {
      className: (0, z.default)(Wy, c.SummaryCtnShadow),
      children: (0, B.jsxs)(`div`, {
        className: (0, z.default)(
          ob,
          ib,
          qy,
          c.GridItem,
          nb,
          c.SummaryCtn,
          c.HardwareBlock,
        ),
        children: [
          (0, B.jsx)(`div`, { className: ab }),
          (0, B.jsxs)(`div`, {
            className: sb,
            children: [
              (0, B.jsxs)(`div`, {
                className: cb,
                children: [
                  (0, B.jsx)(`div`, {
                    className: Qy,
                    style: { background: `url(${o}) bottom` },
                  }),
                  (0, B.jsx)(`div`, {
                    className: (0, z.default)(lb, d),
                    children: r,
                  }),
                  (0, B.jsx)(`div`, {
                    className: (0, z.default)(pb, d),
                    children: L.Localize(`#YIR_HowYouPlayed_Keyboard_Generic`),
                  }),
                ],
              }),
              (0, B.jsxs)(`div`, {
                className: ub,
                style: { height: l + `%` },
                children: [
                  (0, B.jsx)(`div`, {
                    className: Qy,
                    style: { background: `url(${s}) top` },
                  }),
                  (0, B.jsx)(`div`, {
                    className: (0, z.default)(lb, u),
                    children: a,
                  }),
                  (0, B.jsx)(`div`, {
                    className: (0, z.default)(pb, u),
                    children: L.Localize(
                      `#YIR_HowYouPlayed_Controllers_Percent`,
                    ),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    })
  );
}
function KE(e) {
  let { gameStat: t, gridClass: n } = e,
    { appid: r } = t,
    { item: i } = u_(r),
    a = Cy(0, [r]),
    o = Y();
  if (!i) return null;
  let s = kn(i.assets, `library_hero`),
    c = Math.trunc(t.stats.total_sessions);
  return (0, B.jsx)(`div`, {
    className: (0, z.default)(Wy, o.SummaryCtnShadow),
    children: (0, B.jsxs)(M, {
      className: (0, z.default)(ib, qy, o.GridItem, Ey[n], o.SummaryCtn, o[n]),
      onActivate: a,
      children: [
        (0, B.jsx)(`div`, { className: ab }),
        (0, B.jsx)(`div`, {
          className: (0, z.default)(Qy, o.BackgroundImage),
          style: { backgroundImage: `url(${s})` },
        }),
        (0, B.jsx)(`div`, { className: mb, children: i.info.name }),
        (0, B.jsxs)(`div`, {
          className: hb,
          children: [
            (0, B.jsx)(qE, {
              percentVal: t.stats.total_playtime_percentagex100,
              subToken: `#YIR_Game_PlayStat`,
            }),
            (0, B.jsxs)(`div`, {
              className: xb,
              children: [
                (0, B.jsx)(`div`, { className: tb, children: N(c) }),
                (0, B.jsx)(`div`, {
                  className: wb,
                  children: L.Localize(
                    c == 1
                      ? `#YIR_Game_PlaySession_Singular`
                      : `#YIR_Game_PlaySessions`,
                  ),
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function qE(e) {
  let { percentVal: t, subToken: n, className: r } = e,
    i = py(t),
    a = `${n}_Percent`;
  return (0, B.jsxs)(`div`, {
    className: (0, z.default)(xb, r),
    children: [
      (0, B.jsx)(`div`, { className: tb, children: i }),
      (0, B.jsx)(`div`, { className: wb, children: L.Localize(a) }),
    ],
  });
}
var JE = `VliP-d3rrOA-`,
  YE = `ljhBLkfoQoA-`,
  XE = `LpT4rH42gQA-`,
  ZE = `_0KyNXUd2ye8-`,
  QE = `XVKp9D8UO7c-`,
  $E = `RY2J6XyyEuM-`,
  eD = `yaLK-z4T8sw-`;
xw();
var tD = R.memo(function (e) {
    let { data: t, topMonthlyAppsAndRanks: n } = e,
      r = Y(),
      i = cy(),
      a = (0, R.useCallback)((e, n) => (t[n]?.date ? Ls(t[n].date) : ``), [t]),
      o = (0, R.useRef)(void 0),
      [s, c] = (0, R.useState)(null);
    return (0, B.jsx)(Sw, {
      style: { width: `100%`, height: `100%` },
      nCount: t.length,
      nIndex: s,
      onIndexChange: c,
      onGamepadFocus: () => c(0),
      onGamepadBlur: () => c(null),
      children: (0, B.jsxs)(y, {
        responsive: !0,
        style: { width: `100%`, height: `100%` },
        data: t,
        margin: { top: 25, left: 0, right: 0, bottom: 0 },
        barGap: 30,
        children: [
          (0, B.jsx)(je, { vertical: !1, stroke: `#a0aab6` }),
          (0, B.jsx)(pe, {
            tickFormatter: py,
            tick: { fill: `white` },
            axisLine: !0,
          }),
          (0, B.jsx)(Tt, {
            active: s !== null || void 0,
            defaultIndex: s ?? void 0,
            wrapperStyle: { outline: `none` },
            allowEscapeViewBox: { x: !1, y: !0 },
            isAnimationActive: !1,
            offset: 0,
            content: (e) =>
              (0, B.jsx)(rD, {
                active: e.active,
                payload: e.payload,
                hoveredBarIDRef: o,
              }),
          }),
          (0, B.jsx)(b, {
            barSize: 60,
            isAnimationActive: i,
            dataKey: `topPlayedPercentBreakdownPerMonth.${Tg}`,
            name: Tg,
            stackId: `a`,
            fill: r.monthOthersColor,
            onMouseEnter: () => (o.current = Tg),
            onMouseOut: () => (o.current = void 0),
          }),
          n.map((e, t) =>
            (0, B.jsx)(
              b,
              {
                barSize: 60,
                isAnimationActive: i,
                dataKey: `topPlayedPercentBreakdownPerMonth.${e.appid}`,
                name: e.appid.toString(),
                stackId: `a`,
                fill: r[`topApp_${e.rank}`],
                onMouseEnter: () => (o.current = e.appid.toString()),
                onMouseOut: () => (o.current = void 0),
              },
              `${t}`,
            ),
          ),
          (0, B.jsx)(ye, {
            interval: 0,
            tick: (0, B.jsx)(lD, {}),
            tickFormatter: a,
          }),
        ],
      }),
    });
  }),
  nD = 7;
function rD(e) {
  let { active: t, payload: n, hoveredBarIDRef: r } = e,
    i = Y(),
    a = X();
  if (t && n && n.length) {
    let e = n[0].payload.date.getUTCMonth(),
      t = L.Localize(`#YIR_MonthlyCharts_MonthNoun_${e + 1}`),
      o = n[0].payload.topPlayedPercentBreakdownPerMonth[wg],
      s = Object.keys(n[0].payload.otherPlayedPercentBreakdownForMonth),
      c = n[0].payload.topPlayedRelativePercentBreakdownForMonth,
      l = n.find((e) => e.name === r.current),
      u = l?.name === Tg,
      d = n
        .map((e) => {
          let r = e.name,
            i = c[e.name];
          if (r === `percentOtherGamesRelativeMonth`) {
            let a = u && n.length == 1;
            return (0, B.jsxs)(
              R.Fragment,
              {
                children: [
                  !a &&
                    (0, B.jsx)(`div`, {
                      className: (0, z.default)(e === l && `QlEkl-Bj9Tk-`),
                      children: dD(
                        i,
                        t,
                        `#YIR_MonthlyCharts_OtherGamesTooltip`,
                      ),
                    }),
                  u &&
                    s
                      .slice(0, nD)
                      .map((e) =>
                        (0, B.jsx)(
                          oD,
                          { appId: e, className: `QlEkl-Bj9Tk-` },
                          e,
                        ),
                      ),
                  u &&
                    s.length > nD &&
                    (0, B.jsx)(`div`, {
                      className: `QlEkl-Bj9Tk-`,
                      children: L.Localize(
                        `#YIR_MonthlyCharts_OtherGamesTooltip_AndMore`,
                        s.length - nD,
                      ),
                    }),
                ],
              },
              r,
            );
          }
          return e.value
            ? (0, B.jsx)(
                sD,
                {
                  appId: r,
                  className: (0, z.default)(e === l && `QlEkl-Bj9Tk-`),
                  date: t,
                  value: i,
                },
                r,
              )
            : null;
        })
        .reverse(),
      f = d.length == 1 && s.length > 0;
    return (0, B.jsxs)(Vo, {
      style: { "--hovered-color": l?.color ?? i.monthOthersColor },
      className: JE,
      children: [
        (0, B.jsx)(`div`, {
          className: YE,
          children: dD(o, t, `#YIR_MonthlyCharts_PlayedTotalTooltip`),
        }),
        (0, B.jsxs)(`div`, {
          className: XE,
          children: [
            (0, B.jsx)(`div`, {
              className: QE,
              children:
                l &&
                (0, B.jsxs)(B.Fragment, {
                  children: [
                    !u && (0, B.jsx)(aD, { appId: l.name }),
                    u && (0, B.jsx)(iD, { appIds: s.slice(0, 7) }),
                  ],
                }),
            }),
            (0, B.jsxs)(`div`, {
              className: ZE,
              children: [
                !f &&
                  (0, B.jsxs)(B.Fragment, {
                    children: [
                      (0, B.jsx)(`div`, {
                        children: L.Localize(
                          `#YIR_MonthlyCharts_PlayedSubtitleTooltip`,
                        ),
                      }),
                      d,
                    ],
                  }),
                f &&
                  l &&
                  (0, B.jsxs)(B.Fragment, {
                    children: [
                      (0, B.jsx)(`div`, {
                        children: a(
                          `#YIR_MonthlyCharts_OtherGamesTooltip_Only`,
                        ),
                      }),
                      d,
                    ],
                  }),
              ],
            }),
          ],
        }),
      ],
    });
  }
  return null;
}
function iD({ appIds: e }) {
  return (0, B.jsx)(`div`, {
    className: $E,
    children: e?.map((t, n) =>
      (0, B.jsx)(
        aD,
        { appId: t, style: { zIndex: e.length - n, "--stack-position": n } },
        t,
      ),
    ),
  });
}
function aD({ appId: e, style: t }) {
  let { item: n } = u_(parseInt(e));
  if (!n?.assets) return null;
  let r = kn(n.assets, `library_capsule`) || E_;
  return (0, B.jsx)(`img`, { alt: ``, style: t, className: eD, src: r });
}
function oD({ appId: e, className: t }) {
  let { item: n } = u_(parseInt(e));
  return n
    ? (0, B.jsx)(`div`, { className: t, children: n.info.name }, e)
    : null;
}
function sD(e) {
  let { appId: t, className: n, value: r, date: i } = e,
    { item: a } = u_(parseInt(t));
  return a
    ? (0, B.jsx)(
        `div`,
        {
          className: n,
          children: dD(
            r,
            i,
            `#YIR_MonthlyCharts_TopPlayedTooltip`,
            (0, B.jsx)(`b`, { children: a.info.name }),
          ),
        },
        t,
      )
    : null;
}
var cD = R.memo(function (e) {
  let { data: t, name: n, color: r } = e,
    i = Y(),
    a = cy(),
    o = (0, R.useCallback)((e, n) => (t[n]?.date ? Ls(t[n].date) : ``), [t]),
    [s, c] = (0, R.useState)(!1);
  (0, R.useEffect)(() => {
    c(document.documentElement.matches(`:dir(rtl)`));
  }, []);
  let l = `left`;
  s && (l = `right`);
  let [u, d] = (0, R.useState)(null);
  return (0, B.jsx)(Sw, {
    style: { width: `100%`, height: `100%` },
    nCount: t.length,
    nIndex: u,
    onIndexChange: d,
    bReversed: s,
    onGamepadFocus: () => d(0),
    onGamepadBlur: () => d(null),
    children: (0, B.jsxs)(y, {
      responsive: !0,
      style: { width: `100%`, height: `100%` },
      data: t,
      margin: { top: 25, left: 0, right: 0, bottom: 0 },
      barGap: 30,
      children: [
        (0, B.jsx)(Tt, {
          active: u !== null || void 0,
          defaultIndex: u ?? void 0,
          wrapperStyle: {
            outline: `1px solid ` + (r ?? i.chartAccentColorAlt),
          },
          allowEscapeViewBox: { x: !1, y: !0 },
          reverseDirection: { x: s, y: !1 },
          isAnimationActive: !1,
          content: (e) =>
            (0, B.jsx)(uD, { active: e.active, payload: e.payload, name: n }),
        }),
        (0, B.jsx)(je, { vertical: !1, stroke: `#a0aab6` }),
        (0, B.jsx)(pe, {
          tickFormatter: py,
          tick: { fill: `white` },
          axisLine: !0,
          orientation: l,
        }),
        (0, B.jsx)(b, {
          barSize: 60,
          isAnimationActive: a,
          dataKey: `percent`,
          fill: r ?? i.chartAccentColorAlt,
        }),
        (0, B.jsx)(ye, {
          interval: 0,
          tick: (0, B.jsx)(lD, { bRTL: s }),
          tickFormatter: o,
          color: `#ffffff`,
          reversed: s,
        }),
      ],
    }),
  });
});
function lD(e) {
  let { x: t, y: n, payload: r, bRTL: i } = e,
    a = e.tickFormatter(r.value, r.index),
    o = `end`,
    s = `rotate(-35)`;
  return (
    i && ((o = `start`), (s = `rotate(35)`)),
    (0, B.jsx)(`g`, {
      transform: `translate(${t},${n})`,
      children: (0, B.jsx)(`text`, {
        x: 0,
        y: 0,
        dy: 16,
        textAnchor: o,
        fill: `#FFFFFF`,
        transform: s,
        children: a,
      }),
    })
  );
}
function uD(e) {
  let { active: t, payload: n, name: r } = e,
    i = Y(),
    a = n[0];
  if (t && a?.value) {
    let e = a.payload.date.getUTCMonth(),
      t = L.Localize(`#YIR_MonthlyCharts_MonthNoun_${e + 1}`),
      n = a.value;
    return (0, B.jsx)(Vo, {
      style: { background: `#0e1014` },
      children: (0, B.jsx)(
        `div`,
        {
          style: { color: i.chartAccentColor },
          children: L.LocalizeReact(
            `#YIR_MonthlyCharts_TopPlayedGameTooltip_Percent`,
            (0, B.jsx)(`b`, { children: py(n) }),
            t,
            r,
          ),
        },
        r,
      ),
    });
  }
  return null;
}
function dD(e, t, n, ...r) {
  let i = `${n}_Percent`;
  return L.LocalizeReact(i, (0, B.jsx)(`b`, { children: py(e) }), t, ...r);
}
var fD = `Md96G4kZDAE-`;
function pD(e) {
  let { userYearInReview: t } = e,
    n = X(),
    r = Y(),
    i = t.GetChartMonthlyData(),
    a = !!r.monthly_pattern,
    o = t.GetTopGameIdsAndRanks(),
    s = t.GetPlayTimeStats().games?.length ?? 0;
  return (0, B.jsx)(`div`, {
    className: (0, z.default)(fD, a && `_7Fvfk641lXk-`),
    children:
      s > 1 &&
      (0, B.jsxs)($, {
        className: void 0,
        children: [
          (0, B.jsx)(`div`, {
            className: `jKX9urC1MxY-`,
            children: n(`#YIR_MonthlyCharts_Title`),
          }),
          (0, B.jsx)(`div`, {
            className: `-q3HKBZo0Fg-`,
            children: (0, B.jsx)(`div`, {
              className: `J-KteziHcsY-`,
              children: (0, B.jsx)(tD, { data: i, topMonthlyAppsAndRanks: o }),
            }),
          }),
        ],
      }),
  });
}
var mD = 2022,
  hD = `_2fXTkYFuLL0-`,
  gD = `_5hU6-LHkC9I-`,
  _D = `N5WJoNh0dWc-`,
  vD = `_9UHKsa6Ajc8-`,
  yD = `_5kwDCySxduE-`,
  bD = `HRIqXmdeQQU-`,
  xD = `r3aEyt5Llxk-`,
  SD = `_2-5fHHIDWj8-`,
  CD = `tgiOsWWv8nw-`,
  wD = `_3kqxw0wLJ-Q-`,
  TD = `wlHDLgvcDaY-`,
  ED = `_7HxW8ABT2Qw-`,
  DD = `_1XiF5sig4jA-`;
function OD(e) {
  let { appid: t, userYearInReview: n } = e,
    r = Yg(t),
    i = !!n.GetAchievementSetsForApp(t)?.completed_sets.length;
  return !r || (!r.achievements?.length && !i)
    ? null
    : (0, B.jsx)(I, {
        children: (0, R.createElement)(kD, {
          ...e,
          key: `achievementunlucklist_` + t,
          userUnlockedAchievements: r,
        }),
      });
}
function kD(e) {
  let {
      appid: t,
      userYearInReview: n,
      bBlurContent: r,
      userUnlockedAchievements: i,
    } = e,
    [a, o] = (0, R.useState)(r),
    s = X(),
    c = () => o(!1),
    l = i.achievements?.length ?? 0,
    u = n.GetAchievementSetsForApp(t)?.completed_sets ?? [],
    d = ln({ appid: t, profileUrl: Dn(n.GetSteamID()) }),
    f = Zl();
  return (0, B.jsxs)(`div`, {
    className: (0, z.default)(Z, hD),
    children: [
      a &&
        (0, B.jsx)(M, {
          onActivate: c,
          className: `_2i6-GdwcqFw-`,
          children: L.Localize(`#YIR_TopGames_ContentRestrictionAchievements`),
        }),
      u.length > 0 && (0, B.jsx)(AD, { appid: t, completedSets: u }),
      l > 0 &&
        (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsxs)(`div`, {
              className: `_5hU6-LHkC9I-`,
              children: [
                (0, B.jsx)(`div`, {
                  className: `N5WJoNh0dWc-`,
                  children: s(`#YIR_TopGames_Achievements`),
                }),
                (0, B.jsxs)(`div`, {
                  className: `zDLaFJWW2Nk-`,
                  children: [
                    f &&
                      (0, B.jsx)(`a`, {
                        href: d,
                        className: `cOnRdqZh5ak-`,
                        children: L.Localize(`#YIR_SeeAllAchievements`),
                      }),
                    !f &&
                      (0, B.jsx)(Xi, {
                        href: d,
                        target: `_blank`,
                        className: `cOnRdqZh5ak-`,
                        children: L.Localize(`#YIR_SeeAllAchievements`),
                      }),
                  ],
                }),
              ],
            }),
            (0, B.jsx)(`div`, {
              className: `JIuGrMQYevI-`,
              children: (0, B.jsxs)(`div`, {
                className: `WzRwXnpcz6g-`,
                children: [
                  (0, B.jsxs)(`div`, {
                    className: `_4AJ91mlqTEg-`,
                    children: [
                      (0, B.jsx)(`div`, {
                        className: `OetAU-ImB-A-`,
                        children: N(l),
                      }),
                      (0, B.jsx)(`div`, {
                        className: `qRqoeOi-LW0-`,
                        children: L.LocalizeReact(
                          `#YIR_UnlockedThisYear_Short`,
                          (0, B.jsx)(`br`, {}),
                        ),
                      }),
                    ],
                  }),
                  (0, B.jsx)(MD, { userUnlockedAchievements: i }),
                ],
              }),
            }),
          ],
        }),
    ],
  });
}
function AD(e) {
  let { appid: t, completedSets: n } = e,
    { data: r } = dn(t),
    i = (0, R.useMemo)(
      () =>
        n
          .map((e) => ({
            completed: e,
            group: r?.groups.find((t) => t.id === e.groupid),
          }))
          .filter((e) => !!e.group)
          .sort(
            (e, t) => e.completed.rtime_completed - t.completed.rtime_completed,
          ),
      [r, n],
    );
  return !r || i.length == 0
    ? null
    : (0, B.jsxs)(B.Fragment, {
        children: [
          (0, B.jsx)(`div`, {
            className: gD,
            children: (0, B.jsx)(`div`, {
              className: _D,
              children: L.Localize(`#YIR_TopGames_CompletedSets`),
            }),
          }),
          (0, B.jsx)(`div`, {
            className: vD,
            children: i.map(({ group: e, completed: n }) =>
              (0, B.jsx)(jD, { appid: t, group: e, completed: n }, e.id),
            ),
          }),
        ],
      });
}
function jD(e) {
  let { appid: t, group: n, completed: r } = e,
    i = hy(),
    a = !!n.dlcappid,
    { item: o } = u_(n.dlcappid || void 0),
    s = kn(o?.assets, `header`, `small_capsule`),
    { item: c } = u_(t),
    l = (n.id === 0 && c?.info.name) || n.name,
    u = (0, R.useMemo)(
      () => n.achievements.map((e) => e.icon_achieved).filter((e) => !!e),
      [n],
    );
  return (0, B.jsxs)(`div`, {
    className: (0, z.default)(yD, a && `CRaWwQF201Q-`),
    children: [
      (0, B.jsx)(lg, { className: bD, icons: u, noStars: !0 }),
      (0, B.jsx)(Wh, {
        containerClassName: xD,
        complete: 1,
        isDlc: a,
        showCount: !1,
        shine: !0,
        sparkles: !0,
      }),
      s &&
        (0, B.jsx)(`img`, {
          className: `fdCuofBU4Ds-`,
          loading: `lazy`,
          src: s,
          alt: o?.info.name ?? ``,
        }),
      (0, B.jsxs)(`div`, {
        className: SD,
        children: [
          (0, B.jsxs)(`div`, {
            className: CD,
            children: [
              a &&
                (0, B.jsxs)(`span`, {
                  className: `g-u3U-vX7yQ-`,
                  children: [cn(), ` `],
                }),
              l,
            ],
          }),
          (0, B.jsx)(`div`, {
            className: wD,
            children: L.Localize(
              `#YIR_CompletedSets_CompletedOn`,
              i(r.rtime_completed),
            ),
          }),
        ],
      }),
    ],
  });
}
function MD(e) {
  let { userUnlockedAchievements: t } = e,
    n = t.appid;
  Ii(n, `Missing appid for achievements list!`);
  let r = Xg(n),
    { data: i } = vn(n),
    a = (0, R.useMemo)(
      () =>
        [...(t.achievements ?? [])].sort(
          (e, t) => (e.rtime_unlocked ?? 0) - (t.rtime_unlocked ?? 0),
        ),
      [t],
    );
  return a?.length > 0
    ? (0, B.jsx)(B.Fragment, {
        children: a
          .map((e) => r.get(e.achievement_name_internal ?? ``))
          .filter((e) => !!e?.icon_achieved)
          .map((e) =>
            (0, B.jsx)(
              ND,
              {
                appid: n,
                achievement: e,
                globalUnlockPercent: i?.percentages[e.internal_key],
              },
              `displayAch_` + e.api_name,
            ),
          ),
      })
    : (0, B.jsx)(Cn, { size: `small`, string: Il.Localize(`#Loading`) });
}
function ND(e) {
  let { achievement: t, appid: n, globalUnlockPercent: r } = e,
    i = pn(r),
    a = { internal_key: t.internal_key, unlocked: !0, unlock_time: 0 };
  return (0, B.jsx)(Mh, {
    appid: n,
    achievement: t,
    progress: a,
    globalUnlockPercent: r,
    isHidden: !1,
    hideUnlockLine: !0,
    children: (0, B.jsx)(`div`, {
      className: (0, z.default)({ [ED]: i, [TD]: !0 }),
      children: (0, B.jsx)(mn, {
        imgURL: t.icon_achieved,
        className: DD,
        alt: t.name ?? t.api_name,
        glow: i,
        hideNativeTooltip: !0,
      }),
    }),
  });
}
var PD = `l-51YapU23U-`,
  FD = `MFK0ZYn4p8Y-`,
  ID = `z5SvMUtFD4c-`,
  LD = `Pj3LFELaj0I-`;
function RD(e) {
  let { appid: t, bBlurContent: n, nYear: r } = e,
    i = $g(t),
    [a, o] = en(),
    s = X();
  return !i || i.length == 0
    ? null
    : (0, B.jsxs)(`div`, {
        className: (0, z.default)(Z, PD),
        children: [
          o,
          (0, B.jsx)(`div`, {
            className: FD,
            children: s(`#YIR_ScreenshotsThisYear`),
          }),
          (0, B.jsx)(M, {
            "flow-children": `row`,
            className: ID,
            children: i.map((e, t) =>
              (0, B.jsx)(
                BD,
                {
                  nYear: r,
                  bBlurContent: n,
                  screenshot: e,
                  fnSetExpandScreenShot: () => {
                    let e = i
                      .slice(t)
                      .concat(i.slice(0, t))
                      .map((e) => e.image_url);
                    a(e);
                  },
                },
                `${e.image_url}_${t}`,
              ),
            ),
          }),
        ],
      });
}
var zD = `?imw=375&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false`;
function BD(e) {
  let {
      screenshot: t,
      fnSetExpandScreenShot: n,
      bBlurContent: r,
      nYear: i,
    } = e,
    [a, o] = (0, R.useState)(r),
    s = { backgroundImage: `url(${t.image_url + zD})` };
  return (0, B.jsxs)(M, {
    className: LD,
    onActivate: () => {
      (a && o(!1), n());
    },
    style: s,
    children: [
      a &&
        (0, B.jsx)(`div`, {
          className: `L83TMGRMjs8-`,
          children: L.Localize(`#YIR_TopGames_ContentRestrictionScreenshots`),
        }),
      (0, B.jsx)(`img`, { alt: ``, src: qw(`screenshot_placeholder.png`) }),
    ],
  });
}
function VD(e) {
  let { userYearInReview: t } = e,
    n = t.GetTopGamesShownAppIDs(),
    r = X(),
    i = !!Y().top_games_art,
    a = (0, R.useMemo)(() => n?.slice(0, 5), [0, 5, n]);
  if (!n || n.length == 0 || 0 > n.length) return null;
  let o = n.length > 1;
  return (0, B.jsx)(`div`, {
    className: (0, z.default)(N_),
    children: (0, B.jsxs)(Tn, {
      placeholderHeight: `100vh`,
      rootMargin: Ng,
      className: M_,
      children: [
        !!o &&
          (0, B.jsxs)(`div`, {
            className: (0, z.default)(
              `_4RT2F1qWDf0-`,
              void 0,
              i && `UUeXtD-PSYU-`,
            ),
            children: [
              i && (0, B.jsx)(WD, { rgAppIDs: a }),
              (0, B.jsx)(`div`, {
                className: `mNRC0alPlMM-`,
                children: r(`#YIR_TopGame_mostplayed_intro`),
              }),
            ],
          }),
        a.map((e, n) =>
          (0, B.jsx)(
            $,
            {
              children: (0, B.jsx)(
                YD,
                { unAppID: e, userYearInReview: t, index: n },
                n,
              ),
            },
            n,
          ),
        ),
      ],
    }),
  });
}
var HD = 7,
  UD = 10;
function WD(e) {
  let { rgAppIDs: t } = e,
    { data: n } = d_(t),
    r = (0, R.useMemo)(() => {
      let e = t.map((e) => n?.get(e)).filter((e) => !!e?.assets);
      if (!e.length) return null;
      let r = [];
      for (let t = 0; t < HD; ++t) {
        let n = [];
        for (let r = 0; r < UD; ++r) {
          let i = e[(r + t * 2) % e.length],
            a =
              (r + t) % 2 == 1
                ? kn(i.assets, `main_capsule`)
                : kn(i.assets, `library_hero`, `main_capsule`);
          a && n.push(a);
        }
        r.push(n);
      }
      return r;
    }, [t, n]),
    i = kn(n?.get(t[0])?.assets, `library_hero`, `main_capsule`);
  return r
    ? (0, B.jsxs)($, {
        className: L_,
        bPauseAnimationsOffscreen: !0,
        children: [
          i &&
            (0, B.jsx)(`img`, {
              className: `BV8ZmVxBQPQ-`,
              src: i,
              alt: ``,
              loading: `lazy`,
            }),
          (0, B.jsx)(`div`, {
            className: z_,
            children: r.map((e, t) =>
              (0, B.jsx)(
                `div`,
                {
                  className: (0, z.default)(B_, t % 2 == 1 && `_71j-P4t16FA-`),
                  children: [...e, ...e].map((e, t) =>
                    (0, B.jsx)(
                      `img`,
                      { className: U_, src: e, alt: ``, loading: `lazy` },
                      t,
                    ),
                  ),
                },
                t,
              ),
            ),
          }),
        ],
      })
    : null;
}
function GD(e) {
  let { gameSummary: t, index: n, userYearInReview: r } = e,
    i = X(),
    a = fy(),
    o = t.appid,
    s = r.GetYear();
  for (let e = s; e >= mD; --e) {
    let t = `#steamrewind${e}_gametext_appid_${o}`,
      n = a(e, t, s);
    if (n !== void 0)
      return (0, B.jsxs)(`div`, { className: Y_, children: [n, ` `] });
  }
  let c;
  return (
    n == 0
      ? (c = t?.new_this_year
          ? typeof t.total_playtime_percentagex100 == `number` &&
            t.total_playtime_percentagex100 > 1e3
            ? `#YIR_TopGame_first_new_hooked`
            : `#YIR_TopGame_first_new`
          : `#YIR_TopGame_first_continued`)
      : n == 1 &&
        (c = t?.new_this_year
          ? `#YIR_TopGame_top_new`
          : `#YIR_TopGame_top_continued`),
    c
      ? (0, B.jsx)(`div`, {
          className: (0, z.default)(Y_, void 0),
          children: i(c, r.GetYear()),
        })
      : null
  );
}
function KD(e) {
  let [t, n] = R.useState(!1),
    r = R.useRef(null),
    i = r.current,
    a = Ty();
  (R.useEffect(() => {
    (e !== null && e != i && n(!0), e === null && t && n(!1));
  }, [n, t, e, i]),
    (r.current = e));
  let o = R.useRef(void 0),
    s = R.useCallback(() => {
      ((o.current = setTimeout(() => a(e), parseInt(O_))), n(!1));
    }, [a, e]);
  return (
    R.useEffect(
      () => () => {
        (o.current && clearTimeout(o.current), (o.current = void 0));
      },
      [],
    ),
    [t, s]
  );
}
function qD(e) {
  return R.useCallback(
    (t) => {
      t.target == t.currentTarget && e();
    },
    [e],
  );
}
function JD(e) {
  let { userYearInReview: t } = e,
    { unAppID: n, length: r, index: i = 0 } = xy(),
    [a, o] = KD(n),
    s = qD(o),
    c = wy(i + 1),
    l = wy(i - 1),
    u = Su(),
    d = (0, R.useRef)(void 0),
    f = a && n !== null;
  if (
    ((0, R.useEffect)(() => {
      f ? d.current?.Activate(!0) : d.current?.Deactivate();
    }, [f, n]),
    n == null && !a)
  )
    return null;
  let p = (0, z.default)(Zv, a && `eAjysxH-TgY-`, u && `maE92CVTDsk-`),
    m = (0, B.jsx)(`div`, {
      className: p,
      onClick: s,
      children: (0, B.jsx)(za, {
        navID: `YIRGameDetailsPopup`,
        modal: !0,
        disabledRoot: !u,
        navTreeRef: d,
        onCancelButton: o,
        onButtonDown: ({ detail: { button: e } }) => {
          e === _o.BUMPER_LEFT ? l() : e === _o.BUMPER_RIGHT && c();
        },
        children: (0, B.jsx)(`div`, {
          className: $v,
          children: (0, B.jsxs)(Xs, {
            children: [
              (0, B.jsx)(`div`, {
                className: ey,
                children:
                  n !== null &&
                  (0, B.jsx)(YD, { unAppID: n, userYearInReview: t, index: 1 }),
              }),
              (0, B.jsx)(tn, {
                index: i,
                numElements: r,
                fnForward: c,
                fnBackwards: l,
                fnClose: o,
              }),
            ],
          }),
        }),
      }),
    });
  return typeof document > `u` ? null : Xu.createPortal(m, document.body);
}
var YD = R.memo(function (e) {
  let { unAppID: t, userYearInReview: n, index: r } = e,
    i = n.GetGameStats(t),
    a = Math.trunc(i?.playtime_streak?.longest_consecutive_days || 1),
    o = n.GetGameSummaryForApp(t),
    s = o ? o.parent_appid || t : 0,
    { item: c, bLoading: l } = u_(s),
    u = n.GetAchievementSetsForApp(s)?.completed_sets?.length ?? 0,
    d = u > 0,
    f = eu(c ? $t(c.info) : void 0),
    p = X(),
    m = r % 2 ? `OddGradient` : `EvenGradient`,
    h = Su(),
    g = ly(),
    _ = Y(),
    v = Zl(),
    { gameChartData: y, rank: ee } = (0, R.useMemo)(
      () => n.GetChartMonthlyDataForApp(t),
      [t, n],
    );
  if (l)
    return (0, B.jsx)(`div`, {
      className: (0, z.default)(W_, D_[m], _.TopGameBlockContainer, _[m], G_),
      children: (0, B.jsx)(Cn, { position: `center` }),
    });
  if (!c || !o) return null;
  let b = f;
  A.IN_CLIENT && (b = `steam://openurl/` + b);
  let te = y?.find((e) => e.percent > 0),
    ne = te ? te.date.getUTCMonth() : null,
    x = ne ? L.Localize(`#YIR_MonthlyCharts_MonthNoun_${ne + 1}`) : ``,
    re = Math.trunc(o.total_sessions),
    ie = ``;
  g && h
    ? (ie = `steam://open/games/details/${t}`)
    : g && !A.IN_MOBILE_WEBVIEW && (ie = `steam://open/library/details/${t}`);
  let ae = c.info.name ?? ``,
    oe = ae;
  return (
    o.demo
      ? (oe = L.Localize(`#YIR_GameName_PlusDemo`, oe))
      : o.playtest && (oe = L.Localize(`#YIR_GameName_PlusPlaytest`, oe)),
    (0, B.jsxs)($, {
      className: (0, z.default)(W_, D_[m], _.TopGameBlockContainer, _[m]),
      children: [
        (0, B.jsx)(ZD, { item: c }),
        (0, B.jsxs)(`div`, {
          className: q_,
          children: [
            (0, B.jsx)(XD, { item: c }),
            (0, B.jsxs)(`div`, {
              className: (0, z.default)(Z, rv),
              children: [
                (0, B.jsxs)(`div`, {
                  className: iv,
                  children: [
                    (0, B.jsxs)(M, {
                      className: av,
                      "flow-children": `row`,
                      children: [
                        v &&
                          (0, B.jsx)(`a`, {
                            href: b,
                            className: `_3zY6l-RwMbM-`,
                            children: L.Localize(`#YIR_TopGames_VisitInStore`),
                          }),
                        !v &&
                          (0, B.jsx)(Xi, {
                            href: b,
                            target: `_blank`,
                            className: `_3zY6l-RwMbM-`,
                            children: L.Localize(`#YIR_TopGames_VisitInStore`),
                          }),
                        !!ie &&
                          (0, B.jsx)(Xi, {
                            href: ie,
                            className: `_3zY6l-RwMbM-`,
                            children: L.Localize(
                              `#YIR_TopGames_VisitInLibrary`,
                            ),
                          }),
                        !g && (0, B.jsx)($D, { appID: s }),
                      ],
                    }),
                    (0, B.jsx)(`div`, {
                      className: (0, z.default)({
                        [X_]: !0,
                        [cv]: (oe?.length ?? 0) > 25,
                      }),
                      children: oe,
                    }),
                    (0, B.jsx)(GD, {
                      gameSummary: o,
                      userYearInReview: n,
                      index: r,
                    }),
                    (0, B.jsxs)(`div`, {
                      className: Z_,
                      children: [
                        !!o.total_playtime_percentagex100 &&
                          (0, B.jsxs)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: [
                              (0, B.jsx)(`div`, {
                                className: `Jsbe84OZILs-`,
                                children: py(
                                  Math.ceil(o.total_playtime_percentagex100),
                                ),
                              }),
                              (0, B.jsx)(`div`, {
                                className: `ao7jCFf5gSI-`,
                                children: L.Localize(
                                  `#YIR_Game_PercentPlaytime`,
                                ),
                              }),
                            ],
                          }),
                        !!o.total_sessions &&
                          (0, B.jsxs)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: [
                              (0, B.jsx)(`div`, {
                                className: `Jsbe84OZILs-`,
                                children: N(re),
                              }),
                              (0, B.jsx)(`div`, {
                                className: `ao7jCFf5gSI-`,
                                children: L.Localize(
                                  re == 1
                                    ? `#YIR_Game_PlaySession_Singular`
                                    : `#YIR_Game_PlaySessions`,
                                ),
                              }),
                            ],
                          }),
                        !_g() &&
                          a > 1 &&
                          (0, B.jsx)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: (0, B.jsxs)(as, {
                              toolTipContent: L.LocalizeReact(
                                `#YIR_Game_LongestStreak_ttip`,
                              ),
                              children: [
                                (0, B.jsx)(`div`, {
                                  className: `Jsbe84OZILs-`,
                                  children: N(a),
                                }),
                                (0, B.jsx)(`div`, {
                                  className: `ao7jCFf5gSI-`,
                                  children: L.Localize(
                                    `#YIR_Game_LongestStreak`,
                                  ),
                                }),
                              ],
                            }),
                          }),
                        !!o?.new_this_year &&
                          (0, B.jsx)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: (0, B.jsxs)(as, {
                              toolTipContent: p(
                                `#YIR_TopGames_NewThisYEar_ttip`,
                              ),
                              children: [
                                (0, B.jsx)(`div`, {
                                  className: `Jsbe84OZILs-`,
                                  children: (0, B.jsx)(pc, {}),
                                }),
                                (0, B.jsx)(`div`, {
                                  className: `ao7jCFf5gSI-`,
                                  children: L.Localize(
                                    `#YIR_TopGames_NewThisYEar`,
                                  ),
                                }),
                              ],
                            }),
                          }),
                        !!d &&
                          (0, B.jsxs)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: [
                              (0, B.jsxs)(`div`, {
                                className: `Jsbe84OZILs-`,
                                children: [N(u), (0, B.jsx)(xl, {})],
                              }),
                              (0, B.jsx)(`div`, {
                                className: `ao7jCFf5gSI-`,
                                children: L.LocalizePlural(
                                  `#YIR_TopGames_SetsCompleted`,
                                  u,
                                ),
                              }),
                            ],
                          }),
                      ],
                    }),
                  ],
                }),
                y &&
                  (0, B.jsxs)(`div`, {
                    className: (0, z.default)(`v6AigbmQ0CY-`, `AJaOL928lBE-`),
                    children: [
                      (0, B.jsx)(`div`, {
                        className: `_1X4tYa2ADHY-`,
                        children: x
                          ? p(
                              o?.new_this_year
                                ? `#YIR_TopGames_firstplayedNew`
                                : `#YIR_TopGames_firstplayed`,
                              x,
                            )
                          : null,
                      }),
                      (0, B.jsx)(`div`, {
                        className: `xPrgBVyuYEE-`,
                        children: (0, B.jsx)(cD, {
                          data: y,
                          name: ae,
                          color: _[`topApp_${ee}`],
                        }),
                      }),
                    ],
                  }),
              ],
            }),
          ],
        }),
        (0, B.jsx)(QD, { appid: s, userYearInReview: n, item: c }),
      ],
    })
  );
});
function XD(e) {
  let { item: t } = e,
    n = uy(t.info),
    r = kn(t.assets, `library_hero`);
  return (0, B.jsx)(`div`, {
    className: nv,
    style: n ? void 0 : { backgroundImage: `url(${r})` },
  });
}
function ZD(e) {
  let { item: t } = e,
    n = Y(),
    r = uy(t.info),
    i = kn(t.assets, `library_hero`);
  return (0, B.jsx)(B.Fragment, {
    children: (0, B.jsx)(`div`, {
      className: (0, z.default)(ev, n.BackgroundImageFull),
      style: r ? void 0 : { backgroundImage: `url(${i})` },
    }),
  });
}
function QD(e) {
  let { appid: t, userYearInReview: n, item: r } = e,
    i = uy(r.info);
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(OD, { bBlurContent: i, appid: t, userYearInReview: n }),
      (0, B.jsx)(RD, { bBlurContent: i, appid: t, nYear: n.GetYear() }),
    ],
  });
}
function $D(e) {
  let { appID: t } = e,
    n = Jt(t),
    r = Ns(t),
    { bIsOwned: i } = Yt(n),
    a = Ea(),
    { mutate: o } = Xt(t, !r, a);
  return !j.logged_in || i
    ? null
    : (0, B.jsxs)(M, {
        className: (0, z.default)(sv),
        onActivate: (e) => {
          (e.preventDefault(), e.stopPropagation(), o());
        },
        children: [
          r ? (0, B.jsx)(ri, {}) : (0, B.jsx)(rl, {}),
          Il.Localize(r ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`),
        ],
      });
}
function eO(e) {
  let { pageData: t } = e,
    { steamid: n, nYear: r, eResult: i } = t;
  R.useEffect(() => {
    let e = new URL(window.location.href),
      t = [`src`, `snr`, `sP`].filter((t) => e.searchParams.has(t));
    t.length &&
      (t.forEach((t) => e.searchParams.delete(t)),
      window.history.replaceState(window.history.state, ``, e));
  }, []);
  let a = R.useRef(null);
  return (
    R.useEffect(() => {
      a.current && a.current.NavTree()?.Activate(!0);
    }, []),
    i == 15
      ? (0, B.jsx)(cO, {
          message: L.Localize(`#YIR_Error_NoShareNoGameplayNotUser`),
        })
      : t.bPreviewNotPermitted
        ? (0, B.jsx)(cO, {
            message: L.Localize(`#YIR_Error_PreviewNotPermitted`, r),
          })
        : !n || !r
          ? (0, B.jsx)(cO, { message: L.Localize(`#YIR_Error_NoData`) })
          : (0, B.jsx)(s_.Provider, {
              value: t,
              children: (0, B.jsx)(M, {
                navRef: a,
                children: (0, B.jsx)(tO, { steamid: n, year: r }),
              }),
            })
  );
}
function tO(e) {
  let { steamid: t, year: n } = e,
    r = new ko(t),
    [i, a] = Fu(r.GetAccountID()),
    { userYearInReview: o, bNoReplay: s, isLoading: c } = Bg(t, n),
    { isLoading: l, isError: u } = d_(o?.GetTopGamesShownAppIDs() ?? []),
    d = T_();
  if (a || c || l || !d)
    return (0, B.jsx)(Cn, {
      string: Il.Localize(`#Loading`),
      position: `center`,
    });
  if (!i || !r.BIsIndividualAccount())
    return (0, B.jsx)(cO, { message: L.Localize(`#YIR_Error_NoUser`) });
  let f = s || (!!o && !o.GetPlayTimeStats()?.game_summary?.length);
  return j.steamid !== i.steamid && f
    ? (0, B.jsx)(cO, {
        message: L.Localize(`#YIR_Error_NoShareNoGameplayNotUser`),
      })
    : f
      ? (0, B.jsx)(cO, { message: L.Localize(`#YIR_Error_NoShareNoGameplay`) })
      : !o || u
        ? (0, B.jsx)(cO, { message: L.Localize(`#YIR_Error_PageLoadFailed`) })
        : (0, B.jsx)(M, {
            autoFocus: !0,
            noFocusRing: !0,
            focusable: !1,
            scrollIntoViewType: ci.NoTransformSparseContent,
            children: (0, B.jsx)(`div`, {
              className: Dy,
              children: (0, B.jsx)(rO, {
                userYearInReview: o,
                avatarAndPersona: i,
              }),
            }),
          });
}
function nO(e) {
  let {
      viewAsUser: t,
      avatarAndPersona: n,
      userYearInReview: r,
      themeYear: i,
      children: a,
    } = e,
    o = Iu(i),
    s = Xa(),
    c = r.GetSteamID(),
    l = r.GetYear(),
    u = R.useMemo(() => Ug(s, c, l), [s, c, l]),
    d = R.useMemo(
      () => ({
        bIsUser: t,
        persona_name: n.persona_name,
        avatar_url: n.avatar_url,
        themeStyle: o,
      }),
      [t, n.persona_name, n.avatar_url, o],
    );
  return (0, B.jsx)(sy.Provider, {
    value: d,
    children: (0, B.jsx)(ii, {
      eAdultOnlyMediaBehavior: t ? `allowed` : `masked`,
      children: (0, B.jsx)(Wg.Provider, {
        value: u,
        children: (0, B.jsx)(yy, { children: a }),
      }),
    }),
  });
}
function rO(e) {
  let { userYearInReview: t, avatarAndPersona: n } = e,
    r = t.GetYear(),
    i = j.logged_in && j.steamid === n.steamid,
    [a, o] = (0, R.useState)(i),
    [s, c] = (0, R.useState)(r);
  return (0, B.jsxs)(nO, {
    viewAsUser: a,
    userYearInReview: t,
    avatarAndPersona: n,
    themeYear: s,
    children: [
      (0, B.jsx)(sO, {
        viewAsUser: a,
        setViewAsUser: o,
        themeYear: s,
        setThemeYear: c,
      }),
      (0, B.jsx)(iO, { ...e, viewAsUser: a }),
    ],
  });
}
function iO(e) {
  let { userYearInReview: t, viewAsUser: n } = e,
    r = t.GetSteamID(),
    i = t.GetYear();
  Jg(t);
  let { persona_name: a } = (0, R.useContext)(sy),
    o = t.GetPlayTimeStats().game_summary?.length;
  return (0, B.jsxs)(B.Fragment, {
    children: [
      (0, B.jsx)(oO, { userYearInReview: t }),
      (0, B.jsx)(I, {
        children: (0, B.jsxs)(DS, {
          userYearInReview: t,
          children: [
            (0, B.jsx)(PE, { userYearInReview: t }),
            o === 1 && (0, B.jsx)(VD, { userYearInReview: t }),
          ],
        }),
      }),
      (0, B.jsx)(I, { children: (0, B.jsx)(Dw, { userYearInReview: t }) }),
      typeof o == `number` &&
        o > 1 &&
        (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsx)(VD, { userYearInReview: t }),
            (0, B.jsx)(`div`, {
              className: `xan-F7AKHTg-`,
              children: (0, B.jsx)(I, {
                children: (0, B.jsx)(pD, { userYearInReview: t }),
              }),
            }),
          ],
        }),
      (0, B.jsx)(`div`, {
        className: Lb,
        children: (0, B.jsx)(I, {
          children: (0, B.jsx)(ZS, { userYearInReview: t }),
        }),
      }),
      (0, B.jsx)(`div`, {
        className: Fb,
        children: (0, B.jsx)(I, {
          children: (0, B.jsx)(vT, { userYearInReview: t }),
        }),
      }),
      !!t.GetPlayTimeStats().playtime_streak &&
        (0, B.jsx)(I, { children: (0, B.jsx)(BT, { userYearInReview: t }) }),
      typeof o == `number` &&
        o > 5 &&
        (0, B.jsx)(I, {
          children: (0, B.jsx)(Gx, { userYearInReview: t, nYear: i }),
        }),
      (0, B.jsx)(I, {
        children: (0, B.jsxs)(`div`, {
          className: tx,
          children: [
            (0, B.jsx)(DS, {
              userYearInReview: t,
              children: (0, B.jsx)(lO, { playerName: a, userYearInReview: t }),
            }),
            n &&
              (0, B.jsxs)(`div`, {
                className: `GQ15KBYq0dM-`,
                children: [
                  (0, B.jsx)(`div`, {
                    className: `aXiQBfYGO9I-`,
                    children: L.Localize(`#YIR_ShareOptionsTitle`),
                  }),
                  (0, B.jsxs)(M, {
                    className: `QsTph6fo6tE-`,
                    children: [
                      (0, B.jsxs)(`div`, {
                        className: (0, z.default)(`PmXhnAChGR0-`),
                        children: [
                          (0, B.jsx)(`div`, {
                            className: `smzKi1RTbdQ-`,
                            children: L.Localize(`#YIR_ShareModal_TitleSocial`),
                          }),
                          (0, B.jsx)(jE, { steamid: r, nYear: i }),
                        ],
                      }),
                      (0, B.jsxs)(`div`, {
                        className: (0, z.default)(`PmXhnAChGR0-`),
                        children: [
                          (0, B.jsx)(`div`, {
                            className: `smzKi1RTbdQ-`,
                            children: L.Localize(
                              `#YIR_ShareModal_TitleProfile`,
                            ),
                          }),
                          (0, B.jsxs)(Xi, {
                            href: `${A.COMMUNITY_BASE_URL}profiles/${j.steamid}/edit/showcases`,
                            className: (0, z.default)(`j8A4NpxJ0t0-`),
                            children: [
                              (0, B.jsx)(fi, { className: `CnI2waDfQ34-` }),
                              (0, B.jsx)(`span`, {
                                className: (0, z.default)(`_2-Cr-SQJps0-`),
                                children: L.Localize(
                                  `#YIR_ShareModal_AddShowcase`,
                                ),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
          ],
        }),
      }),
      (0, B.jsx)(I, { children: (0, B.jsx)(Hw, { userYearInReview: t }) }),
      (0, B.jsx)(I, { children: (0, B.jsx)(JT, { steamid: r, year: i }) }),
      (0, B.jsx)(I, { children: (0, B.jsx)(uO, { year: i }) }),
      (0, B.jsx)(I, { children: (0, B.jsx)(JD, { userYearInReview: t }) }),
    ],
  });
}
function aO() {
  let e = Y(),
    { persona_name: t, avatar_url: n } = (0, R.useContext)(sy);
  return (0, B.jsxs)(`div`, {
    className: Fy,
    children: [
      (0, B.jsx)(Mu, {
        strAvatarURL: n.replace(/\.jpg$/, `_full.jpg`),
        className: Iy,
      }),
      (0, B.jsx)(`span`, {
        className: (0, z.default)(Ly, e.UserName),
        children: L.Localize(`#YearInReview_PossessiveUserName`, t),
      }),
    ],
  });
}
function oO(e) {
  let { userYearInReview: t } = e,
    n = t.GetSteamID(),
    r = t.GetYear();
  return (0, B.jsx)(`div`, {
    className: (0, z.default)(Z, Oy),
    children: (0, B.jsxs)(`div`, {
      className: Ny,
      children: [
        (0, B.jsx)(`div`, {
          className: Py,
          children: L.LocalizeReact(
            `#YearInReview_SteamRewindHeader`,
            (0, B.jsx)(aO, {}),
            Il.Localize(`#date_year`, r, ` `),
          ),
        }),
        j.logged_in &&
          (0, B.jsx)(`div`, {
            className: `-vTPvlHUL7g-`,
            children: (0, B.jsx)(`div`, {
              className: (0, z.default)(`PmXhnAChGR0-`),
              children: (0, B.jsx)(I, {
                children: (0, B.jsx)(jE, { steamid: n, nYear: r }),
              }),
            }),
          }),
      ],
    }),
  });
}
function sO(e) {
  let { viewAsUser: t, setViewAsUser: n, themeYear: r, setThemeYear: i } = e,
    a = [
      { data: 2022, label: `2022` },
      { data: 2023, label: `2023` },
      { data: 2024, label: `2024` },
      { data: 2025, label: `2025` },
      { data: 2026, label: `2026` },
    ],
    o = (0, R.useCallback)(
      (e) => {
        i(e.data);
      },
      [i],
    ),
    s = Su(),
    { bAllowDevToggles: c } = c_();
  return !c || s
    ? null
    : (0, B.jsxs)(`div`, {
        className: (0, z.default)(Hb, wn),
        children: [
          (0, B.jsx)(`div`, {
            children: `Debug Only: Toggle First Person View`,
          }),
          (0, B.jsx)(fa, { onChange: n, checked: t }),
          (0, B.jsx)(`div`, {
            children: `Debug Only: Change to view the contents in the css style of a different year`,
          }),
          (0, B.jsx)(Ac, { rgOptions: a, selectedOption: r, onChange: o }),
        ],
      });
}
function cO(e) {
  let { message: t } = e;
  return (0, B.jsxs)(`div`, {
    className: Ub,
    children: [
      (0, B.jsx)(`div`, { className: Gb }),
      (0, B.jsxs)(`div`, {
        className: (0, z.default)(Dy, qb),
        children: [
          (0, B.jsx)(`div`, { className: zy, children: t }),
          (0, B.jsx)(`div`, {}),
        ],
      }),
    ],
  });
}
function lO(e) {
  let { userYearInReview: t } = e,
    n = Y();
  if (!j.is_support && j.accountid != t.GetAccountID()) return null;
  let r = t.GetYear();
  return (0, B.jsx)(`div`, {
    className: (0, z.default)(Z, Yb),
    children: (0, B.jsx)(`div`, {
      className: zy,
      children: L.LocalizeReact(
        `#YIR_Conclusion`,
        (0, B.jsx)(`span`, {
          className: (0, z.default)(void 0, n.ConclusionName),
          children: e.playerName,
        }),
        r,
      ),
    }),
  });
}
function uO(e) {
  let { year: t } = e;
  return (0, B.jsxs)(`div`, {
    className: (0, z.default)(void 0, Zb),
    children: [
      (0, B.jsx)(`div`, {
        className: zy,
        children: L.Localize(`#YIR_FAQ_Title`),
      }),
      (0, B.jsxs)(`div`, {
        className: Xb,
        children: [
          (0, B.jsxs)(`div`, {
            className: Qb,
            children: [
              (0, B.jsx)(`div`, {
                className: $b,
                children: L.Localize(`#YIR_FAQ_Dates_Q`),
              }),
              (0, B.jsx)(`div`, {
                className: ex,
                children: L.Localize(`#YIR_FAQ_Dates_A`, t),
              }),
            ],
          }),
          (0, B.jsxs)(`div`, {
            className: Qb,
            children: [
              (0, B.jsx)(`div`, {
                className: $b,
                children: L.Localize(`#YIR_FAQ_Offline_Q`),
              }),
              (0, B.jsx)(`div`, {
                className: ex,
                children: L.Localize(`#YIR_FAQ_Offline_A`),
              }),
            ],
          }),
          (0, B.jsxs)(`div`, {
            className: Qb,
            children: [
              (0, B.jsx)(`div`, {
                className: $b,
                children: L.Localize(`#YIR_FAQ_Types_Q`),
              }),
              (0, B.jsx)(`div`, {
                className: ex,
                children: L.Localize(`#YIR_FAQ_Types_A`),
              }),
            ],
          }),
          (0, B.jsxs)(`div`, {
            className: Qb,
            children: [
              (0, B.jsx)(`div`, {
                className: $b,
                children: L.Localize(`#YIR_FAQ_Share_Q`),
              }),
              (0, B.jsxs)(`div`, {
                className: ex,
                children: [
                  L.Localize(`#YIR_FAQ_Share_A`),
                  (0, B.jsxs)(`ol`, {
                    children: [
                      (0, B.jsx)(`li`, {
                        children: L.Localize(`#YIR_FAQ_Share_A_b1`),
                      }),
                      (0, B.jsx)(`li`, {
                        children: L.Localize(`#YIR_FAQ_Share_A_b2`),
                      }),
                      (0, B.jsx)(`li`, {
                        children: L.Localize(`#YIR_FAQ_Share_A_b3`),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, B.jsxs)(`div`, {
            className: Qb,
            children: [
              (0, B.jsx)(`div`, {
                className: $b,
                children: L.Localize(`#YIR_FAQ_ShareFamily_Q`),
              }),
              (0, B.jsx)(`div`, {
                className: ex,
                children: L.Localize(`#YIR_FAQ_ShareFamily_A`),
              }),
            ],
          }),
          (0, B.jsxs)(`div`, {
            className: Qb,
            children: [
              (0, B.jsx)(`div`, {
                className: $b,
                children: L.Localize(`#YIR_FAQ_Controller_Q`),
              }),
              (0, B.jsx)(`div`, {
                className: ex,
                children: L.Localize(`#YIR_FAQ_Controller_A1`),
              }),
              (0, B.jsx)(`br`, {}),
              (0, B.jsx)(`div`, {
                className: ex,
                children: L.Localize(`#YIR_FAQ_Controller_A2`),
              }),
            ],
          }),
          t == 2022
            ? (0, B.jsxs)(`div`, {
                className: Qb,
                children: [
                  (0, B.jsx)(`div`, {
                    className: $b,
                    children: L.Localize(`#YIR_FAQ_PrivateApps_Q`),
                  }),
                  (0, B.jsx)(`div`, {
                    className: ex,
                    children: L.Localize(`#YIR_FAQ_PrivateApps_A`, t),
                  }),
                ],
              })
            : (0, B.jsxs)(`div`, {
                className: Qb,
                children: [
                  (0, B.jsx)(`div`, {
                    className: $b,
                    children: L.Localize(`#YIR_FAQ_PrivateApps_v2_Q`),
                  }),
                  (0, B.jsx)(`div`, {
                    className: ex,
                    children: L.Localize(`#YIR_FAQ_PrivateApps_v2_A`, t),
                  }),
                ],
              }),
          (0, B.jsxs)(`div`, {
            className: Qb,
            children: [
              (0, B.jsx)(`div`, {
                className: $b,
                children: L.Localize(`#YIR_FAQ_Streaks_Q`),
              }),
              (0, B.jsx)(`div`, {
                className: ex,
                children: L.Localize(`#YIR_FAQ_Streaks_A`),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var dO = { Home: (e, t) => `${Rs.YearInReview(e, t)}` };
function fO(e) {
  return (0, B.jsx)(Qo, {
    domain: `store.steampowered.com`,
    controller: `yearinreview`,
    children: (0, B.jsx)(r, {
      children: (0, B.jsx)(s, {
        path: `${dO.Home(`:steamId?`, `:year?`)}`,
        render: (e) =>
          (0, B.jsx)(Qo, {
            method: `yearinreview`,
            children: (0, B.jsx)(I, {
              children: (0, B.jsx)(pO, {
                steamId: e.match.params.steamId,
                year: e.match.params.year,
              }),
            }),
          }),
      }),
    }),
  });
}
function pO(e) {
  let { steamId: t, year: n } = e,
    r = p(),
    i = R.useMemo(() => mO(t, n), [t, n]);
  return (R.useMemo(() => hO(r, i), [r, i]), (0, B.jsx)(eO, { pageData: i }));
}
function mO(e, t) {
  let n = e == `my` ? j.steamid : e || ``,
    r = parseInt(t ?? ``),
    i = n ? new ko(n).GetAccountID() : 0,
    a =
      j.is_support &&
      !!hc(`localization_advanced_access`, `application_config`);
  return {
    steamid: n,
    nYear: r,
    eResult: Number.parseInt(hc(`yearinreview_eresults`, `application_config`)),
    rgOtherYears:
      hc(`yearinreview_otheryears_${i}_${r}`, `application_config`) ?? [],
    bLocalizationAdvancedAccess: a,
    bAllowDevToggles: a,
  };
}
function hO(e, t) {
  let { steamid: n, nYear: r } = t;
  if (!n || !r) return;
  let i = new ko(n),
    a = Ig(i.ConvertTo64BitString(), r);
  if (e.getQueryData(a)) return;
  let o = hc(`yearinreview_${i.GetAccountID()}_${r}`, `application_config`);
  gO(o) &&
    e.setQueryData(
      a,
      Fg(1, {
        stats: o,
        percentiles: hc(`yearinreview_${r}_percentiles`, `application_config`),
        distribution: hc(
          `yearinreview_${r}_distribution`,
          `application_config`,
        ),
        previous_year_summary: hc(
          `yearinreview_${r}_previous_year_summary`,
          `application_config`,
        ),
      }),
    );
}
function gO(e) {
  let t = e;
  return (
    !!t &&
    typeof t == `object` &&
    !!t.account_id &&
    typeof t.account_id == `number` &&
    !!t.playtime_stats &&
    typeof t.playtime_stats == `object`
  );
}
export { dO as YearInReviewRoutes, fO as default };
