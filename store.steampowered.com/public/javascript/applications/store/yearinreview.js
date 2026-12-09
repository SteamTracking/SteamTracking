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
  Ai as _,
  Ar as v,
  Bi as y,
  Br as b,
  Ca as ee,
  Ci as te,
  Da as ne,
  Di as re,
  Dr as ie,
  Ea as x,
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
  Or as Ee,
  Pi as De,
  Pr as Oe,
  Qi as ke,
  Qr as Ae,
  Ri as je,
  Rr as Me,
  Sa as Ne,
  Si as Pe,
  Ta as Fe,
  Ti as Ie,
  Ui as Le,
  Ur as Re,
  Vi as ze,
  Vr as Be,
  Wi as Ve,
  Wr as He,
  Xi as Ue,
  Xr as We,
  Yi as Ge,
  Yr as Ke,
  Zi as qe,
  Zr as Je,
  _a as Ye,
  _i as Xe,
  aa as Ze,
  ai as Qe,
  ba as $e,
  bi as et,
  ca as S,
  ci as tt,
  da as nt,
  di as rt,
  ea as it,
  ei as at,
  fa as ot,
  fi as st,
  ga as ct,
  gi as lt,
  ha as ut,
  hi as dt,
  ia as ft,
  ii as pt,
  ji as mt,
  jr as ht,
  ki as gt,
  kr as _t,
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
import { t as nn } from "./chunk~684e72ad45.js";
import "./chunk~8681f5c764.js";
import { r as rn } from "./chunk~2f085f1384.js";
import { t as an } from "./chunk~eefd71512b.js";
import { N as on } from "./chunk~2f8c67b4de.js";
import { t as sn } from "./chunk~91ae5e1167.js";
import { n as cn } from "./chunk~710e3cfd2f.js";
import { t as ln } from "./chunk~a8b8151a67.js";
import { n as un } from "./chunk~5e5f1b9ccf.js";
import {
  $_ as dn,
  $b as fn,
  $d as pn,
  $f as mn,
  $g as hn,
  $h as gn,
  $p as _n,
  $v as vn,
  AS as yn,
  A_ as bn,
  Ac as xn,
  Af as Sn,
  Ag as Cn,
  Ah as wn,
  Am as Tn,
  Ap as En,
  Ax as Dn,
  B_ as On,
  Bd as kn,
  Bf as An,
  Bg as jn,
  Bh as Mn,
  Bm as Nn,
  Bp as Pn,
  Bv as Fn,
  C_ as In,
  Cf as Ln,
  Cg as Rn,
  Ch as zn,
  Cm as Bn,
  Cp as Vn,
  D_ as Hn,
  Da as Un,
  Dd as Wn,
  Df as Gn,
  Dg as Kn,
  Dh as qn,
  Dm as Jn,
  Dp as Yn,
  E_ as Xn,
  Ea as Zn,
  Ef as Qn,
  Eg as $n,
  Eh as er,
  Em as tr,
  Ep as nr,
  Er as rr,
  Ev as ir,
  F_ as ar,
  Fc as or,
  Ff as sr,
  Fg as cr,
  Fh as lr,
  Fm as ur,
  Fp as dr,
  G_ as fr,
  Gd as pr,
  Gf as mr,
  Gg as hr,
  Gh as gr,
  Gm as _r,
  Go as vr,
  Gp as yr,
  Gs as br,
  H_ as xr,
  Hc as C,
  Hd as Sr,
  Hf as Cr,
  Hg as wr,
  Hh as Tr,
  Hm as Er,
  Hp as Dr,
  I_ as Or,
  Ib as kr,
  Ic as Ar,
  If as jr,
  Ig as Mr,
  Ih as Nr,
  Im as Pr,
  Ip as Fr,
  J_ as Ir,
  Jd as Lr,
  Jf as Rr,
  Jg as zr,
  Jh as Br,
  Jm as Vr,
  Jp as Hr,
  K_ as Ur,
  Kd as Wr,
  Kg as Gr,
  Kh as Kr,
  Km as qr,
  Kp as Jr,
  L_ as Yr,
  Lb as w,
  Ld as Xr,
  Lf as Zr,
  Lg as Qr,
  Lh as $r,
  Lm as ei,
  Ln as ti,
  Lp as ni,
  M_ as ri,
  Mc as ii,
  Mf as ai,
  Mg as oi,
  Mh as si,
  Mm as ci,
  Mp as li,
  Mv as ui,
  N_ as di,
  Nf as fi,
  Ng as pi,
  Nh as mi,
  Nm as hi,
  Np as gi,
  O_ as _i,
  Od as vi,
  Og as yi,
  Oh as bi,
  Ol as xi,
  Op as Si,
  P_ as Ci,
  Pd as wi,
  Pf as Ti,
  Pg as Ei,
  Ph as Di,
  Pm as Oi,
  Pp as ki,
  Q_ as Ai,
  Qd as ji,
  Qf as Mi,
  Qg as Ni,
  Qh as Pi,
  Qm as Fi,
  Qp as Ii,
  Qu as Li,
  Qy as Ri,
  R_ as zi,
  Rb as Bi,
  Rc as Vi,
  Rd as Hi,
  Rf as Ui,
  Rg as Wi,
  Rm as Gi,
  Rp as Ki,
  S_ as qi,
  Sf as Ji,
  Sg as Yi,
  Sh as Xi,
  Sm as Zi,
  Sp as Qi,
  St as $i,
  Sy as ea,
  TS as ta,
  T_ as na,
  Tf as ra,
  Tg as ia,
  Th as aa,
  Tm as oa,
  Tp as sa,
  U_ as ca,
  Ua as la,
  Ud as ua,
  Uf as da,
  Ug as fa,
  Uh as pa,
  Um as ma,
  Un as ha,
  Up as ga,
  V_ as _a,
  Vd as va,
  Vf as ya,
  Vh as ba,
  Vm as xa,
  Vp as Sa,
  Vx as Ca,
  W_ as wa,
  Wa as Ta,
  Wd as Ea,
  Wf as Da,
  Wg as Oa,
  Wh as ka,
  Wm as Aa,
  Wp as ja,
  Wv as Ma,
  X_ as Na,
  Xd as Pa,
  Xf as Fa,
  Xg as Ia,
  Xh as La,
  Xm as Ra,
  Xp as za,
  Xr as Ba,
  Y_ as Va,
  Yd as Ha,
  Yf as Ua,
  Yg as Wa,
  Yh as Ga,
  Ym as Ka,
  Yp as qa,
  Yr as Ja,
  Z_ as Ya,
  Zd as Xa,
  Zf as Za,
  Zg as Qa,
  Zh as $a,
  Zi as eo,
  Zm as to,
  Zp as no,
  _S as T,
  __ as ro,
  _f as io,
  _g as ao,
  _h as oo,
  _l as so,
  _m as co,
  _o as lo,
  _p as uo,
  _t as fo,
  a_ as po,
  ad as mo,
  af as ho,
  ag as go,
  ah as _o,
  am as vo,
  ap as yo,
  av as bo,
  b_ as xo,
  bc as So,
  bf as Co,
  bg as wo,
  bh as To,
  bm as Eo,
  bp as Do,
  bv as Oo,
  c_ as ko,
  cf as Ao,
  cg as jo,
  ch as Mo,
  cm as No,
  cp as Po,
  cv as Fo,
  dS as E,
  d_ as Io,
  df as Lo,
  dg as Ro,
  dh as zo,
  dm as Bo,
  dp as Vo,
  dv as Ho,
  e_ as Uo,
  ec as Wo,
  ef as Go,
  eg as Ko,
  eh as qo,
  em as Jo,
  ep as Yo,
  ev as Xo,
  ex as Zo,
  fS as D,
  f_ as Qo,
  ff as $o,
  fg as es,
  fh as ts,
  fm as ns,
  fp as rs,
  fs as is,
  fv as as,
  gS as O,
  g_ as os,
  gg as ss,
  gh as cs,
  gm as ls,
  gp as us,
  hS as k,
  h_ as ds,
  hf as fs,
  hg as ps,
  hh as ms,
  hl as hs,
  hm as gs,
  hp as _s,
  i_ as vs,
  if as ys,
  ig as bs,
  ih as xs,
  im as Ss,
  in as Cs,
  ip as ws,
  iv as Ts,
  j_ as Es,
  jf as Ds,
  jg as Os,
  jh as ks,
  jm as As,
  jp as js,
  k_ as Ms,
  kc as Ns,
  kf as Ps,
  kg as Fs,
  kh as Is,
  kl as Ls,
  km as Rs,
  kp as zs,
  lS as Bs,
  l_ as Vs,
  la as Hs,
  ld as Us,
  lf as Ws,
  lg as Gs,
  lh as Ks,
  lm as qs,
  lp as Js,
  lv as Ys,
  mS as A,
  m_ as Xs,
  mf as Zs,
  mg as Qs,
  mh as $s,
  mm as ec,
  mp as tc,
  mv as nc,
  n_ as rc,
  na as ic,
  nf as ac,
  ng as oc,
  nh as sc,
  nm as cc,
  np as lc,
  nr as uc,
  nv as dc,
  o_ as fc,
  oa as pc,
  od as mc,
  of as hc,
  og as gc,
  oh as _c,
  ol as vc,
  om as yc,
  op as bc,
  ov as xc,
  ox as j,
  pS as M,
  p_ as Sc,
  pf as Cc,
  pg as wc,
  ph as Tc,
  pl as Ec,
  pm as Dc,
  pp as Oc,
  pv as kc,
  px as Ac,
  q_ as jc,
  qd as Mc,
  qf as Nc,
  qg as Pc,
  qh as Fc,
  qi as Ic,
  qm as Lc,
  qp as Rc,
  qr as zc,
  r_ as Bc,
  rf as Vc,
  rg as Hc,
  rh as Uc,
  rm as Wc,
  rp as Gc,
  rv as Kc,
  rx as N,
  s_ as qc,
  sa as P,
  sf as Jc,
  sg as Yc,
  sh as Xc,
  sl as F,
  sm as Zc,
  sp as Qc,
  sv as $c,
  t_ as el,
  tf as tl,
  tg as nl,
  th as rl,
  tm as il,
  tp as al,
  tv as ol,
  u_ as sl,
  ud as cl,
  uf as ll,
  ug as ul,
  uh as dl,
  um as fl,
  up as pl,
  uv as ml,
  ux as hl,
  vS as I,
  v_ as gl,
  va as _l,
  vf as vl,
  vg as yl,
  vh as bl,
  vm as xl,
  vp as Sl,
  w_ as Cl,
  wf as wl,
  wg as Tl,
  wh as El,
  wm as Dl,
  wp as Ol,
  wt as kl,
  wv as Al,
  x_ as jl,
  xf as Ml,
  xg as Nl,
  xh as Pl,
  xm as Fl,
  xp as Il,
  xs as Ll,
  y_ as Rl,
  yf as zl,
  yg as Bl,
  yh as Vl,
  ym as Hl,
  yp as Ul,
  yt as Wl,
  z_ as Gl,
  zd as Kl,
  zf as ql,
  zg as Jl,
  zh as Yl,
  zm as Xl,
  zo as Zl,
  zp as Ql,
} from "./main.js";
import { y as $l } from "./chunk~ec93a260ba.js";
import { t as eu } from "./chunk~65da1d3223.js";
import { t as tu } from "./chunk~d7992cfd18.js";
import {
  a as nu,
  c as ru,
  d as iu,
  f as au,
  g as ou,
  h as su,
  i as cu,
  l as lu,
  m as uu,
  n as du,
  o as fu,
  p as pu,
  r as mu,
  s as hu,
  u as gu,
} from "./chunk~4c65b375ad.js";
import { r as _u, t as vu } from "./chunk~f6ebb80c8b.js";
import { n as L, r as yu, t as bu } from "./chunk~c0f9f0eb46.js";
import { t as xu } from "./chunk~10ec219681.js";
var R = e(i());
function Su() {
  return (
    (Su = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Su.apply(null, arguments)
  );
}
function Cu(e, t) {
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
function wu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Cu(Object(n), !0).forEach(function (t) {
          Tu(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Cu(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Tu(e, t, n) {
  return (
    (t = Eu(t)) in e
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
function Eu(e) {
  var t = Du(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Du(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Ou = 32,
  ku = class extends R.PureComponent {
    renderIcon(e, t) {
      var { inactiveColor: n } = this.props,
        r = Ou / 2,
        i = Ou / 6,
        a = Ou / 3,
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
          x2: Ou,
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
            H${Ou}M${2 * a},${r}
            A${i},${i},0,1,1,${a},${r}`,
          className: `recharts-legend-icon`,
        });
      if (s === `rect`)
        return R.createElement(`path`, {
          stroke: `none`,
          fill: o,
          d: `M0,${Ou / 8}h${Ou}v${(Ou * 3) / 4}h${-Ou}z`,
          className: `recharts-legend-icon`,
        });
      if (R.isValidElement(e.legendIcon)) {
        var c = wu({}, e);
        return (delete c.legendIcon, R.cloneElement(e.legendIcon, c));
      }
      return R.createElement(bt, {
        fill: o,
        cx: r,
        cy: r,
        size: Ou,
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
        o = { x: 0, y: 0, width: Ou, height: Ou },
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
          u = we({
            "recharts-legend-item": !0,
            [`legend-item-${n}`]: !0,
            inactive: e.inactive,
          });
        if (e.type === `none`) return null;
        var d = e.inactive ? i : e.color,
          f = l ? l(e.value, e, n) : e.value;
        return R.createElement(
          `li`,
          Su(
            { className: u, style: s, key: `legend-item-${n}` },
            Et(this.props, e, n),
          ),
          R.createElement(
            ee,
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
(Tu(ku, `displayName`, `Legend`),
  Tu(ku, `defaultProps`, {
    align: `center`,
    iconSize: 14,
    inactiveColor: `#ccc`,
    layout: `horizontal`,
    verticalAlign: `middle`,
  }));
function Au() {
  return It(Mt);
}
var ju = e(n()),
  Mu = [`contextPayload`];
function Nu() {
  return (
    (Nu = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Nu.apply(null, arguments)
  );
}
function Pu(e, t) {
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
function Fu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Pu(Object(n), !0).forEach(function (t) {
          Iu(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Pu(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Iu(e, t, n) {
  return (
    (t = Lu(t)) in e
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
function Lu(e) {
  var t = Ru(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Ru(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function zu(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Bu(e, t);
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
function Bu(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Vu(e) {
  return e.value;
}
function Hu(e) {
  var { contextPayload: t } = e,
    n = zu(e, Mu),
    r = nt(t, e.payloadUniqBy, Vu),
    i = Fu(Fu({}, n), {}, { payload: r });
  return R.isValidElement(e.content)
    ? R.cloneElement(e.content, i)
    : typeof e.content == `function`
      ? R.createElement(e.content, i)
      : R.createElement(ku, i);
}
function Uu(e, t, n, r, i, a) {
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
    Fu(Fu({}, l), u)
  );
}
function Wu(e) {
  var t = vt();
  return (
    (0, R.useEffect)(() => {
      t(ue(e));
    }, [t, e]),
    null
  );
}
function Gu(e) {
  var t = vt();
  return (
    (0, R.useEffect)(
      () => (
        t(Le(e)),
        () => {
          t(Le({ width: 0, height: 0 }));
        }
      ),
      [t, e],
    ),
    null
  );
}
function Ku(e) {
  var t = Au(),
    n = Ht(),
    r = Ot(),
    { width: i, height: a, wrapperStyle: o, portal: s } = e,
    [c, l] = wt([t]),
    u = ge(),
    d = ce();
  if (u == null || d == null) return null;
  var f = u - (r.left || 0) - (r.right || 0),
    p = qu.getWidthOrHeight(e.layout, a, i, f),
    m = s
      ? o
      : Fu(
          Fu(
            {
              position: `absolute`,
              width: p?.width || i || `auto`,
              height: p?.height || a || `auto`,
            },
            Uu(o, e, r, u, d, c),
          ),
          o,
        ),
    h = s ?? n;
  if (h == null) return null;
  var g = R.createElement(
    `div`,
    { className: `recharts-legend-wrapper`, style: m, ref: l },
    R.createElement(Wu, {
      layout: e.layout,
      align: e.align,
      verticalAlign: e.verticalAlign,
      itemSorter: e.itemSorter,
    }),
    R.createElement(Gu, { width: c.width, height: c.height }),
    R.createElement(
      Hu,
      Nu({}, e, p, {
        margin: r,
        chartWidth: u,
        chartHeight: d,
        contextPayload: t,
      }),
    ),
  );
  return (0, ju.createPortal)(g, h);
}
var qu = class extends R.PureComponent {
  static getWidthOrHeight(e, t, n, r) {
    return e === `vertical` && Rt(t)
      ? { height: t }
      : e === `horizontal`
        ? { width: n || r }
        : null;
  }
  render() {
    return R.createElement(Ku, this.props);
  }
};
(Iu(qu, `displayName`, `Legend`),
  Iu(qu, `defaultProps`, {
    align: `center`,
    iconSize: 14,
    itemSorter: `value`,
    layout: `horizontal`,
    verticalAlign: `bottom`,
  }));
var Ju = [`points`, `className`, `baseLinePoints`, `connectNulls`];
function Yu() {
  return (
    (Yu = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Yu.apply(null, arguments)
  );
}
function Xu(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Zu(e, t);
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
function Zu(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var Qu = (e) => e && e.x === +e.x && e.y === +e.y,
  $u = function () {
    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
      t = [[]];
    return (
      e.forEach((e) => {
        Qu(e)
          ? t[t.length - 1].push(e)
          : t[t.length - 1].length > 0 && t.push([]);
      }),
      Qu(e[0]) && t[t.length - 1].push(e[0]),
      t[t.length - 1].length <= 0 && (t = t.slice(0, -1)),
      t
    );
  },
  ed = (e, t) => {
    var n = $u(e);
    t && (n = [n.reduce((e, t) => [...e, ...t], [])]);
    var r = n
      .map((e) =>
        e.reduce((e, t, n) => `${e}${n === 0 ? `M` : `L`}${t.x},${t.y}`, ``),
      )
      .join(``);
    return n.length === 1 ? `${r}Z` : r;
  },
  td = (e, t, n) => {
    var r = ed(e, n);
    return `${r.slice(-1) === `Z` ? r.slice(0, -1) : r}L${ed(Array.from(t).reverse(), n).slice(1)}`;
  },
  nd = (e) => {
    var { points: t, className: n, baseLinePoints: r, connectNulls: i } = e,
      a = Xu(e, Ju);
    if (!t || !t.length) return null;
    var o = we(`recharts-polygon`, n);
    if (r && r.length) {
      var s = a.stroke && a.stroke !== `none`,
        c = td(t, r, i);
      return R.createElement(
        `g`,
        { className: o },
        R.createElement(
          `path`,
          Yu({}, Bt(a), {
            fill: c.slice(-1) === `Z` ? a.fill : `none`,
            stroke: `none`,
            d: c,
          }),
        ),
        s
          ? R.createElement(
              `path`,
              Yu({}, Bt(a), { fill: `none`, d: ed(t, i) }),
            )
          : null,
        s
          ? R.createElement(
              `path`,
              Yu({}, Bt(a), { fill: `none`, d: ed(r, i) }),
            )
          : null,
      );
    }
    var l = ed(t, i);
    return R.createElement(
      `path`,
      Yu({}, Bt(a), {
        fill: l.slice(-1) === `Z` ? a.fill : `none`,
        className: o,
        d: l,
      }),
    );
  };
function rd() {
  return (
    (rd = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    rd.apply(null, arguments)
  );
}
var id = (e) => {
    var { cx: t, cy: n, r, className: i } = e,
      a = we(`recharts-dot`, i);
    return t === +t && n === +n && r === +r
      ? R.createElement(
          `circle`,
          rd({}, x(e), ot(e), { className: a, cx: t, cy: n, r }),
        )
      : null;
  },
  ad = (e) => e.graphicalItems.polarItems,
  od = S([Te, re], Gt),
  sd = S([ad, Pe, od], dt),
  cd = S([sd], xt),
  ld = S([cd, fe], rt),
  ud = S([ld, Pe, sd], Tt);
S([ld, Pe, sd], (e, t, n) =>
  n.length > 0
    ? e
        .flatMap((e) =>
          n.flatMap((n) => ({
            value: it(e, t.dataKey ?? n.dataKey),
            errorDomain: [],
          })),
        )
        .filter(Boolean)
    : t?.dataKey == null
      ? e.map((e) => ({ value: e, errorDomain: [] }))
      : e.map((e) => ({ value: it(e, t.dataKey), errorDomain: [] })),
);
var dd = () => void 0,
  fd = S([ld, Pe, sd, et, Te], st),
  pd = S([Pe, te, Vt, dd, fd, dd, Ve, Te], Xe),
  md = S([Pe, Ve, ld, ud, oe, Te, pd], Nt),
  hd = S([md, Pe, ae], lt),
  gd = S([Pe, md, hd, Te], tt),
  _d = (e, t, n) => {
    switch (t) {
      case `angleAxis`:
        return gt(e, n);
      case `radiusAxis`:
        return be(e, n);
      default:
        throw Error(`Unexpected axis type: ${t}`);
    }
  },
  vd = (e, t, n) => {
    switch (t) {
      case `angleAxis`:
        return _(e, n);
      case `radiusAxis`:
        return Se(e, n);
      default:
        throw Error(`Unexpected axis type: ${t}`);
    }
  },
  yd = S([_d, ae, gd, vd], zt),
  bd = S([Ve, ud, Ut, Te], Lt),
  xd = S([Ve, _d, ae, yd, hd, vd, Ie, bd, Te], yt);
S([Ve, _d, yd, vd, Ie, bd, Te], Dt);
var Sd = S([(e, t) => xd(e, `angleAxis`, t, !1)], (e) => {
    if (e) return e.map((e) => e.coordinate);
  }),
  Cd = S([(e, t) => xd(e, `radiusAxis`, t, !1)], (e) => {
    if (e) return e.map((e) => e.coordinate);
  }),
  wd = [
    `gridType`,
    `radialLines`,
    `angleAxisId`,
    `radiusAxisId`,
    `cx`,
    `cy`,
    `innerRadius`,
    `outerRadius`,
  ];
function Td(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Ed(e, t);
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
function Ed(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Dd() {
  return (
    (Dd = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Dd.apply(null, arguments)
  );
}
function Od(e, t) {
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
function kd(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Od(Object(n), !0).forEach(function (t) {
          Ad(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Od(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ad(e, t, n) {
  return (
    (t = jd(t)) in e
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
function jd(e) {
  var t = Md(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Md(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Nd = (e, t, n, r) => {
    var i = ``;
    return (
      r.forEach((r, a) => {
        var o = Ze(t, n, e, r);
        i += a ? `L ${o.x},${o.y}` : `M ${o.x},${o.y}`;
      }),
      (i += `Z`),
      i
    );
  },
  Pd = (e) => {
    var {
      cx: t,
      cy: n,
      innerRadius: r,
      outerRadius: i,
      polarAngles: a,
      radialLines: o,
    } = e;
    if (!a || !a.length || !o) return null;
    var s = kd({ stroke: `#ccc` }, x(e));
    return R.createElement(
      `g`,
      { className: `recharts-polar-grid-angle` },
      a.map((e) => {
        var a = Ze(t, n, r, e),
          o = Ze(t, n, i, e);
        return R.createElement(
          `line`,
          Dd({ key: `line-${e}` }, s, { x1: a.x, y1: a.y, x2: o.x, y2: o.y }),
        );
      }),
    );
  },
  Fd = (e) => {
    var { cx: t, cy: n, radius: r } = e,
      i = kd({ stroke: `#ccc`, fill: `none` }, x(e));
    return R.createElement(
      `circle`,
      Dd({}, i, {
        className: we(`recharts-polar-grid-concentric-circle`, e.className),
        cx: t,
        cy: n,
        r,
      }),
    );
  },
  Id = (e) => {
    var { radius: t } = e,
      n = kd({ stroke: `#ccc`, fill: `none` }, x(e));
    return R.createElement(
      `path`,
      Dd({}, n, {
        className: we(`recharts-polar-grid-concentric-polygon`, e.className),
        d: Nd(t, e.cx, e.cy, e.polarAngles),
      }),
    );
  },
  Ld = (e) => {
    var { polarRadius: t, gridType: n } = e;
    if (!t || !t.length) return null;
    var r = Math.max(...t),
      i = e.fill && e.fill !== `none`;
    return R.createElement(
      `g`,
      { className: `recharts-polar-grid-concentric` },
      i && n === `circle` && R.createElement(Fd, Dd({}, e, { radius: r })),
      i && n !== `circle` && R.createElement(Id, Dd({}, e, { radius: r })),
      t.map((t, r) => {
        var i = r;
        return n === `circle`
          ? R.createElement(Fd, Dd({ key: i }, e, { fill: `none`, radius: t }))
          : R.createElement(Id, Dd({ key: i }, e, { fill: `none`, radius: t }));
      }),
    );
  },
  Rd = (e) => {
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
      l = Td(e, wd),
      u = It(mt),
      d = kd(
        {
          cx: u?.cx ?? a ?? 0,
          cy: u?.cy ?? o ?? 0,
          innerRadius: u?.innerRadius ?? s ?? 0,
          outerRadius: u?.outerRadius ?? c ?? 0,
        },
        l,
      ),
      { polarAngles: f, polarRadius: p, outerRadius: m } = d,
      h = It((e) => Sd(e, r)),
      g = It((e) => Cd(e, i)),
      _ = Array.isArray(f) ? f : h,
      v = Array.isArray(p) ? p : g;
    return m <= 0 || _ == null || v == null
      ? null
      : R.createElement(
          `g`,
          { className: `recharts-polar-grid` },
          R.createElement(
            Ld,
            Dd({ gridType: t, radialLines: n }, d, {
              polarAngles: _,
              polarRadius: v,
            }),
          ),
          R.createElement(
            Pd,
            Dd({ gridType: t, radialLines: n }, d, {
              polarAngles: _,
              polarRadius: v,
            }),
          ),
        );
  };
Rd.displayName = `PolarGrid`;
var zd = [`children`];
function Bd() {
  return (
    (Bd = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Bd.apply(null, arguments)
  );
}
function Vd(e, t) {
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
function Hd(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Vd(Object(n), !0).forEach(function (t) {
          Ud(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Vd(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ud(e, t, n) {
  return (
    (t = Wd(t)) in e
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
function Wd(e) {
  var t = Gd(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Gd(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Kd(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = qd(e, t);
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
function qd(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var Jd = 1e-5,
  Yd = Math.cos(St(45)),
  Xd = `angleAxis`;
function Zd(e) {
  var t = vt(),
    n = (0, R.useMemo)(() => {
      var { children: t } = e;
      return Kd(e, zd);
    }, [e]),
    r = n === It((e) => gt(e, n.id));
  return (
    (0, R.useEffect)(
      () => (
        t(he(n)),
        () => {
          t(Ke(n));
        }
      ),
      [t, n],
    ),
    r ? e.children : null
  );
}
var Qd = (e, t) => {
    var { cx: n, cy: r, radius: i, orientation: a, tickSize: o } = t,
      s = o || 8,
      c = Ze(n, r, i, e.coordinate),
      l = Ze(n, r, i + (a === `inner` ? -1 : 1) * s, e.coordinate);
    return { x1: c.x, y1: c.y, x2: l.x, y2: l.y };
  },
  $d = (e, t) => {
    var n = Math.cos(St(-e.coordinate));
    return n > Jd
      ? t === `outer`
        ? `start`
        : `end`
      : n < -Jd
        ? t === `outer`
          ? `end`
          : `start`
        : `middle`;
  },
  ef = (e) => {
    var t = Math.cos(St(-e.coordinate)),
      n = Math.sin(St(-e.coordinate));
    return Math.abs(t) <= Yd ? (n > 0 ? `start` : `end`) : `middle`;
  },
  tf = (e) => {
    var { cx: t, cy: n, radius: r, axisLineType: i, axisLine: a, ticks: o } = e;
    if (!a) return null;
    var s = Hd(Hd({}, x(e)), {}, { fill: `none` }, x(a));
    if (i === `circle`)
      return R.createElement(
        id,
        Bd({ className: `recharts-polar-angle-axis-line` }, s, {
          cx: t,
          cy: n,
          r,
        }),
      );
    var c = o.map((e) => Ze(t, n, r, e.coordinate));
    return R.createElement(
      nd,
      Bd({ className: `recharts-polar-angle-axis-line` }, s, { points: c }),
    );
  },
  nf = (e) => {
    var { tick: t, tickProps: n, value: r } = e;
    return t
      ? R.isValidElement(t)
        ? R.cloneElement(t, n)
        : typeof t == `function`
          ? t(n)
          : R.createElement(
              at,
              Bd({}, n, { className: `recharts-polar-angle-axis-tick-value` }),
              r,
            )
      : null;
  },
  rf = (e) => {
    var { tick: t, tickLine: n, tickFormatter: r, stroke: i, ticks: a } = e,
      o = x(e),
      s = ne(t),
      c = Hd(Hd({}, o), {}, { fill: `none` }, x(n)),
      l = a.map((a, l) => {
        var u = Qd(a, e),
          d = $d(a, e.orientation),
          f = ef(a),
          p = Hd(
            Hd(
              Hd({}, o),
              {},
              { textAnchor: d, verticalAnchor: f, stroke: `none`, fill: i },
              s,
            ),
            {},
            { index: l, payload: a, x: u.x2, y: u.y2 },
          );
        return R.createElement(
          Ne,
          Bd(
            {
              className: we(`recharts-polar-angle-axis-tick`, ft(t)),
              key: `tick-${a.coordinate}`,
            },
            Et(e, a, l),
          ),
          n &&
            R.createElement(
              `line`,
              Bd({ className: `recharts-polar-angle-axis-tick-line` }, c, u),
            ),
          R.createElement(nf, {
            tick: t,
            tickProps: p,
            value: r ? r(a.value, l) : a.value,
          }),
        );
      });
    return R.createElement(
      Ne,
      { className: `recharts-polar-angle-axis-ticks` },
      l,
    );
  },
  af = (e) => {
    var { angleAxisId: t } = e,
      n = It(mt),
      r = It((e) => yd(e, `angleAxis`, t)),
      i = me(),
      a = It((e) => xd(e, `angleAxis`, t, i));
    if (n == null || !a || !a.length) return null;
    var o = Hd(
      Hd(Hd({}, e), {}, { scale: r }, n),
      {},
      { radius: n.outerRadius },
    );
    return R.createElement(
      Ne,
      { className: we(`recharts-polar-angle-axis`, Xd, o.className) },
      R.createElement(tf, Bd({}, o, { ticks: a })),
      R.createElement(rf, Bd({}, o, { ticks: a })),
    );
  },
  of = class extends R.PureComponent {
    render() {
      return this.props.radius <= 0
        ? null
        : R.createElement(
            Zd,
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
            R.createElement(af, this.props),
          );
    }
  };
(Ud(of, `displayName`, `PolarAngleAxis`),
  Ud(of, `axisType`, Xd),
  Ud(of, `defaultProps`, De));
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
var ff = S([ad, (e, t) => t], (e, t) =>
    e.filter((e) => e.type === `pie`).find((e) => e.id === t),
  ),
  pf = [],
  mf = (e, t, n) => (n?.length === 0 ? pf : n),
  hf = S([fe, ff, mf], (e, t, n) => {
    var { chartData: r } = e;
    if (t != null) {
      var i = t?.data != null && t.data.length > 0 ? t.data : r;
      if (
        ((i && i.length) ||
          n == null ||
          (i = n.map((e) => cf(cf({}, t.presentationProps), e.props))),
        i != null)
      )
        return i;
    }
  }),
  gf = S([hf, ff, mf], (e, t, n) => {
    if (e != null && t != null)
      return e.map((e, r) => {
        var i,
          a = it(e, t.nameKey, t.name),
          o =
            n != null && (i = n[r]) != null && (i = i.props) != null && i.fill
              ? n[r].props.fill
              : typeof e == `object` && e && `fill` in e
                ? e.fill
                : t.fill;
        return {
          value: h(a, t.dataKey),
          color: o,
          payload: e,
          type: t.legendType,
        };
      });
  }),
  _f = S([hf, ff, mf, Ge], (e, t, n, r) => {
    if (t != null && e != null)
      return Vf({ offset: r, pieSettings: t, displayedData: e, cells: n });
  }),
  vf = e($e()),
  yf = [`onMouseEnter`, `onClick`, `onMouseLeave`],
  bf = [`id`],
  xf = [`id`];
function Sf(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Cf(e, t);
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
function Cf(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function wf(e, t) {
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
function z(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? wf(Object(n), !0).forEach(function (t) {
          Tf(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : wf(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Tf(e, t, n) {
  return (
    (t = Ef(t)) in e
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
function Ef(e) {
  var t = Df(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Df(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Of() {
  return (
    (Of = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Of.apply(null, arguments)
  );
}
function kf(e) {
  var t = (0, R.useMemo)(() => kt(e.children, Ct), [e.children]),
    n = It((n) => gf(n, e.id, t));
  return n == null ? null : R.createElement(Be, { legendPayload: n });
}
function Af(e) {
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
      name: h(s, t),
      hide: c,
      type: l,
      color: o,
      unit: ``,
    },
  };
}
var jf = (e, t) => (e > t ? `start` : e < t ? `end` : `middle`),
  Mf = (e, t, n) => ut(typeof t == `function` ? t(e) : t, n, n * 0.8),
  Nf = (e, t, n) => {
    var { top: r, left: i, width: a, height: o } = t,
      s = At(a, o);
    return {
      cx: i + ut(e.cx, a, a / 2),
      cy: r + ut(e.cy, o, o / 2),
      innerRadius: ut(e.innerRadius, s, 0),
      outerRadius: Mf(n, e.outerRadius, s),
      maxRadius: e.maxRadius || Math.sqrt(a * a + o * o) / 2,
    };
  },
  Pf = (e, t) => Wt(t - e) * Math.min(Math.abs(t - e), 360);
function Ff(e) {
  return e &&
    typeof e == `object` &&
    `className` in e &&
    typeof e.className == `string`
    ? e.className
    : ``;
}
var If = (e, t) => {
    if (R.isValidElement(e)) return R.cloneElement(e, t);
    if (typeof e == `function`) return e(t);
    var n = we(
      `recharts-pie-label-line`,
      typeof e == `boolean` ? `` : e.className,
    );
    return R.createElement(y, Of({}, t, { type: `linear`, className: n }));
  },
  Lf = (e, t, n) => {
    if (R.isValidElement(e)) return R.cloneElement(e, t);
    var r = n;
    if (typeof e == `function` && ((r = e(t)), R.isValidElement(r))) return r;
    var i = we(`recharts-pie-label-text`, Ff(e));
    return R.createElement(
      at,
      Of({}, t, { alignmentBaseline: `middle`, className: i }),
      r,
    );
  };
function Rf(e) {
  var { sectors: t, props: n, showLabels: r } = e,
    { label: i, labelLine: a, dataKey: o } = n;
  if (!r || !i || !t) return null;
  var s = x(n),
    c = ne(i),
    l = ne(a),
    u =
      (typeof i == `object` &&
        `offsetRadius` in i &&
        typeof i.offsetRadius == `number` &&
        i.offsetRadius) ||
      20,
    d = t.map((e, t) => {
      var n = (e.startAngle + e.endAngle) / 2,
        r = Ze(e.cx, e.cy, e.outerRadius + u, n),
        d = z(
          z(z(z({}, s), e), {}, { stroke: `none` }, c),
          {},
          { index: t, textAnchor: jf(r.x, e.cx) },
          r,
        ),
        f = z(
          z(z(z({}, s), e), {}, { fill: `none`, stroke: e.fill }, l),
          {},
          {
            index: t,
            points: [Ze(e.cx, e.cy, e.outerRadius, n), r],
            key: `line`,
          },
        );
      return R.createElement(
        Ne,
        { key: `label-${e.startAngle}-${e.endAngle}-${e.midAngle}-${t}` },
        a && If(a, f),
        Lf(i, d, it(e, o)),
      );
    });
  return R.createElement(Ne, { className: `recharts-pie-labels` }, d);
}
function zf(e) {
  var { sectors: t, props: n, showLabels: r } = e,
    { label: i } = n;
  return typeof i == `object` && i && `position` in i
    ? R.createElement(Je, { label: i })
    : R.createElement(Rf, { sectors: t, props: n, showLabels: r });
}
function Bf(e) {
  var { sectors: t, activeShape: n, inactiveShape: r, allOtherPieProps: i } = e,
    a = It(Qe),
    { onMouseEnter: o, onClick: s, onMouseLeave: c } = i,
    l = Sf(i, yf),
    u = He(o, i.dataKey),
    d = le(c),
    f = Re(s, i.dataKey);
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
            p = z(
              z({}, e),
              {},
              { stroke: e.stroke, tabIndex: -1, [qe]: o, [Ue]: i.dataKey },
            );
          return R.createElement(
            Ne,
            Of(
              {
                key: `sector-${e?.startAngle}-${e?.endAngle}-${e.midAngle}-${o}`,
                tabIndex: -1,
                className: `recharts-pie-sector`,
              },
              Et(l, e, o),
              {
                onMouseEnter: u(e, o),
                onMouseLeave: d(e, o),
                onClick: f(e, o),
              },
            ),
            R.createElement(
              _e,
              Of({ option: c, isActive: s, shapeType: `sector` }, p),
            ),
          );
        }),
      );
}
function Vf(e) {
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
    f = Pf(o, s),
    p = Math.abs(f),
    m = n.length <= 1 ? 0 : (t.paddingAngle ?? 0),
    h = n.filter((e) => it(e, c, 0) !== 0).length,
    g = (p >= 360 ? h : h - 1) * m,
    _ = p - h * d - g,
    v = n.reduce((e, t) => {
      var n = it(t, c, 0);
      return e + (Rt(n) ? n : 0);
    }, 0),
    y;
  if (v > 0) {
    var b;
    y = n.map((e, n) => {
      var s = it(e, c, 0),
        p = it(e, l, n),
        h = Nf(t, i, e),
        g = (Rt(s) ? s : 0) / v,
        y,
        ee = z(z({}, e), r && r[n] && r[n].props);
      y = n ? b.endAngle + Wt(f) * m * (s === 0 ? 0 : 1) : o;
      var te = y + Wt(f) * ((s === 0 ? 0 : d) + g * _),
        ne = (y + te) / 2,
        re = (h.innerRadius + h.outerRadius) / 2,
        ie = [{ name: p, value: s, payload: ee, dataKey: c, type: u }],
        x = Ze(h.cx, h.cy, re, ne);
      return (
        (b = z(
          z(
            z(
              z({}, t.presentationProps),
              {},
              {
                percent: g,
                cornerRadius: a,
                name: p,
                tooltipPayload: ie,
                midAngle: ne,
                middleRadius: re,
                tooltipPosition: x,
              },
              ee,
            ),
            h,
          ),
          {},
          {
            value: s,
            startAngle: y,
            endAngle: te,
            payload: ee,
            paddingAngle: Wt(f) * m,
          },
        )),
        b
      );
    });
  }
  return y;
}
function Hf(e) {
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
  return R.createElement(Ae, { value: t ? i : void 0 }, r);
}
function Uf(e) {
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
    f = ve(t, `recharts-pie-`),
    p = n.current,
    [m, h] = (0, R.useState)(!1),
    g = (0, R.useCallback)(() => {
      (typeof d == `function` && d(), h(!1));
    }, [d]),
    _ = (0, R.useCallback)(() => {
      (typeof u == `function` && u(), h(!0));
    }, [u]);
  return R.createElement(
    Hf,
    { showLabels: !m, sectors: r },
    R.createElement(
      je,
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
              o = n > 0 ? (0, vf.default)(t, `paddingAngle`, 0) : 0;
            if (r) {
              var s = ct(
                  r.endAngle - r.startAngle,
                  t.endAngle - t.startAngle,
                  e,
                ),
                c = z(z({}, t), {}, { startAngle: a + o, endAngle: a + s + o });
              (i.push(c), (a = c.endAngle));
            } else {
              var { endAngle: l, startAngle: u } = t,
                d = ct(0, l - u, e),
                f = z(z({}, t), {}, { startAngle: a + o, endAngle: a + d + o });
              (i.push(f), (a = f.endAngle));
            }
          }),
          (n.current = i),
          R.createElement(
            Ne,
            null,
            R.createElement(Bf, {
              sectors: i,
              activeShape: c,
              inactiveShape: l,
              allOtherPieProps: t,
            }),
          )
        );
      },
    ),
    R.createElement(zf, { showLabels: !m, sectors: r, props: t }),
    t.children,
  );
}
var Wf = {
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
  isAnimationActive: !ze.isSsr,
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
function Gf(e) {
  var { id: t } = e,
    n = Sf(e, bf),
    { hide: r, className: i, rootTabIndex: a } = e,
    o = (0, R.useMemo)(() => kt(e.children, Ct), [e.children]),
    s = It((e) => _f(e, t, o)),
    c = (0, R.useRef)(null),
    l = we(`recharts-pie`, i);
  return r || s == null
    ? ((c.current = null), R.createElement(Ne, { tabIndex: a, className: l }))
    : R.createElement(
        R.Fragment,
        null,
        R.createElement(de, { fn: Af, args: z(z({}, e), {}, { sectors: s }) }),
        R.createElement(
          Ne,
          { tabIndex: a, className: l },
          R.createElement(Uf, {
            props: z(z({}, n), {}, { sectors: s }),
            previousSectorsRef: c,
          }),
        ),
      );
}
function Kf(e) {
  var t = Kt(e, Wf),
    { id: n } = t,
    r = Sf(t, xf),
    i = x(r);
  return R.createElement(b, { id: n, type: `pie` }, (e) =>
    R.createElement(
      R.Fragment,
      null,
      R.createElement(qt, {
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
      R.createElement(kf, Of({}, r, { id: e })),
      R.createElement(Gf, Of({}, r, { id: e })),
    ),
  );
}
Kf.displayName = `Pie`;
function qf(e, t) {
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
function Jf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? qf(Object(n), !0).forEach(function (t) {
          Yf(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : qf(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Yf(e, t, n) {
  return (
    (t = Xf(t)) in e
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
function Xf(e) {
  var t = Zf(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Zf(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Qf = (e) => {
  var { point: t, childIndex: n, mainColor: r, activeDot: i, dataKey: a } = e;
  if (i === !1 || t.x == null || t.y == null) return null;
  var o = Jf(
      Jf(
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
        ne(i),
      ),
      ot(i),
    ),
    s = (0, R.isValidElement)(i)
      ? (0, R.cloneElement)(i, o)
      : typeof i == `function`
        ? i(o)
        : R.createElement(id, o);
  return R.createElement(Ne, { className: `recharts-active-dot` }, s);
};
function $f(e) {
  var { points: t, mainColor: n, activeDot: r, itemDataKey: i } = e,
    a = It(Qe),
    o = Me();
  if (t == null || o == null) return null;
  var s = t.find((e) => o.includes(e.payload));
  return Ye(s)
    ? null
    : Qf({
        point: s,
        childIndex: Number(a),
        mainColor: n,
        dataKey: i,
        activeDot: r,
      });
}
function ep(e, t) {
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
function tp(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ep(Object(n), !0).forEach(function (t) {
          np(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ep(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function np(e, t, n) {
  return (
    (t = rp(t)) in e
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
function rp(e) {
  var t = ip(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function ip(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var ap = (e, t) => yd(e, `radiusAxis`, t),
  op = S([ap], (e) => {
    if (e != null) return { scale: e };
  }),
  sp = S([be, ap], (e, t) => {
    if (e != null && t != null) return tp(tp({}, e), {}, { scale: t });
  }),
  cp = (e, t, n, r) => xd(e, `radiusAxis`, t, r),
  lp = (e, t, n) => gt(e, n),
  up = (e, t, n) => yd(e, `angleAxis`, n),
  dp = S([lp, up], (e, t) => {
    if (e != null && t != null) return tp(tp({}, e), {}, { scale: t });
  }),
  fp = (e, t, n, r) => xd(e, `angleAxis`, n, r),
  pp = S([lp, up, mt], (e, t, n) => {
    if (n != null && t != null)
      return { scale: t, type: e.type, dataKey: e.dataKey, cx: n.cx, cy: n.cy };
  }),
  mp = (e, t, n, r, i) => i,
  hp = S([Ve, sp, cp, dp, fp], (e, t, n, r, i) =>
    Pt(e, `radiusAxis`) ? ke(t, n, !1) : ke(r, i, !1),
  ),
  gp = S([ad, mp], (e, t) => {
    if (e != null)
      return e.find((e) => e.type === `radar` && t === e.id)?.dataKey;
  }),
  _p = S([op, pp, fe, gp, hp], (e, t, n, r, i) => {
    var { chartData: a, dataStartIndex: o, dataEndIndex: s } = n;
    if (e != null && t != null && a != null && i != null && r != null)
      return jp({
        radiusAxis: e,
        angleAxis: t,
        displayedData: a.slice(o, s + 1),
        dataKey: r,
        bandSize: i,
      });
  }),
  vp = e(g()),
  yp = [`id`];
function bp(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = xp(e, t);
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
function xp(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Sp(e, t) {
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
function B(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Sp(Object(n), !0).forEach(function (t) {
          Cp(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Sp(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Cp(e, t, n) {
  return (
    (t = wp(t)) in e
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
function wp(e) {
  var t = Tp(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Tp(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ep() {
  return (
    (Ep = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Ep.apply(null, arguments)
  );
}
function Dp(e, t) {
  return e && e !== `none` ? e : t;
}
var Op = (e) => {
  var { dataKey: t, name: n, stroke: r, fill: i, legendType: a, hide: o } = e;
  return [
    {
      inactive: o,
      dataKey: t,
      type: a,
      color: Dp(r, i),
      value: h(n, t),
      payload: e,
    },
  ];
};
function kp(e) {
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
      name: h(a, t),
      hide: o,
      type: s,
      color: Dp(n, i),
      unit: ``,
    },
  };
}
function Ap(e, t) {
  return R.isValidElement(e)
    ? R.cloneElement(e, t)
    : typeof e == `function`
      ? e(t)
      : R.createElement(
          id,
          Ep({}, t, {
            className: we(
              `recharts-radar-dot`,
              typeof e == `boolean` ? `` : e.className,
            ),
          }),
        );
}
function jp(e) {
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
    var a = it(e, n.dataKey, r),
      d = it(e, i),
      f = n.scale(a) + u,
      p = Array.isArray(d) ? (0, vp.default)(d) : d,
      m = Ye(p) ? void 0 : t.scale(p);
    (Array.isArray(d) && d.length >= 2 && (c = !0),
      l.push(
        B(
          B({}, Ze(o, s, m, f)),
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
            r = Ye(n) ? void 0 : t.scale(n);
          d.push(B(B({}, e), {}, { radius: r }, Ze(o, s, r, e.angle)));
        } else d.push(e);
      }),
    { points: l, isRange: c, baseLinePoints: d }
  );
}
function Mp(e) {
  var { points: t, props: n } = e,
    { dot: r, dataKey: i } = n;
  if (!r) return null;
  var { id: a } = n,
    o = bp(n, yp),
    s = x(o),
    c = Fe(r),
    l = t.map((e, t) =>
      Ap(
        r,
        B(
          B(B({ key: `dot-${t}`, r: 3 }, s), c),
          {},
          { dataKey: i, cx: e.x, cy: e.y, index: t, payload: e },
        ),
      ),
    );
  return R.createElement(Ne, { className: `recharts-radar-dots` }, l);
}
function Np(e) {
  var { showLabels: t, points: n, children: r } = e,
    i = n.map((e) => {
      var t = { x: e.x, y: e.y, width: 0, height: 0 };
      return B(
        B({}, t),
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
  return R.createElement(We, { value: t ? i : null }, r);
}
function Pp(e) {
  var { points: t, baseLinePoints: n, props: r } = e;
  if (t == null) return null;
  var { shape: i, isRange: a, connectNulls: o } = r,
    s = R.isValidElement(i)
      ? R.cloneElement(i, B(B({}, r), {}, { points: t }))
      : typeof i == `function`
        ? i(B(B({}, r), {}, { points: t }))
        : R.createElement(
            nd,
            Ep({}, Bt(r), {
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
    Ne,
    { className: `recharts-radar-polygon` },
    s,
    R.createElement(Mp, { props: r, points: t }),
  );
}
var Fp = (e, t, n) => (r, i) => {
  var a = e && e[Math.floor(i * t)];
  return a
    ? B(B({}, r), {}, { x: ct(a.x, r.x, n), y: ct(a.y, r.y, n) })
    : B(B({}, r), {}, { x: ct(r.cx, r.x, n), y: ct(r.cy, r.y, n) });
};
function Ip(e) {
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
    g = ve(t, `recharts-radar-`),
    [_, v] = (0, R.useState)(!1),
    y = !_,
    b = (0, R.useCallback)(() => {
      (typeof u == `function` && u(), v(!1));
    }, [u]),
    ee = (0, R.useCallback)(() => {
      (typeof d == `function` && d(), v(!0));
    }, [d]);
  return R.createElement(
    Np,
    { showLabels: y, points: i },
    R.createElement(
      je,
      {
        animationId: g,
        begin: s,
        duration: c,
        isActive: o,
        easing: l,
        key: `radar-${g}`,
        onAnimationEnd: b,
        onAnimationStart: ee,
      },
      (e) => {
        var o = e === 1 ? i : i.map(Fp(f, m, e)),
          s = e === 1 ? a : a?.map(Fp(p, h, e));
        return (
          e > 0 && ((n.current = o), (r.current = s)),
          R.createElement(Pp, { points: o, baseLinePoints: s, props: t })
        );
      },
    ),
    R.createElement(Je, { label: t.label }),
    t.children,
  );
}
function Lp(e) {
  var t = (0, R.useRef)(void 0),
    n = (0, R.useRef)(void 0);
  return R.createElement(Ip, {
    props: e,
    previousPointsRef: t,
    previousBaseLinePointsRef: n,
  });
}
var Rp = {
    angleAxisId: 0,
    radiusAxisId: 0,
    hide: !1,
    activeDot: !0,
    dot: !1,
    legendType: `rect`,
    isAnimationActive: !ze.isSsr,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: `ease`,
  },
  zp = class extends R.PureComponent {
    render() {
      var { hide: e, className: t, points: n } = this.props;
      if (e || n == null) return null;
      var r = we(`recharts-radar`, t);
      return R.createElement(
        R.Fragment,
        null,
        R.createElement(Ne, { className: r }, R.createElement(Lp, this.props)),
        R.createElement($f, {
          points: n,
          mainColor: Dp(this.props.stroke, this.props.fill),
          itemDataKey: this.props.dataKey,
          activeDot: this.props.activeDot,
        }),
      );
    }
  };
function Bp(e) {
  var t = me(),
    n = It((n) => _p(n, e.radiusAxisId, e.angleAxisId, t, e.id));
  return R.createElement(
    zp,
    Ep({}, e, {
      points: n?.points,
      baseLinePoints: n?.baseLinePoints,
      isRange: n?.isRange,
    }),
  );
}
var Vp = class extends R.PureComponent {
  render() {
    return R.createElement(b, { id: this.props.id, type: `radar` }, (e) =>
      R.createElement(
        R.Fragment,
        null,
        R.createElement(qt, {
          type: `radar`,
          id: e,
          data: void 0,
          dataKey: this.props.dataKey,
          hide: this.props.hide,
          angleAxisId: this.props.angleAxisId,
          radiusAxisId: this.props.radiusAxisId,
        }),
        R.createElement(Be, { legendPayload: Op(this.props) }),
        R.createElement(de, { fn: kp, args: this.props }),
        R.createElement(Bp, Ep({}, this.props, { id: e })),
      ),
    );
  }
};
(Cp(Vp, `displayName`, `Radar`), Cp(Vp, `defaultProps`, Rp));
function Hp(e) {
  var t = vt();
  return (
    (0, R.useEffect)(() => {
      t(xe(e));
    }, [t, e]),
    null
  );
}
var Up = [`layout`];
function Wp() {
  return (
    (Wp = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Wp.apply(null, arguments)
  );
}
function Gp(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Kp(e, t);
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
function Kp(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var qp = {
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
  Jp = (0, R.forwardRef)(function (e, t) {
    var n = Kt(e.categoricalChartProps, qp),
      { layout: r } = n,
      i = Gp(n, Up),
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
      ht,
      { preloadedState: { options: l }, reduxStoreName: n.id ?? a },
      R.createElement(pe, { chartData: n.data }),
      R.createElement(v, { layout: r, margin: n.margin }),
      R.createElement(_t, {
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
      R.createElement(Hp, {
        cx: n.cx,
        cy: n.cy,
        startAngle: n.startAngle,
        endAngle: n.endAngle,
        innerRadius: n.innerRadius,
        outerRadius: n.outerRadius,
      }),
      R.createElement(Ee, Wp({}, i, { ref: t })),
    );
  }),
  Yp = [`item`],
  Xp = {
    layout: `centric`,
    startAngle: 0,
    endAngle: 360,
    cx: `50%`,
    cy: `50%`,
    innerRadius: 0,
    outerRadius: `80%`,
  },
  Zp = (0, R.forwardRef)((e, t) => {
    var n = Kt(e, Xp);
    return R.createElement(Jp, {
      chartName: `PieChart`,
      defaultTooltipEventType: `item`,
      validateTooltipEventTypes: Yp,
      tooltipPayloadSearcher: pt,
      categoricalChartProps: n,
      ref: t,
    });
  }),
  Qp = [`axis`],
  $p = {
    layout: `centric`,
    startAngle: 90,
    endAngle: -270,
    cx: `50%`,
    cy: `50%`,
    innerRadius: 0,
    outerRadius: `80%`,
  },
  em = (0, R.forwardRef)((e, t) => {
    var n = Kt(e, $p);
    return R.createElement(Jp, {
      chartName: `RadarChart`,
      defaultTooltipEventType: `axis`,
      validateTooltipEventTypes: Qp,
      tooltipPayloadSearcher: pt,
      categoricalChartProps: n,
      ref: t,
    });
  }),
  tm = [`axis`],
  nm = (0, R.forwardRef)((e, t) =>
    R.createElement(ie, {
      chartName: `ComposedChart`,
      defaultTooltipEventType: `axis`,
      validateTooltipEventTypes: tm,
      tooltipPayloadSearcher: pt,
      categoricalChartProps: e,
      ref: t,
    }),
  ),
  V = e(o(), 1),
  rm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.total_playtime_seconds || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: A.readUint32,
              bw: I.writeUint32,
            },
            total_sessions: { n: 20, br: A.readUint32, bw: I.writeUint32 },
            vr_sessions: { n: 21, br: A.readUint32, bw: I.writeUint32 },
            deck_sessions: { n: 22, br: A.readUint32, bw: I.writeUint32 },
            controller_sessions: { n: 23, br: A.readUint32, bw: I.writeUint32 },
            linux_sessions: { n: 24, br: A.readUint32, bw: I.writeUint32 },
            macos_sessions: { n: 25, br: A.readUint32, bw: I.writeUint32 },
            windows_sessions: { n: 26, br: A.readUint32, bw: I.writeUint32 },
            steam_machine_sessions: {
              n: 34,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            total_playtime_percentagex100: {
              n: 27,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            vr_playtime_percentagex100: {
              n: 28,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            deck_playtime_percentagex100: {
              n: 29,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            controller_playtime_percentagex100: {
              n: 30,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            linux_playtime_percentagex100: {
              n: 31,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            macos_playtime_percentagex100: {
              n: 32,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            windows_playtime_percentagex100: {
              n: 33,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            steam_machine_playtime_percentagex100: {
              n: 35,
              br: A.readUint32,
              bw: I.writeUint32,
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeStats`;
    }
  },
  im = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { appid: { n: 1, br: A.readUint32, bw: I.writeUint32 } },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeStreakGame`;
    }
  },
  am = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.longest_consecutive_days || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [3], null));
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
              br: A.readUint32,
              bw: I.writeUint32,
            },
            rtime_start: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            streak_games: { n: 3, c: im, r: !0, q: !0 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeStreak`;
    }
  },
  om = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.overall_rank || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            overall_rank: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            vr_rank: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            deck_rank: { n: 3, br: A.readUint32, bw: I.writeUint32 },
            controller_rank: { n: 4, br: A.readUint32, bw: I.writeUint32 },
            linux_rank: { n: 5, br: A.readUint32, bw: I.writeUint32 },
            mac_rank: { n: 6, br: A.readUint32, bw: I.writeUint32 },
            windows_rank: { n: 7, br: A.readUint32, bw: I.writeUint32 },
            steam_machine_rank: { n: 8, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeRanks`;
    }
  },
  sm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            stats: { n: 2, c: rm },
            playtime_streak: { n: 3, c: am },
            playtime_ranks: { n: 4, c: om },
            rtime_first_played: { n: 5, br: A.readUint32, bw: I.writeUint32 },
            relative_game_stats: { n: 6, c: rm },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGamePlaytimeStats`;
    }
  },
  cm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            new_this_year: { n: 2, br: A.readBool, bw: I.writeBool },
            rtime_first_played_lifetime: {
              n: 3,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            demo: { n: 4, br: A.readBool, bw: I.writeBool },
            playtest: { n: 5, br: A.readBool, bw: I.writeBool },
            played_during_early_access: {
              n: 6,
              br: A.readBool,
              bw: I.writeBool,
            },
            played_vr: { n: 7, br: A.readBool, bw: I.writeBool },
            played_deck: { n: 8, br: A.readBool, bw: I.writeBool },
            played_controller: { n: 9, br: A.readBool, bw: I.writeBool },
            played_linux: { n: 10, br: A.readBool, bw: I.writeBool },
            played_mac: { n: 11, br: A.readBool, bw: I.writeBool },
            played_windows: { n: 12, br: A.readBool, bw: I.writeBool },
            total_playtime_percentagex100: {
              n: 13,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            total_sessions: { n: 14, br: A.readUint32, bw: I.writeUint32 },
            rtime_release_date: { n: 15, br: A.readUint32, bw: I.writeUint32 },
            played_steam_machine: { n: 17, br: A.readBool, bw: I.writeBool },
            parent_appid: { n: 16, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameSummary`;
    }
  },
  lm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            total_playtime_percentagex100: {
              n: 2,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            relative_playtime_percentagex100: {
              n: 3,
              br: A.readUint32,
              bw: I.writeUint32,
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSimpleGameSummary`;
    }
  },
  um = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            rank: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            relative_playtime_percentagex100: {
              n: 3,
              br: A.readUint32,
              bw: I.writeUint32,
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameRank`;
    }
  },
  dm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.category || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            category: { n: 1, br: A.readString, bw: I.writeString },
            rankings: { n: 2, c: um, r: !0, q: !0 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CRankingCategory`;
    }
  },
  fm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.overall_ranking || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            overall_ranking: { n: 1, c: dm },
            vr_ranking: { n: 2, c: dm },
            deck_ranking: { n: 3, c: dm },
            controller_ranking: { n: 4, c: dm },
            linux_ranking: { n: 5, c: dm },
            mac_ranking: { n: 6, c: dm },
            windows_ranking: { n: 7, c: dm },
            steam_machine_ranking: { n: 8, c: dm },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameRankings`;
    }
  },
  pm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.total_achievements || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            total_achievements: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            total_games_with_achievements: {
              n: 3,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            total_rare_achievements: {
              n: 4,
              br: A.readUint32,
              bw: I.writeUint32,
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserPlaytimeSummaryStats`;
    }
  },
  mm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.stats || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { stats: { n: 1, c: hm, r: !0, q: !0 } },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserTagStats`;
    }
  },
  hm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.tag_id || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            tag_id: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            tag_weight: { n: 2, br: A.readFloat, bw: I.writeFloat },
            tag_weight_pre_selection: {
              n: 3,
              br: A.readFloat,
              bw: I.writeFloat,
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserTagStats_Tag`;
    }
  },
  gm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.screenshots_shared || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            screenshots_shared: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            gifts_sent: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            loyalty_reactions: { n: 3, br: A.readUint32, bw: I.writeUint32 },
            written_reviews: { n: 4, br: A.readUint32, bw: I.writeUint32 },
            guides_submitted: { n: 5, br: A.readUint32, bw: I.writeUint32 },
            workshop_contributions: {
              n: 6,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            badges_earned: { n: 7, br: A.readUint32, bw: I.writeUint32 },
            friends_added: { n: 8, br: A.readUint32, bw: I.writeUint32 },
            forum_posts: { n: 9, br: A.readUint32, bw: I.writeUint32 },
            workshop_subscriptions: {
              n: 10,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            guide_subscribers: { n: 11, br: A.readUint32, bw: I.writeUint32 },
            workshop_subscribers: {
              n: 12,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            games_played_pct: { n: 13, br: A.readUint32, bw: I.writeUint32 },
            achievements_pct: { n: 14, br: A.readUint32, bw: I.writeUint32 },
            game_streak_pct: { n: 15, br: A.readUint32, bw: I.writeUint32 },
            games_played_avg: { n: 16, br: A.readUint32, bw: I.writeUint32 },
            achievements_avg: { n: 17, br: A.readUint32, bw: I.writeUint32 },
            game_streak_avg: { n: 18, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeByNumbers`;
    }
  },
  _m = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.total_stats || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [2, 5, 6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            total_stats: { n: 1, c: rm },
            games: { n: 2, c: sm, r: !0, q: !0 },
            playtime_streak: { n: 3, c: am },
            months: { n: 5, c: vm, r: !0, q: !0 },
            game_summary: { n: 6, c: cm, r: !0, q: !0 },
            demos_played: { n: 7, br: A.readUint32, bw: I.writeUint32 },
            game_rankings: { n: 8, c: fm },
            playtests_played: { n: 9, br: A.readUint32, bw: I.writeUint32 },
            summary_stats: { n: 10, c: pm },
            substantial: { n: 11, d: !0, br: A.readBool, bw: I.writeBool },
            tag_stats: { n: 12, c: mm },
            by_numbers: { n: 13, c: gm },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserPlaytimeStats`;
    }
  },
  vm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rtime_month || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [4, 6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rtime_month: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            stats: { n: 2, c: rm },
            appid: { n: 4, c: sm, r: !0, q: !0 },
            relative_monthly_stats: { n: 5, c: rm },
            game_summary: { n: 6, c: lm, r: !0, q: !0 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMonthlyPlaytimeStats`;
    }
  },
  ym = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.account_id || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            account_id: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            year: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            playtime_stats: { n: 3, c: _m },
            privacy_state: { n: 4, br: A.readEnum, bw: I.writeEnum },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserYearInReviewStats`;
    }
  },
  bm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.from_dbo || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            from_dbo: { n: 1, br: A.readBool, bw: I.writeBool },
            overall_time_ms: {
              n: 2,
              br: A.readUint64String,
              bw: I.writeUint64String,
            },
            dbo_load_ms: {
              n: 3,
              br: A.readUint64String,
              bw: I.writeUint64String,
            },
            query_execution_ms: {
              n: 4,
              br: A.readUint64String,
              bw: I.writeUint64String,
            },
            message_population_ms: {
              n: 5,
              br: A.readUint64String,
              bw: I.writeUint64String,
            },
            dbo_lock_load_ms: {
              n: 6,
              br: A.readUint64String,
              bw: I.writeUint64String,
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CYearInReviewPerformanceStats`;
    }
  },
  xm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.statid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            statid: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            fieldid: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            achievement_name_internal: {
              n: 3,
              br: A.readString,
              bw: I.writeString,
            },
            rtime_unlocked: { n: 4, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAchievementDetails`;
    }
  },
  Sm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            achievements: { n: 2, c: xm, r: !0, q: !0 },
            all_time_unlocked_achievements: {
              n: 3,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            unlocked_more_in_future: { n: 4, br: A.readBool, bw: I.writeBool },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameAchievements`;
    }
  },
  Cm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.median_achievements || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            median_achievements: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            median_games: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            median_streak: { n: 3, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGlobalPercentiles`;
    }
  },
  wm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.new_releases || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            new_releases: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            recent_releases: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            classic_releases: { n: 3, br: A.readUint32, bw: I.writeUint32 },
            recent_cutoff_year: { n: 4, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGlobalPlaytimeDistribution`;
    }
  },
  Tm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.games_played || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            games_played: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            unlocked_achievements: {
              n: 2,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            longest_streak: { n: 3, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPreviousYIRSummaryData`;
    }
  },
  Em = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: A.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            force_regenerate: { n: 3, br: A.readBool, bw: I.writeBool },
            access_source: { n: 4, br: A.readInt32, bw: I.writeInt32 },
            fetch_previous_year_summary: {
              n: 5,
              d: !1,
              br: A.readBool,
              bw: I.writeBool,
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReview_Request`;
    }
  },
  Dm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.stats || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            stats: { n: 1, c: ym },
            performance_stats: { n: 2, c: bm },
            percentiles: { n: 3, c: Cm },
            distribution: { n: 4, c: wm },
            previous_year_summary: { n: 5, c: Tm },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReview_Response`;
    }
  },
  Om = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: A.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            privacy_state: { n: 3, br: A.readEnum, bw: I.writeEnum },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_SetUserSharingPermissions_Request`;
    }
  },
  km = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.privacy_state || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { privacy_state: { n: 1, br: A.readEnum, bw: I.writeEnum } },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_SetUserSharingPermissions_Response`;
    }
  },
  Am = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: A.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserSharingPermissions_Request`;
    }
  },
  jm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.privacy_state || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            privacy_state: { n: 1, br: A.readEnum, bw: I.writeEnum },
            generated_value: { n: 2, br: A.readBool, bw: I.writeBool },
            steamid: {
              n: 3,
              br: A.readFixed64String,
              bw: I.writeFixed64String,
            },
            rt_privacy_updated: { n: 4, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserSharingPermissions_Response`;
    }
  },
  Mm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [3], null));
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
              br: A.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            appids: {
              n: 3,
              r: !0,
              q: !0,
              br: A.readUint32,
              pbr: A.readPackedUint32,
              bw: I.writeRepeatedUint32,
            },
            total_only: { n: 4, br: A.readBool, bw: I.writeBool },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievements_Request`;
    }
  },
  Nm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.game_achievements || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            game_achievements: { n: 1, c: Sm, r: !0, q: !0 },
            total_achievements: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            total_rare_achievements: {
              n: 3,
              br: A.readUint32,
              bw: I.writeUint32,
            },
            total_games_with_achievements: {
              n: 4,
              br: A.readUint32,
              bw: I.writeUint32,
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievements_Response`;
    }
  },
  Pm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: A.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievementSets_Request`;
    }
  },
  Fm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.games || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            games: { n: 1, c: Lm, r: !0, q: !0 },
            total_sets: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            total_base_game_sets: { n: 3, br: A.readUint32, bw: I.writeUint32 },
            total_dlc_sets: { n: 4, br: A.readUint32, bw: I.writeUint32 },
            total_games: { n: 5, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievementSets_Response`;
    }
  },
  Im = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.groupid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            groupid: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            rtime_completed: { n: 2, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievementSets_Response_CompletedSet`;
    }
  },
  Lm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            base_sets_completed: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            dlc_sets_completed: { n: 3, br: A.readUint32, bw: I.writeUint32 },
            rtime_last_completed: { n: 4, br: A.readUint32, bw: I.writeUint32 },
            completed_sets: { n: 5, c: Im, r: !0, q: !0 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievementSets_Response_Game`;
    }
  },
  Rm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [3], null));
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
              br: A.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            appids: {
              n: 3,
              r: !0,
              q: !0,
              br: A.readUint32,
              pbr: A.readPackedUint32,
              bw: I.writeRepeatedUint32,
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearScreenshots_Request`;
    }
  },
  zm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.apps || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { apps: { n: 1, c: Vm, r: !0, q: !0 } },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearScreenshots_Response`;
    }
  },
  Bm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.image_url || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            image_url: { n: 1, br: A.readString, bw: I.writeString },
            preview_url: { n: 2, br: A.readString, bw: I.writeString },
            image_width: { n: 3, br: A.readUint32, bw: I.writeUint32 },
            image_height: { n: 4, br: A.readUint32, bw: I.writeUint32 },
            maybe_inappropriate_sex: { n: 5, br: A.readBool, bw: I.writeBool },
            maybe_inappropriate_violence: {
              n: 6,
              br: A.readBool,
              bw: I.writeBool,
            },
            visibility: { n: 7, br: A.readUint32, bw: I.writeUint32 },
            spoiler_tag: { n: 8, br: A.readBool, bw: I.writeBool },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearScreenshots_Response_Screenshot`;
    }
  },
  Vm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            screenshots: { n: 2, c: Bm, r: !0, q: !0 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearScreenshots_Response_ScreenshotsByApp`;
    }
  },
  Hm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: A.readFixed64String,
              bw: I.writeFixed64String,
            },
            gid: { n: 2, br: A.readFixed64String, bw: I.writeFixed64String },
            type: { n: 3, br: A.readEnum, bw: I.writeEnum },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserActionData_Request`;
    }
  },
  Um = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.jsondata || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { jsondata: { n: 1, br: A.readString, bw: I.writeString } },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserActionData_Response`;
    }
  },
  Wm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [2], null));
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
              br: A.readFixed64String,
              bw: I.writeFixed64String,
            },
            gids: {
              n: 2,
              r: !0,
              q: !0,
              br: A.readFixed64String,
              pbr: A.readPackedFixed64String,
              bw: I.writeRepeatedFixed64String,
            },
            type: { n: 3, br: A.readEnum, bw: I.writeEnum },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetMultipleUserActionData_Request`;
    }
  },
  Gm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.entries || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { entries: { n: 1, c: Km, r: !0, q: !0 } },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetMultipleUserActionData_Response`;
    }
  },
  Km = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gid: { n: 1, br: A.readFixed64String, bw: I.writeFixed64String },
            jsondata: { n: 2, br: A.readString, bw: I.writeString },
            steamid: {
              n: 3,
              br: A.readFixed64String,
              bw: I.writeFixed64String,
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetMultipleUserActionData_Response_Entry`;
    }
  },
  qm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gid: { n: 1, br: A.readFixed64String, bw: I.writeFixed64String },
            type: { n: 2, br: A.readEnum, bw: I.writeEnum },
            count: { n: 3, br: A.readUint32, bw: I.writeUint32 },
            last_account_index: { n: 4, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetAllUserActionDataForType_Request`;
    }
  },
  Jm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.entries || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            entries: { n: 1, c: Ym, r: !0, q: !0 },
            last_account_index: { n: 2, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetAllUserActionDataForType_Response`;
    }
  },
  Ym = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gid: { n: 1, br: A.readFixed64String, bw: I.writeFixed64String },
            jsondata: { n: 2, br: A.readString, bw: I.writeString },
            steamid: {
              n: 3,
              br: A.readFixed64String,
              bw: I.writeFixed64String,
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetAllUserActionDataForType_Response_Entry`;
    }
  },
  Xm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: A.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            return_private: { n: 3, br: A.readBool, bw: I.writeBool },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetFriendsSharedYearInReview_Request`;
    }
  },
  Zm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: A.readFixed64String,
              bw: I.writeFixed64String,
            },
            privacy_state: { n: 3, br: A.readEnum, bw: I.writeEnum },
            rt_privacy_updated: { n: 4, br: A.readUint32, bw: I.writeUint32 },
            privacy_override: { n: 5, br: A.readBool, bw: I.writeBool },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CFriendSharedYearInView`;
    }
  },
  Qm = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.friend_shares || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            friend_shares: { n: 1, c: Zm, r: !0, q: !0 },
            year: { n: 2, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetFriendsSharedYearInReview_Response`;
    }
  },
  $m = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: A.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            language: { n: 3, br: A.readString, bw: I.writeString },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReviewShareImage_Request`;
    }
  },
  eh = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.images || E(e.M()),
        V.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { images: { n: 1, c: th, r: !0, q: !0 } },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReviewShareImage_Response`;
    }
  },
  th = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: A.readString, bw: I.writeString },
            url_path: { n: 2, br: A.readString, bw: I.writeString },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReviewShareImage_Response_Image`;
    }
  },
  nh = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: A.readFixed64String,
              bw: I.writeFixed64String,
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetYIRCurrentMonthlySummary_Request`;
    }
  },
  rh = class e extends V.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.year || E(e.M()),
        V.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            year: { n: 1, br: A.readUint32, bw: I.writeUint32 },
            month: { n: 2, br: A.readUint32, bw: I.writeUint32 },
            games_played: { n: 4, br: A.readUint32, bw: I.writeUint32 },
            top_played_appid: { n: 5, br: A.readUint32, bw: I.writeUint32 },
            longest_streak_days: { n: 6, br: A.readUint32, bw: I.writeUint32 },
            rt_streak_start: { n: 7, br: A.readUint32, bw: I.writeUint32 },
            achievements: { n: 8, br: A.readUint32, bw: I.writeUint32 },
            screenshots: { n: 9, br: A.readUint32, bw: I.writeUint32 },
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
      return M(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new V.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return D(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      O(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new V.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetYIRCurrentMonthlySummary_Response`;
    }
  },
  ih;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`SaleFeature.GetUserYearInReview#1`, Dn(Em, t, n), Dm, {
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
      Dn(Am, t, n),
      jm,
      { ePrivilege: 1, eWebAPIKeyRequirement: 2 },
    );
  }
  e.GetUserSharingPermissions = n;
  function r(e, t, n) {
    return e.SendMsg(
      `SaleFeature.SetUserSharingPermissions#1`,
      Dn(Om, t, n),
      km,
      { ePrivilege: 1, eWebAPIKeyRequirement: 2, rgBrowserAPISites: [`store`] },
    );
  }
  e.SetUserSharingPermissions = r;
  function i(e, t, n) {
    return e.SendMsg(
      `SaleFeature.GetUserYearAchievements#1`,
      Dn(Mm, t, n),
      Nm,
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
      Dn(Pm, t, n),
      Fm,
      { bConstMethod: !0, ePrivilege: 2, rgBrowserAPISites: [`all`] },
    );
  }
  e.GetUserYearAchievementSets = a;
  function o(e, t, n) {
    return e.SendMsg(`SaleFeature.GetUserYearScreenshots#1`, Dn(Rm, t, n), zm, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.GetUserYearScreenshots = o;
  function s(e, t, n) {
    return e.SendMsg(`SaleFeature.GetUserActionData#1`, Dn(Hm, t, n), Um, {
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
      Dn(Wm, t, n),
      Gm,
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
      Dn(qm, t, n),
      Jm,
      { bConstMethod: !0, ePrivilege: 4 },
    );
  }
  e.GetAllUserActionDataForType = l;
  function u(e, t, n) {
    return e.SendMsg(
      `SaleFeature.GetFriendsSharedYearInReview#1`,
      Dn(Xm, t, n),
      Qm,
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
      Dn($m, t, n),
      eh,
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
      Dn(nh, t, n),
      rh,
      { bConstMethod: !0, ePrivilege: 1, eWebAPIKeyRequirement: 2 },
    );
  }
  e.GetYIRCurrentMonthlySummary = f;
})((ih ||= {}));
var ah = `GwOTkls9wBU-`,
  oh = `_2KGKjN-sgQI-`,
  sh = `s5xhgmFvlcc-`,
  ch = `RT0zcREZx6Q-`,
  lh = `okfAhWg-xsA-`,
  H = u();
function uh(e) {
  return e.isHidden === void 0 && e.achievement.hidden
    ? (0, H.jsx)(dh, { ...e })
    : (0, H.jsx)(fh, { ...e, isHidden: e.isHidden ?? !1 });
}
function dh(e) {
  let { appid: t, achievement: n } = e,
    r = ru(t, j.logged_in ? j.steamid : ``),
    i = r.isSuccess && r.data?.achievements?.[n.internal_key]?.unlocked === !0;
  return (0, H.jsx)(fh, { ...e, isHidden: !i });
}
function fh(e) {
  return e.globalUnlockPercent === void 0
    ? (0, H.jsx)(ph, { ...e })
    : (0, H.jsx)(mh, { ...e });
}
function ph(e) {
  let t = fu(e.appid, e.achievement.internal_key);
  return (0, H.jsx)(mh, { ...e, globalUnlockPercent: t });
}
function mh(e) {
  let {
      achievement: t,
      progress: n,
      isHidden: r,
      globalUnlockPercent: i,
      hideUnlockLine: a,
    } = e,
    { bForce24HourClock: o } = lu(),
    s = n?.unlocked,
    c = (s ? t.icon_achieved : t.icon_unachieved) ?? ``,
    l = uu(i),
    u = n?.unlock_time
      ? su.Localize(`#Achievements_Row_UnlockedOnDate`, gu(n.unlock_time, o))
      : su.Localize(`#Achievements_Row_UnlockedNoDate`),
    d = mu(`96`),
    { name: f, description: p } = iu(t, r);
  return (0, H.jsxs)(Zn, {
    direction: `column`,
    background: `dull-8`,
    className: oh,
    style: d,
    children: [
      (0, H.jsx)(`div`, {
        className: sh,
        children: (0, H.jsx)(`div`, {
          className: ch,
          children: (0, H.jsx)(du, { imgURL: c, hidden: r }),
        }),
      }),
      (0, H.jsxs)(Zn, {
        direction: `row`,
        padding: `3`,
        gap: `3`,
        minWidth: `calc(4 * var(--icon-size))`,
        maxWidth: `calc(4 * var(--icon-size))`,
        children: [
          (0, H.jsx)(du, {
            style: { flexShrink: `0` },
            imgURL: c,
            glow: s && l,
            hidden: r,
          }),
          (0, H.jsxs)(Zn, {
            direction: `column`,
            justify: `start`,
            gap: `3`,
            flexGrow: `1`,
            children: [
              (0, H.jsx)(_l, { contrast: `title`, size: `4`, children: f }),
              (0, H.jsx)(_l, { contrast: `subtitle`, children: p }),
            ],
          }),
        ],
      }),
      (0, H.jsxs)(Zn, {
        direction: `column`,
        padding: `3`,
        gap: `2`,
        className: lh,
        children: [
          s && !a && (0, H.jsx)(_l, { contrast: `description`, children: u }),
          i !== void 0 &&
            (0, H.jsx)(_l, {
              contrast: l ? void 0 : `subtitle`,
              color: l ? `amber-9` : void 0,
              children: pu(i),
            }),
        ],
      }),
    ],
  });
}
function hh(e) {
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
    d = (0, H.jsx)(uh, {
      appid: t,
      achievement: n,
      progress: r,
      globalUnlockPercent: i,
      isHidden: a,
      hideUnlockLine: o,
    }),
    f = or(c, ah);
  return (0, H.jsx)(Ja, {
    direction: s,
    strTooltipClassname: f,
    toolTipContent: d,
    bNavStop: l,
    ...u,
  });
}
var gh = `dA0EMQ-8t3w-`,
  _h = `ljyoG-DmAzQ-`,
  vh = `lZEi3h4e520-`,
  yh = `DCmcOlBUfIY-`,
  bh = `JOlv77xMG8U-`,
  xh = `wupAQDRU0Oc-`;
function Sh(e) {
  let [t, n] = R.useState(),
    r = R.useRef(null),
    i = Ec({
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
var Ch = 1,
  wh = 0.5;
function Th(e) {
  let t = e.ownerDocument.defaultView,
    n = e.getBoundingClientRect(),
    r = (n.left + (t?.scrollX ?? 0)) * Ch + (n.top + (t?.scrollY ?? 0)) * wh;
  for (let t of e.getAnimations({ subtree: !0 })) t.startTime = r;
}
function Eh(e) {
  let { maskURL: t } = e;
  return (0, H.jsx)(`span`, {
    className: gh,
    style: { maskImage: t, WebkitMaskImage: t },
    "aria-hidden": `true`,
    children: (0, H.jsx)(`span`, { className: _h }),
  });
}
function Dh(e) {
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
    [p, m] = Sh(Th);
  return (0, H.jsxs)(Zn, {
    direction: `row`,
    gap: `0`,
    align: `center`,
    className: i,
    children: [
      (r == 1 || (r == `overmax` && t > n && n != 0)) &&
        (0, H.jsx)(_l, {
          marginRight: `1`,
          size: a,
          color: s ? `plum-10` : `blue-9`,
          weight: `medium`,
          children: t,
        }),
      (0, H.jsxs)(`span`, {
        ref: c || l ? p : void 0,
        className: or(vh, s && `TXcYUD1Db2M-`, m && `EO76OCxtjTs-`),
        style: { "--award-base": d },
        children: [
          Array.from(Array(f).keys()).map((e) =>
            (0, H.jsxs)(
              `span`,
              {
                className: or(yh, e > 0 && `TktgU7I-jzo-`, u),
                style: { "--shine-index": e },
                children: [
                  (0, H.jsx)(la, { dlc: s, cutout: kh[e] }),
                  c && (0, H.jsx)(Eh, { maskURL: Ah[e] }),
                ],
              },
              e,
            ),
          ),
          l && (0, H.jsx)(Oh, {}),
        ],
      }),
    ],
  });
}
function Oh() {
  return (0, H.jsx)(`div`, {
    className: bh,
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
      return (0, H.jsx)(
        `span`,
        { style: a, className: xh, children: (0, H.jsx)(br, {}) },
        i,
      );
    }),
  });
}
var kh = [
    void 0,
    { scale: 1 / 0.875, overlap: 0.3 },
    { scale: 0.875 / 0.75, overlap: 0.3 },
  ],
  Ah = kh.map((e) => vr(e)),
  jh = `JEcKIoiDF1c-`,
  Mh = `cHkd0vy4qdI-`,
  Nh = `aQmSpTkc5b0-`,
  Ph = `ZvuxYwpaHpc-`,
  Fh = `ChP9iONK1h8-`,
  Ih = `MJcZbNRa6Zg-`,
  Lh = `-NULgSsRwxc-`,
  Rh = `hIS1tSDMJJc-`,
  zh = `hfTc0l8oIC8-`,
  Bh = `ohiD2hb79hE-`,
  Vh = `BQDOCbGTL-s-`,
  Hh = `blue-8`,
  Uh = `plum-10`,
  Wh = jh;
function Gh(e) {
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
  return (0, H.jsx)(`div`, {
    className: Nh,
    style: { "--tile-width": `${o}px` },
    children: (0, H.jsx)(`div`, {
      className: Ph,
      children: (0, H.jsxs)(`svg`, {
        className: Fh,
        "aria-hidden": `true`,
        children: [
          (0, H.jsx)(`defs`, {
            children: (0, H.jsx)(`pattern`, {
              id: a,
              patternUnits: `userSpaceOnUse`,
              width: o,
              height: s,
              children: (0, H.jsx)(`g`, {
                className: Ih,
                children: c.map(({ icon: e, column: t, row: n }, r) =>
                  (0, H.jsx)(
                    `image`,
                    { href: e, x: t * i, y: n * i, width: i, height: i },
                    r,
                  ),
                ),
              }),
            }),
          }),
          (0, H.jsx)(`rect`, {
            width: `100%`,
            height: `100%`,
            fill: `url("#${a}")`,
          }),
        ],
      }),
    }),
  });
}
function Kh(e) {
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
    [u, d] = Sh();
  return (0, H.jsxs)(Un, {
    ref: u,
    className: or(Mh, d && `lzG-KPkGGwc-`, r),
    background: i,
    children: [
      (0, H.jsx)(Gh, { icons: t, rows: o, columns: s, iconSize: c }),
      !n && (0, H.jsx)(Yh, { dlcRatio: a, starCount: l }),
    ],
  });
}
var qh = [
    0.8947, 0.7895, 0.5789, 0.9474, 0.3684, 0.3158, 1, 0.1579, 0.7368, 0.002,
    0.4737, 0.2632, 0.8421, 0.4211, 0.6842, 0.1053, 0.0526, 0.6316, 0.2105,
    0.5263,
  ],
  Jh = 0.618034;
function Yh(e) {
  let { dlcRatio: t = 0, starCount: n } = e;
  return (0, H.jsx)(Un, {
    className: Lh,
    children: Array.from({ length: n }, (e, r) =>
      (0, H.jsx)(
        Xh,
        {
          delay: (r + 0.5) / n,
          scale: qh[r % qh.length],
          jitter: (r * Jh) % 1,
          color: r / n < t ? Uh : Hh,
        },
        r,
      ),
    ),
  });
}
function Xh(e) {
  let { delay: t, scale: n, jitter: r, color: i } = e,
    a = { "--delay": `${t}`, "--scale": `${n}`, "--jitter": `${r}` };
  return (0, H.jsx)(`div`, {
    style: a,
    className: Rh,
    children: (0, H.jsx)(`div`, {
      className: zh,
      children: (0, H.jsx)(`div`, {
        className: Vh,
        children: (0, H.jsx)(br, { className: Bh, fill: `var(--color-${i})` }),
      }),
    }),
  });
}
var Zh = {
    19: [19, Ii, jn, Xn, ns, Co],
    [ms]: [ms, yo, lr, ul, In, al, Wa],
    [hr]: [hr, ll, kn, Qi],
    113: [113],
    21: [21, Pi],
    492: [492],
    [Nr]: [Nr, $r],
    [Ii]: [19, Ii, jn, Rc],
    9: [9, Fs, fr, da, No, Mc, wc],
    [yo]: [ms, yo, lr, Nn, bc],
    122: [122, ji, Oi, pa, pl],
    [os]: [os, $r],
    [jn]: [19, Ii, jn, Jc],
    599: [599, Vr, En],
    [Rc]: [Ii, Rc],
    [Zi]: [Zi, gc, ro],
    [Wi]: [Wi, ks, co],
    [ll]: [hr, ll, bo, Oc],
    [ks]: [Wi, ks, co],
    597: [597],
    [Vs]: [Vs, An, li, zn],
    [qs]: [qs],
    [ys]: [ys],
    [kn]: [hr, kn, fa, Sr],
    [oi]: [oi, Gn],
    [lr]: [ms, yo, lr],
    [gc]: [Zi, gc],
    [_n]: [_n, mn],
    [Qi]: [hr, Qi, nl],
    [La]: [La],
    [Yc]: [Yc],
    [yr]: [yr, Yl],
    [na]: [na],
    [Ei]: [Ei, rc, ac],
    128: [128, Mo],
    [nc]: [nc],
    [xo]: [xo],
    [ul]: [ms, ul],
    [Ki]: [Ki],
    493: [493],
    [yc]: [yc, ol],
    [Sa]: [Sa, Lc],
    [mn]: [_n, mn],
    [In]: [ms, In],
    [Qc]: [Qc, $r],
    [Gn]: [oi, Gn],
    [ps]: [ps],
    [uo]: [uo, Kn],
    [Vo]: [Vo],
    [xc]: [xc, Uc],
    [dc]: [dc, Yl],
    [co]: [Wi, ks, co],
    [ro]: [Zi, ro],
    [$a]: [$a, nl],
    [ji]: [122, ji],
    [Uc]: [xc, Uc],
    [qc]: [qc],
    [ol]: [yc, ol],
    [al]: [ms, al],
    [Ko]: [Ko],
    [Pn]: [Pn],
    [rl]: [rl],
    [mr]: [mr],
    [rc]: [Ei, rc, Bc, vs],
    [Ts]: [Ts],
    699: [699],
    [as]: [as],
    [Xn]: [19, Xn],
    [zo]: [zo],
    [Fl]: [Fl],
    [bo]: [ll, bo],
    [An]: [Vs, An],
    [Pi]: [21, Pi],
    [Ui]: [Ui],
    [Tl]: [Tl, ia, Gl, $n],
    [ns]: [19, ns],
    [Oc]: [ll, Oc],
    [Fc]: [Fc],
    [_s]: [_s],
    [Fa]: [Fa],
    [Nl]: [Nl],
    [fs]: [fs],
    [ho]: [ho],
    [Fr]: [Fr],
    [ca]: [ca],
    [qo]: [qo],
    [ja]: [ja],
    701: [701, zr, no, kc],
    [Vr]: [599, Vr, En],
    [Bl]: [Bl],
    [ao]: [ao],
    [Fs]: [9, Fs, pn],
    [er]: [er, aa],
    [Mo]: [128, Mo],
    [Gc]: [Gc],
    [ua]: [ua],
    [Nn]: [yo, Nn, xa],
    [aa]: [er, aa],
    [cs]: [cs],
    [ei]: [ei],
    [Jr]: [Jr],
    [fr]: [9, fr],
    [Js]: [Js],
    [Oi]: [122, Oi],
    [Uo]: [Uo],
    [xa]: [Nn, xa, Wr, ka, Tr],
    [nr]: [nr, Zs],
    [Mn]: [Mn],
    [To]: [To],
    [da]: [9, da],
    [Kn]: [uo, Kn],
    [Gs]: [Gs],
    [rs]: [rs],
    [sc]: [sc],
    [Rn]: [Rn],
    [Yn]: [Yn],
    [Ks]: [Ks],
    [ia]: [Tl, ia],
    [Jo]: [Jo],
    [Lc]: [Sa, Lc],
    [Pa]: [Pa],
    [ar]: [ar],
    [fa]: [kn, fa],
    [Yr]: [Yr],
    [Ml]: [Ml],
    [ri]: [ri],
    [wr]: [wr],
    [zl]: [zl],
    [Ps]: [Ps],
    [wo]: [wo],
    [No]: [9, No],
    [ma]: [ma],
    [ac]: [Ei, ac],
    [hi]: [hi],
    [sr]: [sr],
    [Go]: [Go],
    [En]: [599, Vr, En],
    [us]: [us],
    [gi]: [gi],
    [oo]: [oo, Yi],
    [Do]: [Do],
    [wa]: [wa],
    [Za]: [Za],
    [fi]: [fi, zi, Sl, ai, hn],
    [$r]: [Nr, os, Qc, $r],
    [Co]: [19, Co],
    [Jl]: [Jl],
    [yl]: [yl],
    [ec]: [ec],
    [Io]: [Io],
    [dl]: [dl],
    [Eo]: [Eo],
    [oc]: [oc],
    [Vn]: [Vn],
    [gr]: [gr],
    [Sr]: [kn, Sr],
    [Er]: [Er],
    [js]: [js],
    [Il]: [Il],
    [_r]: [_r],
    [qa]: [qa],
    [ls]: [ls],
    [va]: [va],
    [zs]: [zs],
    [_c]: [_c],
    [ds]: [ds],
    [sa]: [sa],
    [jo]: [jo],
    [pr]: [pr],
    [mi]: [mi],
    [Ul]: [Ul],
    [ya]: [ya],
    [Ur]: [Ur],
    [qi]: [qi],
    [Ti]: [Ti],
    [Xo]: [Xo],
    [ko]: [ko],
    [Nc]: [Nc],
    [qn]: [qn],
    [Wr]: [xa, Wr],
    [Hi]: [Hi],
    [Yi]: [oo, Yi],
    [Ln]: [Ln, Rl],
    [Da]: [Da],
    [di]: [di],
    [li]: [Vs, li],
    [qr]: [qr],
    [Xr]: [Xr],
    [Vc]: [Vc],
    [go]: [go],
    [Xl]: [Xl],
    [Dl]: [Dl],
    [Cn]: [Cn],
    [Cr]: [Cr],
    [Bc]: [rc, Bc],
    [Mc]: [9, Mc],
    [Dc]: [Dc],
    [Qs]: [Qs],
    [ki]: [ki],
    [Ya]: [Ya],
    [Sc]: [Sc],
    [Jc]: [jn, Jc],
    [el]: [el],
    [Kc]: [Kc],
    [gl]: [gl],
    [pa]: [122, pa],
    872: [872],
    [Ds]: [Ds],
    [Fi]: [Fi],
    [Kl]: [Kl],
    [tc]: [tc],
    [Bo]: [Bo],
    [fc]: [fc],
    [Tn]: [Tn],
    [bs]: [bs],
    [Jn]: [Jn],
    [Hn]: [Hn],
    [il]: [il],
    [zr]: [701, zr, no],
    [Ho]: [Ho],
    [Xa]: [Xa],
    [tl]: [tl],
    [Ys]: [Ys],
    [Xi]: [Xi],
    [Ga]: [Ga],
    [po]: [po],
    [Pr]: [Pr],
    [to]: [to],
    [es]: [es],
    [wc]: [9, wc],
    [cr]: [cr],
    [Es]: [Es],
    [tr]: [tr],
    [Xs]: [Xs],
    87: [87],
    [pl]: [122, pl],
    [Zs]: [nr, Zs],
    84: [84],
    [Gi]: [Gi],
    [bc]: [yo, bc],
    [Ss]: [Ss],
    [Ro]: [Ro],
    [Hr]: [Hr],
    [Ia]: [Ia],
    [$c]: [$c],
    [Zr]: [Zr],
    [bi]: [bi],
    [Ha]: [Ha],
    [Ua]: [Ua],
    [Mr]: [Mr],
    [On]: [On],
    [Yo]: [Yo],
    [no]: [701, zr, no],
    [Ir]: [Ir],
    [Yl]: [yr, dc, Yl],
    [Cl]: [Cl],
    [bn]: [bn],
    [jl]: [jl],
    [As]: [As],
    [Aa]: [Aa],
    [jr]: [jr],
    [ni]: [ni],
    [Ra]: [Ra],
    [Sn]: [Sn],
    [Zc]: [Zc],
    [sl]: [sl],
    [Gr]: [Gr],
    [pi]: [pi],
    [ba]: [ba],
    [Bn]: [Bn],
    [ga]: [ga],
    [El]: [El],
    [zi]: [fi, zi],
    [Kr]: [Kr],
    [wn]: [wn],
    [Hl]: [Hl],
    [io]: [io],
    [Qr]: [Qr],
    [Sl]: [fi, Sl, ai],
    [ci]: [ci],
    [$s]: [$s],
    [lc]: [lc],
    [xl]: [xl],
    [Oa]: [Oa],
    [cc]: [cc],
    [Cc]: [Cc],
    [si]: [si],
    [nl]: [Qi, $a, nl],
    [Rl]: [Ln, Rl],
    [ts]: [ts],
    [Ai]: [Ai],
    [Ms]: [Ms],
    [Ci]: [Ci],
    [za]: [za],
    [Di]: [Di],
    [ml]: [ml],
    [Xc]: [Xc],
    [Wc]: [Wc],
    [Ol]: [Ol],
    [oa]: [oa],
    [_o]: [_o],
    [Is]: [Is],
    [Ql]: [Ql],
    [Dr]: [Dr],
    [yi]: [yi],
    [dr]: [dr],
    [ka]: [xa, ka, Tr],
    [Ea]: [Ea],
    [Hc]: [Hc],
    [Po]: [Po],
    [Or]: [Or],
    [ai]: [fi, Sl, ai],
    [fl]: [fl],
    [gs]: [gs],
    [Ao]: [Ao],
    [Si]: [Si],
    [ws]: [ws],
    [Os]: [Os],
    784: [784],
    [Rr]: [Rr],
    [ra]: [ra],
    [Pl]: [Pl],
    [vl]: [vl],
    [Wa]: [ms, Wa],
    [jc]: [jc],
    [ql]: [ql],
    [Ws]: [Ws],
    [gn]: [gn],
    [$o]: [$o],
    [zn]: [Vs, zn],
    [pn]: [Fs, pn],
    [dn]: [dn],
    [_i]: [_i],
    [bl]: [bl],
    [ur]: [ur],
    [Ji]: [Ji],
    [Qo]: [Qo],
    [Lr]: [Lr],
    [Ka]: [Ka],
    [xr]: [xr],
    [_a]: [_a],
    [Lo]: [Lo],
    [Br]: [Br],
    [Vl]: [Vl],
    [Va]: [Va],
    [Tr]: [xa, ka, Tr],
    [Na]: [Na],
    [vs]: [rc, vs],
    [Mi]: [Mi],
    [ss]: [ss],
    [$n]: [Tl, $n],
    809: [809],
    [Ni]: [Ni],
    [Rs]: [Rs],
    [Qn]: [Qn],
    [Fo]: [Fo],
    [Qa]: [Qa],
    [vo]: [vo, xs],
    [hn]: [fi, hn],
    [hc]: [hc],
    [xs]: [vo, xs],
    [Tc]: [Tc],
    [Pc]: [Pc],
    [Gl]: [Tl, Gl],
    [kc]: [701, kc],
    [wl]: [wl],
  },
  Qh = [Wi, ks, co, gc];
function $h(e, t) {
  let n = e.filter((e) => Qh.findIndex((t) => t == e.nTagId) == -1),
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
      Zh[e] &&
        Zh[e].forEach((e) => {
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
function eg() {
  return j.country_code.toLowerCase() === `cn`;
}
function tg(e, t, n) {
  let { rgRankings: r, nTotalResultCount: i } = rg(e, t),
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
function ng(e, t, n, r) {
  let { rgRankings: i, nTotalResultCount: a } = rg(e, t, n);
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
        let a = ig(t, r, e.GetRawStats().playtime_stats.games[i]);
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
function rg(e, t, n) {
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
function ig(e, t, n) {
  let r = n.stats.total_playtime_percentagex100,
    i = `${e}_playtime_percentagex100`,
    a = n.relative_game_stats[i] ?? 0;
  return Ca((a * r) / t, 0, 1e4);
}
function ag(e, t) {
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
function og(e, t) {
  if (t != `demo` && t != `playtest`) {
    let n = `${t === `overall` ? `total` : t}_sessions`,
      r = `${t === `overall` ? `total` : t}_playtime_percentagex100`;
    return {
      nTotalGames: ag(e, t).length || 0,
      nTotalSessions: e.playtime_stats.total_stats[n] || 0,
      nTotalPercentage: e.playtime_stats.total_stats[r] || 0,
    };
  }
  {
    let n = ag(e, t);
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
var sg = `percentMonthOfOverall`,
  cg = `percentOtherGamesRelativeMonth`;
function lg(e, t, n, r) {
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
          (a[sg] = l),
          (a[cg] = l - u),
          (o[cg] = 1e4 - d),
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
function ug(e) {
  e.game_summary?.length &&
    Bs(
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
function dg(e) {
  return (
    Bs(
      typeof e.account_id == `number` &&
        typeof e.year == `number` &&
        typeof e.privacy_state == `number` &&
        e.playtime_stats,
      `YIR stats missing expected fields!`,
    ),
    e.playtime_stats && ug(e.playtime_stats),
    e
  );
}
function fg(e) {
  if (typeof e?.new_releases == `number`)
    return (
      Bs(
        typeof e.recent_releases == `number` &&
          typeof e.classic_releases == `number` &&
          typeof e.recent_cutoff_year == `number`,
        `YIR global playtime distribution missing expected fields!`,
      ),
      e
    );
}
function pg(e) {
  if (typeof e?.games_played == `number`)
    return (
      Bs(
        typeof e.unlocked_achievements == `number` &&
          typeof e.longest_streak == `number`,
        `YIR previous year summary missing expected fields!`,
      ),
      e
    );
}
function mg(e) {
  if (typeof e?.total_sets == `number`)
    return (
      Bs(
        typeof e.total_base_game_sets == `number` &&
          typeof e.total_dlc_sets == `number` &&
          typeof e.total_games == `number`,
        `YIR achievement sets missing expected fields!`,
      ),
      { ...e, games: e.games ?? [] }
    );
}
var hg = class {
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
      return new Ri(this.m_steamid).GetAccountID();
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
      let a = dg(e);
      if (
        ((this.m_allStats = a),
        (this.m_steamid = Ri.InitFromAccountID(
          a.account_id,
          N.EUNIVERSE,
        ).ConvertTo64BitString()),
        (this.m_globalPercentiles = t ?? void 0),
        (this.m_globalGameplayDistribution = fg(n)),
        (this.m_previousYearSummary = pg(r)),
        (this.m_achievementSets = mg(i)),
        this.m_achievementSets?.games.forEach((e) =>
          this.m_mapGameAchievementSets.set(e.appid, e),
        ),
        this.BHasPlaytimeData() &&
          a.playtime_stats.total_stats.total_sessions > 0)
      ) {
        (a.playtime_stats.game_summary.forEach((e) => {
          (Bs(
            !this.m_mapGameSummary.has(e.appid),
            `Found at least two record of appid ${e.appid} in stats.playtime_stats.game_summary`,
          ),
            this.m_mapGameSummary.set(e.appid, e));
        }),
          a.playtime_stats.games.forEach((e) => {
            (Bs(
              !this.m_mapGameStats.has(e.appid),
              `Found at least two record of appid ${e.appid} in stats.playtime_stats.games`,
            ),
              this.m_mapGameStats.set(e.appid, e));
          }));
        let { rgResults: e } = tg(this, `overall`, 8),
          t = e.map((e) => e.appid);
        ((this.m_rgTopGameMonthsChartIdsAndRanks = t.map((e, t) => ({
          appid: e,
          rank: t,
        }))),
          (this.m_rgTopGamesShown = e.slice(0, 5)),
          (this.m_rgTopGameShownAppIDs = this.m_rgTopGamesShown.map(
            (e) => e.appid,
          )),
          (this.m_rgMonthChartData = lg(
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
        this.m_rgAggregateTagData = $h(e, 6);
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
        let a = (n - t) / pc.PerYear,
          o = e.findIndex((e) => a < e);
        o >= 0
          ? (r[o] += i.total_playtime_percentagex100)
          : (r[r.length - 1] += i.total_playtime_percentagex100);
      }
      return r;
    }
  },
  gg = `0px 0px 100% 0px`,
  _g = e(f(), 1);
function vg(e, t) {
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
function yg(e, t) {
  return [`YIR`, `Get`, e, t];
}
function bg(e, t, n, r = {}) {
  return {
    queryKey: yg(t, n),
    queryFn: async () => {
      let i = await ih.GetUserYearInReview(e, {
        steamid: t,
        year: n,
        fetch_previous_year_summary: !0,
        access_source: r.eAccessSource,
        force_regenerate: r.bForceRegenerate,
      });
      return vg(i.GetEResult(), i.Body().toObject());
    },
    staleTime: 1 / 0,
  };
}
function xg(e, t) {
  return d(bg(ea(), e, t));
}
function Sg(e, t, n) {
  return {
    queryKey: [`YIR`, `achievementsets`, t, n],
    queryFn: async () => {
      let r = await ih.GetUserYearAchievementSets(e, { steamid: t, year: n }),
        i = r.GetEResult();
      if (i == 1) return r.Body().toObject();
      if (i == 80 || i == 15) return null;
      throw Error(`GetUserYearAchievementSets failed: ${i}`);
    },
    staleTime: 1 / 0,
  };
}
function Cg(e, t) {
  let { data: n, isLoading: r } = xg(e, t),
    {
      eResult: i,
      stats: a,
      percentiles: o,
      distribution: s,
      previous_year_summary: c,
    } = n ?? {},
    { data: l } = d({ ...Sg(ea(), e, t), enabled: i == 1 });
  return {
    userYearInReview: R.useMemo(() => {
      if (i == 1 && a) return new hg(a, o, s, c, l);
    }, [i, a, o, s, c, l]),
    isLoading: r,
  };
}
function wg(e, t) {
  return xg(e, t).data?.privacy_state;
}
function Tg(e, t) {
  let n = ea(),
    r = p();
  return c({
    mutationFn: async (r) => {
      let i = await ih.SetUserSharingPermissions(n, {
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
        r.setQueryData(yg(e, t), (e) => e && { ...e, privacy_state: i });
    },
  });
}
function Eg(e, t, n) {
  return {
    steamid: t,
    nYear: n,
    achievements: new _g.default((r) => kg(e, t, n, r), { cache: !1 }),
    screenshots: new _g.default((r) => Pg(e, t, n, r), { cache: !1 }),
  };
}
var Dg = R.createContext(void 0);
function Og() {
  let e = R.useContext(Dg);
  return (
    Bs(e, `Cannot use YIR data loaders outside of Steam Replay page!`), e
  );
}
async function kg(e, t, n, r) {
  try {
    let i = await ih.GetUserYearAchievements(e, {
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
function Ag(e, t) {
  return {
    queryKey: [`YIR`, `achievements`, `apps`, e.steamid, e.nYear, t],
    queryFn: () => e.achievements.load(t),
    staleTime: 1 / 0,
  };
}
function jg(e) {
  let t = Og();
  l({ queries: e.GetTopGamesShownAppIDs().map((e) => Ag(t, e)) });
}
function Mg(e) {
  let { data: t } = d({ ...Ag(Og(), e), enabled: !!e });
  return t;
}
function Ng(e) {
  let { data: t } = cu(e);
  return R.useMemo(() => {
    let e = new Map();
    for (let n of t?.groups ?? [])
      for (let t of n.achievements) e.set(t.api_name.toLowerCase(), t);
    return e;
  }, [t]);
}
async function Pg(e, t, n, r) {
  let i = await ih.GetUserYearScreenshots(e, {
    steamid: t,
    year: n,
    appids: [...r],
  });
  if (!i.BSuccess()) throw `Load Screenshots failed: ${i.GetErrorMessage()}`;
  let { apps: a = [] } = i.Body().toObject(),
    o = a.reduce((e, t) => ((e[t.appid] = t), e), {});
  return r.map((e) => o[e]?.screenshots);
}
function Fg(e, t) {
  return {
    queryKey: [`YIR`, `Screenshots`, e.steamid, e.nYear, t],
    queryFn: async () => (await e.screenshots.load(t)) ?? null,
    staleTime: 1 / 0,
  };
}
function Ig(e) {
  let { data: t } = d({ ...Fg(Og(), e), enabled: !!e });
  return t ?? void 0;
}
function Lg(e, t, n, r) {
  return {
    queryKey: [`YIR`, `Friends`, t, n, r],
    queryFn: async () => {
      let i = await ih.GetFriendsSharedYearInReview(e, {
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
function Rg(e, t) {
  return d(Lg(ea(), e, t, j.is_support));
}
function zg(e, t) {
  return {
    queryKey: [`YIR`, `FamilyGroup`, t],
    queryFn: async () => {
      let n = await $l.GetFamilyGroupForUser(e, {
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
function Bg(e) {
  return d(zg(ea(), e));
}
function Vg(e, t, n, r) {
  return {
    queryKey: [`YIR`, `ShareImages`, t, n, r],
    queryFn: async () => {
      let i = await ih.GetUserYearInReviewShareImage(e, {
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
function Hg(e, t, n) {
  return d(Vg(ea(), e, t, n));
}
function Ug(e) {
  let t = ea();
  return d({
    queryKey: [`YIR`, `communityappname`, e, N.LANGUAGE],
    queryFn: async () => {
      let n = await vc.GetApps(t, { appids: [e], language: yn(N.LANGUAGE) });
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
var Wg = R.createContext(void 0);
function Gg() {
  let e = R.useContext(Wg);
  return (Bs(e, `Cannot use YIR page data outside of Steam Replay page!`), e);
}
function Kg(e) {
  return e?.success === 1 || e?.success === 15;
}
function qg(e) {
  let t = e ? { appid: e } : void 0,
    { data: n, isLoading: r } = Ma(t),
    { data: i, isLoading: a } = Fn(t),
    o = !!n && !n.name,
    { data: s, isLoading: c } = Ug(o ? e : void 0);
  return {
    item: R.useMemo(
      () =>
        n && o && s
          ? { info: { ...n, name: s }, assets: i ?? null }
          : Kg(n)
            ? { info: n, assets: i ?? null }
            : void 0,
      [n, i, o, s],
    ),
    bLoading: r || a || c,
  };
}
function Jg(e, t = !1) {
  return d({ ...Yg(p(), Oo(), e, t), placeholderData: m });
}
function Yg(e, t, n, r = !1) {
  return {
    queryKey: [`YIR`, `storeitems`, n, r],
    queryFn: async () => {
      let i = await Promise.all(
          n.map(async (n) => {
            let [i, a] = await Promise.allSettled([
              e.fetchQuery(ir(t, { appid: n })),
              e.fetchQuery(Al(t, { appid: n })),
              r && e.fetchQuery(ui(t, { appid: n })),
            ]);
            return i.status === `rejected` || !Kg(i.value)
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
var U = {};
((U.arabic = () =>
  w(() => import(`./chunk~e848daa62e.js`), [], import.meta.url)),
  (U.brazilian = () =>
    w(() => import(`./chunk~c38582be51.js`), [], import.meta.url)),
  (U.bulgarian = () =>
    w(() => import(`./chunk~ccfa18fa3d.js`), [], import.meta.url)),
  (U.czech = () =>
    w(() => import(`./chunk~1f89df6a13.js`), [], import.meta.url)),
  (U.danish = () =>
    w(() => import(`./chunk~fc2bbceb5d.js`), [], import.meta.url)),
  (U.dutch = () =>
    w(() => import(`./chunk~da5799f81f.js`), [], import.meta.url)),
  (U.english = () =>
    w(() => import(`./chunk~2516855c32.js`), [], import.meta.url)),
  (U.finnish = () =>
    w(() => import(`./chunk~d587003d0a.js`), [], import.meta.url)),
  (U.french = () =>
    w(() => import(`./chunk~ed4ff863ac.js`), [], import.meta.url)),
  (U.german = () =>
    w(() => import(`./chunk~81227c1f72.js`), [], import.meta.url)),
  (U.greek = () =>
    w(() => import(`./chunk~8e60606527.js`), [], import.meta.url)),
  (U.hungarian = () =>
    w(() => import(`./chunk~75ebecc6b1.js`), [], import.meta.url)),
  (U.indonesian = () =>
    w(() => import(`./chunk~0098d8b0af.js`), [], import.meta.url)),
  (U.italian = () =>
    w(() => import(`./chunk~957a796a0a.js`), [], import.meta.url)),
  (U.japanese = () =>
    w(() => import(`./chunk~7629d9c89e.js`), [], import.meta.url)),
  (U.koreana = () =>
    w(() => import(`./chunk~b6086b9c24.js`), [], import.meta.url)),
  (U.latam = () =>
    w(() => import(`./chunk~7e7a28ac3e.js`), [], import.meta.url)),
  (U.malay = () =>
    w(() => import(`./chunk~4ee96a1953.js`), [], import.meta.url)),
  (U.norwegian = () =>
    w(() => import(`./chunk~da887fc950.js`), [], import.meta.url)),
  (U.polish = () =>
    w(() => import(`./chunk~c56820d9a8.js`), [], import.meta.url)),
  (U.portuguese = () =>
    w(() => import(`./chunk~e06c119adf.js`), [], import.meta.url)),
  (U.romanian = () =>
    w(() => import(`./chunk~369394c631.js`), [], import.meta.url)),
  (U.russian = () =>
    w(() => import(`./chunk~d7addddcd5.js`), [], import.meta.url)),
  (U.sc_schinese = () =>
    w(() => import(`./chunk~c3ba49c415.js`), [], import.meta.url)),
  (U.schinese = () =>
    w(() => import(`./chunk~8b81f35864.js`), [], import.meta.url)),
  (U.spanish = () =>
    w(() => import(`./chunk~050cba1d23.js`), [], import.meta.url)),
  (U.swedish = () =>
    w(() => import(`./chunk~052acd148b.js`), [], import.meta.url)),
  (U.tchinese = () =>
    w(() => import(`./chunk~bb59787bf8.js`), [], import.meta.url)),
  (U.thai = () =>
    w(() => import(`./chunk~e8f199b312.js`), [], import.meta.url)),
  (U.turkish = () =>
    w(() => import(`./chunk~6cc30891b5.js`), [], import.meta.url)),
  (U.ukrainian = () =>
    w(() => import(`./chunk~75429e242c.js`), [], import.meta.url)),
  (U.vietnamese = () =>
    w(() => import(`./chunk~96e64272d7.js`), [], import.meta.url)));
async function Xg(e) {
  if (U[e]) return await U[e]();
}
var Zg = Bi(Xg),
  W = {};
((W.arabic = () =>
  w(() => import(`./chunk~2a9ee28e4f.js`), [], import.meta.url)),
  (W.brazilian = () =>
    w(() => import(`./chunk~f8d7ac36da.js`), [], import.meta.url)),
  (W.bulgarian = () =>
    w(() => import(`./chunk~aaa9c40b3c.js`), [], import.meta.url)),
  (W.czech = () =>
    w(() => import(`./chunk~a1b78a4c90.js`), [], import.meta.url)),
  (W.danish = () =>
    w(() => import(`./chunk~a91207123e.js`), [], import.meta.url)),
  (W.dutch = () =>
    w(() => import(`./chunk~435b527bf1.js`), [], import.meta.url)),
  (W.english = () =>
    w(() => import(`./chunk~d172c03b1c.js`), [], import.meta.url)),
  (W.finnish = () =>
    w(() => import(`./chunk~bfb6237bed.js`), [], import.meta.url)),
  (W.french = () =>
    w(() => import(`./chunk~2c42f52255.js`), [], import.meta.url)),
  (W.german = () =>
    w(() => import(`./chunk~ad973f8cdb.js`), [], import.meta.url)),
  (W.greek = () =>
    w(() => import(`./chunk~8d234bc224.js`), [], import.meta.url)),
  (W.hungarian = () =>
    w(() => import(`./chunk~b331777e11.js`), [], import.meta.url)),
  (W.indonesian = () =>
    w(() => import(`./chunk~618ee32f14.js`), [], import.meta.url)),
  (W.italian = () =>
    w(() => import(`./chunk~f1ffa65450.js`), [], import.meta.url)),
  (W.japanese = () =>
    w(() => import(`./chunk~76a55c4c25.js`), [], import.meta.url)),
  (W.koreana = () =>
    w(() => import(`./chunk~cdde58a513.js`), [], import.meta.url)),
  (W.latam = () =>
    w(() => import(`./chunk~8b4e3972ff.js`), [], import.meta.url)),
  (W.malay = () =>
    w(() => import(`./chunk~2595da3066.js`), [], import.meta.url)),
  (W.norwegian = () =>
    w(() => import(`./chunk~5afd320c84.js`), [], import.meta.url)),
  (W.polish = () =>
    w(() => import(`./chunk~9282844403.js`), [], import.meta.url)),
  (W.portuguese = () =>
    w(() => import(`./chunk~c163bd573d.js`), [], import.meta.url)),
  (W.romanian = () =>
    w(() => import(`./chunk~09a2963a34.js`), [], import.meta.url)),
  (W.russian = () =>
    w(() => import(`./chunk~e3d6765cd6.js`), [], import.meta.url)),
  (W.sc_schinese = () =>
    w(() => import(`./chunk~a0a45dd693.js`), [], import.meta.url)),
  (W.schinese = () =>
    w(() => import(`./chunk~3893a6c80f.js`), [], import.meta.url)),
  (W.spanish = () =>
    w(() => import(`./chunk~685c663764.js`), [], import.meta.url)),
  (W.swedish = () =>
    w(() => import(`./chunk~1ba18ad10d.js`), [], import.meta.url)),
  (W.tchinese = () =>
    w(() => import(`./chunk~6765789f0d.js`), [], import.meta.url)),
  (W.thai = () =>
    w(() => import(`./chunk~0ebe7e9b63.js`), [], import.meta.url)),
  (W.turkish = () =>
    w(() => import(`./chunk~3b6d72df14.js`), [], import.meta.url)),
  (W.ukrainian = () =>
    w(() => import(`./chunk~0c6c7fcccd.js`), [], import.meta.url)),
  (W.vietnamese = () =>
    w(() => import(`./chunk~c45856eefb.js`), [], import.meta.url)));
async function Qg(e) {
  if (W[e]) return await W[e]();
}
var $g = Bi(Qg),
  G = {};
((G.arabic = () =>
  w(() => import(`./chunk~2fe7aa2317.js`), [], import.meta.url)),
  (G.brazilian = () =>
    w(() => import(`./chunk~5e4fd7dc0f.js`), [], import.meta.url)),
  (G.bulgarian = () =>
    w(() => import(`./chunk~88092a0904.js`), [], import.meta.url)),
  (G.czech = () =>
    w(() => import(`./chunk~1b633fa830.js`), [], import.meta.url)),
  (G.danish = () =>
    w(() => import(`./chunk~5ef149ef0c.js`), [], import.meta.url)),
  (G.dutch = () =>
    w(() => import(`./chunk~6e9c13f2b2.js`), [], import.meta.url)),
  (G.english = () =>
    w(() => import(`./chunk~ab24f40556.js`), [], import.meta.url)),
  (G.finnish = () =>
    w(() => import(`./chunk~6152752886.js`), [], import.meta.url)),
  (G.french = () =>
    w(() => import(`./chunk~6b67b676cb.js`), [], import.meta.url)),
  (G.german = () =>
    w(() => import(`./chunk~fbf253d943.js`), [], import.meta.url)),
  (G.greek = () =>
    w(() => import(`./chunk~3428bc53a5.js`), [], import.meta.url)),
  (G.hungarian = () =>
    w(() => import(`./chunk~3cfb626910.js`), [], import.meta.url)),
  (G.indonesian = () =>
    w(() => import(`./chunk~f2ddcf973a.js`), [], import.meta.url)),
  (G.italian = () =>
    w(() => import(`./chunk~7bf1420f7c.js`), [], import.meta.url)),
  (G.japanese = () =>
    w(() => import(`./chunk~83852f9c50.js`), [], import.meta.url)),
  (G.koreana = () =>
    w(() => import(`./chunk~f6b67c2a99.js`), [], import.meta.url)),
  (G.latam = () =>
    w(() => import(`./chunk~0e50e7bbbb.js`), [], import.meta.url)),
  (G.malay = () =>
    w(() => import(`./chunk~c4ff866828.js`), [], import.meta.url)),
  (G.norwegian = () =>
    w(() => import(`./chunk~8b1d1eb8bd.js`), [], import.meta.url)),
  (G.polish = () =>
    w(() => import(`./chunk~62e22aebed.js`), [], import.meta.url)),
  (G.portuguese = () =>
    w(() => import(`./chunk~5bd109855c.js`), [], import.meta.url)),
  (G.romanian = () =>
    w(() => import(`./chunk~25da5b8e6d.js`), [], import.meta.url)),
  (G.russian = () =>
    w(() => import(`./chunk~0d8846738b.js`), [], import.meta.url)),
  (G.sc_schinese = () =>
    w(() => import(`./chunk~c68b2602f6.js`), [], import.meta.url)),
  (G.schinese = () =>
    w(() => import(`./chunk~724571da0c.js`), [], import.meta.url)),
  (G.spanish = () =>
    w(() => import(`./chunk~293f64f382.js`), [], import.meta.url)),
  (G.swedish = () =>
    w(() => import(`./chunk~19cb7f6cba.js`), [], import.meta.url)),
  (G.tchinese = () =>
    w(() => import(`./chunk~42b1a18a7a.js`), [], import.meta.url)),
  (G.thai = () =>
    w(() => import(`./chunk~75c28cc2a3.js`), [], import.meta.url)),
  (G.turkish = () =>
    w(() => import(`./chunk~d8552b3afe.js`), [], import.meta.url)),
  (G.ukrainian = () =>
    w(() => import(`./chunk~e6018f1bdb.js`), [], import.meta.url)),
  (G.vietnamese = () =>
    w(() => import(`./chunk~5e649757bf.js`), [], import.meta.url)));
async function e_(e) {
  if (G[e]) return await G[e]();
}
var t_ = Bi(e_),
  K = {};
((K.arabic = () =>
  w(() => import(`./chunk~2ccce839d9.js`), [], import.meta.url)),
  (K.brazilian = () =>
    w(() => import(`./chunk~a4b02e3aec.js`), [], import.meta.url)),
  (K.bulgarian = () =>
    w(() => import(`./chunk~323e3dd751.js`), [], import.meta.url)),
  (K.czech = () =>
    w(() => import(`./chunk~ab1c53a7a8.js`), [], import.meta.url)),
  (K.danish = () =>
    w(() => import(`./chunk~d7df11c444.js`), [], import.meta.url)),
  (K.dutch = () =>
    w(() => import(`./chunk~499b67db82.js`), [], import.meta.url)),
  (K.english = () =>
    w(() => import(`./chunk~f9dcc7ae33.js`), [], import.meta.url)),
  (K.finnish = () =>
    w(() => import(`./chunk~8e3265a9b2.js`), [], import.meta.url)),
  (K.french = () =>
    w(() => import(`./chunk~65bde88826.js`), [], import.meta.url)),
  (K.german = () =>
    w(() => import(`./chunk~7558ac0638.js`), [], import.meta.url)),
  (K.greek = () =>
    w(() => import(`./chunk~80d5e98417.js`), [], import.meta.url)),
  (K.hungarian = () =>
    w(() => import(`./chunk~7cfa6da95d.js`), [], import.meta.url)),
  (K.indonesian = () =>
    w(() => import(`./chunk~f523ee529d.js`), [], import.meta.url)),
  (K.italian = () =>
    w(() => import(`./chunk~a9dcad5016.js`), [], import.meta.url)),
  (K.japanese = () =>
    w(() => import(`./chunk~8f28cd54ad.js`), [], import.meta.url)),
  (K.koreana = () =>
    w(() => import(`./chunk~4db0d8d0b7.js`), [], import.meta.url)),
  (K.latam = () =>
    w(() => import(`./chunk~ba0a093efb.js`), [], import.meta.url)),
  (K.malay = () =>
    w(() => import(`./chunk~8ee08d7313.js`), [], import.meta.url)),
  (K.norwegian = () =>
    w(() => import(`./chunk~ed2c9b4b07.js`), [], import.meta.url)),
  (K.polish = () =>
    w(() => import(`./chunk~be96f85c04.js`), [], import.meta.url)),
  (K.portuguese = () =>
    w(() => import(`./chunk~9623731241.js`), [], import.meta.url)),
  (K.romanian = () =>
    w(() => import(`./chunk~aea2485f2f.js`), [], import.meta.url)),
  (K.russian = () =>
    w(() => import(`./chunk~229cf520cb.js`), [], import.meta.url)),
  (K.sc_schinese = () =>
    w(() => import(`./chunk~f3360eb1b0.js`), [], import.meta.url)),
  (K.schinese = () =>
    w(() => import(`./chunk~95fc239b12.js`), [], import.meta.url)),
  (K.spanish = () =>
    w(() => import(`./chunk~33841c653b.js`), [], import.meta.url)),
  (K.swedish = () =>
    w(() => import(`./chunk~89ccff5b84.js`), [], import.meta.url)),
  (K.tchinese = () =>
    w(() => import(`./chunk~6ff3439c0c.js`), [], import.meta.url)),
  (K.thai = () =>
    w(() => import(`./chunk~116fb5962a.js`), [], import.meta.url)),
  (K.turkish = () =>
    w(() => import(`./chunk~30207c52bc.js`), [], import.meta.url)),
  (K.ukrainian = () =>
    w(() => import(`./chunk~7ab9abd8ae.js`), [], import.meta.url)),
  (K.vietnamese = () =>
    w(() => import(`./chunk~58fcf52d61.js`), [], import.meta.url)));
async function n_(e) {
  if (K[e]) return await K[e]();
}
var r_ = Bi(n_),
  q = {};
((q.arabic = () =>
  w(() => import(`./chunk~d804f6dcda.js`), [], import.meta.url)),
  (q.brazilian = () =>
    w(() => import(`./chunk~4191d5af62.js`), [], import.meta.url)),
  (q.bulgarian = () =>
    w(() => import(`./chunk~2f04021a68.js`), [], import.meta.url)),
  (q.czech = () =>
    w(() => import(`./chunk~f5f12ca446.js`), [], import.meta.url)),
  (q.danish = () =>
    w(() => import(`./chunk~fb54908928.js`), [], import.meta.url)),
  (q.dutch = () =>
    w(() => import(`./chunk~9bb7ccbc76.js`), [], import.meta.url)),
  (q.english = () =>
    w(() => import(`./chunk~b9d62fbd7e.js`), [], import.meta.url)),
  (q.finnish = () =>
    w(() => import(`./chunk~3fbbf629ec.js`), [], import.meta.url)),
  (q.french = () =>
    w(() => import(`./chunk~b43160e2ca.js`), [], import.meta.url)),
  (q.german = () =>
    w(() => import(`./chunk~dbedd3f76b.js`), [], import.meta.url)),
  (q.greek = () =>
    w(() => import(`./chunk~7605dc34ec.js`), [], import.meta.url)),
  (q.hungarian = () =>
    w(() => import(`./chunk~c3780ed3cf.js`), [], import.meta.url)),
  (q.indonesian = () =>
    w(() => import(`./chunk~d3ef075754.js`), [], import.meta.url)),
  (q.italian = () =>
    w(() => import(`./chunk~171f769ac5.js`), [], import.meta.url)),
  (q.japanese = () =>
    w(() => import(`./chunk~75fb08c344.js`), [], import.meta.url)),
  (q.koreana = () =>
    w(() => import(`./chunk~e3bd2e0604.js`), [], import.meta.url)),
  (q.latam = () =>
    w(() => import(`./chunk~8a2a6de143.js`), [], import.meta.url)),
  (q.malay = () =>
    w(() => import(`./chunk~a2b83447c5.js`), [], import.meta.url)),
  (q.norwegian = () =>
    w(() => import(`./chunk~cb0302e1b8.js`), [], import.meta.url)),
  (q.polish = () =>
    w(() => import(`./chunk~26cf88962b.js`), [], import.meta.url)),
  (q.portuguese = () =>
    w(() => import(`./chunk~e3d5737899.js`), [], import.meta.url)),
  (q.romanian = () =>
    w(() => import(`./chunk~c5f1215a51.js`), [], import.meta.url)),
  (q.russian = () =>
    w(() => import(`./chunk~6851e38546.js`), [], import.meta.url)),
  (q.sc_schinese = () =>
    w(() => import(`./chunk~e4392f2d2a.js`), [], import.meta.url)),
  (q.schinese = () =>
    w(() => import(`./chunk~ac186eda3b.js`), [], import.meta.url)),
  (q.spanish = () =>
    w(() => import(`./chunk~882a4a42f7.js`), [], import.meta.url)),
  (q.swedish = () =>
    w(() => import(`./chunk~4e3aa8bd5d.js`), [], import.meta.url)),
  (q.tchinese = () =>
    w(() => import(`./chunk~985042a538.js`), [], import.meta.url)),
  (q.thai = () =>
    w(() => import(`./chunk~ee990a53ec.js`), [], import.meta.url)),
  (q.turkish = () =>
    w(() => import(`./chunk~1d68991529.js`), [], import.meta.url)),
  (q.ukrainian = () =>
    w(() => import(`./chunk~d26c6d9aed.js`), [], import.meta.url)),
  (q.vietnamese = () =>
    w(() => import(`./chunk~7f437f8f3d.js`), [], import.meta.url)));
async function i_(e) {
  if (q[e]) return await q[e]();
}
var a_ = Bi(i_),
  o_ = new Map([
    [2022, Zg],
    [2023, $g],
    [2024, t_],
    [2025, r_],
    [2026, a_],
  ]);
function s_(e) {
  return o_.get(e);
}
function c_() {
  let e = kl(L),
    t = kl(Zg),
    n = kl($g),
    r = kl(t_),
    i = kl(r_),
    a = kl(a_);
  return e && t && n && r && i && a;
}
var l_ = new URL(
    `../../../images/applications/store/defaultappimage.png?v=valveisgoodatcaching`,
    import.meta.url,
  ).href,
  u_ = t({
    AddToWishlist: () => I_,
    AnimateCap: () => fv,
    Appear: () => Q_,
    BackgroundImage: () => j_,
    BackgroundImageFull: () => k_,
    BadgeBarFiller: () => Ov,
    BadgeBoxIntro: () => Dv,
    BigNum: () => z_,
    ButtonCtn: () => bv,
    ButtonIcon: () => xv,
    CapRow: () => uv,
    CapsuleCtn: () => X_,
    ChartStuff: () => B_,
    ChartWidthHelper: () => W_,
    ContentWrapper: () => yv,
    DemoPlayDetails: () => tv,
    Disabled: () => Sv,
    ElementFadeIn: () => A_,
    EvenGradient: () => D_,
    FirstPlayCtn: () => $_,
    FullWidth: () => h_,
    GameChart: () => H_,
    GameChartCtn: () => V_,
    GameChartFirstPlayed: () => U_,
    GameContentCtn: () => G_,
    GameCtn: () => K_,
    GameDetailsPopup: () => _v,
    GameItemDetails: () => q_,
    GameLink: () => F_,
    GameLinks: () => P_,
    GamePlayDetails: () => J_,
    GameTitle: () => gv,
    GameWrapper: () => Cv,
    GamepadUI: () => wv,
    GraphTitle: () => sv,
    HoursPlayed: () => p_,
    InfoContainer: () => N_,
    InfoContentSpacing: () => M_,
    IntroLine: () => w_,
    LoadingCtn: () => b_,
    LongestStreak: () => dv,
    LongestStreakGamesWrapper: () => lv,
    MoreButtonContainer: () => Tv,
    NumSubtitle: () => C_,
    OddGradient: () => x_,
    PieCtn: () => ov,
    PlatformChartsCtn: () => rv,
    PlatformChartsRow: () => av,
    PlatformDetailsSetup: () => cv,
    PlatformSpacing: () => iv,
    PlaytestPlayDetails: () => nv,
    SelectedInfoCtn: () => O_,
    ShowMoreBtn: () => Ev,
    SpecialFlags: () => ev,
    StandardInfoCtn: () => S_,
    StatContainer: () => R_,
    StatsGroup: () => E_,
    SteamDeckGameCapRow: () => Y_,
    SteamMachineGameCapRow: () => Z_,
    StreakCtn: () => pv,
    TimePlayed: () => mv,
    Title: () => T_,
    TitleLongName: () => L_,
    TopGameBlockContainer: () => y_,
    TopGameTitle: () => v_,
    TopGameTitleCtn: () => __,
    TopGamesContainer: () => g_,
    TotalHoursContainer: () => f_,
    TotalHoursSubtitle: () => m_,
    UnavailableGame: () => hv,
    Visible: () => vv,
    default: () => kv,
    strGameDetailsTransitionTimeMS: () => d_,
  }),
  d_ = `300ms`,
  f_ = `wIYiBzezGYc-`,
  p_ = `VnoH-uQh03Y-`,
  m_ = `-NNdNMK5dTk-`,
  h_ = `nFWRruBwpxI-`,
  g_ = `JM6qKRW4grY-`,
  __ = `_4RT2F1qWDf0-`,
  v_ = `mNRC0alPlMM-`,
  y_ = `ZUs2MlmX1nw-`,
  b_ = `xsI-Ph4IYTU-`,
  x_ = `EunXAzl3zkY-`,
  S_ = `orlaFahxAKc-`,
  C_ = `ao7jCFf5gSI-`,
  w_ = `GfwKvHYeK18-`,
  T_ = `Y3O3VXtp-D8-`,
  E_ = `XGhwjejL9wI-`,
  D_ = `_9nzY-F9xpiE-`,
  O_ = `_3-uTrEiiMzE-`,
  k_ = `Qh0Qui4WgT0-`,
  A_ = `itZDEq-F1CU-`,
  j_ = `QSp4obZnVo0-`,
  M_ = `_3o5wxwNyWus-`,
  N_ = `idhrMs53sfk-`,
  P_ = `ulgSRWu9qlw-`,
  F_ = `_3zY6l-RwMbM-`,
  I_ = `mlF-EqS-dRc-`,
  L_ = `FKqdvD3uF8E-`,
  R_ = `XEHQVJnV1Do-`,
  z_ = `Jsbe84OZILs-`,
  B_ = `QJCEe-O2tKI-`,
  V_ = `v6AigbmQ0CY-`,
  H_ = `xPrgBVyuYEE-`,
  U_ = `_1X4tYa2ADHY-`,
  W_ = `AJaOL928lBE-`,
  G_ = `YDlYx-AV0BQ-`,
  K_ = `WWkwetmW1kk-`,
  q_ = `w-Y5hex-hO4-`,
  J_ = `v6qwr186rUA-`,
  Y_ = `AdwjekHqa-w-`,
  X_ = `I9igJfhUSos-`,
  Z_ = `iiRocSmBlQM-`,
  Q_ = `_4mSZbBPxm6s-`,
  $_ = `SjRQa1Q12OA-`,
  ev = `onO-DMSltE0-`,
  tv = `qEnvz1uXbQU-`,
  nv = `pvLpzVIEyJQ-`,
  rv = `FrX7CkXY94E-`,
  iv = `MAfKrCX7pZU-`,
  av = `_8yz-q4EfKbc-`,
  ov = `finR-g0jShM-`,
  sv = `zt5AycfIbtY-`,
  cv = `_2fuIOljIHpg-`,
  lv = `hvOxlXCSt2s-`,
  uv = `X6gvHabLLJk-`,
  dv = `mcYlyLIeBhs-`,
  fv = `c42w8bI3Dx0-`,
  pv = `yVvCXO9ZLwg-`,
  mv = `x6rpHBjxzTg-`,
  hv = `_--0ITpMloRU-`,
  gv = `h9g2oo0APag-`,
  _v = `_9tm73MPUptI-`,
  vv = `eAjysxH-TgY-`,
  yv = `eFHWwCj3bVQ-`,
  bv = `p6eqlCr2YT0-`,
  xv = `mzZt1E4LKBc-`,
  Sv = `sNJz4ri3Yvk-`,
  Cv = `_2y76lTJ5USE-`,
  wv = `maE92CVTDsk-`,
  Tv = `z4JPVbkRELk-`,
  Ev = `dUBouRPf5BM-`,
  Dv = `i798-6QCweY-`,
  Ov = `_6FvqHneqGds-`,
  kv = {
    strGameDetailsTransitionTimeMS: d_,
    TotalHoursContainer: f_,
    HoursPlayed: p_,
    TotalHoursSubtitle: m_,
    FullWidth: h_,
    TopGamesContainer: g_,
    TopGameTitleCtn: __,
    TopGameTitle: v_,
    TopGameBlockContainer: y_,
    LoadingCtn: b_,
    OddGradient: x_,
    StandardInfoCtn: S_,
    NumSubtitle: C_,
    IntroLine: w_,
    Title: T_,
    StatsGroup: E_,
    EvenGradient: D_,
    SelectedInfoCtn: O_,
    BackgroundImageFull: k_,
    ElementFadeIn: A_,
    BackgroundImage: j_,
    InfoContentSpacing: M_,
    InfoContainer: N_,
    GameLinks: P_,
    GameLink: F_,
    AddToWishlist: I_,
    TitleLongName: L_,
    StatContainer: R_,
    BigNum: z_,
    ChartStuff: B_,
    GameChartCtn: V_,
    GameChart: H_,
    GameChartFirstPlayed: U_,
    ChartWidthHelper: W_,
    GameContentCtn: G_,
    GameCtn: K_,
    GameItemDetails: q_,
    GamePlayDetails: J_,
    SteamDeckGameCapRow: Y_,
    CapsuleCtn: X_,
    SteamMachineGameCapRow: Z_,
    Appear: Q_,
    FirstPlayCtn: $_,
    SpecialFlags: ev,
    DemoPlayDetails: tv,
    PlaytestPlayDetails: nv,
    PlatformChartsCtn: rv,
    PlatformSpacing: iv,
    PlatformChartsRow: av,
    PieCtn: ov,
    GraphTitle: sv,
    PlatformDetailsSetup: cv,
    LongestStreakGamesWrapper: lv,
    CapRow: uv,
    LongestStreak: dv,
    AnimateCap: fv,
    StreakCtn: pv,
    TimePlayed: mv,
    UnavailableGame: hv,
    GameTitle: gv,
    GameDetailsPopup: _v,
    Visible: vv,
    ContentWrapper: yv,
    ButtonCtn: bv,
    ButtonIcon: xv,
    Disabled: Sv,
    GameWrapper: Cv,
    GamepadUI: wv,
    MoreButtonContainer: Tv,
    ShowMoreBtn: Ev,
    BadgeBoxIntro: Dv,
    BadgeBarFiller: Ov,
  },
  Av = R.createContext({
    bIsUser: !1,
    persona_name: ``,
    avatar_url: ``,
    themeStyle: {},
  });
function jv() {
  return (0, R.useContext)(Av).bIsUser;
}
function J() {
  return (0, R.useContext)(Av).themeStyle;
}
function Mv(e) {
  let t = j.logged_in,
    n = e?.content_descriptorids ?? [],
    r = jv(),
    i = p(),
    { data: a } = cl(),
    o = a ?? Us(i),
    s =
      !!e &&
      (n.some((e) => o.setExcludedContentDescriptors.has(e)) ||
        (!!e.appid && o.mapIgnoredApps.has(e.appid)));
  return t ? !r && s : n.length > 0;
}
function Nv() {
  return (0, R.useContext)(Av).persona_name;
}
function Y() {
  let { persona_name: e, bIsUser: t } = (0, R.useContext)(Av);
  return R.useCallback((n, ...r) => bu(L, n, t, e, ...r) ?? n, [t, e]);
}
function Pv() {
  let { persona_name: e, bIsUser: t } = (0, R.useContext)(Av);
  return R.useCallback(
    (n, r, ...i) => {
      let a = s_(n);
      return a && bu(a, r, t, e, ...i);
    },
    [t, e],
  );
}
function Fv(e) {
  return e < 100
    ? L.Localize(`#YIR_Percent_Low`, `1`)
    : L.Localize(`#YIR_Percent`, Math.round(e / 100).toFixed(0));
}
function Iv() {
  return !0;
}
function Lv() {
  let e = Iv(),
    t = Hs();
  return R.useCallback(
    (n) =>
      eo(n, { weekday: `short`, year: e ? void 0 : `numeric`, timeZone: t }),
    [e, t],
  );
}
var Rv = { index: void 0, appids: [] },
  zv = R.createContext(Rv),
  Bv = R.createContext(() => {});
function Vv(e) {
  let [t, n] = R.useState(Rv);
  return (0, H.jsx)(Bv.Provider, {
    value: n,
    children: (0, H.jsx)(zv.Provider, { value: t, children: e.children }),
  });
}
function Hv(e) {
  return typeof e.index == `number` && e.appids.length > e.index
    ? e.appids[e.index]
    : null;
}
function Uv() {
  let e = R.useContext(zv);
  return { unAppID: Hv(e), length: e.appids.length, index: e.index };
}
function Wv() {
  let e = R.useContext(Bv);
  return R.useCallback((t, n) => e({ index: t, appids: n }), [e]);
}
function Gv(e, t) {
  let n = Wv();
  return R.useCallback(() => n(e, t), [n, e, t]);
}
function Kv(e) {
  let t = R.useContext(Bv);
  return R.useCallback(() => {
    t((t) => (e >= 0 && e < t.appids.length ? { ...t, index: e } : t));
  }, [t, e]);
}
function qv() {
  let e = R.useContext(Bv);
  return R.useCallback(
    (t) => {
      e((e) => (Hv(e) == t ? Rv : e));
    },
    [e],
  );
}
var Jv = t({
    AchievementSetsCtn: () => ab,
    Achievements: () => zy,
    AllFirstPlayedCtn: () => lb,
    AllPlayedContentCtn: () => cb,
    AllPlayedCtn: () => sb,
    Answer: () => Sb,
    Appear: () => cy,
    ArrowDownCtn: () => eb,
    ArrowUpCtn: () => $y,
    AvatarName: () => ry,
    BackgroundImage: () => by,
    BackgroundImageCover: () => Ry,
    BadgeBarFiller: () => Eb,
    BadgeBoxIntro: () => Tb,
    Big: () => Hy,
    BigNum: () => Cy,
    BottomCtn: () => Cb,
    CompareArrow: () => Zy,
    CompareCtn: () => Xy,
    CompareText: () => Qy,
    ConclusionCtn: () => _b,
    ContentCtn: () => ky,
    ControllerPortion: () => My,
    DevToggle: () => ub,
    DeviceBlock: () => Ty,
    DeviceSummary: () => tb,
    ElementFadeIn: () => wb,
    ErrorMsg: () => hb,
    FAQSection: () => yb,
    Game0: () => gy,
    Game1: () => _y,
    Game2: () => vy,
    GenericBackground: () => pb,
    GraphRelatedCtn: () => rb,
    GridItem: () => hy,
    HardwareBlock: () => wy,
    HardwareStats: () => nb,
    HardwareSummary: () => Oy,
    HeaderCtn: () => ty,
    HeaderShareCtn: () => gb,
    InlineUserName: () => oy,
    KeyboardPortion: () => Ay,
    Large: () => Py,
    LogInCtn: () => fb,
    LoginButtonCtn: () => mb,
    LongestStreakStat: () => Gy,
    MissingUserCtn: () => db,
    OverviewBlock: () => yy,
    Question: () => xb,
    QuestionCtn: () => bb,
    Questions: () => vb,
    RewindHeader: () => ny,
    SectionSubTitle: () => ly,
    SectionTitle: () => sy,
    SixNumbers: () => Jy,
    Small: () => Ny,
    SmallLightText: () => Yy,
    SmallText: () => Ky,
    Stat: () => jy,
    StatBox: () => Uy,
    StreakBlock: () => xy,
    SubSummaryCtn: () => Wy,
    Subtitle: () => Fy,
    SubtleBorder: () => Dy,
    SummaryArea: () => uy,
    SummaryBlockExtrasCtn: () => Ly,
    SummaryBlockGameName: () => Iy,
    SummaryBlockHugeNumCtn: () => Sy,
    SummaryBlockTitle: () => By,
    SummaryCtn: () => Ey,
    SummaryCtnShadow: () => fy,
    SummaryGridCtn: () => dy,
    SummaryGridSparse: () => my,
    SummaryGridStandard: () => py,
    Tab: () => ey,
    TabBar: () => $v,
    TabCtn: () => Qv,
    ThreeNumbers: () => qy,
    TimeRelatedCtn: () => ib,
    TopAreaSizer: () => Xv,
    TopHonorsContent: () => Zv,
    TopHonorsSection: () => ob,
    UserAvatar: () => iy,
    UserName: () => ay,
    YearInReviewContainer: () => Yv,
    YearInReviewContent: () => X,
    YearSubtitle: () => Vy,
    default: () => Db,
  }),
  Yv = `KoPRGmgJJqo-`,
  X = `hJYEynQkmdU-`,
  Xv = `wbSwZ4ddIBM-`,
  Zv = `_06vjX6-LZ3o-`,
  Qv = `rb53CfOiFDE-`,
  $v = `vK7--H0SAkw-`,
  ey = `gMb-gEMJz-o-`,
  ty = `ubb8Zl0avoo-`,
  ny = `f5HUQVPUdec-`,
  ry = `skidEiMf2PY-`,
  iy = `_6BJlyLcB6b0-`,
  ay = `EzNrIbLqFyI-`,
  oy = `D317B3qRUg4-`,
  sy = `jKX9urC1MxY-`,
  cy = `_4nPP92NisYg-`,
  ly = `bXtzee8AefM-`,
  uy = `zn9KZEp--BA-`,
  dy = `xJQGByL-21g-`,
  fy = `Ir5Sa8Wyk54-`,
  py = `Du1AFzeoCqQ-`,
  my = `DtJ29CA3-5w-`,
  hy = `gIuYhaWQ4fc-`,
  gy = `fKe87BWrvfQ-`,
  _y = `_-5OsCs7YPk8-`,
  vy = `Zg95Ba7p3Qw-`,
  yy = `_8Y3H4R2pQus-`,
  by = `GAtCzNnRjO8-`,
  xy = `dEuc93cpmYk-`,
  Sy = `nZ9-nfKNk0k-`,
  Cy = `ERwgqbs67Y0-`,
  wy = `e6T89MsSCU4-`,
  Ty = `PSZWXs0q2BA-`,
  Ey = `ojW6P77M2CU-`,
  Dy = `gq51gWeAGwg-`,
  Oy = `y29Eo6crp1Y-`,
  ky = `lVezcGtu14c-`,
  Ay = `XrqoWcWOWto-`,
  jy = `nuUlfFr-4go-`,
  My = `BJLPLEcobNA-`,
  Ny = `pM0nmAh-JmE-`,
  Py = `czEXrqIBjoY-`,
  Fy = `V22nqpPVUDE-`,
  Iy = `r7SaWklbiLk-`,
  Ly = `WQbJEJwrh6A-`,
  Ry = `yhKq8JqyhHU-`,
  zy = `NFRRVbS6gNQ-`,
  By = `quOp3zDhs0Q-`,
  Vy = `WtmqBEWwXUU-`,
  Hy = `OiCGsb3ZVjo-`,
  Uy = `-DExq33nuLc-`,
  Wy = `iO7bySBmLDQ-`,
  Gy = `rakWUwgngNs-`,
  Ky = `Ro3m9drEqnI-`,
  qy = `L57SkFUBplo-`,
  Jy = `YLnkFjFOQOs-`,
  Yy = `_0XQzOjcNRaw-`,
  Xy = `kCKbop9CpRg-`,
  Zy = `_9tAN2yCIirs-`,
  Qy = `kK5H6hWa6D4-`,
  $y = `BEY87Y5nD4o-`,
  eb = `HaiVKIU8Khw-`,
  tb = `qg0kxFOh1tk-`,
  nb = `qK-bv0Ju3ZE-`,
  rb = `Tyh9FPCHRrc-`,
  ib = `xan-F7AKHTg-`,
  ab = `EsP2uoTBMDw-`,
  ob = `msW7t3zPawc-`,
  sb = `zWuJ9eO1deE-`,
  cb = `HguwBviDKIo-`,
  lb = `_2m4YMjqffsc-`,
  ub = `GDQOIFoBCP4-`,
  db = `GM1A55ZEulI-`,
  fb = `jvwbuCbEfxI-`,
  pb = `tGzVeFXNEfc-`,
  mb = `CTJEahoyd2c-`,
  hb = `gHS2We-nxiI-`,
  gb = `-vTPvlHUL7g-`,
  _b = `ofmH8EfaBy4-`,
  vb = `fGLzTigSNnY-`,
  yb = `_6ALXCVcszOs-`,
  bb = `X-87SlZ9MKU-`,
  xb = `_38wDSMap-gY-`,
  Sb = `bXJ94GBFl3U-`,
  Cb = `DALsnbbp3sE-`,
  wb = `VgC9GOlWj28-`,
  Tb = `XJWfnQSYNt8-`,
  Eb = `FlPXt8CIBlI-`,
  Db = {
    YearInReviewContainer: Yv,
    YearInReviewContent: X,
    TopAreaSizer: Xv,
    TopHonorsContent: Zv,
    TabCtn: Qv,
    TabBar: $v,
    Tab: ey,
    HeaderCtn: ty,
    RewindHeader: ny,
    AvatarName: ry,
    UserAvatar: iy,
    UserName: ay,
    InlineUserName: oy,
    SectionTitle: sy,
    Appear: cy,
    SectionSubTitle: ly,
    SummaryArea: uy,
    SummaryGridCtn: dy,
    SummaryCtnShadow: fy,
    SummaryGridStandard: py,
    SummaryGridSparse: my,
    GridItem: hy,
    Game0: gy,
    Game1: _y,
    Game2: vy,
    OverviewBlock: yy,
    BackgroundImage: by,
    StreakBlock: xy,
    SummaryBlockHugeNumCtn: Sy,
    BigNum: Cy,
    HardwareBlock: wy,
    DeviceBlock: Ty,
    SummaryCtn: Ey,
    SubtleBorder: Dy,
    HardwareSummary: Oy,
    ContentCtn: ky,
    KeyboardPortion: Ay,
    Stat: jy,
    ControllerPortion: My,
    Small: Ny,
    Large: Py,
    Subtitle: Fy,
    SummaryBlockGameName: Iy,
    SummaryBlockExtrasCtn: Ly,
    BackgroundImageCover: Ry,
    Achievements: zy,
    SummaryBlockTitle: By,
    YearSubtitle: Vy,
    Big: Hy,
    StatBox: Uy,
    SubSummaryCtn: Wy,
    LongestStreakStat: Gy,
    SmallText: Ky,
    ThreeNumbers: qy,
    SixNumbers: Jy,
    SmallLightText: Yy,
    CompareCtn: Xy,
    CompareArrow: Zy,
    CompareText: Qy,
    ArrowUpCtn: $y,
    ArrowDownCtn: eb,
    DeviceSummary: tb,
    HardwareStats: nb,
    GraphRelatedCtn: rb,
    TimeRelatedCtn: ib,
    AchievementSetsCtn: ab,
    TopHonorsSection: ob,
    AllPlayedCtn: sb,
    AllPlayedContentCtn: cb,
    AllFirstPlayedCtn: lb,
    DevToggle: ub,
    MissingUserCtn: db,
    LogInCtn: fb,
    GenericBackground: pb,
    LoginButtonCtn: mb,
    ErrorMsg: hb,
    HeaderShareCtn: gb,
    ConclusionCtn: _b,
    Questions: vb,
    FAQSection: yb,
    QuestionCtn: bb,
    Question: xb,
    Answer: Sb,
    BottomCtn: Cb,
    ElementFadeIn: wb,
    BadgeBoxIntro: Tb,
    BadgeBarFiller: Eb,
  },
  Ob = `C5cdndOEHt4-`,
  kb = `-q0-kXkWN9U-`,
  Ab = `TB8Ftf6yNUE-`,
  jb = `EOEvelxRXZw-`,
  Mb = `vCsbBq7knm8-`,
  Nb = `_4hgWT24Sdeo-`,
  Pb = `_7yIZmyI8qQk-`,
  Fb = `omJUDnVgRY4-`,
  Ib = `bAEra0XJfE4-`,
  Lb = `wqTsvDkdQRg-`,
  Rb = `HJLVd81kwnI-`,
  zb = `TwAc8u5RE4g-`,
  Bb = `_2dQ-fNFsnAo-`,
  Vb = `nDPpMWikWgc-`,
  Hb = `_6qFV0psARg8-`,
  Ub = `Di5p4F2SHus-`,
  Wb = `p34Ga9p9kxA-`,
  Gb = `_6dXzDQP9ksI-`,
  Kb = `_8-zKy--vwkI-`,
  qb = `iKMpkIE2CyM-`,
  Jb = `S9H5nON1Nw0-`,
  Yb = `-c1ti2-skhU-`,
  Xb = `uvBrTjofppg-`,
  Z = {
    Section: Ob,
    Windows: kb,
    Linux: Ab,
    Controller: jb,
    Mac: Mb,
    Deck: Nb,
    CapRow: Pb,
    PlatformContentsCtn: Fb,
    SteamMachine: Ib,
    VR: Lb,
    SectionTitle: Rb,
    BackgroundImage: zb,
    Playtest: Bb,
    BG_Playtest: Vb,
    Demo: Hb,
    BG_Demo: Ub,
    GameImage: Wb,
    SectionSubTitle: Gb,
    ElementFadeIn: Kb,
    StatsRow: qb,
    StatBlock: Jb,
    BigNum: Yb,
    StatDescription: Xb,
    DemoSash: `WwCfmup4R-o-`,
    BadgeBoxIntro: `XGtVJBBHDi4-`,
    BadgeBarFiller: `_-0RNm-50A-I-`,
    Appear: `_52VPPk07IBk-`,
  },
  Q = e(a(), 1);
function $(e) {
  let { className: t, children: n, strClassOnFirstVisible: r } = e,
    [i, a] = (0, R.useState)(!1);
  return (0, H.jsx)(Wl, {
    trigger: `once`,
    onVisibilityChange: a,
    className: (0, Q.default)(t, i ? r || `NowVisible` : void 0),
    children: n,
  });
}
function Zb(e) {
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
    } = (0, R.useMemo)(() => og(l, t), [l, t]),
    { rgResults: p, nTotalResultCount: m } = (0, R.useMemo)(
      () => ng(n, t, 5, f),
      [n, t, f, 5],
    ),
    h = (0, R.useMemo)(() => p.map((e) => e.parent_appid || e.appid), [p]),
    [g, _] = (0, R.useState)(
      p.length > 0 ? p[0].parent_appid || p[0].appid : 0,
    ),
    { isLoading: v, data: y } = Jg(h, t == `vr`),
    b = Qb(p, t, v, y),
    ee =
      t === `overall` || t === `controller` || t == `demo` || t == `playtest`;
  return (0, H.jsxs)(`div`, {
    className: (0, Q.default)(r, t, Fb),
    children: [
      (0, H.jsx)(`div`, { className: Rb, children: a }),
      !!i && (0, H.jsx)(`img`, { alt: ``, src: i, className: `TwAc8u5RE4g-` }),
      t === `vr` && g > 0 && (0, H.jsx)($b, { appid: g }),
      (0, H.jsxs)(`div`, {
        className: (0, Q.default)(X, qb),
        children: [
          (0, H.jsxs)(`div`, {
            className: Jb,
            children: [
              (0, H.jsx)(`div`, { className: Yb, children: P(u) }),
              (0, H.jsx)(`div`, {
                className: Xb,
                children: L.LocalizePlural(`#YIR_NewLine_Games`, u),
              }),
            ],
          }),
          (0, H.jsxs)(`div`, {
            className: Jb,
            children: [
              (0, H.jsx)(`div`, { className: Yb, children: P(d) }),
              (0, H.jsx)(`div`, {
                className: Xb,
                children: L.LocalizePlural(`#YIR_NewLine_Session`, d),
              }),
            ],
          }),
          !ee && (0, H.jsx)(rx, { percentVal: f, subToken: `#YIR_NewLine` }),
        ],
      }),
      !!o && (0, H.jsx)(`div`, { className: `_6dXzDQP9ksI-`, children: o }),
      !o &&
        !!c &&
        m > 5 &&
        b > 0 &&
        (0, H.jsx)(`div`, {
          className: `_6dXzDQP9ksI-`,
          children: L.Localize(c, b),
        }),
      !!s && (0, H.jsx)(`div`, { className: void 0, children: s }),
      (0, H.jsx)($, {
        className: Y_,
        children: (0, H.jsx)(ex, {
          rgGamePercentages: p,
          category: t,
          fnOnHoverApp: _,
        }),
      }),
    ],
  });
}
function Qb(e, t, n, r) {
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
function $b(e) {
  let { appid: t } = e,
    { data: n } = vn({ appid: t }),
    r = vi();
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
  return (0, H.jsx)(`img`, {
    alt: ``,
    src: Vi(a),
    className: (0, Q.default)({ [Wb]: !0, [void 0]: o }),
  });
}
function ex(e) {
  let { rgGamePercentages: t, category: n, fnOnHoverApp: r } = e,
    i = t.map((e) => e.appid),
    a;
  switch (n) {
    case `demo`:
      a = 1;
      break;
    case `playtest`:
      a = 12;
  }
  return (0, H.jsx)(C, {
    "flow-children": `grid`,
    className: (0, Q.default)(X, Pb, uv),
    children: t.map((e, t) =>
      (0, H.jsx)(
        tx,
        {
          appid: e.appid,
          strInfo:
            e.nPercentagex100 === void 0 ? void 0 : Fv(e.nPercentagex100),
          nParentAppID: e.parent_appid,
          eChildType: a,
          index: t,
          loading: `eager`,
          rgAppIDs: i,
          fnOnMouseEvent: () => r && r(e.appid),
        },
        n + `_` + e.appid,
      ),
    ),
  });
}
function tx(e) {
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
    { item: l, bLoading: u } = qg(c == null ? t : s),
    d = Gv(i, r);
  if (u) return null;
  if (!l || !l.info.visible)
    return s && (c == 1 || c == 12)
      ? (0, H.jsx)(tx, { ...e, nParentAppID: s, eChildType: 0 })
      : null;
  let f = Ar(l.assets, `library_capsule`);
  return (0, H.jsxs)(`a`, {
    className: X_,
    onClick: d,
    onMouseEnter: o,
    children: [
      f
        ? (0, H.jsxs)(H.Fragment, {
            children: [
              (0, H.jsxs)(`div`, {
                className: ev,
                children: [
                  s &&
                    c == 1 &&
                    (0, H.jsx)(`div`, {
                      className: `qEnvz1uXbQU-`,
                      children: L.Localize(`#YIR_Played_Demo`),
                    }),
                  s &&
                    c == 12 &&
                    (0, H.jsx)(`div`, {
                      className: `pvLpzVIEyJQ-`,
                      children: L.Localize(`#YIR_Played_PlayTest`),
                    }),
                ],
              }),
              (0, H.jsx)(`img`, { loading: a, src: f, alt: l.info.name }),
            ],
          })
        : (0, H.jsx)(nx, { item: l.info }),
      !!n && (0, H.jsx)(`div`, { className: `x6rpHBjxzTg-`, children: n }),
    ],
  });
}
function nx(e) {
  let { item: t } = e;
  return (0, H.jsxs)(`div`, {
    className: hv,
    children: [
      (0, H.jsx)(`img`, { src: l_, alt: t.name || `` + t.appid }),
      (0, H.jsx)(`div`, { className: gv, children: t.name }),
    ],
  });
}
function rx(e) {
  let { percentVal: t, subToken: n } = e,
    r = Fv(t),
    i = `${n}_Percent`;
  return (0, H.jsxs)(`div`, {
    className: Jb,
    children: [
      (0, H.jsx)(`div`, { className: Yb, children: r }),
      (0, H.jsx)(`div`, { className: Xb, children: L.Localize(i) }),
    ],
  });
}
var ix = `_1zHgawHGZQ8-`,
  ax = `maZLLs320ng-`,
  ox = `FBNO-i1eCDU-`,
  sx = `lvInkGaT6tc-`,
  cx = `CdHUHmprZLc-`,
  lx = `_0Di7EGWRhhg-`,
  ux = `xhff4YTQuUs-`,
  dx = `KxbX2VmSNpY-`;
function fx(e) {
  let { userYearInReview: t, nYear: n } = e,
    r = J(),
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
    { isLoading: a } = Jg(i),
    o = Y(),
    s = [
      {
        name: L.Localize(`#YIR_FirstTime_Tab_MonthlyGrid`),
        key: `firsttimebymonth`,
        contents: (0, H.jsx)(F, {
          children: (0, H.jsx)(`div`, {
            className: ix,
            children: (0, H.jsx)(gx, { userYearInReview: t, nYear: n }),
          }),
        }),
      },
      {
        name: L.Localize(`#YIR_FirstTime_Tab_Grid`),
        key: `firsttimegrid`,
        contents: (0, H.jsx)(F, {
          children: (0, H.jsx)(hx, { userYearInReview: t, nYear: n }),
        }),
      },
    ];
  return i.length == 0
    ? null
    : (0, H.jsxs)($, {
        className: lb,
        children: [
          (0, H.jsx)(`div`, {
            className: (0, Q.default)(lx, r.AllGamesBGImage),
          }),
          (0, H.jsxs)(`div`, {
            className: X,
            children: [
              (0, H.jsx)(`div`, {
                className: sy,
                children: o(`#YIR_FirstTime_Title`, i.length),
              }),
              a
                ? (0, H.jsx)(an, {
                    size: `medium`,
                    position: `center`,
                    string: kr.Localize(`#Loading`),
                  })
                : (0, H.jsx)(`div`, {
                    className: Qv,
                    children: (0, H.jsx)(px, {
                      className: $v,
                      classNameTab: (0, Q.default)(ey, r.Tab),
                      tabs: s,
                    }),
                  }),
            ],
          }),
        ],
      });
}
function px(e) {
  let { className: t, classNameTab: n, tabs: r } = e,
    [i, a] = (0, R.useState)(r[0]?.key);
  if (!r.length) return null;
  let o = r.find(({ key: e }) => e === i) ?? r[0];
  return (0, H.jsxs)(H.Fragment, {
    children: [
      (0, H.jsx)(C, {
        className: (0, Q.default)(ux, t),
        navEntryPreferPosition: xi.FIRST,
        children: r.map((e) =>
          (0, H.jsx)(
            mx,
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
      (0, H.jsx)(C, { children: o.contents }),
    ],
  });
}
function mx(e) {
  let { className: t, active: n, onActivate: r, children: i } = e;
  return (0, H.jsx)(C, {
    className: (0, Q.default)(dx, n && `_2Nz6-T0g-zc-`, n && `ActiveTab`, t),
    onActivate: r,
    children: i,
  });
}
function hx(e) {
  let { nYear: t, userYearInReview: n } = e,
    r = n.GetPlayTimeStats().game_summary,
    i = Y(),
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
  return (0, H.jsxs)(H.Fragment, {
    children: [
      (0, H.jsx)(vx, {
        nYear: t,
        rgGamesInOrderOfPlaytime: c,
        strTooltip: i(`#YIR_FirstTime_Percentages`),
      }),
      s &&
        (0, H.jsx)(`div`, {
          className: `z4JPVbkRELk-`,
          children: (0, H.jsx)(`button`, {
            type: `button`,
            className: `dUBouRPf5BM-`,
            onClick: () => o(!0),
            children: L.Localize(`#YIR_ShowMore`),
          }),
        }),
    ],
  });
}
function gx(e) {
  let { nYear: t, userYearInReview: n } = e,
    r = n.GetRawStats().playtime_stats.months;
  return (0, H.jsx)(H.Fragment, {
    children: r
      .filter((e) => e.stats.total_sessions > 0)
      .map((e) =>
        (0, H.jsx)(
          _x,
          { month: e, userYearInReview: n, nYear: t },
          `outermonth` + e.rtime_month,
        ),
      ),
  });
}
function _x(e) {
  let { nYear: t, userYearInReview: n, month: r } = e,
    i = Iv(),
    a = Y(),
    [o, s] = R.useState(!1),
    { bShouldShowMore: c, rgGameStats: l } = (0, R.useMemo)(() => {
      let e = r.game_summary
          .filter((e) => {
            let t = n.GetGameSummaryForApp(e.appid);
            return (
              Bs(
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
  return (0, H.jsxs)(
    `div`,
    {
      className: ax,
      children: [
        (0, H.jsx)(`div`, {
          className: sx,
          children: i
            ? L.Localize(
                `#YIR_MonthlyGrid_MonthSingular_${u.getUTCMonth() + 1}`,
              )
            : Ic(u),
        }),
        (0, H.jsx)(vx, {
          rgGamesInOrderOfPlaytime: l,
          nYear: t,
          strTooltip: a(`#YIR_FirstTime_MonthlyPercentages`),
        }),
        c &&
          (0, H.jsx)(`div`, {
            className: `z4JPVbkRELk-`,
            children: (0, H.jsx)(`button`, {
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
function vx(e) {
  let { nYear: t, rgGamesInOrderOfPlaytime: n, strTooltip: r } = e,
    i = Wv(),
    { data: a } = Jg(
      (0, R.useMemo)(() => n.map((e) => e.nParentAppID || e.appid), [n]),
    ),
    o = n.filter((e) => a?.has(e.nParentAppID || e.appid)),
    s = o.map((e) => e.appid),
    c = o.map((e, n) =>
      (0, H.jsx)(
        yx,
        {
          appid: e.nParentAppID || e.appid,
          bNewThisYear: e.bNewThisYear,
          fnOnClick: () => i(n, s),
          nYear: t,
          strPercentage:
            e.nPercentagex100 === void 0 ? void 0 : Fv(e.nPercentagex100),
          strTooltip: r,
          bIsDemo: e.bIsDemo,
          bIsPlayTest: e.bIsPlaytest,
        },
        e.appid,
      ),
    );
  return (0, H.jsx)(C, {
    "flow-children": `grid`,
    className: (0, Q.default)($_, ox),
    children: c,
  });
}
function yx(e) {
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
    { item: l } = qg(n),
    u = mo(l && $t(l.info)) || ``,
    d = J();
  if (!l || !l.info.visible) return null;
  let f = Ar(l.assets, `library_capsule`);
  return (0, H.jsx)(`div`, {
    className: (0, Q.default)({ [K_]: !0, [cx]: !0, [void 0]: r }),
    onClick: (e) => {
      i && (e.preventDefault(), i());
    },
    children: (0, H.jsx)(Zt, {
      appid: n,
      children: (0, H.jsxs)(`a`, {
        href: i ? void 0 : u,
        className: X_,
        children: [
          (!!r || !!s || !!c) &&
            (0, H.jsxs)(`div`, {
              className: `onO-DMSltE0-`,
              children: [
                !!r &&
                  (0, H.jsx)(`div`, {
                    className: (0, Q.default)(
                      `v6qwr186rUA-`,
                      d.GamePlayDetails,
                    ),
                    children: L.Localize(`#YIR_FirstTime_Played`, t),
                  }),
                !!s &&
                  (0, H.jsx)(`div`, {
                    className: (0, Q.default)(
                      `qEnvz1uXbQU-`,
                      d.DemoPlayDetails,
                    ),
                    children: L.Localize(`#YIR_Played_Demo`),
                  }),
                !!c &&
                  (0, H.jsx)(`div`, {
                    className: (0, Q.default)(
                      `pvLpzVIEyJQ-`,
                      d.PlaytestPlayDetails,
                    ),
                    children: L.Localize(`#YIR_Played_PlayTest`),
                  }),
              ],
            }),
          f
            ? (0, H.jsx)(`img`, { alt: ``, loading: `lazy`, src: f })
            : (0, H.jsx)(nx, { item: l.info }),
          !!a &&
            (0, H.jsx)(Ba, {
              toolTipContent: o,
              className: `x6rpHBjxzTg-`,
              children: a,
            }),
        ],
      }),
    }),
  });
}
var bx = `-mIgF6AA5LY-`,
  xx = `_6-qe6OwxbGw-`,
  Sx = `Vi83-LkMtoI-`,
  Cx = `YXohyZxdvfQ-`,
  wx = `-XC-c1uz0Ko-`,
  Tx = `zZFozEpTZI0-`,
  Ex = `xUqkAY4Oj3o-`,
  Dx = `rwGMj4tdqJs-`,
  Ox = `j0W76427BJs-`,
  kx = `-F6YVRDK5LU-`,
  Ax = `Y--QEtA1ZRM-`,
  jx = `vhVXp-NJd5Y-`,
  Mx = `yqFgGpjFdcE-`,
  Nx = `-ZlfMJZNVtw-`,
  Px = `F6KTgf9lssw-`,
  Fx = 9e3,
  Ix = 1,
  Lx = 50;
function Rx(e) {
  let t = e
    .GetPlayTimeStats()
    .games.map((t) => e.GetGameSummaryForApp(t.appid))
    .filter((e) => e && (e.parent_appid || (!e.demo && !e.playtest)));
  if (t.length == 0) return { eType: `basic` };
  let n = t[0].total_playtime_percentagex100 ?? 0;
  return e.GetPlayTimeStats().game_summary.length < Ix || n >= Fx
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
              .slice(0, Lx)
              .map((e) => e.parent_appid || e.appid),
          ),
        ),
      };
}
var zx = `ugL-G4FTy2w-`,
  Bx = `c8-WfKGtCq8-`,
  Vx = `OsIwsZtSRZQ-`,
  Hx = `_1RZIc4-Ydv8-`,
  Ux = `_4Q73gvvwSoU-`,
  Wx = `_6LO5BaihEDc-`,
  Gx = `bV66XEiP5a8-`;
function Kx(e) {
  let {
    children: t,
    className: n,
    squareClassName: r,
    gridClassName: i,
    bEvenTiles: a,
    bFadeInTiles: o,
    bDrift: s,
  } = e;
  return (0, H.jsx)(`div`, {
    className: or(zx, n),
    children: (0, H.jsx)(`div`, {
      className: or(Bx, !o && `dXaS0YLAPWg-`),
      children: (0, H.jsx)(`div`, {
        className: or(Vx, s && `dKtBrMD331I-`, r),
        children: (0, H.jsx)(`div`, {
          className: or({ [Hx]: !0, [Wx]: !a, [Gx]: o }, i),
          children: t,
        }),
      }),
    }),
  });
}
function qx(e) {
  return (0, H.jsx)(`img`, {
    className: or(Ux, e.className),
    src: e.strImageURL,
    alt: ``,
  });
}
function Jx(e) {
  let { userYearInReview: t, children: n } = e,
    r = (0, R.useMemo)(() => Rx(t), [t]);
  return r.eType == `basic`
    ? (0, H.jsx)(Qx, { children: n })
    : r.eType == `single`
      ? (0, H.jsx)(Zx, { appid: r.appid, children: n })
      : (0, H.jsx)(Yx, { rgAppIDs: r.rgAppIDs, children: n });
}
function Yx(e) {
  let { rgAppIDs: t, children: n } = e,
    r = J(),
    { data: i } = Jg(t),
    { rgStoreItems: a, rgImageURLs: o } = (0, R.useMemo)(() => {
      if (!i) return { rgStoreItems: null, rgImageURLs: null };
      let e = t.map((e) => i.get(e)).filter((e) => !!e && !!e.assets);
      return { rgStoreItems: e, rgImageURLs: Xx(e) };
    }, [t, i]);
  return a
    ? (0, H.jsxs)(H.Fragment, {
        children: [
          (0, H.jsx)(`div`, { className: (0, Q.default)(bx, r.ImagesCtn) }),
          (0, H.jsx)(Kx, {
            className: xx,
            squareClassName: Sx,
            gridClassName: (0, Q.default)({
              [Cx]: !0,
              [Ex]: a.length <= 10,
              [Tx]: a.length <= 20,
              [wx]: a.length <= 40,
            }),
            bFadeInTiles: !0,
            bDrift: !0,
            children: o.map((e, t) =>
              (0, H.jsx)(qx, { strImageURL: e, className: Dx }, t),
            ),
          }),
          (0, H.jsxs)(`div`, {
            className: Ox,
            children: [
              (0, H.jsx)(`div`, {
                className: (0, Q.default)(kx, Ax, r.ImagesCtn),
              }),
              (0, H.jsx)(`div`, {
                className: (0, Q.default)(kx, jx, r.ImagesCtn),
              }),
              (0, H.jsx)(`div`, {
                className: (0, Q.default)(kx, Mx, r.ImagesCtn),
              }),
            ],
          }),
          n,
        ],
      })
    : (0, H.jsx)(Qx, { children: n });
}
function Xx(e) {
  let t = (e) => (
      Bs(e.assets, `Cannot get image without assets`),
      Ar(e.assets, `library_hero`, `main_capsule`)
    ),
    n = (e) => (
      Bs(e.assets, `Cannot get image without assets`),
      Ar(e.assets, `raw_page_background`, `main_capsule`)
    ),
    r = e.map(t);
  return (
    e.length <= 50 && r.push(...e.map(n)),
    e.length <= 20 && r.push(...e.map(t)),
    r
  );
}
function Zx(e) {
  let { appid: t, children: n } = e,
    { item: r } = qg(t),
    i = J();
  return r
    ? (0, H.jsxs)(H.Fragment, {
        children: [
          (0, H.jsx)(`div`, {
            className: (0, Q.default)(bx, i.ImagesCtn),
            children: (0, H.jsx)(`div`, {
              className: (0, Q.default)(Nx, i.SingleGame),
              children: (0, H.jsx)(`div`, {
                className: (0, Q.default)(Px, i.ImageTint),
                children: (0, H.jsx)(`img`, {
                  alt: ``,
                  src: Ar(r.assets, `library_hero`),
                }),
              }),
            }),
          }),
          n,
        ],
      })
    : (0, H.jsx)(Qx, { children: n });
}
function Qx(e) {
  return (0, H.jsx)(`div`, { className: void 0, children: e.children });
}
var $x = `uCIgYz-9ebQ-`,
  eS = `Eyayn3r-nME-`,
  tS = `_9NwW08WwHSA-`,
  nS = `did7czdIs5M-`,
  rS = `IHBF00PNkmE-`,
  iS = `_9bDNT-blDuQ-`,
  aS = `NvE8Opox2MU-`,
  oS = `TbskqAESNmw-`,
  sS = `SbJpOKZlAoU-`,
  cS = `HEvG9-oZXSE-`,
  lS = `r0zjhcG6tMs-`,
  uS = `F4mAC98Q-xc-`,
  dS = 7,
  fS = 10,
  pS = 128,
  mS = 40;
function hS(e) {
  let { userYearInReview: t, icons: n, children: r } = e,
    i = t.GetAchievementSets(),
    a = i?.total_sets ? i.total_dlc_sets / i.total_sets : 0;
  return (0, H.jsxs)(`div`, {
    className: (0, Q.default)(sS, Wh),
    children: [
      (0, H.jsx)(`div`, {
        className: cS,
        children: (0, H.jsx)(Kh, {
          className: lS,
          icons: n,
          dlcRatio: a,
          rows: dS,
          columns: fS,
          iconSize: pS,
          starCount: mS,
        }),
      }),
      (0, H.jsx)(`div`, { className: uS, children: r }),
    ],
  });
}
var gS = 10;
function _S(e) {
  let { userYearInReview: t } = e,
    n = t.GetAchievementSets(),
    r = n?.total_sets ?? 0,
    [i, a] = R.useState(!1),
    o = Y(),
    s = R.useMemo(
      () =>
        (n?.games ?? [])
          .flatMap((e) =>
            (e.completed_sets ?? []).map((t) => ({ appid: e.appid, ...t })),
          )
          .sort((e, t) => t.rtime_completed - e.rtime_completed),
      [n],
    ),
    c = R.useMemo(() => (i ? s : s.slice(0, gS)), [s, i]),
    l = R.useMemo(() => Array.from(new Set(c.map((e) => e.appid))), [c]),
    u = nu(l),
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
    f = R.useMemo(() => d.slice(0, gS), [d]),
    p = R.useMemo(
      () =>
        yS(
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
    : (0, H.jsx)(hS, {
        userYearInReview: t,
        icons: p,
        children: (0, H.jsxs)(`div`, {
          className: (0, Q.default)(X, $x),
          children: [
            (0, H.jsx)(`div`, {
              className: sy,
              children: o(
                r > 1
                  ? `#YIR_CompletedSets_Title`
                  : `#YIR_CompletedSets_Title_Singular`,
                P(r),
              ),
            }),
            (0, H.jsx)(C, {
              "flow-children": `grid`,
              className: eS,
              children: d.map((e) =>
                (0, H.jsx)(
                  vS,
                  { set: e, drawerAppIDs: l },
                  `${e.appid}_${e.groupid}`,
                ),
              ),
            }),
            !i &&
              s.length > gS &&
              (0, H.jsx)(`div`, {
                className: `z4JPVbkRELk-`,
                children: (0, H.jsx)(`button`, {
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
function vS(e) {
  let { set: t, drawerAppIDs: n } = e,
    r = Lv(),
    i = Gv(n.indexOf(t.appid), n),
    { item: a, bLoading: o } = qg(t.appid),
    s = a?.info.name || void 0,
    { item: c, bLoading: l } = qg(t.group?.dlcappid || void 0),
    u = o || l,
    d = R.useMemo(
      () =>
        [c?.assets, a?.assets]
          .flatMap((e) => [Ar(e, `header`), Ar(e, `small_capsule`)])
          .filter((e) => !!e),
      [c, a],
    ),
    f = d.join(`|`),
    [p, m] = R.useState(),
    h = d.length > 0 && p !== f,
    g = c?.info.name ?? s,
    _ = t.groupid === 0 && (o || s) ? s : t.group?.name;
  return (0, H.jsxs)(C, {
    className: tS,
    onActivate: i,
    children: [
      (0, H.jsxs)(`div`, {
        className: nS,
        children: [
          h &&
            (0, H.jsx)(Qt, {
              loading: `lazy`,
              rgSources: d,
              strAltText: g ?? ``,
              onError: () => m(f),
            }),
          !h &&
            g &&
            (0, H.jsx)(`div`, { className: `Ing2FUTokDQ-`, children: g }),
          !h && !g && !u && (0, H.jsx)(`img`, { src: rn, alt: `` }),
        ],
      }),
      (0, H.jsx)(Dh, {
        containerClassName: rS,
        complete: 1,
        isDlc: !!t.group?.dlcappid,
        showCount: !1,
        size: `var(--award-height)`,
        shine: !0,
        sparkles: !0,
      }),
      (0, H.jsxs)(`div`, {
        className: iS,
        children: [
          (0, H.jsx)(`div`, { className: aS, children: _ }),
          (0, H.jsx)(`div`, {
            className: oS,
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
function yS(e) {
  let t = [],
    n = Math.max(0, ...e.map((e) => e.length));
  for (let r = 0; r < n; r++) for (let n of e) r < n.length && t.push(n[r]);
  return t;
}
var bS = t({
    Active: () => kC,
    Appear: () => vC,
    BadgeBarFiller: () => LS,
    BadgeBox: () => SS,
    BadgeBoxIntro: () => CS,
    BadgeContents: () => wS,
    BadgeDesc: () => VS,
    BadgeGetBtn: () => HS,
    BadgeImgCtn: () => BS,
    BadgeName: () => zS,
    BadgeRarity_common: () => TS,
    BadgeRarity_epic: () => kS,
    BadgeRarity_legendary: () => AS,
    BadgeRarity_rare: () => OS,
    BadgeRarity_uncommon: () => DS,
    DataBox: () => NC,
    DataBoxArrow: () => IC,
    DataBoxesContainer: () => jC,
    Disabled: () => nC,
    ElementFadeIn: () => RC,
    FillerBar: () => FS,
    FillerDots: () => tC,
    FlavorLabel: () => MC,
    GameNewnessComparisonContainer: () => TC,
    GameNewnessDataCnt: () => EC,
    GameNewnessTitle: () => LC,
    Glitter: () => lC,
    GlitterBox: () => sC,
    GlitterSecond: () => cC,
    GraphBox: () => KS,
    HalfwidthColumn: () => WS,
    NumbersLabel: () => $S,
    NumbersRow: () => QS,
    NumbersRowsCnt: () => ZS,
    NumbersValue: () => eC,
    PercentageDescriptionLabel: () => FC,
    PercentageLabel: () => PC,
    PlayBehaviorContainer: () => aC,
    PlayBehaviorSectionSubTitle: () => fC,
    PlayNewnessContainer: () => wC,
    PlayerBehaviorProgressCnt: () => pC,
    ProgressBar: () => SC,
    ProgressBarFilled: () => oC,
    ProgressBarWrapper: () => mC,
    ProgressIcon: () => yC,
    ProgressIconSVG: () => bC,
    ProgressLabel: () => CC,
    ProgressLabelsCnt: () => hC,
    ProgressRightSide: () => xC,
    ProgressSteamAvgLabel: () => gC,
    RadarChartLegend: () => XS,
    RadarText: () => qS,
    RadarTextContainer: () => JS,
    RarityBar: () => NS,
    RarityBarSegment: () => PS,
    RarityDesc: () => RS,
    RarityInfoCtn: () => MS,
    RarityText: () => ES,
    RightCol: () => jS,
    RightSideContainer: () => AC,
    SectionDesc: () => iC,
    SectionLabel: () => rC,
    SegmentCap: () => IS,
    SpiderAndNumbersCnt: () => US,
    SpiderResponsiveContainer: () => YS,
    SpidergraphContainer: () => GS,
    TopHonorsCtn: () => xS,
    WheelArc: () => OC,
    WheelChart: () => DC,
    default: () => zC,
    glitterMove: () => uC,
    glitterMove2: () => dC,
    progressBar: () => _C,
  }),
  xS = `_8MMZZOMlBHA-`,
  SS = `kjlSrD84bUs-`,
  CS = `CnBmGiFtNT0-`,
  wS = `_2H6regBFr4A-`,
  TS = `xMSIrz8QNm4-`,
  ES = `IveJy5QZXYo-`,
  DS = `_571YhehUkx4-`,
  OS = `-nnBxrwGwuc-`,
  kS = `J6oM-PiOKAA-`,
  AS = `KSTPULVW5bQ-`,
  jS = `gUjbsGPoR4E-`,
  MS = `x3GiOuwvZgI-`,
  NS = `_2z5eG5DUYNA-`,
  PS = `OcZxMthyO1Q-`,
  FS = `dogr49iCxO0-`,
  IS = `xIw4nr0zmDU-`,
  LS = `hrrpNs-t5os-`,
  RS = `d2u0-poYQ6Q-`,
  zS = `RP9sAnKzwq4-`,
  BS = `YCkJBRdHX74-`,
  VS = `wsZ4D5OBXxA-`,
  HS = `VbvjmHdYZUs-`,
  US = `PMUu6aR8bT0-`,
  WS = `NTDxIz9hpZQ-`,
  GS = `-LL-rRwXHvQ-`,
  KS = `udPMl22PhSc-`,
  qS = `URBSKU-uKts-`,
  JS = `p7VrPSl4acM-`,
  YS = `xPpu-EhMrzM-`,
  XS = `e5EFq580oLg-`,
  ZS = `lkrsOd-pN7M-`,
  QS = `gdGCZIz-fdM-`,
  $S = `_2AcQ3eLZpqQ-`,
  eC = `aBL1S716KHI-`,
  tC = `_9kf74DPWJHs-`,
  nC = `MvmFmRp0gao-`,
  rC = `qFjJzWZ5t6U-`,
  iC = `lBH0gHt22Fc-`,
  aC = `EcABZ-m3zvk-`,
  oC = `ntvLkao7PkE-`,
  sC = `NJBuZKTDzAE-`,
  cC = `n62MYB6VP4U-`,
  lC = `FVHCXXtwkMc-`,
  uC = `FZJGl5gD9TA-`,
  dC = `_9WKfAIJ7GYg-`,
  fC = `_0jnwL-HxS8o-`,
  pC = `r-PiY57GlY8-`,
  mC = `E8dRIfC8z8U-`,
  hC = `qffLKsSHu0M-`,
  gC = `aKnZAgIhrq0-`,
  _C = `MAhYpOkM9Zs-`,
  vC = `_4xkdBuilUW8-`,
  yC = `_1paAUH9-U80-`,
  bC = `QwRTqCa5RJI-`,
  xC = `_54a2wTltSQo-`,
  SC = `ACraqmlP6JQ-`,
  CC = `Em-W-2-scx4-`,
  wC = `_93HCZZaF-GQ-`,
  TC = `Lj6zc-CzUcI-`,
  EC = `PPF1V2vagl4-`,
  DC = `Os1d9o6QJ48-`,
  OC = `ncAmk-wH-LE-`,
  kC = `DXcvT92GGo8-`,
  AC = `AaHMu4lT7dk-`,
  jC = `xBfnjHBm-1E-`,
  MC = `mJeXM2yr-2Q-`,
  NC = `RRGyT0y5ixE-`,
  PC = `GKnUCAKm6-M-`,
  FC = `_3mHbUC3OZ1w-`,
  IC = `eeacvOJIz2s-`,
  LC = `TUUDCjzjuow-`,
  RC = `f5WBpNOlO1E-`,
  zC = {
    TopHonorsCtn: xS,
    BadgeBox: SS,
    BadgeBoxIntro: CS,
    BadgeContents: wS,
    BadgeRarity_common: TS,
    RarityText: ES,
    BadgeRarity_uncommon: DS,
    BadgeRarity_rare: OS,
    BadgeRarity_epic: kS,
    BadgeRarity_legendary: AS,
    RightCol: jS,
    RarityInfoCtn: MS,
    RarityBar: NS,
    RarityBarSegment: PS,
    FillerBar: FS,
    SegmentCap: IS,
    BadgeBarFiller: LS,
    RarityDesc: RS,
    BadgeName: zS,
    BadgeImgCtn: BS,
    BadgeDesc: VS,
    BadgeGetBtn: HS,
    SpiderAndNumbersCnt: US,
    HalfwidthColumn: WS,
    SpidergraphContainer: GS,
    GraphBox: KS,
    RadarText: qS,
    RadarTextContainer: JS,
    SpiderResponsiveContainer: YS,
    RadarChartLegend: XS,
    NumbersRowsCnt: ZS,
    NumbersRow: QS,
    NumbersLabel: $S,
    NumbersValue: eC,
    FillerDots: tC,
    Disabled: nC,
    SectionLabel: rC,
    SectionDesc: iC,
    PlayBehaviorContainer: aC,
    ProgressBarFilled: oC,
    GlitterBox: sC,
    GlitterSecond: cC,
    Glitter: lC,
    glitterMove: uC,
    glitterMove2: dC,
    PlayBehaviorSectionSubTitle: fC,
    PlayerBehaviorProgressCnt: pC,
    ProgressBarWrapper: mC,
    ProgressLabelsCnt: hC,
    ProgressSteamAvgLabel: gC,
    progressBar: _C,
    Appear: vC,
    ProgressIcon: yC,
    ProgressIconSVG: bC,
    ProgressRightSide: xC,
    ProgressBar: SC,
    ProgressLabel: CC,
    PlayNewnessContainer: wC,
    GameNewnessComparisonContainer: TC,
    GameNewnessDataCnt: EC,
    WheelChart: DC,
    WheelArc: OC,
    Active: kC,
    RightSideContainer: AC,
    DataBoxesContainer: jC,
    FlavorLabel: MC,
    DataBox: NC,
    PercentageLabel: PC,
    PercentageDescriptionLabel: FC,
    DataBoxArrow: IC,
    GameNewnessTitle: LC,
    ElementFadeIn: RC,
  },
  BC = ({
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
        ? (0, H.jsxs)(H.Fragment, { children: [`\xA0`, $i(u), `\xA0`] })
        : (0, H.jsx)(H.Fragment, { children: $i(u) })
    );
  };
function VC() {
  typeof Ft == `function`
    ? Ft({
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
VC();
var HC = () => {
    let e = J();
    return (0, H.jsxs)(`svg`, {
      className: (0, Q.default)(bC, void 0, e.IconStreak),
      x: `0px`,
      y: `0px`,
      width: `100px`,
      height: `100px`,
      viewBox: `0 0 220 256`,
      fill: `none`,
      xmlns: `http://www.w3.org/2000/svg`,
      children: [
        (0, H.jsx)(`path`, {
          d: `M62.8236 111.578C62.8236 118.539 57.1801 124.183 50.2186 124.183C43.257 124.183 37.6135 118.539 37.6135 111.578C37.6135 104.616 43.257 98.9728 50.2186 98.9728C57.1801 98.9728 62.8236 104.616 62.8236 111.578Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          d: `M104.84 111.578C104.84 118.539 99.197 124.183 92.2354 124.183C85.2738 124.183 79.6304 118.539 79.6304 111.578C79.6304 104.616 85.2738 98.9728 92.2354 98.9728C99.197 98.9728 104.84 104.616 104.84 111.578Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          d: `M146.857 111.578C146.857 118.539 141.214 124.183 134.252 124.183C127.29 124.183 121.647 118.539 121.647 111.578C121.647 104.616 127.29 98.9728 134.252 98.9728C141.214 98.9728 146.857 104.616 146.857 111.578Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          d: `M188.874 111.578C188.874 118.539 183.23 124.183 176.269 124.183C169.307 124.183 163.664 118.539 163.664 111.578C163.664 104.616 169.307 98.9728 176.269 98.9728C183.23 98.9728 188.874 104.616 188.874 111.578Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          d: `M62.8236 153.595C62.8236 160.556 57.1801 166.2 50.2186 166.2C43.257 166.2 37.6135 160.556 37.6135 153.595C37.6135 146.633 43.257 140.99 50.2186 140.99C57.1801 140.99 62.8236 146.633 62.8236 153.595Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          d: `M104.84 153.595C104.84 160.556 99.197 166.2 92.2354 166.2C85.2738 166.2 79.6304 160.556 79.6304 153.595C79.6304 146.633 85.2738 140.99 92.2354 140.99C99.197 140.99 104.84 146.633 104.84 153.595Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          d: `M146.857 153.595C146.857 160.556 141.214 166.2 134.252 166.2C127.29 166.2 121.647 160.556 121.647 153.595C121.647 146.633 127.29 140.99 134.252 140.99C141.214 140.99 146.857 146.633 146.857 153.595Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          d: `M188.874 153.595C188.874 160.556 183.23 166.2 176.269 166.2C169.307 166.2 163.664 160.556 163.664 153.595C163.664 146.633 169.307 140.99 176.269 140.99C183.23 140.99 188.874 146.633 188.874 153.595Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          d: `M62.8236 195.611C62.8236 202.573 57.1801 208.216 50.2186 208.216C43.257 208.216 37.6135 202.573 37.6135 195.611C37.6135 188.65 43.257 183.006 50.2186 183.006C57.1801 183.006 62.8236 188.65 62.8236 195.611Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          d: `M104.84 195.611C104.84 202.573 99.197 208.216 92.2354 208.216C85.2738 208.216 79.6304 202.573 79.6304 195.611C79.6304 188.65 85.2738 183.006 92.2354 183.006C99.197 183.006 104.84 188.65 104.84 195.611Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          d: `M146.857 195.611C146.857 202.573 141.214 208.216 134.252 208.216C127.29 208.216 121.647 202.573 121.647 195.611C121.647 188.65 127.29 183.006 134.252 183.006C141.214 183.006 146.857 188.65 146.857 195.611Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M216.696 196.876C218.637 198.84 218.617 202.006 216.653 203.947L197.527 222.839C194.78 225.552 190.355 225.529 187.636 222.787L177.266 212.324C175.322 210.363 175.336 207.197 177.297 205.253C179.258 203.309 182.424 203.323 184.368 205.284L192.63 213.62L209.625 196.832C211.59 194.892 214.755 194.911 216.696 196.876Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M169.538 8H156.974V44.6175L169.538 44.6175V8ZM156.974 0C152.556 0 148.974 3.58172 148.974 7.99999V12.8068H78.3153V8C78.3153 3.58172 74.7335 0 70.3153 0H57.7515C53.3332 0 49.7515 3.58172 49.7515 7.99999V12.8068H12C5.37258 12.8068 0 18.1794 0 24.8068V108.777C0 110.986 1.79086 112.777 4 112.777C6.20914 112.777 8 110.986 8 108.777V77.7627H162.73C164.939 77.7627 166.73 75.9718 166.73 73.7627C166.73 71.5536 164.939 69.7627 162.73 69.7627H8V24.8068C8 22.5976 9.79086 20.8068 12 20.8068H49.7515V44.6175C49.7515 49.0358 53.3332 52.6175 57.7515 52.6175H70.3153C74.7335 52.6175 78.3153 49.0358 78.3153 44.6175V20.8068H148.974V44.6175C148.974 49.0358 152.556 52.6175 156.974 52.6175H169.538C173.956 52.6175 177.538 49.0358 177.538 44.6175V20.8068H214.487C216.696 20.8068 218.487 22.5976 218.487 24.8068V69.7627H181.404C179.195 69.7627 177.404 71.5536 177.404 73.7627C177.404 75.9718 179.195 77.7627 181.404 77.7627H218.487V174.637C212.078 170.481 204.434 168.067 196.227 168.067C173.602 168.067 155.26 186.408 155.26 209.034C155.26 216.458 157.235 223.421 160.689 229.426H12C9.79086 229.426 8 227.636 8 225.426V127.918C8 125.709 6.20914 123.918 4 123.918C1.79086 123.918 0 125.709 0 127.918V225.426C0 232.054 5.37256 237.426 12 237.426H166.695C174.149 245.177 184.625 250 196.227 250C218.852 250 237.193 231.659 237.193 209.034C237.193 198.394 233.137 188.702 226.487 181.419V24.8068C226.487 18.1794 221.115 12.8068 214.487 12.8068H177.538V8C177.538 3.58172 173.956 0 169.538 0H156.974ZM229.193 209.034C229.193 227.24 214.434 242 196.227 242C178.02 242 163.26 227.24 163.26 209.034C163.26 190.827 178.02 176.067 196.227 176.067C214.434 176.067 229.193 190.827 229.193 209.034ZM57.7515 8H70.3153V44.6175L57.7515 44.6175V8Z`,
          fill: `#E5E5E5`,
        }),
      ],
    });
  },
  UC = () => {
    let e = J();
    return (0, H.jsxs)(`svg`, {
      className: (0, Q.default)(bC, void 0, e.IconGamesPlayed),
      x: `0px`,
      y: `0px`,
      width: `100px`,
      height: `100px`,
      viewBox: `0 0 215 215`,
      fill: `none`,
      xmlns: `http://www.w3.org/2000/svg`,
      children: [
        (0, H.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M37.6146 37.7144C-0.630497 75.9444 -0.631195 137.928 37.6151 176.159C66.7056 205.238 109.551 212.205 145.234 197.037C147.268 196.173 149.617 197.12 150.481 199.153C151.345 201.186 150.397 203.534 148.364 204.399C109.781 220.8 63.4338 213.28 31.9583 181.817C-9.41226 140.463 -9.41295 73.4128 31.9588 32.0574C33.5213 30.4955 36.0541 30.4957 37.6159 32.0578C39.1777 33.6199 39.1771 36.1525 37.6146 37.7144Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M57.6852 17.4447C56.6914 15.4719 57.4852 13.0669 59.4583 12.0728C99.1749 -7.93684 148.868 -1.37195 182.042 31.7888C223.412 73.143 223.413 140.193 182.041 181.548C180.479 183.11 177.946 183.11 176.384 181.548C174.822 179.986 174.823 177.453 176.385 175.891C214.63 137.661 214.631 75.6779 176.385 37.4467C145.724 6.79791 99.7824 0.714176 63.0573 19.2167C61.0842 20.2108 58.679 19.4174 57.6852 17.4447Z`,
          fill: `#E5E5E5`,
        }),
        (0, H.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M106.838 188.612C152.036 188.612 188.676 151.986 188.676 106.806C188.676 61.6257 152.036 25 106.838 25C61.6402 25 25 61.6257 25 106.806C25 151.986 61.6402 188.612 106.838 188.612ZM142.994 113.577C148.329 110.499 148.329 102.799 142.994 99.7197L93.9972 71.4425C88.6639 68.3645 81.9984 72.2136 81.9984 78.3714L81.9984 134.926C81.9984 141.084 88.6639 144.933 93.9972 141.855L142.994 113.577Z`,
          fill: `#E5E5E5`,
        }),
      ],
    });
  },
  WC = () => {
    let e = J();
    return (0, H.jsx)(`svg`, {
      className: (0, Q.default)(bC, void 0, e.IconAchievement),
      x: `0px`,
      y: `0px`,
      width: `100px`,
      height: `120px`,
      viewBox: `0 0 240 276`,
      fill: `none`,
      xmlns: `http://www.w3.org/2000/svg`,
      children: (0, H.jsx)(`path`, {
        fillRule: `evenodd`,
        clipRule: `evenodd`,
        d: `M107.636 23.0644L120.478 8.96963L133.319 23.0644C137.003 27.1077 142.704 28.6353 147.916 26.9756L166.085 21.19L170.159 39.8174C171.327 45.1608 175.501 49.3343 180.844 50.5029L199.472 54.5768L193.686 72.7455C192.026 77.9573 193.554 83.6585 197.597 87.3422L211.692 100.184L197.597 113.026C193.554 116.709 192.026 122.411 193.686 127.622L199.472 145.791L180.844 149.865C175.501 151.034 171.327 155.207 170.159 160.551L166.085 179.178L147.916 173.392C142.704 171.733 137.003 173.26 133.319 177.303L120.478 191.398L107.636 177.303C103.952 173.26 98.251 171.733 93.0392 173.392L74.8705 179.178L70.7966 160.551C69.628 155.207 65.4545 151.034 60.1111 149.865L41.4837 145.791L47.2693 127.622C48.929 122.411 47.4014 116.709 43.3581 113.026L29.2633 100.184L43.3581 87.3422C47.4014 83.6584 48.929 77.9573 47.2693 72.7455L41.4837 54.5768L60.1111 50.5029C65.4545 49.3343 69.628 45.1608 70.7966 39.8174L74.8705 21.19L93.0391 26.9756C98.251 28.6353 103.952 27.1077 107.636 23.0644ZM116.042 1.95909C118.422 -0.653032 122.533 -0.653031 124.913 1.9591L139.233 17.6766C140.812 19.4094 143.255 20.0641 145.489 19.3528L165.749 12.9011C169.116 11.8289 172.676 13.8842 173.431 17.3363L177.974 38.1081C178.475 40.3982 180.263 42.1868 182.553 42.6877L203.325 47.2305C206.777 47.9855 208.833 51.5454 207.76 54.9125L201.309 75.1729C200.598 77.4065 201.252 79.8499 202.985 81.4286L218.703 95.7488C221.315 98.1287 221.315 102.239 218.703 104.619L202.985 118.939C201.252 120.518 200.598 122.961 201.309 125.195L207.76 145.455C208.833 148.823 206.777 152.382 203.325 153.137L190.801 155.876L239.847 236.34C242.331 240.415 239.521 245.659 234.753 245.849L206.74 246.963C204.683 247.045 202.798 248.133 201.698 249.874L186.727 273.576C184.178 277.611 178.232 277.422 175.945 273.234L131.275 191.426L124.913 198.409C122.533 201.021 118.422 201.021 116.042 198.409L109.564 191.298L64.8244 273.234C62.5373 277.422 56.5913 277.611 54.0427 273.576L39.0711 249.874C37.9718 248.133 36.0867 247.045 34.0298 246.963L6.01687 245.849C1.24829 245.659 -1.56099 240.415 0.922882 236.34L49.9904 155.841L37.63 153.137C34.1779 152.382 32.1226 148.823 33.1948 145.455L39.6465 125.195C40.3578 122.961 39.7031 120.518 37.9703 118.939L22.2528 104.619C19.6407 102.239 19.6407 98.1286 22.2528 95.7487L37.9703 81.4286C39.7031 79.8499 40.3578 77.4065 39.6465 75.1729L33.1948 54.9125C32.1226 51.5454 34.1779 47.9855 37.63 47.2305L58.4018 42.6877C60.6919 42.1868 62.4805 40.3982 62.9814 38.1081L67.5242 17.3363C68.2792 13.8842 71.8391 11.8289 75.2062 12.9011L95.4666 19.3528C97.7002 20.0641 100.144 19.4094 101.722 17.6766L116.042 1.95909ZM58.2574 157.649L9.29666 237.973L34.3478 238.969C39.0346 239.156 43.3299 241.636 45.8348 245.601L59.2235 266.798L103.865 185.043L101.722 182.691C100.144 180.959 97.7002 180.304 95.4666 181.015L75.2062 187.467C71.8391 188.539 68.2792 186.484 67.5242 183.032L62.9814 162.26C62.4805 159.97 60.6919 158.181 58.4018 157.68L58.2574 157.649ZM136.974 185.17L181.546 266.798L194.935 245.601C197.44 241.636 201.735 239.156 206.422 238.969L231.473 237.973L182.534 157.684C180.253 158.191 178.473 159.976 177.974 162.26L173.431 183.032C172.676 186.484 169.116 188.539 165.749 187.467L145.489 181.015C143.255 180.304 140.812 180.959 139.233 182.691L136.974 185.17ZM146.738 53.2766C121.119 38.4858 88.3612 47.2633 73.5704 72.8818C62.3219 92.3648 64.7011 115.986 77.7705 132.691C79.1317 134.431 78.8247 136.945 77.0848 138.307C75.3449 139.668 72.8309 139.361 71.4697 137.621C56.4587 118.434 53.7068 91.2865 66.6422 68.8818C83.6422 39.437 121.293 29.3484 150.738 46.3484C152.651 47.453 153.307 49.8993 152.202 51.8125C151.097 53.7257 148.651 54.3812 146.738 53.2766ZM167.979 60.9959C166.588 59.2794 164.069 59.0153 162.353 60.406C160.636 61.7967 160.372 64.3156 161.763 66.032C175.326 82.7723 177.936 106.79 166.527 126.551C151.737 152.169 118.978 160.947 93.3599 146.156C91.4467 145.051 89.0003 145.707 87.8957 147.62C86.7912 149.533 87.4467 151.98 89.3599 153.084C118.805 170.084 156.456 159.996 173.456 130.551C186.575 107.827 183.558 80.2246 167.979 60.9959Z`,
        fill: `#E5E5E5`,
      }),
    });
  };
function GC(e) {
  let { userYearInReview: t } = e,
    n = J();
  return (0, H.jsx)($, {
    className: (0, Q.default)(ob, n.TopHonorsSection),
    children: (0, H.jsx)(`div`, {
      className: (0, Q.default)(X, Zv),
      children: (0, H.jsxs)(`div`, {
        className: xS,
        children: [
          (0, H.jsx)(KC, { userYearInReview: t }),
          (0, H.jsxs)(`div`, {
            className: US,
            children: [
              (0, H.jsx)(XC, { userYearInReview: t }),
              (0, H.jsx)(ew, { userYearInReview: t }),
            ],
          }),
        ],
      }),
    }),
  });
}
function KC(e) {
  let { userYearInReview: t } = e;
  t.GetYear();
  let n = Y(),
    r = J(),
    i = t.GetPlayTimeStats().summary_stats?.total_achievements || 0,
    a = t.GetFilteredGameSummary()?.length || 0,
    o = t.GetPlayTimeStats().playtime_streak?.longest_consecutive_days || 0,
    s = t.GetPlayTimeStats().by_numbers?.achievements_pct || 0,
    c = t.GetPlayTimeStats().by_numbers?.games_played_pct || 0,
    l = t.GetPlayTimeStats().by_numbers?.game_streak_pct || 0,
    u = o > 0 && l > 0 && !eg();
  (s >= 99 && (s = 100),
    c >= 99 && (c = 100),
    l >= 99 && (l = 100),
    i == t.GetPlayTimeStats().by_numbers?.achievements_avg && (s = 50),
    a == t.GetPlayTimeStats().by_numbers?.games_played_avg && (c = 50),
    o == t.GetPlayTimeStats().by_numbers?.game_streak_avg && (l = 50),
    i == 0 && (s = 0),
    a == 0 && (c = 0),
    o == 0 && (l = 0));
  let [d, f] = R.useState(!1),
    [p, m] = R.useState(!1),
    [h, g] = R.useState(!1),
    _ = R.useCallback(async (e) => {
      e && (f(!0), m(!0), g(!0));
    }, []),
    v = (0, H.jsx)(BC, {
      endValue: i,
      maxValue: (i * 100) / s,
      duration: 2e3,
      startAnimation: d,
      delay: 500,
    }),
    y = (0, H.jsx)(BC, {
      endValue: a,
      maxValue: (a * 100) / c,
      duration: 2e3,
      startAnimation: p,
      delay: 700,
    }),
    b = (0, H.jsx)(BC, {
      endValue: o,
      maxValue: (o * 100) / l,
      duration: 2e3,
      startAnimation: h,
      delay: 900,
    });
  return (0, H.jsxs)(`div`, {
    className: (0, Q.default)(aC, r.PlayBehaviorContainer),
    children: [
      (0, H.jsx)(`div`, {
        className: sy,
        children: n(`#YIR_Compare_Title_Label`),
      }),
      (0, H.jsx)(`div`, {
        className: (0, Q.default)(ly, fC),
        children: n(`#YIR_Compare_Subtitle_Label`),
      }),
      (0, H.jsxs)(Wl, {
        onVisibilityChange: _,
        children: [
          (0, H.jsx)(qC, {
            progressLabel: n(
              i == 1
                ? `#YIR_Compare_PlayerProgress_Achievements_Single`
                : `#YIR_Compare_PlayerProgress_Achievements_Label`,
              v,
            ),
            userPercent: s,
            steamAverage: t.GetPlayTimeStats().by_numbers?.achievements_avg,
            progressIcon: (0, H.jsx)(WC, {}),
          }),
          (0, H.jsx)(qC, {
            progressLabel: n(
              a == 1
                ? `#YIR_Compare_PlayerProgress_PlayedGames_Single`
                : `#YIR_Compare_PlayerProgress_PlayedGames_Label`,
              y,
            ),
            userPercent: c,
            steamAverage: t.GetPlayTimeStats().by_numbers?.games_played_avg,
            progressIcon: (0, H.jsx)(UC, {}),
          }),
          u &&
            (0, H.jsx)(qC, {
              progressLabel: n(
                o == 1
                  ? `#YIR_Compare_PlayerProgress_LongestStreak_Single`
                  : `#YIR_Compare_PlayerProgress_LongestStreak_Label`,
                b,
              ),
              userPercent: l,
              steamAverage: t.GetPlayTimeStats().by_numbers?.game_streak_avg,
              progressIcon: (0, H.jsx)(HC, {}),
            }),
        ],
      }),
      (0, H.jsx)(`div`, {
        className: wC,
        children: (0, H.jsx)(YC, { userYearInReview: t }),
      }),
    ],
  });
}
function qC(e) {
  let {
      progressLabel: t,
      steamAverage: n,
      progressIcon: r,
      userPercent: i,
    } = e,
    a = J();
  return (
    (i = Ca(i, 0, 100)),
    (0, H.jsxs)($, {
      className: pC,
      children: [
        (0, H.jsx)(`div`, { className: yC, children: r }),
        (0, H.jsxs)(`div`, {
          className: xC,
          children: [
            (0, H.jsx)(`div`, {
              className: (0, Q.default)(CC, a.ProgressLabel),
              children: t,
            }),
            (0, H.jsx)(`div`, {
              className: SC,
              children: (0, H.jsx)(`div`, {
                className: mC,
                children: (0, H.jsx)(`div`, {
                  className: (0, Q.default)(
                    oC,
                    a.ProgressBarFilled,
                    a.ProgressBarFilledGradient,
                  ),
                  style: {
                    clipPath:
                      `polygon(0% 0, ` + i + `% 0%, ` + i + `% 100%, 0% 100%)`,
                  },
                  children: (0, H.jsxs)(`div`, {
                    className: sC,
                    children: [
                      (0, H.jsx)(`div`, { className: lC }),
                      (0, H.jsx)(`div`, { className: (0, Q.default)(lC, cC) }),
                    ],
                  }),
                }),
              }),
            }),
            (0, H.jsx)(`div`, {
              className: hC,
              children:
                n &&
                (0, H.jsx)(`div`, {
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
var JC = {
  NewActive: `#YIR_Compare_NewGames_Flavor`,
  UsedActive: `#YIR_Compare_ComfortGames_Flavor`,
  OldActive: `#YIR_Compare_OldGames_Flavor`,
};
function YC(e) {
  let { userYearInReview: t } = e,
    n = t.GetYear(),
    r = J(),
    i = r.new_games_color,
    a = r.used_games_color,
    o = r.old_games_color,
    [s, c] = (0, R.useState)(`NewActive`),
    l = Y(),
    u = t.GetGlobalGameplayDistribition(),
    d = {
      NewActive: u?.new_releases || 0,
      UsedActive: u?.recent_releases || 0,
      OldActive: u?.classic_releases || 0,
    },
    f = u && u.new_releases ? u.recent_cutoff_year : 7,
    p = f + 1,
    [m, h, g] = R.useMemo(() => {
      let e = t.GetGameAgeCounts([1, p]),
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
    }, [t, p]),
    _ = { NewActive: m, UsedActive: h, OldActive: g },
    v = {
      NewActive: l(`#YIR_Compare_NewGames_Desc_User`, n),
      UsedActive: l(`#YIR_Compare_ComfortGames_Desc_User`, f),
      OldActive: l(`#YIR_Compare_OldGames_Desc_User`, p),
    },
    y = {
      NewActive: L.Localize(`#YIR_Compare_NewGames_Desc_AvgSteam`, n),
      UsedActive: L.Localize(`#YIR_Compare_ComfortGames_Desc_AvgSteam`, f),
      OldActive: L.Localize(`#YIR_Compare_OldGames_Desc_AvgSteam`, p),
    },
    b = (0, R.useMemo)(() => {
      let e = [];
      return (
        e.push({ name: `new`, value: m > 0 ? m : 1 }),
        e.push({ name: `used`, value: h > 0 ? h : 1 }),
        e.push({ name: `old`, value: g > 0 ? g : 1 }),
        e
      );
    }, [m, h, g]);
  return (0, H.jsxs)(`div`, {
    className: (0, Q.default)(TC, bS[s], r[s]),
    children: [
      (0, H.jsx)(`div`, {
        className: (0, Q.default)(LC, r.GameNewnessTitle),
        children: L.LocalizeReact(
          `#YIR_Compare_Flavor_Title`,
          (0, H.jsx)(`div`, {}),
        ),
      }),
      (0, H.jsxs)(`div`, {
        className: EC,
        children: [
          (0, H.jsx)(`div`, {
            className: DC,
            children: (0, H.jsx)(Zp, {
              responsive: !0,
              style: { width: `100%`, aspectRatio: 1 },
              children: (0, H.jsxs)(Kf, {
                data: b,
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
                children: [
                  (0, H.jsx)(
                    Ct,
                    {
                      onMouseEnter: () => c(`NewActive`),
                      className: (0, Q.default)(
                        OC,
                        s === `NewActive` && `DXcvT92GGo8-`,
                      ),
                      fill: i,
                      style:
                        s === `NewActive`
                          ? { opacity: `1` }
                          : { opacity: `0.75` },
                    },
                    `cell-1`,
                  ),
                  (0, H.jsx)(
                    Ct,
                    {
                      onMouseEnter: () => c(`UsedActive`),
                      className: (0, Q.default)(
                        OC,
                        s === `UsedActive` && `DXcvT92GGo8-`,
                      ),
                      fill: a,
                      style:
                        s === `UsedActive`
                          ? { opacity: `1` }
                          : { opacity: `0.75` },
                    },
                    `cell-2`,
                  ),
                  (0, H.jsx)(
                    Ct,
                    {
                      onMouseEnter: () => c(`OldActive`),
                      className: (0, Q.default)(
                        OC,
                        s === `OldActive` && `DXcvT92GGo8-`,
                      ),
                      fill: o,
                      style:
                        s === `OldActive`
                          ? { opacity: `1` }
                          : { opacity: `0.75` },
                    },
                    `cell-3`,
                  ),
                ],
              }),
            }),
          }),
          (0, H.jsx)(`div`, {
            className: AC,
            children: (0, H.jsxs)(`div`, {
              className: jC,
              children: [
                (0, H.jsxs)(`div`, {
                  className: (0, Q.default)(
                    void 0,
                    r.UserData,
                    NC,
                    r.DataBox,
                    r.Background,
                  ),
                  children: [
                    (0, H.jsx)(`div`, {
                      className: (0, Q.default)(
                        IC,
                        r.DataBoxArrow,
                        r.Background,
                      ),
                    }),
                    (0, H.jsxs)(`div`, {
                      className: (0, Q.default)(PC, r.PercentageLabel, r.Color),
                      children: [
                        L.Localize(`#YIR_Compare_Percentage`, _[s]),
                        (0, H.jsx)(`div`, {
                          className: MC,
                          children: L.Localize(JC[s]),
                        }),
                      ],
                    }),
                    (0, H.jsx)(`div`, {
                      className: (0, Q.default)(
                        FC,
                        r.PercentageDescriptionLabel,
                        r.Color,
                      ),
                      children: v[s],
                    }),
                  ],
                }),
                (0, H.jsxs)(`div`, {
                  className: (0, Q.default)(
                    void 0,
                    r.SteamData,
                    NC,
                    r.DataBox,
                    r.Border,
                  ),
                  children: [
                    (0, H.jsx)(`div`, {
                      className: (0, Q.default)(PC, r.PercentageLabel, r.Color),
                      children: L.Localize(`#YIR_Compare_Percentage`, d[s]),
                    }),
                    (0, H.jsx)(`div`, {
                      className: (0, Q.default)(
                        FC,
                        r.PercentageDescriptionLabel,
                        r.Color,
                      ),
                      children: y[s],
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
function XC(e) {
  let { userYearInReview: t } = e,
    n = t.GetUserAggregateTagData(),
    { data: r } = wi(N.LANGUAGE),
    i = Y(),
    a = J(),
    o = ZC(),
    s = n.map((e) => e.nPreSelectionWeight).sort((e, t) => t - e),
    c = n.map((e, t) => {
      let n = s.findIndex((t) => t - e.nPreSelectionWeight < 1e-5);
      return { subject: r && r[e.nTagId], A: (6 - n) * 10 + 2 * t + 0.5 };
    });
  if (c.length == 0) return null;
  let l = c.map((e, t) => (0, H.jsx)(`li`, { children: e.subject }, t));
  return (0, H.jsxs)(`div`, {
    className: (0, Q.default)(GS, WS),
    children: [
      (0, H.jsx)(`div`, {
        className: rC,
        children: L.Localize(`#YIR_Spider_Title`),
      }),
      (0, H.jsx)(`div`, {
        className: (0, Q.default)(iC, a.SectionDesc),
        children: i(`#YIR_Spider_Desc`, t.GetYear()),
      }),
      (0, H.jsx)(`div`, {
        className: KS,
        children: (0, H.jsxs)(em, {
          responsive: !0,
          className: YS,
          style: { width: `100%`, height: `100%` },
          cx: `50%`,
          cy: `50%`,
          outerRadius: `70%`,
          data: c,
          children: [
            (0, H.jsx)(Rd, {}),
            (0, H.jsx)(of, {
              tick: (0, H.jsx)(QC, { bNumberedLabels: o }),
              dataKey: `subject`,
            }),
            (0, H.jsx)(Vp, {
              name: `tempRadar`,
              dataKey: `A`,
              stroke: `#8884d8`,
              fill: `#8884d8`,
              fillOpacity: 1,
              animationDuration: 2e3,
              isAnimationActive: !0,
            }),
          ],
        }),
      }),
      o &&
        (0, H.jsxs)(`ol`, {
          className: `e5EFq580oLg-`,
          children: [` `, l, ` `],
        }),
    ],
  });
}
function ZC() {
  let [e, t] = (0, R.useState)(!1);
  return ((0, R.useEffect)(() => t(Ac() || window.innerWidth <= 300), []), e);
}
function QC(e) {
  let { payload: t, x: n, verticalAnchor: r, bNumberedLabels: i, ...a } = e;
  return i
    ? (0, H.jsx)(`text`, {
        x: n,
        ...a,
        children: (0, H.jsx)(`tspan`, {
          x: n,
          dy: `20px`,
          children: t.index + 1,
        }),
      })
    : (0, H.jsx)(`svg`, {
        x: n - 85,
        ...a,
        width: `170px`,
        height: `100%`,
        children: (0, H.jsx)(`foreignObject`, {
          className: JS,
          dy: `20px`,
          width: `170`,
          height: `150`,
          children: (0, H.jsx)(`div`, { className: qS, children: t.value }),
        }),
      });
}
function $C(e) {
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
function ew(e) {
  let { userYearInReview: t } = e,
    n = $C(t);
  if (n.length == 0) return null;
  let r = n.map(([e, t]) =>
    (0, H.jsx)(tw, { label: L.Localize(e), value: t }, e),
  );
  return (0, H.jsxs)(`div`, {
    className: (0, Q.default)(void 0, WS),
    children: [
      (0, H.jsx)(`div`, {
        className: rC,
        children: L.Localize(`#YIR_ByTheNum_Title`),
      }),
      (0, H.jsx)(`div`, { className: ZS, children: r }),
    ],
  });
}
function tw(e) {
  let { label: t, value: n } = e,
    r = n ? P(n) : `-`;
  return (0, H.jsxs)(`div`, {
    className: (0, Q.default)(QS, n == 0 && `MvmFmRp0gao-`),
    children: [
      (0, H.jsx)(`div`, { className: $S, children: t }),
      (0, H.jsx)(`div`, { className: tC }),
      (0, H.jsx)(`div`, { className: eC, children: r }),
    ],
  });
}
var nw = `Wdvtmz-DIUA-`,
  rw = `_30hJH5z6jtk-`,
  iw = `nFsP-fXNWUA-`,
  aw = `c1gySWWvs3I-`;
function ow(e) {
  let { userYearInReview: t } = e;
  if (j.is_support || j.accountid == t.GetAccountID()) {
    let e = t.GetSteamID(),
      n = t.GetYear();
    return (0, H.jsxs)(cn, {
      rootMargin: `0px 0px 100% 0px`,
      children: [
        (0, H.jsx)(sw, { steamid: e, year: n }),
        (0, H.jsx)(lw, { steamid: e, year: n }),
      ],
    });
  }
  return null;
}
function sw(e) {
  let { steamid: t, year: n } = e,
    { data: r } = Bg(t);
  if (!r || r.is_not_member_of_any_group || !r.family_group) return null;
  let i = (r.family_group.members ?? [])
    .map((e) => e.steamid)
    .filter((e) => !!e && e !== t);
  return i.length == 0
    ? null
    : (0, H.jsxs)(`div`, {
        className: rw,
        children: [
          (0, H.jsx)(`div`, {
            className: iw,
            children: L.Localize(`#YIR_FamilyShared`),
          }),
          (0, H.jsx)(`div`, {
            className: aw,
            children: i.map((e) =>
              (0, H.jsx)(
                uw,
                { steamid: e, year: n, ePrivacy: 3, bPrivacyOverride: !1 },
                `family_` + e,
              ),
            ),
          }),
        ],
      });
}
var cw = 50;
function lw(e) {
  let { steamid: t, year: n } = e,
    { isLoading: r, data: i } = Rg(t, n),
    a = (0, R.useMemo)(
      () =>
        i
          ? [...i]
              .sort(
                (e, t) =>
                  (t.rt_privacy_updated ?? 0) - (e.rt_privacy_updated ?? 0),
              )
              .slice(0, cw)
          : [],
      [i],
    ),
    o = (0, R.useMemo)(
      () => a.map((e) => new Ri(e.steamid).GetAccountID()),
      [a],
    ),
    s = _u(o);
  if (r || o?.length == 0 || !s) return null;
  let c = new Map();
  for (let e of s) e && e.steamid && c.set(e.steamid, e.persona_name ?? ``);
  return (
    a.sort((e, t) => c.get(e.steamid).localeCompare(c.get(t.steamid))),
    (0, H.jsxs)(`div`, {
      className: rw,
      children: [
        (0, H.jsx)(`div`, {
          className: iw,
          children: L.Localize(`#YIR_FriendShared`),
        }),
        (0, H.jsx)(C, {
          className: aw,
          "flow-children": `grid`,
          children: a
            .slice(0, cw)
            .map((e) =>
              (0, H.jsx)(
                uw,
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
          (0, H.jsx)(`div`, {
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
function uw(e) {
  let { steamid: t, year: n, ePrivacy: r } = e,
    i = J();
  return (0, H.jsx)(so, {
    href: `${N.STORE_BASE_URL}replay/${t}/${n}`,
    className: (0, Q.default)({
      [void 0]: r == 1,
      [nw]: !0,
      [i.FriendCtn]: !0,
    }),
    children: (0, H.jsx)(xu, {
      accountID: new Ri(t).GetAccountID(),
      bHideWhenNotAvailable: !0,
      bLink: !1,
    }),
  });
}
function dw(e) {
  return `${N.STORE_CDN_URL}public/images/yearinreview/${e}`;
}
var fw = `cQe-oob-ixY-`,
  pw = `-HSFNuNAxB0-`,
  mw = `tv7SmCaHL8c-`,
  hw = `QEvd6eyhjtk-`,
  gw = `D9ns95UQol0-`,
  _w = `VKJxuXZg9J4-`,
  vw = `_8fQsxmA8PSo-`,
  yw = `UNBAK8TydWc-`,
  bw = `qxLHCRfIBjM-`;
VC();
var xw = 100;
function Sw(e) {
  let { userYearInReview: t } = e,
    n = t.GetPlayTimeStats(),
    r = n.total_stats,
    i = n.game_summary,
    a = Y(),
    o = J(),
    s = (0, R.useMemo)(() => {
      let e = [];
      return (
        typeof r.windows_playtime_percentagex100 == `number` &&
          r.windows_playtime_percentagex100 > xw &&
          e.push({
            id: `windows`,
            name: L.Localize(`#YIR_Platform_windows`),
            value: r.windows_playtime_percentagex100,
          }),
        typeof r.linux_playtime_percentagex100 == `number` &&
          r.linux_playtime_percentagex100 > xw &&
          e.push({
            id: `linux`,
            name: L.Localize(`#YIR_Platform_linux`),
            value: r.linux_playtime_percentagex100,
          }),
        typeof r.macos_playtime_percentagex100 == `number` &&
          r.macos_playtime_percentagex100 > xw &&
          e.push({
            id: `mac`,
            name: L.Localize(`#YIR_Platform_macos`),
            value: r.macos_playtime_percentagex100,
          }),
        typeof r.vr_playtime_percentagex100 == `number` &&
          r.vr_playtime_percentagex100 > xw &&
          e.push({
            id: `vr`,
            name: L.Localize(`#YIR_Platform_vr`),
            value: r.vr_playtime_percentagex100,
          }),
        typeof r.deck_playtime_percentagex100 == `number` &&
          r.deck_playtime_percentagex100 > xw &&
          e.push({
            id: `deck`,
            name: L.Localize(`#YIR_Platform_deck`),
            value: r.deck_playtime_percentagex100,
          }),
        typeof r.steam_machine_playtime_percentagex100 == `number` &&
          r.steam_machine_playtime_percentagex100 > xw &&
          e.push({
            id: `steam_machine`,
            name: L.Localize(`#YIR_Platform_steam_machine`),
            value: r.steam_machine_playtime_percentagex100,
          }),
        e
      );
    }, [r]),
    c = (0, R.useMemo)(() => {
      let e = [];
      return (
        typeof r.windows_playtime_percentagex100 == `number` &&
          r.windows_playtime_percentagex100 > xw &&
          e.push({
            id: `windows`,
            name: L.Localize(`#YIR_Platform_windows`),
            value: i.filter((e) => e.played_windows).length,
          }),
        typeof r.linux_playtime_percentagex100 == `number` &&
          r.linux_playtime_percentagex100 > xw &&
          e.push({
            id: `linux`,
            name: L.Localize(`#YIR_Platform_linux`),
            value: i.filter((e) => e.played_linux).length,
          }),
        typeof r.macos_playtime_percentagex100 == `number` &&
          r.macos_playtime_percentagex100 > xw &&
          e.push({
            id: `mac`,
            name: L.Localize(`#YIR_Platform_macos`),
            value: i.filter((e) => e.played_mac).length,
          }),
        typeof r.vr_playtime_percentagex100 == `number` &&
          r.vr_playtime_percentagex100 > xw &&
          e.push({
            id: `vr`,
            name: L.Localize(`#YIR_Platform_vr`),
            value: i.filter((e) => e.played_vr).length,
          }),
        typeof r.deck_playtime_percentagex100 == `number` &&
          r.deck_playtime_percentagex100 > xw &&
          e.push({
            id: `deck`,
            name: L.Localize(`#YIR_Platform_deck`),
            value: i.filter((e) => e.played_deck).length,
          }),
        typeof r.steam_machine_playtime_percentagex100 == `number` &&
          r.steam_machine_playtime_percentagex100 > xw &&
          e.push({
            id: `steam_machine`,
            name: L.Localize(`#YIR_Platform_steam_machine`),
            value: i.filter((e) => e.played_steam_machine).length,
          }),
        e
      );
    }, [r, i]);
  if (s.length < 2) return null;
  let l = Ow(r);
  return (0, H.jsx)($, {
    className: (0, Q.default)(rv, o.PlatformChartsCtn),
    children: (0, H.jsxs)(`div`, {
      className: (0, Q.default)(X, iv),
      children: [
        (0, H.jsx)(`div`, { className: sy, children: a(`#YIR_Platform`) }),
        (0, H.jsxs)(`div`, {
          className: av,
          children: [
            (0, H.jsxs)(`div`, {
              className: ov,
              children: [
                (0, H.jsx)(`div`, {
                  className: sv,
                  children: L.Localize(`#YIR_Platform_playtime`),
                }),
                (0, H.jsxs)(Zp, {
                  responsive: !0,
                  style: { width: `90%`, aspectRatio: 1 },
                  children: [
                    (0, H.jsx)(Kf, {
                      data: s,
                      dataKey: `value`,
                      nameKey: `name`,
                      cx: `50%`,
                      cy: `50%`,
                      innerRadius: `40%`,
                      outerRadius: `80%`,
                      fill: `#8884d8`,
                      paddingAngle: 1,
                      children: s.map((e, t) =>
                        (0, H.jsx)(Ct, { fill: o[`pie_${e.id}`] }, `cell-${t}`),
                      ),
                    }),
                    (0, H.jsx)(jt, {
                      content: (e) =>
                        (0, H.jsx)(Cw, {
                          active: e.active,
                          payload: e.payload,
                        }),
                    }),
                    (0, H.jsx)(qu, {}),
                  ],
                }),
              ],
            }),
            (0, H.jsxs)(`div`, {
              className: ov,
              children: [
                (0, H.jsx)(`div`, {
                  className: sv,
                  children: L.Localize(`#YIR_Platform_games`),
                }),
                (0, H.jsxs)(Zp, {
                  responsive: !0,
                  style: { width: `90%`, aspectRatio: 1 },
                  children: [
                    (0, H.jsx)(Kf, {
                      data: c,
                      dataKey: `value`,
                      nameKey: `name`,
                      cx: `50%`,
                      cy: `50%`,
                      innerRadius: `40%`,
                      outerRadius: `80%`,
                      fill: `#82ca9d`,
                      paddingAngle: 1,
                      children: c.map((e, t) =>
                        (0, H.jsx)(Ct, { fill: o[`pie_${e.id}`] }, `cell-${t}`),
                      ),
                    }),
                    (0, H.jsx)(jt, {
                      content: (e) =>
                        (0, H.jsx)(ww, {
                          active: e.active,
                          payload: e.payload,
                        }),
                    }),
                    (0, H.jsx)(qu, {}),
                  ],
                }),
              ],
            }),
          ],
        }),
        (l.bDeck || l.bSteamMachine || l.bVR) &&
          (0, H.jsx)(`div`, {
            className: (0, Q.default)(`jKX9urC1MxY-`, `_2fuIOljIHpg-`),
            children: a(`#YIR_Platform_DiveIn`),
          }),
      ],
    }),
  });
}
function Cw(e) {
  let { active: t, payload: n } = e;
  if (t && n && n.length) {
    let e = n[0].value;
    return (0, H.jsxs)(zc, {
      children: [n[0].name, `: `, L.Localize(`#YIR_Percent_Playtime`, Fv(e))],
    });
  }
  return null;
}
function ww(e) {
  let { active: t, payload: n } = e;
  if (t && n && n.length) {
    let e = n[0].value,
      t = n[0].name;
    return (0, H.jsx)(zc, {
      children: L.Localize(
        e === 1
          ? `#YIR_Platform_gamesplays_tooltip`
          : `#YIR_Platform_gamesplays_tooltip_Plural`,
        P(e),
        t,
      ),
    });
  }
  return null;
}
function Tw(e) {
  let { userYearInReview: t } = e;
  return (0, H.jsxs)(H.Fragment, {
    children: [
      (0, H.jsx)(Sw, { userYearInReview: t }),
      (0, H.jsx)(kw, { userYearInReview: t }),
    ],
  });
}
function Ew(e) {
  let { userYearInReview: t, strClassName: n, nYear: r } = e,
    i = t.GetRawStats(),
    a = Y(),
    o = a(`#YIR_TopGames_deck_subtitle`),
    {
      nTotalGames: s,
      nTotalSessions: c,
      nTotalPercentage: l,
    } = (0, R.useMemo)(() => og(i, `deck`), [i]),
    { rgResults: u } = (0, R.useMemo)(() => ng(t, `deck`, 5, l), [t, l]),
    d = Number(Math.round(l / 100).toFixed(0)),
    f = a(`#YIR_TopGames_deck_new`);
  d > 50 && (f = a(`#YIR_TopGames_deck_mostly`));
  let p = (0, R.useRef)(null),
    m = hs((e) => {
      p.current &&
        p.current.style.setProperty(
          `--contentSize`,
          `${e.contentRect.width}px`,
        );
    }),
    [h, g] = R.useState(!1),
    _ = R.useCallback((e) => {
      e && g(!0);
    }, []),
    v = (0, H.jsx)(BC, { endValue: s, duration: 2e3, startAnimation: h }),
    y = (0, H.jsx)(BC, { endValue: c, duration: 2e3, startAnimation: h }),
    b = (0, R.useRef)(null);
  return (
    tu(b),
    (0, H.jsxs)(`div`, {
      className: (0, Q.default)(n, Z.PlatformContentsCtn, hw),
      ref: p,
      children: [
        (0, H.jsx)(`div`, {
          className: (0, Q.default)(Z.SectionTitle, yw),
          children: f,
        }),
        (0, H.jsxs)(`div`, {
          className: bw,
          ref: m,
          children: [
            (0, H.jsxs)(`div`, {
              className: mw,
              children: [
                (0, H.jsxs)(Wl, {
                  onVisibilityChange: _,
                  className: (0, Q.default)(X, Z.StatsRow, _w),
                  children: [
                    (0, H.jsxs)(`div`, {
                      className: Z.StatBlock,
                      children: [
                        (0, H.jsx)(`div`, { className: Z.BigNum, children: v }),
                        (0, H.jsx)(`div`, {
                          className: Z.StatDescription,
                          children: L.LocalizePlural(`#YIR_NewLine_Games`, s),
                        }),
                      ],
                    }),
                    (0, H.jsxs)(`div`, {
                      className: Z.StatBlock,
                      children: [
                        (0, H.jsx)(`div`, { className: Z.BigNum, children: y }),
                        (0, H.jsx)(`div`, {
                          className: Z.StatDescription,
                          children: L.LocalizePlural(`#YIR_NewLine_Session`, c),
                        }),
                      ],
                    }),
                    (0, H.jsx)(rx, { percentVal: l, subToken: `#YIR_NewLine` }),
                  ],
                }),
                !1,
                (0, H.jsx)($, {
                  className: Y_,
                  children: (0, H.jsx)(ex, {
                    rgGamePercentages: u,
                    category: `deck`,
                  }),
                }),
              ],
            }),
            (0, H.jsxs)(`video`, {
              className: fw,
              poster: `https://cdn.akamai.steamstatic.com/store/promo/replay2023/yirDeckGamesPoster.jpg`,
              playsInline: !0,
              loop: !0,
              muted: !0,
              autoPlay: !0,
              controls: !1,
              ref: b,
              children: [
                (0, H.jsx)(`source`, {
                  src: `https://cdn.akamai.steamstatic.com/store/promo/replay2023/yirDeckGamesExport.webm`,
                  type: `video/webm`,
                }),
                (0, H.jsx)(`source`, {
                  src: `https://cdn.akamai.steamstatic.com/store/promo/replay2023/yirDeckGamesExport.mp4`,
                  type: `video/mp4`,
                }),
              ],
            }),
          ],
        }),
        (0, H.jsx)(`div`, {
          className: (0, Q.default)(Z.Disclaimer, vw),
          children: o,
        }),
      ],
    })
  );
}
function Dw(e) {
  let { userYearInReview: t } = e,
    n = t.GetRawStats(),
    r = Y(),
    {
      nTotalGames: i,
      nTotalSessions: a,
      nTotalPercentage: o,
    } = (0, R.useMemo)(() => og(n, `steam_machine`), [n]),
    { rgResults: s } = (0, R.useMemo)(
      () => ng(t, `steam_machine`, 5, o),
      [t, o],
    ),
    c = Number(Math.round(o / 100).toFixed(0)),
    l = r(`#YIR_TopGames_steam_machine_new`);
  c > 50 && (l = r(`#YIR_TopGames_steam_machine_mostly`));
  let u = (0, R.useRef)(null),
    d = hs((e) => {
      u.current &&
        u.current.style.setProperty(
          `--contentSize`,
          `${e.contentRect.width}px`,
        );
    }),
    [f, p] = R.useState(!1),
    m = R.useCallback((e) => {
      e && p(!0);
    }, []),
    h = (0, H.jsx)(BC, { endValue: i, duration: 2e3, startAnimation: f }),
    g = (0, H.jsx)(BC, { endValue: a, duration: 2e3, startAnimation: f });
  return (0, H.jsxs)(`div`, {
    className: (0, Q.default)(Z.PlatformContentsCtn, gw),
    children: [
      (0, H.jsx)(`div`, {
        className: (0, Q.default)(Z.SectionTitle, yw),
        children: l,
      }),
      (0, H.jsxs)(`div`, {
        className: bw,
        ref: d,
        children: [
          (0, H.jsxs)(Wl, {
            onVisibilityChange: m,
            className: (0, Q.default)(X, Z.StatsRow),
            children: [
              (0, H.jsxs)(`div`, {
                className: Z.StatBlock,
                children: [
                  (0, H.jsx)(`div`, { className: Z.BigNum, children: h }),
                  (0, H.jsx)(`div`, {
                    className: Z.StatDescription,
                    children: L.LocalizePlural(`#YIR_NewLine_Games`, i),
                  }),
                ],
              }),
              (0, H.jsxs)(`div`, {
                className: Z.StatBlock,
                children: [
                  (0, H.jsx)(`div`, { className: Z.BigNum, children: g }),
                  (0, H.jsx)(`div`, {
                    className: Z.StatDescription,
                    children: L.LocalizePlural(`#YIR_NewLine_Session`, a),
                  }),
                ],
              }),
              (0, H.jsx)(rx, { percentVal: o, subToken: `#YIR_NewLine` }),
            ],
          }),
          (0, H.jsx)($, {
            className: Z_,
            children: (0, H.jsx)(ex, {
              rgGamePercentages: s,
              category: `steam_machine`,
            }),
          }),
        ],
      }),
      (0, H.jsx)(`img`, {
        className: pw,
        src: `https://store.local.steam.dev/public/images/yearinreview/SteamMachineDevice.png?v=2`,
        alt: ``,
      }),
      (0, H.jsx)(`img`, {
        className: fw,
        src: `https://store.local.steam.dev/public/images/yearinreview/SteamMachineBackground.png?v=2`,
        alt: ``,
      }),
    ],
  });
}
function Ow(e) {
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
function kw(e) {
  let { userYearInReview: t } = e,
    n = t.GetYear(),
    r = Y(),
    i = t.GetPlayTimeStats().total_stats,
    a = i.controller_playtime_percentagex100 + i.deck_playtime_percentagex100,
    o = !1;
  a > 7e3 && (o = !0);
  let s = Ow(i);
  return (0, H.jsxs)(cn, {
    rootMargin: `0px 0px 100% 0px`,
    children: [
      !!s.bDeck &&
        (0, H.jsx)($, {
          className: (0, Q.default)(Z.Section, Z.Deck),
          children: (0, H.jsx)(Ew, { userYearInReview: t, nYear: n }),
        }),
      !!s.bSteamMachine &&
        (0, H.jsx)($, {
          className: (0, Q.default)(Z.Section, Z.SteamMachine),
          children: (0, H.jsx)(Dw, { userYearInReview: t }),
        }),
      !!s.bVR &&
        (0, H.jsx)($, {
          className: (0, Q.default)(Z.Section, Z.VR),
          children: (0, H.jsx)(Zb, {
            category: `vr`,
            userYearInReview: t,
            bgImageURL: dw(`vr_background6.webp`),
            title: r(`#YIR_TopGames_vr`),
            subTitle: void 0,
          }),
        }),
      a > 1e3 &&
        (0, H.jsx)($, {
          className: (0, Q.default)(Z.Section, Z.Controller),
          children: (0, H.jsx)(Zb, {
            category: `controller`,
            userYearInReview: t,
            title: r(
              o ? `#YIR_TopGames_controllerMost` : `#YIR_TopGames_controller`,
              Fv(a),
            ),
            subTitle: r(
              `#YIR_Platform_subtitle_controller`,
              L.Localize(`#YIR_Platform_controller_forsubtitle`),
            ),
          }),
        }),
      n >= 2024 &&
        (0, H.jsx)(F, { children: (0, H.jsx)(Aw, { userYearInReview: t }) }),
    ],
  });
}
function Aw(e) {
  let { userYearInReview: t } = e,
    n = Y(),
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
  return (0, H.jsxs)(H.Fragment, {
    children: [
      r > 100 &&
        (0, H.jsxs)($, {
          className: (0, Q.default)(Z.Section, Z.Demo),
          children: [
            (0, H.jsx)(`div`, { className: Z.BG_Demo }),
            (0, H.jsx)(Zb, {
              category: `demo`,
              userYearInReview: t,
              title: n(`#YIR_TopGames_demo`),
              subTitleTokenIfMax: `#YIR_TopGames_demoMax`,
            }),
          ],
        }),
      i > 100 &&
        (0, H.jsxs)($, {
          className: (0, Q.default)(Z.Section, Z.Playtest),
          children: [
            (0, H.jsx)(`div`, { className: Z.BG_Playtest }),
            (0, H.jsx)(Zb, {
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
var jw = `Zyx-HjZHUjo-`,
  Mw = `_1lcI3rMkINQ-`,
  Nw = `qHBQax2jUhc-`,
  Pw = `O1K2KPMCdBU-`,
  Fw = `vNi0RlyomPM-`,
  Iw = `TX-ZbWuG6nU-`,
  Lw = `IrsybK-NCqg-`,
  Rw = `-cwbu3H1bWI-`,
  zw = `N6MvnixTrWs-`,
  Bw = `jYZcHfHVJ7Q-`,
  Vw = `pMnJje5ddJk-`,
  Hw = `_2hCwBXP7Dak-`,
  Uw = `yvIttucwtMQ-`,
  Ww = `yy3vzELgSfc-`,
  Gw = `SOTrGkaPWt0-`,
  Kw = `ttuzGl2s44c-`;
function qw(e) {
  let { userYearInReview: t } = e;
  if (eg()) return null;
  let n = t.GetPlayTimeStats().playtime_streak;
  return !n ||
    (typeof n.longest_consecutive_days == `number` &&
      n.longest_consecutive_days < 5)
    ? null
    : (0, H.jsx)(Jw, { ...e, longestStreak: n });
}
function Jw(e) {
  let { userYearInReview: t, longestStreak: n } = e,
    r = Y(),
    i = Lv(),
    a = J(),
    [o, s] = R.useState(!1),
    c = R.useCallback((e) => {
      e && s(!0);
    }, []),
    [l, u] = R.useState(!1),
    d = R.useCallback((e) => {
      e &&
        window.setTimeout(() => {
          u(!0);
        }, 30);
    }, []),
    [f, p] = R.useState(!1),
    m = n.streak_games.length > 12 && !f,
    h = m
      ? n.streak_games.sort((e, t) => e.appid - t.appid).slice(0, 12)
      : n.streak_games.sort((e, t) => e.appid - t.appid),
    g = h.map((e) => e.appid),
    _ = n.streak_games.length,
    v = n.longest_consecutive_days ?? 0;
  return (0, H.jsxs)(`div`, {
    className: (0, Q.default)(pv, zw, jw, a.Section),
    children: [
      (0, H.jsx)(`div`, {
        className: (0, Q.default)(Kw, a.LongestStreakBgImage),
      }),
      (0, H.jsxs)(`div`, {
        className: X,
        children: [
          (0, H.jsxs)(`div`, {
            className: Mw,
            children: [
              (0, H.jsx)(Wl, {
                className: Nw,
                onVisibilityChange: c,
                children: r(
                  `#YIR_Longest_Streak_Title`,
                  (0, H.jsx)(BC, {
                    className: Fw,
                    endValue: v,
                    duration: 2e3,
                    startAnimation: o,
                  }),
                ),
              }),
              (0, H.jsxs)($, {
                className: Vw,
                children: [
                  (0, H.jsx)(`div`, { className: Pw }),
                  (0, H.jsx)(`div`, {
                    className: (0, Q.default)(Hw, a.StreakSizeFullBar),
                  }),
                  (0, H.jsx)(`div`, {
                    className: (0, Q.default)({ [Ww]: !0, [Gw]: v < 40 }),
                    children: (0, H.jsx)(Xw, { nDays: v - 1 }),
                  }),
                  (0, H.jsx)(`div`, { className: Pw }),
                ],
              }),
              (0, H.jsxs)($, {
                className: Iw,
                children: [
                  (0, H.jsx)(`div`, {
                    className: void 0,
                    children: i(n.rtime_start ?? 0),
                  }),
                  (0, H.jsx)(`div`, {
                    className: void 0,
                    children: i((n.rtime_start ?? 0) + v * 24 * 60 * 60),
                  }),
                ],
              }),
            ],
          }),
          (0, H.jsxs)(Wl, {
            onVisibilityChange: d,
            className: (0, Q.default)(lv, Lw),
            children: [
              (0, H.jsx)(`div`, {
                className: (0, Q.default)(Rw, l && `JoDLfdcjJPY-`),
                children: r(
                  _ > 1
                    ? `#YIR_Longest_Streak_Games`
                    : `#YIR_Longest_Streak_Games_Singular`,
                  P(_),
                ),
              }),
              (0, H.jsx)(`div`, {
                className: (0, Q.default)(Bw),
                children: (0, H.jsx)(C, {
                  "flow-children": `grid`,
                  className: (0, Q.default)(uv, dv, l && `c42w8bI3Dx0-`),
                  children: h.map((e, n) => {
                    let r = t.GetGameSummaryForApp(e.appid);
                    return (0, H.jsx)(
                      tx,
                      {
                        appid: e.appid,
                        index: n,
                        loading: `lazy`,
                        rgAppIDs: g,
                        nParentAppID: r?.parent_appid,
                        eChildType: Yw(r),
                      },
                      `longest_` + e.appid,
                    );
                  }),
                }),
              }),
            ],
          }),
          m &&
            (0, H.jsx)(`div`, {
              className: `z4JPVbkRELk-`,
              children: (0, H.jsx)(`button`, {
                type: `button`,
                className: `dUBouRPf5BM-`,
                onClick: () => p(!0),
                children: L.Localize(`#YIR_ShowMore`),
              }),
            }),
        ],
      }),
    ],
  });
}
function Yw(e) {
  if (e?.demo) return 1;
  if (e?.playtest) return 12;
}
function Xw(e) {
  let { nDays: t } = e,
    n = [];
  if (t > 0) {
    for (let e = 0; e < t + 2; ++e)
      n.push((0, H.jsx)(`div`, { className: Uw }, `DrawNDivForStreakDays` + e));
    return (0, H.jsx)(H.Fragment, { children: n });
  }
  return null;
}
var Zw = `qdYD-Nli-BU-`,
  Qw = `ocrq1-0nW8Y-`,
  $w = `uvsrpXUQL6E-`,
  eT = `JSoZ402xLkY-`;
function tT(e) {
  let { steamid: t, year: n } = e,
    r = J(),
    { rgOtherYears: i } = Gg(),
    a = Y();
  return i.length === 0
    ? null
    : (0, H.jsxs)(`div`, {
        className: Zw,
        children: [
          (0, H.jsx)(`div`, {
            className: (0, Q.default)(Qw, r.OtherYearsHeader),
            children: a(`#YearInReview_OtherYearLinks_Header`),
          }),
          (0, H.jsx)(`div`, {
            className: (0, Q.default)($w, r.OtherYearLinks),
            children: i.map((e) =>
              (0, H.jsx)(
                so,
                {
                  href: `${N.STORE_BASE_URL}replay/${t}/${e}?src=8`,
                  className: (0, Q.default)(eT, r.OtherYearLink),
                  children: e,
                },
                e,
              ),
            ),
          }),
        ],
      });
}
var nT = t({
    ActiveHint: () => tE,
    Appear: () => CE,
    Arrow: () => LT,
    ArrowDisabled: () => BT,
    BadgeBarFiller: () => SE,
    BadgeBoxIntro: () => xE,
    CarouselCtn: () => DT,
    CarouselHint: () => eE,
    CarouselHintCtn: () => $T,
    CenterImage: () => HT,
    CenterImg: () => JT,
    CloseIcon: () => MT,
    Disabled: () => hE,
    DropDownSizer: () => hT,
    DropdownButton: () => _T,
    DropdownOption: () => yT,
    ElementFadeIn: () => bE,
    Error: () => vT,
    FB: () => fE,
    FeedBtn: () => dE,
    FooterCtn: () => rE,
    FormatHint: () => nE,
    ImageArrowCtn: () => IT,
    ImagesCtn: () => VT,
    ImgAndPreviewCtn: () => UT,
    InteractButton: () => XT,
    InteractButtonIcon: () => ZT,
    InteractButtonText: () => QT,
    LangaugeDropdown: () => ET,
    LanguageLabel: () => TT,
    Left: () => RT,
    LeftPeak: () => qT,
    LoadingCtn: () => OT,
    MobileCtn: () => _E,
    PeakImg: () => YT,
    Peek: () => GT,
    PreviewAndIconCtn: () => jT,
    PreviewClickCtn: () => AT,
    PreviewImageCtn: () => kT,
    PreviewImage_1080x1080: () => NT,
    PreviewImage_1080x1920: () => PT,
    PreviewImage_1200x628: () => FT,
    PreviewMask: () => WT,
    PrivacyWarning: () => uT,
    RD: () => mE,
    Right: () => zT,
    RightPeak: () => KT,
    SeeRewindButton: () => pT,
    ShareArea: () => fT,
    ShareButton: () => lT,
    ShareColumns: () => aT,
    ShareCtn: () => sT,
    ShareHeader: () => gT,
    ShareIcon: () => xT,
    ShareLanguagePicker: () => wT,
    ShareLinkButton: () => oE,
    ShareLinkIcon: () => vE,
    ShareLinkText: () => yE,
    ShareModal: () => CT,
    ShareModalDialogCtn: () => ST,
    ShareOptions: () => rT,
    ShareShortUrl: () => sE,
    ShareText: () => bT,
    ShareTitle: () => iT,
    ShareTypeTitle: () => dT,
    ShareURLCtn: () => aE,
    ShareURLTitle: () => cE,
    ShowcaseInfo: () => oT,
    SocialButtons: () => uE,
    SteamButtons: () => lE,
    TW: () => pE,
    TooltipCtn: () => iE,
    VisBorder: () => gE,
    Visible: () => mT,
    YIRShareCtn: () => cT,
    default: () => wE,
  }),
  rT = `GQ15KBYq0dM-`,
  iT = `aXiQBfYGO9I-`,
  aT = `QsTph6fo6tE-`,
  oT = `MqMesN--4dY-`,
  sT = `mPg8ksPIypA-`,
  cT = `ql9xSqCdaH0-`,
  lT = `j8A4NpxJ0t0-`,
  uT = `wzkr-U2Espw-`,
  dT = `smzKi1RTbdQ-`,
  fT = `PmXhnAChGR0-`,
  pT = `F8tObD0Db8k-`,
  mT = `_74rjTvdFGHA-`,
  hT = `_3K3tDOC4GJc-`,
  gT = `r3ltIfNjuPk-`,
  _T = `PzQjhUmqibw-`,
  vT = `n1Fb28gGkQA-`,
  yT = `IvgYPzwuDSc-`,
  bT = `_2-Cr-SQJps0-`,
  xT = `CnI2waDfQ34-`,
  ST = `YKCweqawRAg-`,
  CT = `WoxdMMqJPdU-`,
  wT = `xH2JulcKe14-`,
  TT = `UDsOCbvSZIU-`,
  ET = `Gr4dorQ7W5c-`,
  DT = `ANCmTxdRftQ-`,
  OT = `p0yOORO-3xk-`,
  kT = `v3ht7HUJu3M-`,
  AT = `DIelFHIZzhU-`,
  jT = `_7cpnCIhhrPY-`,
  MT = `_1sB-7CAJZ8k-`,
  NT = `xPVASClAx0k-`,
  PT = `MUHNnGqkOqY-`,
  FT = `vBdHL5mBGrg-`,
  IT = `Zhn0fcf8K0A-`,
  LT = `e1abu676--0-`,
  RT = `H-DDc-hfx8I-`,
  zT = `YH-nSsaJzMU-`,
  BT = `pOiTs551keM-`,
  VT = `IwfOPZqUlI0-`,
  HT = `J3x0rrHLezU-`,
  UT = `fmGqpqE4kNI-`,
  WT = `boHwEaOCYyc-`,
  GT = `IyLe07FQrvw-`,
  KT = `XJ0X2gf4Bj8-`,
  qT = `G3q0v1ojD1Y-`,
  JT = `qfIY3K5wcM0-`,
  YT = `_7c1acrIAHH4-`,
  XT = `wNE8ANE5TsM-`,
  ZT = `cHPBGtpOoh8-`,
  QT = `W6T4-MeSpIc-`,
  $T = `hbAE9JcKwtk-`,
  eE = `OOKPlPQEH-w-`,
  tE = `a5nzDP5fAS8-`,
  nE = `OKLgRZL9G-8-`,
  rE = `YZ3SbPJqfpo-`,
  iE = `mhqjR9vpV54-`,
  aE = `vYxszMZbMu8-`,
  oE = `gCfLNYFfCkY-`,
  sE = `Fszxyt7mMys-`,
  cE = `LFvgTxoh4cM-`,
  lE = `O8FfPGGUfsk-`,
  uE = `DT0tk4O37yI-`,
  dE = `ICd7j4gYWCY-`,
  fE = `h96vh8Y0dDU-`,
  pE = `_0XH6IlZcmBQ-`,
  mE = `CJhunxWUcHo-`,
  hE = `Vpkqj7M1WBw-`,
  gE = `_7V5HmtHlzMQ-`,
  _E = `RsGMBAZHmro-`,
  vE = `uc6rSxuiYYU-`,
  yE = `_6S7z8D0l51A-`,
  bE = `W42-VaMVayE-`,
  xE = `-Lm3gVp9t28-`,
  SE = `Bp9o640kQcU-`,
  CE = `F-nVb84xjt4-`,
  wE = {
    ShareOptions: rT,
    ShareTitle: iT,
    ShareColumns: aT,
    ShowcaseInfo: oT,
    ShareCtn: sT,
    YIRShareCtn: cT,
    ShareButton: lT,
    PrivacyWarning: uT,
    ShareTypeTitle: dT,
    ShareArea: fT,
    SeeRewindButton: pT,
    Visible: mT,
    DropDownSizer: hT,
    ShareHeader: gT,
    DropdownButton: _T,
    Error: `n1Fb28gGkQA-`,
    DropdownOption: yT,
    ShareText: bT,
    ShareIcon: xT,
    ShareModalDialogCtn: ST,
    ShareModal: CT,
    ShareLanguagePicker: wT,
    LanguageLabel: TT,
    LangaugeDropdown: ET,
    CarouselCtn: DT,
    LoadingCtn: OT,
    PreviewImageCtn: kT,
    PreviewClickCtn: AT,
    PreviewAndIconCtn: jT,
    CloseIcon: MT,
    PreviewImage_1080x1080: NT,
    PreviewImage_1080x1920: PT,
    PreviewImage_1200x628: FT,
    ImageArrowCtn: IT,
    Arrow: LT,
    Left: RT,
    Right: zT,
    ArrowDisabled: BT,
    ImagesCtn: VT,
    CenterImage: HT,
    ImgAndPreviewCtn: UT,
    PreviewMask: WT,
    Peek: GT,
    RightPeak: KT,
    LeftPeak: qT,
    CenterImg: JT,
    PeakImg: YT,
    InteractButton: XT,
    InteractButtonIcon: ZT,
    InteractButtonText: QT,
    CarouselHintCtn: $T,
    CarouselHint: eE,
    ActiveHint: tE,
    FormatHint: nE,
    FooterCtn: rE,
    TooltipCtn: iE,
    ShareURLCtn: aE,
    ShareLinkButton: oE,
    ShareShortUrl: sE,
    ShareURLTitle: cE,
    SteamButtons: lE,
    SocialButtons: uE,
    FeedBtn: dE,
    FB: fE,
    TW: pE,
    RD: mE,
    Disabled: hE,
    VisBorder: gE,
    MobileCtn: _E,
    ShareLinkIcon: vE,
    ShareLinkText: yE,
    ElementFadeIn: bE,
    BadgeBoxIntro: xE,
    BadgeBarFiller: SE,
    Appear: CE,
  },
  TE = `0123456789abcdef`,
  EE = `bcdfghjkmnpqrtvw`;
function DE(e, t, n) {
  return Array.from(e, (e) => {
    let r = t.indexOf(e);
    return r >= 0 ? n[r] : e;
  }).join(``);
}
function OE(e) {
  return e ? DE(new Ri(e).GetAccountID().toString(16), TE, EE) : ``;
}
function kE(e) {
  let { steamid: t, nYear: n } = e,
    r = jv(),
    i = J();
  return j.logged_in
    ? !r && j.logged_in
      ? (0, H.jsx)(so, {
          className: (0, Q.default)(pT, i.SeeRewindButton),
          href: `${N.STORE_BASE_URL}replay/${j.steamid}/${n}?src=9`,
          children: L.Localize(`#YIR_SeeYourRewind`),
        })
      : (0, H.jsxs)(C, {
          className: cT,
          children: [
            (0, H.jsx)(AE, { steamid: t, nYear: n }),
            (0, H.jsxs)(C, {
              className: lT,
              onActivate: () => {
                ha((0, H.jsx)(PE, { steamid: t, nYear: n }), window, {
                  strTitle: kr.Localize(`#Button_Share`),
                });
              },
              children: [
                (0, H.jsx)(Ll, { className: (0, Q.default)(xT) }),
                (0, H.jsx)(`span`, {
                  className: (0, Q.default)(bT),
                  children: kr.Localize(`#Button_Share`),
                }),
              ],
            }),
          ],
        })
    : null;
}
function AE(e) {
  let { steamid: t, nYear: n } = e,
    [r, i] = (0, R.useState)(``),
    a = wg(t, n),
    { mutateAsync: o } = Tg(t, n),
    s = (0, R.useMemo)(() => a === 3 || a === 2, [a]),
    c = [
      { data: 1, label: L.Localize(`#YIR_ShareVisbility_Private`) },
      { data: 2, label: L.Localize(`#YIR_ShareVisbility_FriendsOnly`) },
      { data: 3, label: L.Localize(`#YIR_ShareVisbility_Public`) },
    ];
  return (0, H.jsxs)(C, {
    "flow-children": `column`,
    children: [
      (0, H.jsx)(`div`, {
        className: (0, Q.default)(uT, s ? mT : ``),
        children: s
          ? L.Localize(`#YIR_ShareVisbility`)
          : L.Localize(`#YIR_ShareModal_DisabledShareTtp`),
      }),
      (0, H.jsx)(`div`, {
        className: hT,
        children: (0, H.jsx)(uc, {
          strDropDownButtonClassName: _T,
          strDropDownClassName: yT,
          rgOptions: c,
          selectedOption: a,
          onChange: async (e) => {
            if (e.data !== a) {
              let { eResult: t } = await o(e.data),
                n = t == 1 ? `` : jE(t);
              n && i(n);
            }
          },
        }),
      }),
      r && (0, H.jsx)(`div`, { className: `n1Fb28gGkQA-`, children: r }),
    ],
  });
}
function jE(e) {
  switch (e) {
    case 10:
      return `Servers are busy, please try again later`;
    default:
      return ``;
  }
}
function ME(e) {
  return `y${e % 100}`;
}
var NE = `l`;
function PE(e) {
  let { closeModal: t, steamid: n, nYear: r } = e,
    [i, a] = (0, R.useState)(),
    o = wg(n, r),
    s = (0, R.useMemo)(() => o === 3 || o === 2, [o]),
    [c, l] = (0, R.useState)(yn(N.LANGUAGE)),
    u = (0, R.useMemo)(() => ta(c), [c]),
    d = OE(n),
    f = `https://s.team/${ME(r)}/${d}`,
    p = (0, R.useMemo)(() => {
      let e = new URL(f);
      return (e.searchParams.set(NE, u), e.href);
    }, [u, f]),
    m = () => {
      a(!0);
    };
  return i
    ? (0, H.jsx)(ln, { eventLink: p, closeModal: t })
    : (0, H.jsx)(ti, {
        strDescription: ``,
        strTitle: L.Localize(`#YIR_ShareModal_Title`),
        onCancel: t,
        onOK: t,
        bAlertDialog: !0,
        modalClassName: ST,
        children: (0, H.jsxs)(`div`, {
          className: CT,
          children: [
            (0, H.jsx)(`div`, {
              className: wT,
              children: (0, H.jsx)(`div`, {
                className: ET,
                children: (0, H.jsx)(sn, {
                  selectedLang: c,
                  fnOnLanguageChanged: l,
                  fnFilterLanguage: (e) => e !== 25,
                }),
              }),
            }),
            (0, H.jsx)(FE, { language: u, steamid: n, nYear: r, shareUrl: p }),
            (0, H.jsxs)(`div`, {
              className: rE,
              children: [
                (0, H.jsx)(AE, { steamid: n, nYear: r }),
                (0, H.jsx)(`div`, {
                  className: (0, Q.default)(gE, !s && `Vpkqj7M1WBw-`),
                  children: N.IN_MOBILE_WEBVIEW
                    ? (0, H.jsx)(BE, {
                        bCanShare: s,
                        shareUrl: p,
                        shareOnSteamActivityFeed: m,
                      })
                    : (0, H.jsx)(zE, {
                        nYear: r,
                        bCanShare: s,
                        shareUrl: p,
                        shortAccountCode: d,
                        language: u,
                        shareOnSteamActivityFeed: m,
                      }),
                }),
              ],
            }),
          ],
        }),
      });
}
function FE(e) {
  let { language: t, steamid: n, nYear: r, shareUrl: i } = e,
    [a, o] = (0, R.useState)(0),
    [s, c] = (0, R.useState)(!1),
    { isLoading: l, data: u } = Hg(n, r, t),
    d = u ? u.length - 1 : 0,
    f = `${N.BASE_URL_SHARED_CDN}social_sharing/`,
    p = (e) => {
      a > 0 && (o(a - 1), e.stopPropagation());
    },
    m = (e) => {
      a < d && (o(a + 1), e.stopPropagation());
    };
  return (
    nn(`ArrowLeft`, p),
    nn(`Left`, p),
    nn(`ArrowRight`, m),
    nn(`Right`, m),
    l
      ? (0, H.jsx)(`div`, {
          className: (0, Q.default)(DT, OT),
          children: (0, H.jsx)(an, { position: `center` }),
        })
      : u
        ? (0, H.jsxs)(`div`, {
            className: DT,
            children: [
              s &&
                (0, H.jsx)(IE, {
                  carouselIndex: a,
                  endPreviewImage: (e) => {
                    (c(!1), e.stopPropagation());
                  },
                  onMoveLeft: p,
                  onMoveRight: m,
                  name: u[a].name,
                  url: `${f}${u[a].url_path}`,
                  maxIndex: d,
                }),
              (0, H.jsxs)(`div`, {
                className: IT,
                children: [
                  (0, H.jsx)(`div`, {
                    className: (0, Q.default)(
                      LT,
                      RT,
                      a === 0 && `pOiTs551keM-`,
                    ),
                    onClick: p,
                    children: (0, H.jsx)(Zl, { angle: 270 }),
                  }),
                  (0, H.jsx)(`div`, {
                    className: (0, Q.default)(
                      LT,
                      zT,
                      a === d && `pOiTs551keM-`,
                    ),
                    onClick: m,
                    children: (0, H.jsx)(Zl, { angle: 90 }),
                  }),
                  (0, H.jsxs)(`div`, {
                    className: VT,
                    children: [
                      (0, H.jsx)(`div`, {
                        className: (0, Q.default)(GT, qT),
                        children:
                          a !== 0 &&
                          (0, H.jsx)(`img`, {
                            alt: ``,
                            className: `_7c1acrIAHH4-`,
                            src: `${f}${u[a - 1].url_path}`,
                          }),
                      }),
                      (0, H.jsx)(`div`, {
                        className: HT,
                        children: (0, H.jsxs)(`div`, {
                          className: UT,
                          children: [
                            (0, H.jsx)(`div`, {
                              onClick: (e) => {
                                (c(!0), e.stopPropagation());
                              },
                              className: WT,
                              children: L.Localize(
                                `#YIR_ShareModal_FullscreenPreview`,
                              ),
                            }),
                            (0, H.jsx)(`img`, {
                              alt: ``,
                              className: JT,
                              src: `${f}${u[a].url_path}`,
                            }),
                          ],
                        }),
                      }),
                      (0, H.jsx)(`div`, {
                        className: (0, Q.default)(GT, KT),
                        children:
                          a !== d &&
                          (0, H.jsx)(`img`, {
                            alt: ``,
                            className: `_7c1acrIAHH4-`,
                            src: `${f}${u[a + 1].url_path}`,
                          }),
                      }),
                    ],
                  }),
                ],
              }),
              N.IN_MOBILE_WEBVIEW
                ? (0, H.jsx)(RE, {
                    imageUrl: `${f}${u[a].url_path}`,
                    shareUrl: i,
                  })
                : N.IN_CLIENT
                  ? null
                  : (0, H.jsx)(LE, { imageUrl: `${f}${u[a].url_path}` }),
              (0, H.jsx)(`div`, {
                className: $T,
                children: u.map((e, t) =>
                  (0, H.jsx)(
                    `div`,
                    { className: (0, Q.default)(eE, t === a ? tE : null) },
                    `${t}_hint`,
                  ),
                ),
              }),
              (0, H.jsx)(`div`, {
                className: nE,
                children: L.Localize(
                  `#YIR_ShareModal_ImageCaption_${u[a].name}`,
                ),
              }),
            ],
          })
        : (0, H.jsx)(`div`, {
            className: (0, Q.default)(DT, OT),
            children: (0, H.jsx)(`div`, {
              children: L.Localize(`#YIR_ShareModal_FailedToGenerateImages`),
            }),
          })
  );
}
function IE(e) {
  let {
    carouselIndex: t,
    maxIndex: n,
    onMoveLeft: r,
    onMoveRight: i,
    endPreviewImage: a,
    name: o,
    url: s,
  } = e;
  return (
    nn(`Escape`, a),
    nn(`Esc`, a),
    (0, H.jsx)(`div`, {
      className: kT,
      children: (0, H.jsx)(`div`, {
        className: AT,
        onClick: a,
        children: (0, H.jsxs)(`div`, {
          className: jT,
          children: [
            (0, H.jsx)(`div`, { className: MT, children: (0, H.jsx)(ii, {}) }),
            (0, H.jsx)(`div`, {
              className: (0, Q.default)(LT, RT, t === 0 && `pOiTs551keM-`),
              onClick: r,
              children: (0, H.jsx)(Zl, { angle: 270 }),
            }),
            (0, H.jsx)(`div`, {
              className: (0, Q.default)(LT, zT, t === n && `pOiTs551keM-`),
              onClick: i,
              children: (0, H.jsx)(Zl, { angle: 90 }),
            }),
            (0, H.jsx)(`img`, {
              alt: ``,
              className: nT[`PreviewImage_${o}`],
              src: s,
            }),
          ],
        }),
      }),
    })
  );
}
function LE(e) {
  return (0, H.jsxs)(`div`, {
    className: XT,
    onClick: () => {
      fetch(e.imageUrl)
        .then((e) => e.blob())
        .then((e) => URL.createObjectURL(e))
        .then((e) => {
          let t = document.createElement(`a`);
          ((t.href = e),
            (t.download = ``),
            document.body.appendChild(t),
            t.click(),
            document.body.removeChild(t));
        });
    },
    children: [
      (0, H.jsx)(lo, { className: ZT }),
      (0, H.jsx)(`span`, {
        className: (0, Q.default)(QT),
        children: L.Localize(`#YIR_ShareModal_SaveImage`),
      }),
    ],
  });
}
function RE(e) {
  let { imageUrl: t, shareUrl: n } = e;
  return (0, H.jsxs)(`div`, {
    className: XT,
    onClick: () => {
      let e = Reflect.get(window, `ReactNativeWebView`);
      if (e?.postMessage) {
        let r = {
          event_name: `shareimage`,
          link: t,
          url: t,
          subject: L.Localize(`#YIR_ShareModal_MobileSubject`),
          message: n,
          title: L.Localize(`#YIR_ShareModal_MobileMessage`),
        };
        e.postMessage(JSON.stringify(r));
      }
    },
    children: [
      (0, H.jsx)(Ll, { className: ZT }),
      (0, H.jsx)(`span`, {
        className: (0, Q.default)(QT),
        children: L.Localize(`#YIR_ShareModal_ShareImage`),
      }),
    ],
  });
}
function zE(e) {
  let {
      bCanShare: t,
      shareUrl: n,
      shortAccountCode: r,
      language: i,
      nYear: a,
      shareOnSteamActivityFeed: o,
    } = e,
    [s, c] = (0, R.useState)(!1);
  return (0, H.jsxs)(H.Fragment, {
    children: [
      (0, H.jsx)(`div`, {
        className: cE,
        children: L.Localize(`#YIR_ShareModal_YourLink`),
      }),
      (0, H.jsxs)(`div`, {
        className: aE,
        children: [
          (0, H.jsx)(`div`, { className: sE, children: n }),
          (0, H.jsxs)(`div`, {
            className: (0, Q.default)(oE),
            onClick: () => {
              (navigator.clipboard.writeText(n), c(!0));
            },
            children: [
              (0, H.jsx)(Ll, { className: vE }),
              (0, H.jsx)(`span`, {
                className: (0, Q.default)(yE),
                children: L.Localize(
                  s
                    ? `#YIR_ShareModal_CopyLink_Success`
                    : `#YIR_ShareModal_CopyLink`,
                ),
              }),
            ],
          }),
        ],
      }),
      (0, H.jsxs)(`div`, {
        className: (0, Q.default)(uE, lE),
        children: [
          (0, H.jsxs)(`div`, {
            onClick: o,
            className: (0, Q.default)(oE, dE),
            children: [
              (0, H.jsx)(Wo, { className: vE }),
              (0, H.jsx)(`span`, {
                className: (0, Q.default)(yE),
                children: L.Localize(`#YIR_ShareModal_ShareOnFriendsActivity`),
              }),
            ],
          }),
          (0, H.jsxs)(`a`, {
            href: `${N.COMMUNITY_BASE_URL}profiles/${j.steamid}/edit/showcases`,
            className: (0, Q.default)(oE, dE),
            children: [
              (0, H.jsx)(So, { className: vE }),
              (0, H.jsx)(`span`, {
                className: (0, Q.default)(yE),
                children: L.Localize(`#YIR_ShareModal_AddShowcase`),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function BE(e) {
  let { bCanShare: t, shareUrl: n, shareOnSteamActivityFeed: r } = e;
  return (0, H.jsx)(H.Fragment, {
    children: (0, H.jsxs)(`div`, {
      className: _E,
      children: [
        (0, H.jsxs)(`div`, {
          className: (0, Q.default)(oE, !t && `Vpkqj7M1WBw-`),
          onClick: () => {
            let e = Reflect.get(window, `ReactNativeWebView`);
            if (e?.postMessage) {
              let t = {
                event_name: `share`,
                link: n,
                url: n,
                subject: L.Localize(`#YIR_ShareModal_MobileSubject`),
                message: L.Localize(`#YIR_ShareModal_MobileMessage`),
                title: L.Localize(`#YIR_ShareModal_MobileMessage`),
              };
              e.postMessage(JSON.stringify(t));
            }
          },
          children: [
            (0, H.jsx)(Ll, { className: vE }),
            (0, H.jsx)(`span`, {
              className: (0, Q.default)(yE),
              children: L.Localize(`#YIR_ShareModal_ShareLink`),
            }),
          ],
        }),
        (0, H.jsxs)(`div`, {
          onClick: r,
          className: (0, Q.default)(oE, !t && `Vpkqj7M1WBw-`),
          children: [
            (0, H.jsx)(Wo, { className: vE }),
            (0, H.jsx)(`span`, {
              className: (0, Q.default)(yE),
              children: L.Localize(`#YIR_ShareModal_ShareOnFriendsActivity`),
            }),
          ],
        }),
      ],
    }),
  });
}
function VE(e) {
  return e >= 2024;
}
function HE(e) {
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
    d = Y(),
    f = (0, R.useMemo)(() => u.slice(0, 5), [u]),
    { data: p } = Jg((0, R.useMemo)(() => f.map((e) => e.appid), [f])),
    m = f
      .map((e, t) =>
        p?.has(e.appid)
          ? (0, H.jsx)(
              eD,
              { gameStat: e, gridClass: `Game${t}` },
              `${t}_${e.appid}`,
            )
          : null,
      )
      .filter((e) => e !== null),
    h = [
      WE(s, t),
      qE(n, r),
      GE(n, l, VE(n) ? t.GetPreviousYearSummary()?.longest_streak : void 0),
    ].filter((e) => e !== null),
    g = (0, H.jsx)(
      YE,
      {
        rgGamesLength: o.length,
        nNewGames: c,
        nDemoPlayed: i,
        nPlaytestPlayed: a,
        nYear: t.GetYear(),
        nPreviousYearsGames: VE(n)
          ? t.GetPreviousYearSummary()?.games_played
          : void 0,
      },
      `overview`,
    );
  return (0, H.jsx)($, {
    children: (0, H.jsxs)(`div`, {
      className: (0, Q.default)(X, uy),
      children: [
        (0, H.jsx)(JE, {
          rgGamesLength: o.length,
          nNewGames: c,
          totalAchievementUnlocked: s,
          nTotalPlaytimeSeconds: r.total_playtime_seconds || 0,
          nTotalPercentagePlaytimex100: r.total_playtime_percentagex100,
        }),
        o.length !== 1 &&
          (0, H.jsx)(H.Fragment, {
            children: (0, H.jsxs)(`div`, {
              className: `xJQGByL-21g-`,
              children: [
                (0, H.jsx)(`div`, {
                  className: `bXtzee8AefM-`,
                  children: d(`#YIR_YourSummary_SubTitle`),
                }),
                (0, H.jsx)(UE, { overview: g, statFillers: h, gameFillers: m }),
              ],
            }),
          }),
      ],
    }),
  });
}
function UE(e) {
  let { statFillers: t, gameFillers: n, overview: r } = e;
  return n.length > 2 && t.length > 1
    ? (0, H.jsx)(`div`, {
        className: py,
        children: [r, t[0], t[1], n[0], n[1], n[2]],
      })
    : n.length > 1 && t.length > 2
      ? (0, H.jsx)(`div`, {
          className: py,
          children: [r, t[1], t[2], t[0], n[0], n[1]],
        })
      : t.length == 1 && n.length > 3
        ? (0, H.jsx)(`div`, {
            className: py,
            children: [r, t[0], n[0], n[1], n[2], n[3]],
          })
        : n.length > 1
          ? (0, H.jsx)(`div`, { className: my, children: [r, n[0], n[1]] })
          : null;
}
function WE(e, t) {
  return e > 0
    ? (0, H.jsx)(ZE, { userYearInReview: t }, `totalAchievements`)
    : null;
}
function GE(e, t, n) {
  return t &&
    typeof t.longest_consecutive_days == `number` &&
    typeof n == `number` &&
    t.longest_consecutive_days <= 1 &&
    n <= 1
    ? null
    : t &&
        typeof t.longest_consecutive_days == `number` &&
        t.longest_consecutive_days > 0 &&
        !eg()
      ? (0, H.jsx)(
          QE,
          { oLongestStreak: t, nYear: e, nPrevLongestStreamDays: n },
          `longestStreak`,
        )
      : null;
}
var KE = 1e3;
function qE(e, t) {
  let n = t.controller_playtime_percentagex100 + t.deck_playtime_percentagex100,
    r =
      t.total_playtime_percentagex100 -
      t.controller_playtime_percentagex100 -
      t.vr_playtime_percentagex100 -
      t.deck_playtime_percentagex100;
  return n < KE || r < KE
    ? null
    : (0, H.jsx)($E, { oTotalStats: t, nYear: e }, `hardwareTime`);
}
function JE(e) {
  let {
      rgGamesLength: t,
      nNewGames: n,
      totalAchievementUnlocked: r,
      nTotalPlaytimeSeconds: i,
      nTotalPercentagePlaytimex100: a,
    } = e,
    o = Y(),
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
    (0, H.jsx)(`div`, { className: sy, children: s })
  );
}
function YE(e) {
  let t = Nv(),
    {
      rgGamesLength: n,
      nNewGames: r,
      nDemoPlayed: i,
      nPlaytestPlayed: a,
      nYear: o,
      nPreviousYearsGames: s,
    } = e,
    c = J(),
    l = dw(`bg_2023.svg`),
    u;
  return (
    n > 99999 ? (u = Jy) : n > 99 && (u = qy),
    (0, H.jsx)(`div`, {
      className: (0, Q.default)(fy, c.SummaryCtnShadow),
      children: (0, H.jsxs)(`div`, {
        className: (0, Q.default)(Ey, hy, c.GridItem, yy, c.SummaryCtn),
        children: [
          (0, H.jsx)(`div`, { className: Dy }),
          (0, H.jsx)(`div`, {
            className: (0, Q.default)(by, Ry),
            style: { backgroundImage: `url(${l})` },
          }),
          (0, H.jsxs)(`div`, {
            className: By,
            children: [
              (0, H.jsx)(`div`, {
                className: ny,
                children: L.LocalizeReact(
                  `#YearInReview_SteamRewindHeader`,
                  (0, H.jsx)(`span`, {
                    className: (0, Q.default)(ay, c.UserName),
                    children: L.Localize(`#YearInReview_PossessiveUserName`, t),
                  }),
                  kr.Localize(`#date_year`, o),
                ),
              }),
              (0, H.jsxs)(`div`, {
                className: (0, Q.default)(Uy, Hy),
                children: [
                  (0, H.jsx)(`div`, {
                    className: (0, Q.default)(Cy, u),
                    children: P(n),
                  }),
                  (0, H.jsx)(`div`, {
                    className: Ky,
                    children: L.LocalizePlural(`#YIR_YourSummary_Games`, n),
                  }),
                  (0, H.jsx)(XE, {
                    strTokenPrefix: `#YIR_YourSummary_PrevYear_Game`,
                    nCurValue: n,
                    nPrevValue: s,
                  }),
                ],
              }),
            ],
          }),
          (0, H.jsxs)(`div`, {
            className: Wy,
            children: [
              !!r &&
                (0, H.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, H.jsx)(`div`, {
                      className: `ERwgqbs67Y0-`,
                      children: P(r),
                    }),
                    (0, H.jsx)(`div`, {
                      className: `Ro3m9drEqnI-`,
                      children: L.LocalizePlural(
                        `#YIR_YourSummary_GamesFirst`,
                        r,
                      ),
                    }),
                  ],
                }),
              !!i &&
                (0, H.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, H.jsx)(`div`, {
                      className: `ERwgqbs67Y0-`,
                      children: P(i),
                    }),
                    (0, H.jsx)(`div`, {
                      className: `Ro3m9drEqnI-`,
                      children: L.LocalizePlural(`#YIR_YourSummary_Demos`, i),
                    }),
                  ],
                }),
              !!a &&
                (0, H.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, H.jsx)(`div`, {
                      className: `ERwgqbs67Y0-`,
                      children: P(a),
                    }),
                    (0, H.jsx)(`div`, {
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
function XE(e) {
  let { strTokenPrefix: t, nCurValue: n, nPrevValue: r } = e;
  if (r != null && r !== 0 && n !== 0)
    return n == r
      ? null
      : n < r
        ? (0, H.jsxs)(`div`, {
            className: Xy,
            children: [
              (0, H.jsx)(`div`, { className: (0, Q.default)(Zy, eb) }),
              (0, H.jsx)(`div`, {
                className: Qy,
                children: L.LocalizePlural(`${t}Less`, r - n, P(r - n)),
              }),
            ],
          })
        : (0, H.jsxs)(`div`, {
            className: Xy,
            children: [
              (0, H.jsx)(`div`, { className: (0, Q.default)(Zy, $y) }),
              (0, H.jsx)(`div`, {
                className: Qy,
                children: L.LocalizePlural(`${t}More`, n - r, P(n - r)),
              }),
            ],
          });
}
function ZE(e) {
  let { userYearInReview: t } = e,
    n = t.GetPlayTimeStats().summary_stats;
  t.GetFilteredGameSummary();
  let r = t.GetYear(),
    i = J();
  if (!n) return null;
  let a = t.GetAchievementSets(),
    o = a && a.total_sets > 0,
    s = dw(`achievement_grid_02.webp`),
    c;
  return (
    typeof n.total_achievements == `number` && n.total_achievements > 99999
      ? (c = Jy)
      : typeof n.total_achievements == `number` &&
        n.total_achievements > 99 &&
        (c = qy),
    (0, H.jsx)(`div`, {
      className: (0, Q.default)(fy, i.SummaryCtnShadow),
      children: (0, H.jsxs)(`div`, {
        className: (0, Q.default)(
          Ey,
          hy,
          i.GridItem,
          zy,
          void 0,
          i.SummaryCtn,
          i.AchievementBlock,
        ),
        children: [
          (0, H.jsx)(`div`, { className: Dy }),
          (0, H.jsx)(`div`, {
            className: (0, Q.default)(by, Ry),
            style: { backgroundImage: `url(${s})` },
          }),
          (0, H.jsxs)(`div`, {
            className: (0, Q.default)(Uy, Sy),
            children: [
              (0, H.jsx)(`div`, {
                className: (0, Q.default)(Cy, c),
                children: P(n.total_achievements),
              }),
              (0, H.jsx)(`div`, {
                className: Ky,
                children: L.LocalizePlural(
                  `#YIR_YourSummary_Achievement`,
                  n.total_achievements,
                ),
              }),
              (0, H.jsx)(XE, {
                strTokenPrefix: `#YIR_YourSummary_PrevYear_Ach`,
                nCurValue: n.total_achievements,
                nPrevValue: VE(r)
                  ? t.GetPreviousYearSummary()?.unlocked_achievements
                  : void 0,
              }),
            ],
          }),
          (0, H.jsxs)(`div`, {
            className: Ly,
            children: [
              !o &&
                (0, H.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, H.jsx)(`div`, {
                      className: (0, Q.default)(`ERwgqbs67Y0-`),
                      children: P(n.total_games_with_achievements || 0),
                    }),
                    (0, H.jsx)(`div`, {
                      className: `Ro3m9drEqnI-`,
                      children: L.LocalizePlural(
                        `#YIR_YourSummary_Achievement_Games`,
                        n.total_games_with_achievements,
                      ),
                    }),
                  ],
                }),
              (0, H.jsxs)(`div`, {
                className: Uy,
                children: [
                  (0, H.jsx)(`div`, {
                    className: Cy,
                    children: P(n.total_rare_achievements || 0),
                  }),
                  (0, H.jsx)(`div`, {
                    className: Ky,
                    children: L.LocalizePlural(
                      `#YIR_YourSummary_Achievement_Rare`,
                      n.total_rare_achievements,
                    ),
                  }),
                ],
              }),
              o &&
                (0, H.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, H.jsx)(`div`, {
                      className: `ERwgqbs67Y0-`,
                      children: P(a.total_sets),
                    }),
                    (0, H.jsx)(`div`, {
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
function QE(e) {
  let { oLongestStreak: t, nPrevLongestStreamDays: n } = e,
    r = t.rtime_start ?? 0,
    i = t.longest_consecutive_days ?? 0,
    a = Lv(),
    o = a(r),
    s = a(r + i * 24 * 60 * 60),
    c = J();
  if (eg()) return null;
  let l = dw(`streak_bg.jpg`);
  return (0, H.jsx)(`div`, {
    className: (0, Q.default)(fy, c.SummaryCtnShadow),
    children: (0, H.jsxs)(`div`, {
      className: (0, Q.default)(
        Ey,
        hy,
        c.GridItem,
        xy,
        c.SummaryCtn,
        c.StreakBlock,
      ),
      children: [
        (0, H.jsx)(`div`, { className: Dy }),
        (0, H.jsx)(`div`, {
          className: (0, Q.default)(by, Ry),
          style: { backgroundImage: `url(${l})` },
        }),
        (0, H.jsxs)(`div`, {
          className: (0, Q.default)(Uy, Sy),
          children: [
            (0, H.jsx)(`div`, {
              className: Cy,
              children: L.LocalizePlural(
                `#YIR_Game_LongestStreak_DaysPlayed`,
                i,
              ),
            }),
            (0, H.jsx)(`div`, {
              className: Ky,
              children: L.Localize(`#YIR_YourSummary_Stat_Streak`),
            }),
            (0, H.jsx)(`div`, {
              className: Yy,
              children: L.Localize(
                `#YIR_Game_LongestStreak_FromDateToDate`,
                o,
                s,
              ),
            }),
            (0, H.jsx)(XE, {
              strTokenPrefix: `#YIR_YourSummary_PrevYear_Day`,
              nCurValue: i,
              nPrevValue: n,
            }),
          ],
        }),
        (0, H.jsx)(`div`, {
          className: Ly,
          children: (0, H.jsxs)(`div`, {
            className: (0, Q.default)(Uy, Gy),
            children: [
              (0, H.jsx)(`div`, {
                className: Cy,
                children: P(t.streak_games.length),
              }),
              (0, H.jsx)(`div`, {
                className: Ky,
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
function $E(e) {
  let { oTotalStats: t, nYear: n } = e,
    r = Fv(
      t.total_playtime_percentagex100 -
        t.controller_playtime_percentagex100 -
        t.vr_playtime_percentagex100 -
        t.deck_playtime_percentagex100,
    ),
    i = t.controller_playtime_percentagex100 + t.deck_playtime_percentagex100,
    a = Fv(i),
    o = dw(`keyboard.png?v=3`),
    s = dw(`controllers.png?v=2`),
    c = J(),
    l,
    u,
    d;
  return (
    Math.floor(i / 100) < 40
      ? ((l = 40), (u = Ny), (d = Py))
      : Math.floor(i / 100) > 60
        ? ((l = 60), (u = Py), (d = Ny))
        : (l = i / 100),
    (0, H.jsx)(`div`, {
      className: (0, Q.default)(fy, c.SummaryCtnShadow),
      children: (0, H.jsxs)(`div`, {
        className: (0, Q.default)(
          Oy,
          Ey,
          hy,
          c.GridItem,
          wy,
          c.SummaryCtn,
          c.HardwareBlock,
        ),
        children: [
          (0, H.jsx)(`div`, { className: Dy }),
          (0, H.jsxs)(`div`, {
            className: ky,
            children: [
              (0, H.jsxs)(`div`, {
                className: Ay,
                children: [
                  (0, H.jsx)(`div`, {
                    className: by,
                    style: { background: `url(${o}) bottom` },
                  }),
                  (0, H.jsx)(`div`, {
                    className: (0, Q.default)(jy, d),
                    children: r,
                  }),
                  (0, H.jsx)(`div`, {
                    className: (0, Q.default)(Fy, d),
                    children: L.Localize(`#YIR_HowYouPlayed_Keyboard_Generic`),
                  }),
                ],
              }),
              (0, H.jsxs)(`div`, {
                className: My,
                style: { height: l + `%` },
                children: [
                  (0, H.jsx)(`div`, {
                    className: by,
                    style: { background: `url(${s}) top` },
                  }),
                  (0, H.jsx)(`div`, {
                    className: (0, Q.default)(jy, u),
                    children: a,
                  }),
                  (0, H.jsx)(`div`, {
                    className: (0, Q.default)(Fy, u),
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
function eD(e) {
  let { gameStat: t, gridClass: n } = e,
    { appid: r } = t,
    { item: i } = qg(r),
    a = Gv(0, [r]),
    o = J();
  if (!i) return null;
  let s = Ar(i.assets, `library_hero`),
    c = Math.trunc(t.stats.total_sessions);
  return (0, H.jsx)(`div`, {
    className: (0, Q.default)(fy, o.SummaryCtnShadow),
    children: (0, H.jsxs)(`div`, {
      className: (0, Q.default)(Ey, hy, o.GridItem, Jv[n], o.SummaryCtn, o[n]),
      onClick: a,
      children: [
        (0, H.jsx)(`div`, { className: Dy }),
        (0, H.jsx)(`div`, {
          className: (0, Q.default)(by, o.BackgroundImage),
          style: { backgroundImage: `url(${s})` },
        }),
        (0, H.jsx)(`div`, { className: Iy, children: i.info.name }),
        (0, H.jsxs)(`div`, {
          className: Ly,
          children: [
            (0, H.jsx)(tD, {
              percentVal: t.stats.total_playtime_percentagex100,
              subToken: `#YIR_Game_PlayStat`,
            }),
            (0, H.jsxs)(`div`, {
              className: Uy,
              children: [
                (0, H.jsx)(`div`, { className: Cy, children: P(c) }),
                (0, H.jsx)(`div`, {
                  className: Ky,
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
function tD(e) {
  let { percentVal: t, subToken: n, className: r } = e,
    i = Fv(t),
    a = `${n}_Percent`;
  return (0, H.jsxs)(`div`, {
    className: (0, Q.default)(Uy, r),
    children: [
      (0, H.jsx)(`div`, { className: Cy, children: i }),
      (0, H.jsx)(`div`, { className: Ky, children: L.Localize(a) }),
    ],
  });
}
var nD = `VliP-d3rrOA-`,
  rD = `ljhBLkfoQoA-`,
  iD = `LpT4rH42gQA-`,
  aD = `_0KyNXUd2ye8-`,
  oD = `XVKp9D8UO7c-`,
  sD = `RY2J6XyyEuM-`,
  cD = `yaLK-z4T8sw-`;
VC();
var lD = R.memo(function (e) {
    let { data: t, topMonthlyAppsAndRanks: n } = e,
      r = J(),
      i = (0, R.useCallback)((e, n) => (t[n]?.date ? ic(t[n].date) : ``), [t]),
      a = (0, R.useRef)(void 0);
    return (0, H.jsxs)(nm, {
      responsive: !0,
      style: { width: `100%`, height: `100%` },
      data: t,
      margin: { top: 25, left: 0, right: 0, bottom: 0 },
      barGap: 30,
      children: [
        (0, H.jsx)(se, { vertical: !1, stroke: `#a0aab6` }),
        (0, H.jsx)(Ce, {
          tickFormatter: Fv,
          tick: { fill: `white` },
          axisLine: !0,
        }),
        (0, H.jsx)(jt, {
          wrapperStyle: { outline: `none` },
          allowEscapeViewBox: { x: !1, y: !0 },
          isAnimationActive: !1,
          offset: 0,
          content: (e) =>
            (0, H.jsx)(dD, {
              active: e.active,
              payload: e.payload,
              hoveredBarIDRef: a,
            }),
        }),
        (0, H.jsx)(ye, {
          barSize: 60,
          dataKey: `topPlayedPercentBreakdownPerMonth.${cg}`,
          name: cg,
          stackId: `a`,
          fill: r.monthOthersColor,
          onMouseEnter: () => (a.current = cg),
          onMouseOut: () => (a.current = void 0),
        }),
        n.map((e, t) =>
          (0, H.jsx)(
            ye,
            {
              barSize: 60,
              dataKey: `topPlayedPercentBreakdownPerMonth.${e.appid}`,
              name: e.appid.toString(),
              stackId: `a`,
              fill: r[`topApp_${e.rank}`],
              onMouseEnter: () => (a.current = e.appid.toString()),
              onMouseOut: () => (a.current = void 0),
            },
            `${t}`,
          ),
        ),
        (0, H.jsx)(Oe, {
          interval: 0,
          tick: (0, H.jsx)(_D, {}),
          tickFormatter: i,
        }),
      ],
    });
  }),
  uD = 7;
function dD(e) {
  let { active: t, payload: n, hoveredBarIDRef: r } = e,
    i = J(),
    a = Y();
  if (t && n && n.length) {
    let e = n[0].payload.date.getUTCMonth(),
      t = L.Localize(`#YIR_MonthlyCharts_MonthNoun_${e + 1}`),
      o = n[0].payload.topPlayedPercentBreakdownPerMonth[sg],
      s = Object.keys(n[0].payload.otherPlayedPercentBreakdownForMonth),
      c = n[0].payload.topPlayedRelativePercentBreakdownForMonth,
      l = n.find((e) => e.name === r.current),
      u = l?.name === cg,
      d = n
        .map((e) => {
          let r = e.name,
            i = c[e.name];
          if (r === `percentOtherGamesRelativeMonth`) {
            let a = u && n.length == 1;
            return (0, H.jsxs)(
              R.Fragment,
              {
                children: [
                  !a &&
                    (0, H.jsx)(`div`, {
                      className: (0, Q.default)(e === l && `QlEkl-Bj9Tk-`),
                      children: yD(
                        i,
                        t,
                        `#YIR_MonthlyCharts_OtherGamesTooltip`,
                      ),
                    }),
                  u &&
                    s
                      .slice(0, uD)
                      .map((e) =>
                        (0, H.jsx)(
                          mD,
                          { appId: e, className: `QlEkl-Bj9Tk-` },
                          e,
                        ),
                      ),
                  u &&
                    s.length > uD &&
                    (0, H.jsx)(`div`, {
                      className: `QlEkl-Bj9Tk-`,
                      children: L.Localize(
                        `#YIR_MonthlyCharts_OtherGamesTooltip_AndMore`,
                        s.length - uD,
                      ),
                    }),
                ],
              },
              r,
            );
          }
          return e.value
            ? (0, H.jsx)(
                hD,
                {
                  appId: r,
                  className: (0, Q.default)(e === l && `QlEkl-Bj9Tk-`),
                  date: t,
                  value: i,
                },
                r,
              )
            : null;
        })
        .reverse(),
      f = d.length == 1 && s.length > 0;
    return (0, H.jsxs)(zc, {
      style: { "--hovered-color": l?.color ?? i.monthOthersColor },
      className: nD,
      children: [
        (0, H.jsx)(`div`, {
          className: rD,
          children: yD(o, t, `#YIR_MonthlyCharts_PlayedTotalTooltip`),
        }),
        (0, H.jsxs)(`div`, {
          className: iD,
          children: [
            (0, H.jsx)(`div`, {
              className: oD,
              children:
                l &&
                (0, H.jsxs)(H.Fragment, {
                  children: [
                    !u && (0, H.jsx)(pD, { appId: l.name }),
                    u && (0, H.jsx)(fD, { appIds: s.slice(0, 7) }),
                  ],
                }),
            }),
            (0, H.jsxs)(`div`, {
              className: aD,
              children: [
                !f &&
                  (0, H.jsxs)(H.Fragment, {
                    children: [
                      (0, H.jsx)(`div`, {
                        children: L.Localize(
                          `#YIR_MonthlyCharts_PlayedSubtitleTooltip`,
                        ),
                      }),
                      d,
                    ],
                  }),
                f &&
                  l &&
                  (0, H.jsxs)(H.Fragment, {
                    children: [
                      (0, H.jsx)(`div`, {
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
function fD({ appIds: e }) {
  return (0, H.jsx)(`div`, {
    className: sD,
    children: e?.map((t, n) =>
      (0, H.jsx)(
        pD,
        { appId: t, style: { zIndex: e.length - n, "--stack-position": n } },
        t,
      ),
    ),
  });
}
function pD({ appId: e, style: t }) {
  let { item: n } = qg(parseInt(e));
  if (!n?.assets) return null;
  let r = Ar(n.assets, `library_capsule`) || l_;
  return (0, H.jsx)(`img`, { alt: ``, style: t, className: cD, src: r });
}
function mD({ appId: e, className: t }) {
  let { item: n } = qg(parseInt(e));
  return n
    ? (0, H.jsx)(`div`, { className: t, children: n.info.name }, e)
    : null;
}
function hD(e) {
  let { appId: t, className: n, value: r, date: i } = e,
    { item: a } = qg(parseInt(t));
  return a
    ? (0, H.jsx)(
        `div`,
        {
          className: n,
          children: yD(
            r,
            i,
            `#YIR_MonthlyCharts_TopPlayedTooltip`,
            (0, H.jsx)(`b`, { children: a.info.name }),
          ),
        },
        t,
      )
    : null;
}
var gD = R.memo(function (e) {
  let { data: t, name: n, color: r } = e,
    i = J(),
    a = (0, R.useCallback)((e, n) => (t[n]?.date ? ic(t[n].date) : ``), [t]),
    [o, s] = (0, R.useState)(!1);
  (0, R.useEffect)(() => {
    s(document.documentElement.matches(`:dir(rtl)`));
  }, []);
  let c = `left`;
  return (
    o && (c = `right`),
    (0, H.jsxs)(nm, {
      responsive: !0,
      style: { width: `100%`, height: `100%` },
      data: t,
      margin: { top: 25, left: 0, right: 0, bottom: 0 },
      barGap: 30,
      children: [
        (0, H.jsx)(jt, {
          wrapperStyle: {
            outline: `1px solid ` + (r ?? i.chartAccentColorAlt),
          },
          allowEscapeViewBox: { x: !1, y: !0 },
          reverseDirection: { x: o, y: !1 },
          isAnimationActive: !1,
          content: (e) =>
            (0, H.jsx)(vD, { active: e.active, payload: e.payload, name: n }),
        }),
        (0, H.jsx)(se, { vertical: !1, stroke: `#a0aab6` }),
        (0, H.jsx)(Ce, {
          tickFormatter: Fv,
          tick: { fill: `white` },
          axisLine: !0,
          orientation: c,
        }),
        (0, H.jsx)(ye, {
          barSize: 60,
          dataKey: `percent`,
          fill: r ?? i.chartAccentColorAlt,
        }),
        (0, H.jsx)(Oe, {
          interval: 0,
          tick: (0, H.jsx)(_D, { bRTL: o }),
          tickFormatter: a,
          color: `#ffffff`,
          reversed: o,
        }),
      ],
    })
  );
});
function _D(e) {
  let { x: t, y: n, payload: r, bRTL: i } = e,
    a = e.tickFormatter(r.value, r.index),
    o = `end`,
    s = `rotate(-35)`;
  return (
    i && ((o = `start`), (s = `rotate(35)`)),
    (0, H.jsx)(`g`, {
      transform: `translate(${t},${n})`,
      children: (0, H.jsx)(`text`, {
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
function vD(e) {
  let { active: t, payload: n, name: r } = e,
    i = J(),
    a = n[0];
  if (t && a?.value) {
    let e = a.payload.date.getUTCMonth(),
      t = L.Localize(`#YIR_MonthlyCharts_MonthNoun_${e + 1}`),
      n = a.value;
    return (0, H.jsx)(zc, {
      style: { background: `#0e1014` },
      children: (0, H.jsx)(
        `div`,
        {
          style: { color: i.chartAccentColor },
          children: L.LocalizeReact(
            `#YIR_MonthlyCharts_TopPlayedGameTooltip_Percent`,
            (0, H.jsx)(`b`, { children: Fv(n) }),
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
function yD(e, t, n, ...r) {
  let i = `${n}_Percent`;
  return L.LocalizeReact(i, (0, H.jsx)(`b`, { children: Fv(e) }), t, ...r);
}
var bD = `Md96G4kZDAE-`;
function xD(e) {
  let { userYearInReview: t } = e,
    n = Y(),
    r = t.GetChartMonthlyData(),
    i = t.GetTopGameIdsAndRanks(),
    a = t.GetPlayTimeStats().games?.length ?? 0;
  return (0, H.jsx)(`div`, {
    className: bD,
    children:
      a > 1 &&
      (0, H.jsxs)($, {
        className: void 0,
        children: [
          (0, H.jsx)(`div`, {
            className: `jKX9urC1MxY-`,
            children: n(`#YIR_MonthlyCharts_Title`),
          }),
          (0, H.jsx)(`div`, {
            className: `-q3HKBZo0Fg-`,
            children: (0, H.jsx)(`div`, {
              className: `J-KteziHcsY-`,
              children: (0, H.jsx)(lD, { data: r, topMonthlyAppsAndRanks: i }),
            }),
          }),
        ],
      }),
  });
}
var SD = 2022,
  CD = `_2fXTkYFuLL0-`,
  wD = `_5hU6-LHkC9I-`,
  TD = `N5WJoNh0dWc-`,
  ED = `_9UHKsa6Ajc8-`,
  DD = `_5kwDCySxduE-`,
  OD = `HRIqXmdeQQU-`,
  kD = `r3aEyt5Llxk-`,
  AD = `_2-5fHHIDWj8-`,
  jD = `tgiOsWWv8nw-`,
  MD = `_3kqxw0wLJ-Q-`,
  ND = `wlHDLgvcDaY-`,
  PD = `_7HxW8ABT2Qw-`,
  FD = `_1XiF5sig4jA-`;
function ID(e) {
  let { appid: t, userYearInReview: n } = e,
    r = Mg(t),
    i = !!n.GetAchievementSetsForApp(t)?.completed_sets.length;
  return !r || (!r.achievements?.length && !i)
    ? null
    : (0, H.jsx)(F, {
        children: (0, R.createElement)(LD, {
          ...e,
          key: `achievementunlucklist_` + t,
          userUnlockedAchievements: r,
        }),
      });
}
function LD(e) {
  let {
      appid: t,
      userYearInReview: n,
      bBlurContent: r,
      userUnlockedAchievements: i,
    } = e,
    [a, o] = (0, R.useState)(r),
    s = Y(),
    c = () => o(!1),
    l = i.achievements?.length ?? 0,
    u = n.GetAchievementSetsForApp(t)?.completed_sets ?? [],
    d = ou({ appid: t, profileUrl: un(n.GetSteamID()) }),
    f = fn();
  return (0, H.jsxs)(`div`, {
    className: (0, Q.default)(X, CD),
    children: [
      a &&
        (0, H.jsx)(`div`, {
          onClick: c,
          className: `_2i6-GdwcqFw-`,
          children: L.Localize(`#YIR_TopGames_ContentRestrictionAchievements`),
        }),
      u.length > 0 && (0, H.jsx)(RD, { appid: t, completedSets: u }),
      l > 0 &&
        (0, H.jsxs)(H.Fragment, {
          children: [
            (0, H.jsxs)(`div`, {
              className: `_5hU6-LHkC9I-`,
              children: [
                (0, H.jsx)(`div`, {
                  className: `N5WJoNh0dWc-`,
                  children: s(`#YIR_TopGames_Achievements`),
                }),
                (0, H.jsxs)(`div`, {
                  className: `zDLaFJWW2Nk-`,
                  children: [
                    f &&
                      (0, H.jsx)(`a`, {
                        href: d,
                        className: `cOnRdqZh5ak-`,
                        children: L.Localize(`#YIR_SeeAllAchievements`),
                      }),
                    !f &&
                      (0, H.jsx)(so, {
                        href: d,
                        target: `_blank`,
                        className: `cOnRdqZh5ak-`,
                        children: L.Localize(`#YIR_SeeAllAchievements`),
                      }),
                  ],
                }),
              ],
            }),
            (0, H.jsx)(`div`, {
              className: `JIuGrMQYevI-`,
              children: (0, H.jsxs)(`div`, {
                className: `WzRwXnpcz6g-`,
                children: [
                  (0, H.jsxs)(`div`, {
                    className: `_4AJ91mlqTEg-`,
                    children: [
                      (0, H.jsx)(`div`, {
                        className: `OetAU-ImB-A-`,
                        children: P(l),
                      }),
                      (0, H.jsx)(`div`, {
                        className: `qRqoeOi-LW0-`,
                        children: L.LocalizeReact(
                          `#YIR_UnlockedThisYear_Short`,
                          (0, H.jsx)(`br`, {}),
                        ),
                      }),
                    ],
                  }),
                  (0, H.jsx)(BD, { userUnlockedAchievements: i }),
                ],
              }),
            }),
          ],
        }),
    ],
  });
}
function RD(e) {
  let { appid: t, completedSets: n } = e,
    { data: r } = cu(t),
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
    : (0, H.jsxs)(H.Fragment, {
        children: [
          (0, H.jsx)(`div`, {
            className: wD,
            children: (0, H.jsx)(`div`, {
              className: TD,
              children: L.Localize(`#YIR_TopGames_CompletedSets`),
            }),
          }),
          (0, H.jsx)(`div`, {
            className: ED,
            children: i.map(({ group: e, completed: n }) =>
              (0, H.jsx)(zD, { appid: t, group: e, completed: n }, e.id),
            ),
          }),
        ],
      });
}
function zD(e) {
  let { appid: t, group: n, completed: r } = e,
    i = Lv(),
    a = !!n.dlcappid,
    { item: o } = qg(n.dlcappid || void 0),
    s = Ar(o?.assets, `header`, `small_capsule`),
    { item: c } = qg(t),
    l = (n.id === 0 && c?.info.name) || n.name,
    u = (0, R.useMemo)(
      () => n.achievements.map((e) => e.icon_achieved).filter((e) => !!e),
      [n],
    );
  return (0, H.jsxs)(`div`, {
    className: (0, Q.default)(DD, a && `CRaWwQF201Q-`),
    children: [
      (0, H.jsx)(Kh, { className: OD, icons: u, noStars: !0 }),
      (0, H.jsx)(Dh, {
        containerClassName: kD,
        complete: 1,
        isDlc: a,
        showCount: !1,
        shine: !0,
        sparkles: !0,
      }),
      s &&
        (0, H.jsx)(`img`, {
          className: `fdCuofBU4Ds-`,
          loading: `lazy`,
          src: s,
          alt: o?.info.name ?? ``,
        }),
      (0, H.jsxs)(`div`, {
        className: AD,
        children: [
          (0, H.jsxs)(`div`, {
            className: jD,
            children: [
              a &&
                (0, H.jsxs)(`span`, {
                  className: `g-u3U-vX7yQ-`,
                  children: [au(), ` `],
                }),
              l,
            ],
          }),
          (0, H.jsx)(`div`, {
            className: MD,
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
function BD(e) {
  let { userUnlockedAchievements: t } = e,
    n = t.appid;
  Bs(n, `Missing appid for achievements list!`);
  let r = Ng(n),
    { data: i } = hu(n),
    a = (0, R.useMemo)(
      () =>
        [...(t.achievements ?? [])].sort(
          (e, t) => (e.rtime_unlocked ?? 0) - (t.rtime_unlocked ?? 0),
        ),
      [t],
    );
  return a?.length > 0
    ? (0, H.jsx)(H.Fragment, {
        children: a
          .map((e) => r.get(e.achievement_name_internal ?? ``))
          .filter((e) => !!e?.icon_achieved)
          .map((e) =>
            (0, H.jsx)(
              VD,
              {
                appid: n,
                achievement: e,
                globalUnlockPercent: i?.percentages[e.internal_key],
              },
              `displayAch_` + e.api_name,
            ),
          ),
      })
    : (0, H.jsx)(an, { size: `small`, string: kr.Localize(`#Loading`) });
}
function VD(e) {
  let { achievement: t, appid: n, globalUnlockPercent: r } = e,
    i = uu(r),
    a = { internal_key: t.internal_key, unlocked: !0, unlock_time: 0 };
  return (0, H.jsx)(hh, {
    appid: n,
    achievement: t,
    progress: a,
    globalUnlockPercent: r,
    isHidden: !1,
    hideUnlockLine: !0,
    children: (0, H.jsx)(`div`, {
      className: (0, Q.default)({ [PD]: i, [ND]: !0 }),
      children: (0, H.jsx)(du, {
        imgURL: t.icon_achieved,
        className: FD,
        alt: t.name ?? t.api_name,
        glow: i,
        hideNativeTooltip: !0,
      }),
    }),
  });
}
var HD = `l-51YapU23U-`,
  UD = `MFK0ZYn4p8Y-`,
  WD = `z5SvMUtFD4c-`,
  GD = `Pj3LFELaj0I-`;
function KD(e) {
  let { appid: t, bBlurContent: n, nYear: r } = e,
    i = Ig(t),
    [a, o] = en(),
    s = Y();
  return !i || i.length == 0
    ? null
    : (0, H.jsxs)(`div`, {
        className: (0, Q.default)(X, HD),
        children: [
          o,
          (0, H.jsx)(`div`, {
            className: UD,
            children: s(`#YIR_ScreenshotsThisYear`),
          }),
          (0, H.jsx)(`div`, {
            className: WD,
            children: i.map((e, t) =>
              (0, H.jsx)(
                JD,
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
var qD = `?imw=375&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false`;
function JD(e) {
  let {
      screenshot: t,
      fnSetExpandScreenShot: n,
      bBlurContent: r,
      nYear: i,
    } = e,
    [a, o] = (0, R.useState)(r),
    s = { backgroundImage: `url(${t.image_url + qD})` };
  return (0, H.jsxs)(`div`, {
    className: GD,
    onClick: () => {
      (a && o(!1), n());
    },
    style: s,
    children: [
      a &&
        (0, H.jsx)(`div`, {
          className: `L83TMGRMjs8-`,
          children: L.Localize(`#YIR_TopGames_ContentRestrictionScreenshots`),
        }),
      (0, H.jsx)(`img`, { alt: ``, src: dw(`screenshot_placeholder.png`) }),
    ],
  });
}
function YD(e) {
  let { userYearInReview: t } = e,
    n = t.GetTopGamesShownAppIDs(),
    r = Y(),
    i = (0, R.useMemo)(() => n?.slice(0, 5), [0, 5, n]);
  if (!n || n.length == 0 || 0 > n.length) return null;
  let a = n.length > 1;
  return (0, H.jsx)(`div`, {
    className: (0, Q.default)(g_),
    children: (0, H.jsxs)(cn, {
      placeholderHeight: `100vh`,
      rootMargin: gg,
      className: h_,
      children: [
        !!a &&
          (0, H.jsx)(`div`, {
            className: (0, Q.default)(`_4RT2F1qWDf0-`, void 0),
            children: (0, H.jsx)(`div`, {
              className: `mNRC0alPlMM-`,
              children: r(`#YIR_TopGame_mostplayed_intro`),
            }),
          }),
        i.map((e, n) =>
          (0, H.jsx)(
            $,
            {
              children: (0, H.jsx)(
                eO,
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
function XD(e) {
  let { gameSummary: t, index: n, userYearInReview: r } = e,
    i = Y(),
    a = Pv(),
    o = t.appid,
    s = r.GetYear();
  for (let e = s; e >= SD; --e) {
    let t = `#steamrewind${e}_gametext_appid_${o}`,
      n = a(e, t, s);
    if (n !== void 0)
      return (0, H.jsxs)(`div`, { className: w_, children: [n, ` `] });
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
      ? (0, H.jsx)(`div`, {
          className: (0, Q.default)(w_, void 0),
          children: i(c, r.GetYear()),
        })
      : null
  );
}
function ZD(e) {
  let [t, n] = R.useState(!1),
    r = R.useRef(null),
    i = r.current,
    a = qv();
  (R.useEffect(() => {
    (e !== null && e != i && n(!0), e === null && t && n(!1));
  }, [n, t, e, i]),
    (r.current = e));
  let o = R.useRef(void 0),
    s = R.useCallback(() => {
      ((o.current = setTimeout(() => a(e), parseInt(d_))), n(!1));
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
function QD(e) {
  return R.useCallback(
    (t) => {
      t.target == t.currentTarget && e();
    },
    [e],
  );
}
function $D(e) {
  let { userYearInReview: t } = e,
    { unAppID: n, length: r, index: i = 0 } = Uv(),
    [a, o] = ZD(n),
    s = QD(o),
    c = Kv(i + 1),
    l = Kv(i - 1),
    u = Zo();
  if (n == null && !a) return null;
  let d = (0, Q.default)(_v, a && `eAjysxH-TgY-`, u && `maE92CVTDsk-`),
    f = (0, H.jsx)(`div`, {
      className: d,
      onClick: s,
      children: (0, H.jsxs)(`div`, {
        className: yv,
        children: [
          (0, H.jsx)(`div`, {
            className: Cv,
            children:
              n !== null &&
              (0, H.jsx)(eO, { unAppID: n, userYearInReview: t, index: 1 }),
          }),
          (0, H.jsx)(tn, {
            index: i,
            numElements: r,
            fnForward: c,
            fnBackwards: l,
            fnClose: o,
          }),
        ],
      }),
    });
  return typeof document > `u` ? null : ju.createPortal(f, document.body);
}
var eO = R.memo(function (e) {
  let { unAppID: t, userYearInReview: n, index: r } = e,
    i = n.GetGameStats(t),
    a = Math.trunc(i?.playtime_streak?.longest_consecutive_days || 1),
    o = n.GetGameSummaryForApp(t),
    s = o ? o.parent_appid || t : 0,
    { item: c, bLoading: l } = qg(s),
    u = n.GetAchievementSetsForApp(s)?.completed_sets?.length ?? 0,
    d = u > 0,
    f = mo(c ? $t(c.info) : void 0),
    p = Y(),
    m = r % 2 ? `OddGradient` : `EvenGradient`,
    h = Zo(),
    g = jv(),
    _ = J(),
    v = fn(),
    { gameChartData: y, rank: b } = (0, R.useMemo)(
      () => n.GetChartMonthlyDataForApp(t),
      [t, n],
    );
  if (l)
    return (0, H.jsx)(`div`, {
      className: (0, Q.default)(y_, u_[m], _.TopGameBlockContainer, _[m], b_),
      children: (0, H.jsx)(an, { position: `center` }),
    });
  if (!c || !o) return null;
  let ee = f;
  N.IN_CLIENT && (ee = `steam://openurl/` + ee);
  let te = y?.find((e) => e.percent > 0),
    ne = te ? te.date.getUTCMonth() : null,
    re = ne ? L.Localize(`#YIR_MonthlyCharts_MonthNoun_${ne + 1}`) : ``,
    ie = Math.trunc(o.total_sessions),
    x = ``;
  g && h
    ? (x = `steam://open/games/details/${t}`)
    : g && !N.IN_MOBILE_WEBVIEW && (x = `steam://open/library/details/${t}`);
  let ae = c.info.name ?? ``,
    oe = ae;
  return (
    o.demo
      ? (oe = L.Localize(`#YIR_GameName_PlusDemo`, oe))
      : o.playtest && (oe = L.Localize(`#YIR_GameName_PlusPlaytest`, oe)),
    (0, H.jsxs)($, {
      className: (0, Q.default)(y_, u_[m], _.TopGameBlockContainer, _[m]),
      children: [
        (0, H.jsx)(nO, { item: c }),
        (0, H.jsxs)(`div`, {
          className: S_,
          children: [
            (0, H.jsx)(tO, { item: c }),
            (0, H.jsxs)(`div`, {
              className: (0, Q.default)(X, M_),
              children: [
                (0, H.jsxs)(`div`, {
                  className: N_,
                  children: [
                    (0, H.jsxs)(C, {
                      className: P_,
                      "flow-children": `row`,
                      children: [
                        v &&
                          (0, H.jsx)(`a`, {
                            href: ee,
                            className: `_3zY6l-RwMbM-`,
                            children: L.Localize(`#YIR_TopGames_VisitInStore`),
                          }),
                        !v &&
                          (0, H.jsx)(so, {
                            href: ee,
                            target: `_blank`,
                            className: `_3zY6l-RwMbM-`,
                            children: L.Localize(`#YIR_TopGames_VisitInStore`),
                          }),
                        !!x &&
                          (0, H.jsx)(so, {
                            href: x,
                            className: `_3zY6l-RwMbM-`,
                            children: L.Localize(
                              `#YIR_TopGames_VisitInLibrary`,
                            ),
                          }),
                        !g && (0, H.jsx)(iO, { appID: s }),
                      ],
                    }),
                    (0, H.jsx)(`div`, {
                      className: (0, Q.default)({
                        [T_]: !0,
                        [L_]: (oe?.length ?? 0) > 25,
                      }),
                      children: oe,
                    }),
                    (0, H.jsx)(XD, {
                      gameSummary: o,
                      userYearInReview: n,
                      index: r,
                    }),
                    (0, H.jsxs)(`div`, {
                      className: E_,
                      children: [
                        !!o.total_playtime_percentagex100 &&
                          (0, H.jsxs)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: [
                              (0, H.jsx)(`div`, {
                                className: `Jsbe84OZILs-`,
                                children: Fv(
                                  Math.ceil(o.total_playtime_percentagex100),
                                ),
                              }),
                              (0, H.jsx)(`div`, {
                                className: `ao7jCFf5gSI-`,
                                children: L.Localize(
                                  `#YIR_Game_PercentPlaytime`,
                                ),
                              }),
                            ],
                          }),
                        !!o.total_sessions &&
                          (0, H.jsxs)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: [
                              (0, H.jsx)(`div`, {
                                className: `Jsbe84OZILs-`,
                                children: P(ie),
                              }),
                              (0, H.jsx)(`div`, {
                                className: `ao7jCFf5gSI-`,
                                children: L.Localize(
                                  ie == 1
                                    ? `#YIR_Game_PlaySession_Singular`
                                    : `#YIR_Game_PlaySessions`,
                                ),
                              }),
                            ],
                          }),
                        !eg() &&
                          a > 1 &&
                          (0, H.jsx)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: (0, H.jsxs)(Ba, {
                              toolTipContent: L.LocalizeReact(
                                `#YIR_Game_LongestStreak_ttip`,
                              ),
                              children: [
                                (0, H.jsx)(`div`, {
                                  className: `Jsbe84OZILs-`,
                                  children: P(a),
                                }),
                                (0, H.jsx)(`div`, {
                                  className: `ao7jCFf5gSI-`,
                                  children: L.Localize(
                                    `#YIR_Game_LongestStreak`,
                                  ),
                                }),
                              ],
                            }),
                          }),
                        !!o?.new_this_year &&
                          (0, H.jsx)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: (0, H.jsxs)(Ba, {
                              toolTipContent: p(
                                `#YIR_TopGames_NewThisYEar_ttip`,
                              ),
                              children: [
                                (0, H.jsx)(`div`, {
                                  className: `Jsbe84OZILs-`,
                                  children: (0, H.jsx)(is, {}),
                                }),
                                (0, H.jsx)(`div`, {
                                  className: `ao7jCFf5gSI-`,
                                  children: L.Localize(
                                    `#YIR_TopGames_NewThisYEar`,
                                  ),
                                }),
                              ],
                            }),
                          }),
                        !!d &&
                          (0, H.jsxs)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: [
                              (0, H.jsxs)(`div`, {
                                className: `Jsbe84OZILs-`,
                                children: [P(u), (0, H.jsx)(Ta, {})],
                              }),
                              (0, H.jsx)(`div`, {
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
                  (0, H.jsxs)(`div`, {
                    className: (0, Q.default)(`v6AigbmQ0CY-`, `AJaOL928lBE-`),
                    children: [
                      (0, H.jsx)(`div`, {
                        className: `_1X4tYa2ADHY-`,
                        children: re
                          ? p(
                              o?.new_this_year
                                ? `#YIR_TopGames_firstplayedNew`
                                : `#YIR_TopGames_firstplayed`,
                              re,
                            )
                          : null,
                      }),
                      (0, H.jsx)(`div`, {
                        className: `xPrgBVyuYEE-`,
                        children: (0, H.jsx)(gD, {
                          data: y,
                          name: ae,
                          color: _[`topApp_${b}`],
                        }),
                      }),
                    ],
                  }),
              ],
            }),
          ],
        }),
        (0, H.jsx)(rO, { appid: s, userYearInReview: n, item: c }),
      ],
    })
  );
});
function tO(e) {
  let { item: t } = e,
    n = Mv(t.info),
    r = Ar(t.assets, `library_hero`);
  return (0, H.jsx)(`div`, {
    className: j_,
    style: n ? void 0 : { backgroundImage: `url(${r})` },
  });
}
function nO(e) {
  let { item: t } = e,
    n = J(),
    r = Mv(t.info),
    i = Ar(t.assets, `library_hero`);
  return (0, H.jsx)(H.Fragment, {
    children: (0, H.jsx)(`div`, {
      className: (0, Q.default)(k_, n.BackgroundImageFull),
      style: r ? void 0 : { backgroundImage: `url(${i})` },
    }),
  });
}
function rO(e) {
  let { appid: t, userYearInReview: n, item: r } = e,
    i = Mv(r.info);
  return (0, H.jsxs)(H.Fragment, {
    children: [
      (0, H.jsx)(ID, { bBlurContent: i, appid: t, userYearInReview: n }),
      (0, H.jsx)(KD, { bBlurContent: i, appid: t, nYear: n.GetYear() }),
    ],
  });
}
function iO(e) {
  let { appID: t } = e,
    n = Jt(t),
    r = Cs(t),
    { bIsOwned: i } = Yt(n),
    a = mc(),
    { mutate: o } = Xt(t, !r, a);
  return !j.logged_in || i
    ? null
    : (0, H.jsxs)(C, {
        className: (0, Q.default)(I_),
        onActivate: (e) => {
          (e.preventDefault(), e.stopPropagation(), o());
        },
        children: [
          r ? (0, H.jsx)(Ns, {}) : (0, H.jsx)(xn, {}),
          kr.Localize(r ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`),
        ],
      });
}
function aO(e) {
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
      ? (0, H.jsx)(pO, {
          message: L.Localize(`#YIR_Error_NoShareNoGameplayNotUser`),
        })
      : !n || !r
        ? (0, H.jsx)(pO, { message: L.Localize(`#YIR_Error_NoData`) })
        : (0, H.jsx)(Wg.Provider, {
            value: t,
            children: (0, H.jsx)(C, {
              navRef: a,
              children: (0, H.jsx)(oO, { steamid: n, year: r }),
            }),
          })
  );
}
function oO(e) {
  let { steamid: t, year: n } = e,
    r = new Ri(t),
    [i, a] = vu(r.GetAccountID()),
    { userYearInReview: o, isLoading: s } = Cg(t, n),
    { isLoading: c, isError: l } = Jg(o?.GetTopGamesShownAppIDs() ?? []),
    u = c_();
  if (a || s || c || !u)
    return (0, H.jsx)(an, {
      string: kr.Localize(`#Loading`),
      position: `center`,
    });
  if (!i || !r.BIsIndividualAccount())
    return (0, H.jsx)(pO, { message: L.Localize(`#YIR_Error_NoUser`) });
  if (!o || l)
    return (0, H.jsx)(pO, { message: L.Localize(`#YIR_Error_PageLoadFailed`) });
  let d = !o.GetPlayTimeStats()?.game_summary?.length;
  return j.steamid !== i.steamid && d
    ? (0, H.jsx)(pO, {
        message: L.Localize(`#YIR_Error_NoShareNoGameplayNotUser`),
      })
    : d
      ? (0, H.jsx)(pO, { message: L.Localize(`#YIR_Error_NoShareNoGameplay`) })
      : (0, H.jsx)(C, {
          autoFocus: !0,
          noFocusRing: !0,
          focusable: !1,
          scrollIntoViewType: Ls.NoTransformSparseContent,
          children: (0, H.jsx)(`div`, {
            className: Yv,
            children: (0, H.jsx)(cO, {
              userYearInReview: o,
              avatarAndPersona: i,
            }),
          }),
        });
}
function sO(e) {
  let {
      viewAsUser: t,
      avatarAndPersona: n,
      userYearInReview: r,
      themeYear: i,
      children: a,
    } = e,
    o = yu(i),
    s = ea(),
    c = r.GetSteamID(),
    l = r.GetYear(),
    u = R.useMemo(() => Eg(s, c, l), [s, c, l]),
    d = R.useMemo(
      () => ({
        bIsUser: t,
        persona_name: n.persona_name,
        avatar_url: n.avatar_url,
        themeStyle: o,
      }),
      [t, n.persona_name, n.avatar_url, o],
    );
  return (0, H.jsx)(Av.Provider, {
    value: d,
    children: (0, H.jsx)(Wn, {
      eAdultOnlyMediaBehavior: t ? `allowed` : `masked`,
      children: (0, H.jsx)(Dg.Provider, {
        value: u,
        children: (0, H.jsx)(Vv, { children: a }),
      }),
    }),
  });
}
function cO(e) {
  let { userYearInReview: t, avatarAndPersona: n } = e,
    r = t.GetYear(),
    i = j.logged_in && j.steamid === n.steamid,
    [a, o] = (0, R.useState)(i),
    [s, c] = (0, R.useState)(r);
  return (0, H.jsxs)(sO, {
    viewAsUser: a,
    userYearInReview: t,
    avatarAndPersona: n,
    themeYear: s,
    children: [
      (0, H.jsx)(fO, {
        viewAsUser: a,
        setViewAsUser: o,
        themeYear: s,
        setThemeYear: c,
      }),
      (0, H.jsx)(lO, { ...e, viewAsUser: a }),
    ],
  });
}
function lO(e) {
  let { userYearInReview: t, viewAsUser: n } = e,
    r = t.GetSteamID(),
    i = t.GetYear();
  jg(t);
  let { persona_name: a } = (0, R.useContext)(Av),
    o = t.GetPlayTimeStats().game_summary?.length;
  return (0, H.jsxs)(H.Fragment, {
    children: [
      (0, H.jsx)(dO, { userYearInReview: t }),
      (0, H.jsx)(F, {
        children: (0, H.jsxs)(Jx, {
          userYearInReview: t,
          children: [
            (0, H.jsx)(HE, { userYearInReview: t }),
            o === 1 && (0, H.jsx)(YD, { userYearInReview: t }),
          ],
        }),
      }),
      (0, H.jsx)(F, { children: (0, H.jsx)(GC, { userYearInReview: t }) }),
      typeof o == `number` &&
        o > 1 &&
        (0, H.jsxs)(H.Fragment, {
          children: [
            (0, H.jsx)(YD, { userYearInReview: t }),
            (0, H.jsx)(`div`, {
              className: `xan-F7AKHTg-`,
              children: (0, H.jsx)(F, {
                children: (0, H.jsx)(xD, { userYearInReview: t }),
              }),
            }),
          ],
        }),
      (0, H.jsx)(`div`, {
        className: ab,
        children: (0, H.jsx)(F, {
          children: (0, H.jsx)(_S, { userYearInReview: t }),
        }),
      }),
      (0, H.jsx)(`div`, {
        className: rb,
        children: (0, H.jsx)(F, {
          children: (0, H.jsx)(Tw, { userYearInReview: t }),
        }),
      }),
      !!t.GetPlayTimeStats().playtime_streak &&
        (0, H.jsx)(F, { children: (0, H.jsx)(qw, { userYearInReview: t }) }),
      typeof o == `number` &&
        o > 5 &&
        (0, H.jsx)(F, {
          children: (0, H.jsx)(fx, { userYearInReview: t, nYear: i }),
        }),
      (0, H.jsx)(F, {
        children: (0, H.jsxs)(`div`, {
          className: Cb,
          children: [
            (0, H.jsx)(Jx, {
              userYearInReview: t,
              children: (0, H.jsx)(mO, { playerName: a, userYearInReview: t }),
            }),
            n &&
              (0, H.jsxs)(`div`, {
                className: `GQ15KBYq0dM-`,
                children: [
                  (0, H.jsx)(`div`, {
                    className: `aXiQBfYGO9I-`,
                    children: L.Localize(`#YIR_ShareOptionsTitle`),
                  }),
                  (0, H.jsxs)(C, {
                    className: `QsTph6fo6tE-`,
                    children: [
                      (0, H.jsxs)(`div`, {
                        className: (0, Q.default)(`PmXhnAChGR0-`),
                        children: [
                          (0, H.jsx)(`div`, {
                            className: `smzKi1RTbdQ-`,
                            children: L.Localize(`#YIR_ShareModal_TitleSocial`),
                          }),
                          (0, H.jsx)(kE, { steamid: r, nYear: i }),
                        ],
                      }),
                      (0, H.jsxs)(`div`, {
                        className: (0, Q.default)(`PmXhnAChGR0-`),
                        children: [
                          (0, H.jsx)(`div`, {
                            className: `smzKi1RTbdQ-`,
                            children: L.Localize(
                              `#YIR_ShareModal_TitleProfile`,
                            ),
                          }),
                          (0, H.jsxs)(so, {
                            href: `${N.COMMUNITY_BASE_URL}profiles/${j.steamid}/edit/showcases`,
                            className: (0, Q.default)(`j8A4NpxJ0t0-`),
                            children: [
                              (0, H.jsx)(So, { className: `uc6rSxuiYYU-` }),
                              (0, H.jsx)(`span`, {
                                className: (0, Q.default)(`_2-Cr-SQJps0-`),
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
      (0, H.jsx)(F, { children: (0, H.jsx)(ow, { userYearInReview: t }) }),
      (0, H.jsx)(F, { children: (0, H.jsx)(tT, { steamid: r, year: i }) }),
      (0, H.jsx)(F, { children: (0, H.jsx)(hO, { year: i }) }),
      (0, H.jsx)(F, { children: (0, H.jsx)($D, { userYearInReview: t }) }),
    ],
  });
}
function uO() {
  let e = J(),
    { persona_name: t, avatar_url: n } = (0, R.useContext)(Av);
  return (0, H.jsxs)(`div`, {
    className: ry,
    children: [
      (0, H.jsx)(eu, {
        strAvatarURL: n.replace(/\.jpg$/, `_full.jpg`),
        className: iy,
      }),
      (0, H.jsx)(`span`, {
        className: (0, Q.default)(ay, e.UserName),
        children: L.Localize(`#YearInReview_PossessiveUserName`, t),
      }),
    ],
  });
}
function dO(e) {
  let { userYearInReview: t } = e,
    n = t.GetSteamID(),
    r = t.GetYear();
  return (0, H.jsx)(`div`, {
    className: (0, Q.default)(X, Xv),
    children: (0, H.jsxs)(`div`, {
      className: ty,
      children: [
        (0, H.jsx)(`div`, {
          className: ny,
          children: L.LocalizeReact(
            `#YearInReview_SteamRewindHeader`,
            (0, H.jsx)(uO, {}),
            kr.Localize(`#date_year`, r, ` `),
          ),
        }),
        j.logged_in &&
          (0, H.jsx)(`div`, {
            className: `-vTPvlHUL7g-`,
            children: (0, H.jsx)(`div`, {
              className: (0, Q.default)(`PmXhnAChGR0-`),
              children: (0, H.jsx)(F, {
                children: (0, H.jsx)(kE, { steamid: n, nYear: r }),
              }),
            }),
          }),
      ],
    }),
  });
}
function fO(e) {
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
    s = Zo(),
    { bAllowDevToggles: c } = Gg();
  return !c || s
    ? null
    : (0, H.jsxs)(`div`, {
        className: (0, Q.default)(ub, on),
        children: [
          (0, H.jsx)(`div`, {
            children: `Debug Only: Toggle First Person View`,
          }),
          (0, H.jsx)(rr, { onChange: n, checked: t }),
          (0, H.jsx)(`div`, {
            children: `Debug Only: Change to view the contents in the css style of a different year`,
          }),
          (0, H.jsx)(uc, { rgOptions: a, selectedOption: r, onChange: o }),
        ],
      });
}
function pO(e) {
  let { message: t } = e;
  return (0, H.jsxs)(`div`, {
    className: db,
    children: [
      (0, H.jsx)(`div`, { className: pb }),
      (0, H.jsxs)(`div`, {
        className: (0, Q.default)(Yv, hb),
        children: [
          (0, H.jsx)(`div`, { className: sy, children: t }),
          (0, H.jsx)(`div`, {}),
        ],
      }),
    ],
  });
}
function mO(e) {
  let { userYearInReview: t } = e,
    n = J();
  if (!j.is_support && j.accountid != t.GetAccountID()) return null;
  let r = t.GetYear();
  return (0, H.jsx)(`div`, {
    className: (0, Q.default)(X, _b),
    children: (0, H.jsx)(`div`, {
      className: sy,
      children: L.LocalizeReact(
        `#YIR_Conclusion`,
        (0, H.jsx)(`span`, {
          className: (0, Q.default)(void 0, n.ConclusionName),
          children: e.playerName,
        }),
        r,
      ),
    }),
  });
}
function hO(e) {
  let { year: t } = e;
  return (0, H.jsxs)(`div`, {
    className: (0, Q.default)(void 0, yb),
    children: [
      (0, H.jsx)(`div`, {
        className: sy,
        children: L.Localize(`#YIR_FAQ_Title`),
      }),
      (0, H.jsxs)(`div`, {
        className: vb,
        children: [
          (0, H.jsxs)(`div`, {
            className: bb,
            children: [
              (0, H.jsx)(`div`, {
                className: xb,
                children: L.Localize(`#YIR_FAQ_Dates_Q`),
              }),
              (0, H.jsx)(`div`, {
                className: Sb,
                children: L.Localize(`#YIR_FAQ_Dates_A`, t),
              }),
            ],
          }),
          (0, H.jsxs)(`div`, {
            className: bb,
            children: [
              (0, H.jsx)(`div`, {
                className: xb,
                children: L.Localize(`#YIR_FAQ_Offline_Q`),
              }),
              (0, H.jsx)(`div`, {
                className: Sb,
                children: L.Localize(`#YIR_FAQ_Offline_A`),
              }),
            ],
          }),
          (0, H.jsxs)(`div`, {
            className: bb,
            children: [
              (0, H.jsx)(`div`, {
                className: xb,
                children: L.Localize(`#YIR_FAQ_Types_Q`),
              }),
              (0, H.jsx)(`div`, {
                className: Sb,
                children: L.Localize(`#YIR_FAQ_Types_A`),
              }),
            ],
          }),
          (0, H.jsxs)(`div`, {
            className: bb,
            children: [
              (0, H.jsx)(`div`, {
                className: xb,
                children: L.Localize(`#YIR_FAQ_Share_Q`),
              }),
              (0, H.jsxs)(`div`, {
                className: Sb,
                children: [
                  L.Localize(`#YIR_FAQ_Share_A`),
                  (0, H.jsxs)(`ol`, {
                    children: [
                      (0, H.jsx)(`li`, {
                        children: L.Localize(`#YIR_FAQ_Share_A_b1`),
                      }),
                      (0, H.jsx)(`li`, {
                        children: L.Localize(`#YIR_FAQ_Share_A_b2`),
                      }),
                      (0, H.jsx)(`li`, {
                        children: L.Localize(`#YIR_FAQ_Share_A_b3`),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, H.jsxs)(`div`, {
            className: bb,
            children: [
              (0, H.jsx)(`div`, {
                className: xb,
                children: L.Localize(`#YIR_FAQ_ShareFamily_Q`),
              }),
              (0, H.jsx)(`div`, {
                className: Sb,
                children: L.Localize(`#YIR_FAQ_ShareFamily_A`),
              }),
            ],
          }),
          (0, H.jsxs)(`div`, {
            className: bb,
            children: [
              (0, H.jsx)(`div`, {
                className: xb,
                children: L.Localize(`#YIR_FAQ_Controller_Q`),
              }),
              (0, H.jsx)(`div`, {
                className: Sb,
                children: L.Localize(`#YIR_FAQ_Controller_A1`),
              }),
              (0, H.jsx)(`br`, {}),
              (0, H.jsx)(`div`, {
                className: Sb,
                children: L.Localize(`#YIR_FAQ_Controller_A2`),
              }),
            ],
          }),
          t == 2022
            ? (0, H.jsxs)(`div`, {
                className: bb,
                children: [
                  (0, H.jsx)(`div`, {
                    className: xb,
                    children: L.Localize(`#YIR_FAQ_PrivateApps_Q`),
                  }),
                  (0, H.jsx)(`div`, {
                    className: Sb,
                    children: L.Localize(`#YIR_FAQ_PrivateApps_A`, t),
                  }),
                ],
              })
            : (0, H.jsxs)(`div`, {
                className: bb,
                children: [
                  (0, H.jsx)(`div`, {
                    className: xb,
                    children: L.Localize(`#YIR_FAQ_PrivateApps_v2_Q`),
                  }),
                  (0, H.jsx)(`div`, {
                    className: Sb,
                    children: L.Localize(`#YIR_FAQ_PrivateApps_v2_A`, t),
                  }),
                ],
              }),
        ],
      }),
    ],
  });
}
var gO = { Home: (e, t) => `${Li.YearInReview(e, t)}` };
function _O(e) {
  return (0, H.jsx)(fo, {
    domain: `store.steampowered.com`,
    controller: `yearinreview`,
    children: (0, H.jsx)(r, {
      children: (0, H.jsx)(s, {
        path: `${gO.Home(`:steamId?`, `:year?`)}`,
        render: (e) =>
          (0, H.jsx)(fo, {
            method: `yearinreview`,
            children: (0, H.jsx)(F, {
              children: (0, H.jsx)(vO, {
                steamId: e.match.params.steamId,
                year: e.match.params.year,
              }),
            }),
          }),
      }),
    }),
  });
}
function vO(e) {
  let { steamId: t, year: n } = e,
    r = p(),
    i = R.useMemo(() => yO(t, n), [t, n]);
  return (R.useMemo(() => bO(r, i), [r, i]), (0, H.jsx)(aO, { pageData: i }));
}
function yO(e, t) {
  let n = e == `my` ? j.steamid : e || ``,
    r = parseInt(t ?? ``),
    i = n ? new Ri(n).GetAccountID() : 0,
    a =
      j.is_support &&
      !!hl(`localization_advanced_access`, `application_config`);
  return {
    steamid: n,
    nYear: r,
    eResult: Number.parseInt(hl(`yearinreview_eresults`, `application_config`)),
    rgOtherYears:
      hl(`yearinreview_otheryears_${i}_${r}`, `application_config`) ?? [],
    bLocalizationAdvancedAccess: a,
    bAllowDevToggles: a,
  };
}
function bO(e, t) {
  let { steamid: n, nYear: r } = t;
  if (!n || !r) return;
  let i = new Ri(n),
    a = yg(i.ConvertTo64BitString(), r);
  if (e.getQueryData(a)) return;
  let o = hl(`yearinreview_${i.GetAccountID()}_${r}`, `application_config`);
  xO(o) &&
    e.setQueryData(
      a,
      vg(1, {
        stats: o,
        percentiles: hl(`yearinreview_${r}_percentiles`, `application_config`),
        distribution: hl(
          `yearinreview_${r}_distribution`,
          `application_config`,
        ),
        previous_year_summary: hl(
          `yearinreview_${r}_previous_year_summary`,
          `application_config`,
        ),
      }),
    );
}
function xO(e) {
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
export { gO as YearInReviewRoutes, _O as default };
