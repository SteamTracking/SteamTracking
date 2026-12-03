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
  Br as ee,
  Ca as te,
  Ci as ne,
  Cr as re,
  Di as ie,
  Dr as ae,
  Ei as oe,
  Er as se,
  Fi as ce,
  Fr as le,
  Gi as ue,
  Gr as de,
  Hi as fe,
  Hr as pe,
  Ii as me,
  Ir as he,
  Ji as ge,
  Jr as _e,
  Ki as ve,
  Kr as ye,
  Li as be,
  Lr as xe,
  Mi as Se,
  Mr as Ce,
  Ni as we,
  Nr as Te,
  Oi as Ee,
  Or as De,
  Pi as Oe,
  Pr as ke,
  Qi as Ae,
  Qr as je,
  Ri as Me,
  Rr as Ne,
  Sa as Pe,
  Si as Fe,
  Ti as Ie,
  Tr as Le,
  Ui as Re,
  Ur as ze,
  Vi as Be,
  Vr as Ve,
  Wi as He,
  Wr as Ue,
  Xi as We,
  Xr as Ge,
  Yi as Ke,
  Yr as qe,
  Zi as Je,
  Zr as Ye,
  _a as Xe,
  _i as Ze,
  aa as Qe,
  ai as $e,
  ba as et,
  bi as tt,
  ca as nt,
  ci as rt,
  da as it,
  di as at,
  ea as ot,
  ei as st,
  fa as ct,
  fi as lt,
  ga as ut,
  gi as dt,
  ha as ft,
  hi as pt,
  ia as b,
  ii as mt,
  ji as ht,
  jr as gt,
  ki as _t,
  kr as vt,
  la as yt,
  li as bt,
  ma as xt,
  mi as St,
  na as Ct,
  ni as wt,
  oa as x,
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
  va as S,
  vi as Rt,
  wa as zt,
  wi as Bt,
  wr as Vt,
  xa as Ht,
  xi as Ut,
  ya as Wt,
  yi as Gt,
  zi as Kt,
  zr as qt,
} from "./chunk~6b8ddcaac8.js";
import { S as Jt, g as Yt, k as Xt, p as Zt } from "./chunk~4eed35ad1f.js";
import { t as Qt } from "./chunk~4c13037b22.js";
import { a as $t, i as en } from "./chunk~5adf866415.js";
import { t as tn } from "./chunk~684e72ad45.js";
import "./chunk~8681f5c764.js";
import { r as nn } from "./chunk~2f085f1384.js";
import { t as rn } from "./chunk~eefd71512b.js";
import { N as an } from "./chunk~2f8c67b4de.js";
import { t as on } from "./chunk~91ae5e1167.js";
import { n as sn } from "./chunk~710e3cfd2f.js";
import { t as cn } from "./chunk~a8b8151a67.js";
import { n as ln } from "./chunk~5e5f1b9ccf.js";
import {
  $_ as un,
  $d as dn,
  $f as fn,
  $g as pn,
  $h as mn,
  $m as hn,
  $p as gn,
  A_ as _n,
  Af as vn,
  Ag as yn,
  Ah as bn,
  Am as xn,
  Ap as Sn,
  Av as Cn,
  B_ as wn,
  Bb as C,
  Bf as Tn,
  Bg as En,
  Bh as Dn,
  Bm as On,
  Bp as kn,
  C_ as An,
  Cc as jn,
  Cf as Mn,
  Cg as Nn,
  Ch as Pn,
  Cm as Fn,
  Cp as In,
  Cy as Ln,
  D_ as Rn,
  Da as zn,
  Df as Bn,
  Dg as Vn,
  Dh as Hn,
  Dm as Un,
  Dp as Wn,
  Dr as Gn,
  E_ as Kn,
  Ef as qn,
  Eg as Jn,
  Eh as Yn,
  Em as Xn,
  Ep as Zn,
  F_ as Qn,
  Fc as $n,
  Ff as er,
  Fg as tr,
  Fh as nr,
  Fm as rr,
  Fp as ir,
  G_ as ar,
  Ga as or,
  Gc as w,
  Gd as sr,
  Gf as cr,
  Gh as lr,
  Gm as ur,
  Gp as dr,
  H_ as fr,
  Hd as pr,
  Hf as mr,
  Hg as hr,
  Hm as gr,
  Ho as _r,
  Hp as vr,
  I_ as yr,
  If as br,
  Ig as xr,
  Ih as Sr,
  Im as Cr,
  Ip as wr,
  Iv as Tr,
  J_ as Er,
  Jd as Dr,
  Jf as Or,
  Jg as kr,
  Jh as Ar,
  Ji as jr,
  Jm as Mr,
  Jp as Nr,
  Jr as Pr,
  Js as Fr,
  Jv as Ir,
  K_ as Lr,
  Kd as Rr,
  Kf as zr,
  Kg as Br,
  Kh as Vr,
  Km as Hr,
  Kp as Ur,
  L_ as Wr,
  Lf as Gr,
  Lg as Kr,
  Lh as qr,
  Lm as Jr,
  Ln as Yr,
  Lp as Xr,
  M_ as Zr,
  Mc as Qr,
  Md as $r,
  Mg as ei,
  Mh as ti,
  Ml as ni,
  Mp as ri,
  NS as ii,
  N_ as ai,
  Nc as oi,
  Nf as si,
  Ng as ci,
  Nh as li,
  Nm as ui,
  Np as di,
  Nx as fi,
  OS as pi,
  O_ as mi,
  Oa as hi,
  Of as gi,
  Og as _i,
  Oh as vi,
  Om as yi,
  Op as bi,
  Ov as xi,
  P_ as Si,
  Pf as Ci,
  Pg as wi,
  Ph as Ti,
  Pm as Ei,
  Pp as Di,
  Q_ as Oi,
  Qd as ki,
  Qf as Ai,
  Qg as ji,
  Qh as Mi,
  Qi as Ni,
  Qm as Pi,
  Qp as Fi,
  Qy as Ii,
  R_ as Li,
  Rc as Ri,
  Rd as zi,
  Rf as Bi,
  Rg as Vi,
  Rh as Hi,
  Rm as Ui,
  Rp as Wi,
  S_ as Gi,
  Sf as Ki,
  Sg as qi,
  Sh as Ji,
  Sm as Yi,
  Sp as Xi,
  St as Zi,
  T_ as Qi,
  Tf as $i,
  Tg as ea,
  Th as ta,
  Tm as na,
  Tp as ra,
  U_ as ia,
  Ud as aa,
  Uf as oa,
  Ug as sa,
  Uh as ca,
  Um as la,
  Un as ua,
  Up as da,
  V_ as fa,
  Vb as pa,
  Vc as ma,
  Vd as ha,
  Vf as ga,
  Vg as _a,
  Vh as va,
  Vm as ya,
  Vp as ba,
  W_ as xa,
  Wa as Sa,
  Wd as Ca,
  Wf as wa,
  Wg as Ta,
  Wh as Ea,
  Wm as Da,
  Wp as Oa,
  Wv as ka,
  Wx as Aa,
  X_ as ja,
  Xd as Ma,
  Xg as Na,
  Xh as Pa,
  Xm as Fa,
  Xp as Ia,
  Xr as La,
  Y_ as Ra,
  Yd as za,
  Yf as Ba,
  Yg as Va,
  Yh as Ha,
  Ym as Ua,
  Yp as Wa,
  Z_ as Ga,
  Zd as Ka,
  Zf as qa,
  Zg as Ja,
  Zh as Ya,
  Zm as Xa,
  Zp as Za,
  Zr as Qa,
  _S as T,
  __ as $a,
  _f as eo,
  _g as to,
  _h as no,
  _m as ro,
  _p as io,
  _t as ao,
  _v as oo,
  a_ as so,
  af as co,
  ag as lo,
  ah as uo,
  am as fo,
  ap as po,
  av as mo,
  bS as E,
  b_ as ho,
  bg as go,
  bh as _o,
  bl as vo,
  bm as yo,
  bo,
  bp as xo,
  c_ as So,
  ca as D,
  cd as Co,
  cf as wo,
  cg as To,
  ch as Eo,
  cm as Do,
  cp as Oo,
  cv as ko,
  d_ as Ao,
  df as jo,
  dg as Mo,
  dh as No,
  dm as Po,
  dp as Fo,
  dv as Io,
  e_ as Lo,
  ef as Ro,
  eg as zo,
  eh as Bo,
  em as Vo,
  ep as Ho,
  ev as Uo,
  fS as O,
  f_ as Wo,
  fd as Go,
  ff as Ko,
  fg as qo,
  fh as Jo,
  fm as Yo,
  fp as Xo,
  fv as Zo,
  gS as k,
  g_ as Qo,
  gf as $o,
  gg as es,
  gh as ts,
  gm as ns,
  gp as rs,
  gv as is,
  gx as as,
  hS as A,
  h_ as os,
  hf as ss,
  hg as cs,
  hh as ls,
  hm as us,
  hp as ds,
  hs as fs,
  hv as ps,
  i_ as ms,
  if as hs,
  ig as gs,
  ih as _s,
  im as vs,
  in as ys,
  ip as bs,
  iv as xs,
  j_ as Ss,
  jd as Cs,
  jf as ws,
  jg as Ts,
  jh as Es,
  jl as Ds,
  jm as Os,
  jp as ks,
  k_ as As,
  kf as js,
  kg as Ms,
  kh as Ns,
  km as Ps,
  kp as Fs,
  l_ as Is,
  ld as Ls,
  lf as Rs,
  lg as zs,
  lh as Bs,
  lm as Vs,
  lp as Hs,
  lv as Us,
  lx as j,
  mS as M,
  m_ as Ws,
  mf as Gs,
  mg as Ks,
  mh as qs,
  mm as Js,
  mp as Ys,
  mv as Xs,
  n_ as Zs,
  nf as Qs,
  ng as $s,
  nh as ec,
  nm as tc,
  np as nc,
  nv as rc,
  nx as ic,
  o_ as ac,
  of as oc,
  og as sc,
  oh as cc,
  om as lc,
  op as uc,
  ov as dc,
  ox as N,
  p_ as fc,
  pd as pc,
  pf as mc,
  pg as hc,
  ph as gc,
  pm as _c,
  pp as vc,
  pv as yc,
  px as bc,
  q_ as xc,
  qd as Sc,
  qf as Cc,
  qg as wc,
  qh as Tc,
  qm as Ec,
  qp as Dc,
  r_ as Oc,
  ra as kc,
  rc as Ac,
  rf as jc,
  rg as Mc,
  rm as Nc,
  rp as Pc,
  rr as Fc,
  rv as Ic,
  rx as Lc,
  ry as Rc,
  s_ as zc,
  sa as Bc,
  sf as Vc,
  sg as Hc,
  sh as Uc,
  sm as Wc,
  sp as Gc,
  sv as Kc,
  t_ as qc,
  td as Jc,
  tf as Yc,
  tg as Xc,
  th as Zc,
  tm as Qc,
  tp as $c,
  tv as el,
  u_ as tl,
  ua as nl,
  uf as rl,
  ug as il,
  uh as al,
  ul as P,
  um as ol,
  up as sl,
  uv as cl,
  vS as F,
  v_ as ll,
  vf as ul,
  vg as dl,
  vh as fl,
  vl as pl,
  vm as ml,
  vp as hl,
  vv as gl,
  w_ as _l,
  wf as vl,
  wg as yl,
  wh as bl,
  wm as xl,
  wp as Sl,
  ws as Cl,
  wt as wl,
  wv as Tl,
  xS as I,
  x_ as El,
  xf as Dl,
  xg as Ol,
  xh as kl,
  xm as Al,
  xp as jl,
  yS as L,
  y_ as Ml,
  ya as Nl,
  yf as Pl,
  yg as Fl,
  yh as Il,
  ym as Ll,
  yp as Rl,
  yt as zl,
  z_ as Bl,
  zb as Vl,
  zc as Hl,
  zf as Ul,
  zg as Wl,
  zh as Gl,
  zm as Kl,
  zp as ql,
} from "./main.js";
import { y as Jl } from "./chunk~ec93a260ba.js";
import { t as Yl } from "./chunk~65da1d3223.js";
import { t as Xl } from "./chunk~d7992cfd18.js";
import {
  a as Zl,
  c as Ql,
  d as $l,
  f as eu,
  h as tu,
  i as nu,
  l as ru,
  m as iu,
  n as au,
  o as ou,
  p as su,
  r as cu,
  s as lu,
  u as uu,
} from "./chunk~4c65b375ad.js";
import { r as du, t as fu } from "./chunk~f6ebb80c8b.js";
import { n as R, r as pu, t as mu } from "./chunk~c0f9f0eb46.js";
import { t as hu } from "./chunk~10ec219681.js";
var z = e(i());
function gu() {
  return (
    (gu = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    gu.apply(null, arguments)
  );
}
function _u(e, t) {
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
function vu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? _u(Object(n), !0).forEach(function (t) {
          yu(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : _u(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function yu(e, t, n) {
  return (
    (t = bu(t)) in e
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
function bu(e) {
  var t = xu(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function xu(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Su = 32,
  Cu = class extends z.PureComponent {
    renderIcon(e, t) {
      var { inactiveColor: n } = this.props,
        r = Su / 2,
        i = Su / 6,
        a = Su / 3,
        o = e.inactive ? n : e.color,
        s = t ?? e.type;
      if (s === `none`) return null;
      if (s === `plainline`)
        return z.createElement(`line`, {
          strokeWidth: 4,
          fill: `none`,
          stroke: o,
          strokeDasharray: e.payload.strokeDasharray,
          x1: 0,
          y1: r,
          x2: Su,
          y2: r,
          className: `recharts-legend-icon`,
        });
      if (s === `line`)
        return z.createElement(`path`, {
          strokeWidth: 4,
          fill: `none`,
          stroke: o,
          d: `M0,${r}h${a}
            A${i},${i},0,1,1,${2 * a},${r}
            H${Su}M${2 * a},${r}
            A${i},${i},0,1,1,${a},${r}`,
          className: `recharts-legend-icon`,
        });
      if (s === `rect`)
        return z.createElement(`path`, {
          stroke: `none`,
          fill: o,
          d: `M0,${Su / 8}h${Su}v${(Su * 3) / 4}h${-Su}z`,
          className: `recharts-legend-icon`,
        });
      if (z.isValidElement(e.legendIcon)) {
        var c = vu({}, e);
        return (delete c.legendIcon, z.cloneElement(e.legendIcon, c));
      }
      return z.createElement(It, {
        fill: o,
        cx: r,
        cy: r,
        size: Su,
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
        o = { x: 0, y: 0, width: Su, height: Su },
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
          u = zt({
            "recharts-legend-item": !0,
            [`legend-item-${n}`]: !0,
            inactive: e.inactive,
          });
        if (e.type === `none`) return null;
        var d = e.inactive ? i : e.color,
          f = l ? l(e.value, e, n) : e.value;
        return z.createElement(
          `li`,
          gu(
            { className: u, style: s, key: `legend-item-${n}` },
            yt(this.props, e, n),
          ),
          z.createElement(
            Wt,
            {
              width: t,
              height: t,
              viewBox: o,
              style: c,
              "aria-label": `${f} legend icon`,
            },
            this.renderIcon(e, a),
          ),
          z.createElement(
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
      return z.createElement(
        `ul`,
        { className: `recharts-default-legend`, style: r },
        this.renderItems(),
      );
    }
  };
(yu(Cu, `displayName`, `Legend`),
  yu(Cu, `defaultProps`, {
    align: `center`,
    iconSize: 14,
    inactiveColor: `#ccc`,
    layout: `horizontal`,
    verticalAlign: `middle`,
  }));
function wu() {
  return x(At);
}
var Tu = e(n()),
  Eu = [`contextPayload`];
function Du() {
  return (
    (Du = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Du.apply(null, arguments)
  );
}
function Ou(e, t) {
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
function ku(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Ou(Object(n), !0).forEach(function (t) {
          Au(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Ou(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Au(e, t, n) {
  return (
    (t = ju(t)) in e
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
function ju(e) {
  var t = Mu(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Mu(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Nu(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Pu(e, t);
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
function Pu(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Fu(e) {
  return e.value;
}
function Iu(e) {
  var { contextPayload: t } = e,
    n = Nu(e, Eu),
    r = Mt(t, e.payloadUniqBy, Fu),
    i = ku(ku({}, n), {}, { payload: r });
  return z.isValidElement(e.content)
    ? z.cloneElement(e.content, i)
    : typeof e.content == `function`
      ? z.createElement(e.content, i)
      : z.createElement(Cu, i);
}
function Lu(e, t, n, r, i, a) {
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
    ku(ku({}, l), u)
  );
}
function Ru(e) {
  var t = Qe();
  return (
    (0, z.useEffect)(() => {
      t(Me(e));
    }, [t, e]),
    null
  );
}
function zu(e) {
  var t = Qe();
  return (
    (0, z.useEffect)(
      () => (
        t(Kt(e)),
        () => {
          t(Kt({ width: 0, height: 0 }));
        }
      ),
      [t, e],
    ),
    null
  );
}
function Bu(e) {
  var t = wu(),
    n = Xe(),
    r = Re(),
    { width: i, height: a, wrapperStyle: o, portal: s } = e,
    [c, l] = Ct([t]),
    u = fe(),
    d = Be();
  if (u == null || d == null) return null;
  var f = u - (r.left || 0) - (r.right || 0),
    p = Vu.getWidthOrHeight(e.layout, a, i, f),
    m = s
      ? o
      : ku(
          ku(
            {
              position: `absolute`,
              width: p?.width || i || `auto`,
              height: p?.height || a || `auto`,
            },
            Lu(o, e, r, u, d, c),
          ),
          o,
        ),
    h = s ?? n;
  if (h == null) return null;
  var g = z.createElement(
    `div`,
    { className: `recharts-legend-wrapper`, style: m, ref: l },
    z.createElement(Ru, {
      layout: e.layout,
      align: e.align,
      verticalAlign: e.verticalAlign,
      itemSorter: e.itemSorter,
    }),
    z.createElement(zu, { width: c.width, height: c.height }),
    z.createElement(
      Iu,
      Du({}, e, p, {
        margin: r,
        chartWidth: u,
        chartHeight: d,
        contextPayload: t,
      }),
    ),
  );
  return (0, Tu.createPortal)(g, h);
}
var Vu = class extends z.PureComponent {
  static getWidthOrHeight(e, t, n, r) {
    return e === `vertical` && xt(t)
      ? { height: t }
      : e === `horizontal`
        ? { width: n || r }
        : null;
  }
  render() {
    return z.createElement(Bu, this.props);
  }
};
(Au(Vu, `displayName`, `Legend`),
  Au(Vu, `defaultProps`, {
    align: `center`,
    iconSize: 14,
    itemSorter: `value`,
    layout: `horizontal`,
    verticalAlign: `bottom`,
  }));
var Hu = [`points`, `className`, `baseLinePoints`, `connectNulls`];
function Uu() {
  return (
    (Uu = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Uu.apply(null, arguments)
  );
}
function Wu(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Gu(e, t);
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
function Gu(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var Ku = (e) => e && e.x === +e.x && e.y === +e.y,
  qu = function () {
    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
      t = [[]];
    return (
      e.forEach((e) => {
        Ku(e)
          ? t[t.length - 1].push(e)
          : t[t.length - 1].length > 0 && t.push([]);
      }),
      Ku(e[0]) && t[t.length - 1].push(e[0]),
      t[t.length - 1].length <= 0 && (t = t.slice(0, -1)),
      t
    );
  },
  Ju = (e, t) => {
    var n = qu(e);
    t && (n = [n.reduce((e, t) => [...e, ...t], [])]);
    var r = n
      .map((e) =>
        e.reduce((e, t, n) => `${e}${n === 0 ? `M` : `L`}${t.x},${t.y}`, ``),
      )
      .join(``);
    return n.length === 1 ? `${r}Z` : r;
  },
  Yu = (e, t, n) => {
    var r = Ju(e, n);
    return `${r.slice(-1) === `Z` ? r.slice(0, -1) : r}L${Ju(Array.from(t).reverse(), n).slice(1)}`;
  },
  Xu = (e) => {
    var { points: t, className: n, baseLinePoints: r, connectNulls: i } = e,
      a = Wu(e, Hu);
    if (!t || !t.length) return null;
    var o = zt(`recharts-polygon`, n);
    if (r && r.length) {
      var s = a.stroke && a.stroke !== `none`,
        c = Yu(t, r, i);
      return z.createElement(
        `g`,
        { className: o },
        z.createElement(
          `path`,
          Uu({}, et(a), {
            fill: c.slice(-1) === `Z` ? a.fill : `none`,
            stroke: `none`,
            d: c,
          }),
        ),
        s
          ? z.createElement(
              `path`,
              Uu({}, et(a), { fill: `none`, d: Ju(t, i) }),
            )
          : null,
        s
          ? z.createElement(
              `path`,
              Uu({}, et(a), { fill: `none`, d: Ju(r, i) }),
            )
          : null,
      );
    }
    var l = Ju(t, i);
    return z.createElement(
      `path`,
      Uu({}, et(a), {
        fill: l.slice(-1) === `Z` ? a.fill : `none`,
        className: o,
        d: l,
      }),
    );
  };
function Zu() {
  return (
    (Zu = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Zu.apply(null, arguments)
  );
}
var Qu = (e) => {
    var { cx: t, cy: n, r, className: i } = e,
      a = zt(`recharts-dot`, i);
    return t === +t && n === +n && r === +r
      ? z.createElement(
          `circle`,
          Zu({}, Pe(e), nt(e), { className: a, cx: t, cy: n, r }),
        )
      : null;
  },
  $u = (e) => e.graphicalItems.polarItems,
  ed = b([Bt, ne], pt),
  td = b([$u, Rt, ed], at),
  nd = b([td], Lt),
  rd = b([nd, Se], Nt),
  id = b([rd, Rt, td], wt);
b([rd, Rt, td], (e, t, n) =>
  n.length > 0
    ? e
        .flatMap((e) =>
          n.flatMap((n) => ({
            value: We(e, t.dataKey ?? n.dataKey),
            errorDomain: [],
          })),
        )
        .filter(Boolean)
    : t?.dataKey == null
      ? e.map((e) => ({ value: e, errorDomain: [] }))
      : e.map((e) => ({ value: We(e, t.dataKey), errorDomain: [] })),
);
var ad = () => void 0,
  od = b([rd, Rt, td, dt, Bt], rt),
  sd = b([Rt, Gt, tt, ad, od, ad, y, Bt], Dt),
  cd = b([Rt, y, rd, id, ht, Bt, sd], jt),
  ld = b([cd, Rt, Fe], lt),
  ud = b([Rt, cd, ld, Bt], mt),
  dd = (e, t, n) => {
    switch (t) {
      case `angleAxis`:
        return Ie(e, n);
      case `radiusAxis`:
        return Ee(e, n);
      default:
        throw Error(`Unexpected axis type: ${t}`);
    }
  },
  fd = (e, t, n) => {
    switch (t) {
      case `angleAxis`:
        return oe(e, n);
      case `radiusAxis`:
        return _t(e, n);
      default:
        throw Error(`Unexpected axis type: ${t}`);
    }
  },
  pd = b([dd, Fe, ud, fd], St),
  md = b([y, id, Ze, Bt], Tt),
  hd = b([y, dd, Fe, pd, ld, fd, Ut, md, Bt], $e);
b([y, dd, pd, fd, Ut, md, Bt], bt);
var gd = b([(e, t) => hd(e, `angleAxis`, t, !1)], (e) => {
    if (e) return e.map((e) => e.coordinate);
  }),
  _d = b([(e, t) => hd(e, `radiusAxis`, t, !1)], (e) => {
    if (e) return e.map((e) => e.coordinate);
  }),
  vd = [
    `gridType`,
    `radialLines`,
    `angleAxisId`,
    `radiusAxisId`,
    `cx`,
    `cy`,
    `innerRadius`,
    `outerRadius`,
  ];
function yd(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = bd(e, t);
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
function bd(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function xd() {
  return (
    (xd = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    xd.apply(null, arguments)
  );
}
function Sd(e, t) {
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
function Cd(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Sd(Object(n), !0).forEach(function (t) {
          wd(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Sd(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function wd(e, t, n) {
  return (
    (t = Td(t)) in e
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
function Td(e) {
  var t = Ed(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Ed(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Dd = (e, t, n, r) => {
    var i = ``;
    return (
      r.forEach((r, a) => {
        var o = Pt(t, n, e, r);
        i += a ? `L ${o.x},${o.y}` : `M ${o.x},${o.y}`;
      }),
      (i += `Z`),
      i
    );
  },
  Od = (e) => {
    var {
      cx: t,
      cy: n,
      innerRadius: r,
      outerRadius: i,
      polarAngles: a,
      radialLines: o,
    } = e;
    if (!a || !a.length || !o) return null;
    var s = Cd({ stroke: `#ccc` }, Pe(e));
    return z.createElement(
      `g`,
      { className: `recharts-polar-grid-angle` },
      a.map((e) => {
        var a = Pt(t, n, r, e),
          o = Pt(t, n, i, e);
        return z.createElement(
          `line`,
          xd({ key: `line-${e}` }, s, { x1: a.x, y1: a.y, x2: o.x, y2: o.y }),
        );
      }),
    );
  },
  kd = (e) => {
    var { cx: t, cy: n, radius: r } = e,
      i = Cd({ stroke: `#ccc`, fill: `none` }, Pe(e));
    return z.createElement(
      `circle`,
      xd({}, i, {
        className: zt(`recharts-polar-grid-concentric-circle`, e.className),
        cx: t,
        cy: n,
        r,
      }),
    );
  },
  Ad = (e) => {
    var { radius: t } = e,
      n = Cd({ stroke: `#ccc`, fill: `none` }, Pe(e));
    return z.createElement(
      `path`,
      xd({}, n, {
        className: zt(`recharts-polar-grid-concentric-polygon`, e.className),
        d: Dd(t, e.cx, e.cy, e.polarAngles),
      }),
    );
  },
  jd = (e) => {
    var { polarRadius: t, gridType: n } = e;
    if (!t || !t.length) return null;
    var r = Math.max(...t),
      i = e.fill && e.fill !== `none`;
    return z.createElement(
      `g`,
      { className: `recharts-polar-grid-concentric` },
      i && n === `circle` && z.createElement(kd, xd({}, e, { radius: r })),
      i && n !== `circle` && z.createElement(Ad, xd({}, e, { radius: r })),
      t.map((t, r) => {
        var i = r;
        return n === `circle`
          ? z.createElement(kd, xd({ key: i }, e, { fill: `none`, radius: t }))
          : z.createElement(Ad, xd({ key: i }, e, { fill: `none`, radius: t }));
      }),
    );
  },
  Md = (e) => {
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
      l = yd(e, vd),
      u = x(ie),
      d = Cd(
        {
          cx: u?.cx ?? a ?? 0,
          cy: u?.cy ?? o ?? 0,
          innerRadius: u?.innerRadius ?? s ?? 0,
          outerRadius: u?.outerRadius ?? c ?? 0,
        },
        l,
      ),
      { polarAngles: f, polarRadius: p, outerRadius: m } = d,
      h = x((e) => gd(e, r)),
      g = x((e) => _d(e, i)),
      _ = Array.isArray(f) ? f : h,
      v = Array.isArray(p) ? p : g;
    return m <= 0 || _ == null || v == null
      ? null
      : z.createElement(
          `g`,
          { className: `recharts-polar-grid` },
          z.createElement(
            jd,
            xd({ gridType: t, radialLines: n }, d, {
              polarAngles: _,
              polarRadius: v,
            }),
          ),
          z.createElement(
            Od,
            xd({ gridType: t, radialLines: n }, d, {
              polarAngles: _,
              polarRadius: v,
            }),
          ),
        );
  };
Md.displayName = `PolarGrid`;
var Nd = [`children`];
function Pd() {
  return (
    (Pd = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Pd.apply(null, arguments)
  );
}
function Fd(e, t) {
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
function Id(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Fd(Object(n), !0).forEach(function (t) {
          Ld(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Fd(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ld(e, t, n) {
  return (
    (t = Rd(t)) in e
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
function Rd(e) {
  var t = zd(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function zd(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Bd(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Vd(e, t);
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
function Vd(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var Hd = 1e-5,
  Ud = Math.cos(Ae(45)),
  Wd = `angleAxis`;
function Gd(e) {
  var t = Qe(),
    n = (0, z.useMemo)(() => {
      var { children: t } = e;
      return Bd(e, Nd);
    }, [e]),
    r = n === x((e) => Ie(e, n.id));
  return (
    (0, z.useEffect)(
      () => (
        t(Ue(n)),
        () => {
          t(de(n));
        }
      ),
      [t, n],
    ),
    r ? e.children : null
  );
}
var Kd = (e, t) => {
    var { cx: n, cy: r, radius: i, orientation: a, tickSize: o } = t,
      s = o || 8,
      c = Pt(n, r, i, e.coordinate),
      l = Pt(n, r, i + (a === `inner` ? -1 : 1) * s, e.coordinate);
    return { x1: c.x, y1: c.y, x2: l.x, y2: l.y };
  },
  qd = (e, t) => {
    var n = Math.cos(Ae(-e.coordinate));
    return n > Hd
      ? t === `outer`
        ? `start`
        : `end`
      : n < -Hd
        ? t === `outer`
          ? `end`
          : `start`
        : `middle`;
  },
  Jd = (e) => {
    var t = Math.cos(Ae(-e.coordinate)),
      n = Math.sin(Ae(-e.coordinate));
    return Math.abs(t) <= Ud ? (n > 0 ? `start` : `end`) : `middle`;
  },
  Yd = (e) => {
    var { cx: t, cy: n, radius: r, axisLineType: i, axisLine: a, ticks: o } = e;
    if (!a) return null;
    var s = Id(Id({}, Pe(e)), {}, { fill: `none` }, Pe(a));
    if (i === `circle`)
      return z.createElement(
        Qu,
        Pd({ className: `recharts-polar-angle-axis-line` }, s, {
          cx: t,
          cy: n,
          r,
        }),
      );
    var c = o.map((e) => Pt(t, n, r, e.coordinate));
    return z.createElement(
      Xu,
      Pd({ className: `recharts-polar-angle-axis-line` }, s, { points: c }),
    );
  },
  Xd = (e) => {
    var { tick: t, tickProps: n, value: r } = e;
    return t
      ? z.isValidElement(t)
        ? z.cloneElement(t, n)
        : typeof t == `function`
          ? t(n)
          : z.createElement(
              Ge,
              Pd({}, n, { className: `recharts-polar-angle-axis-tick-value` }),
              r,
            )
      : null;
  },
  Zd = (e) => {
    var { tick: t, tickLine: n, tickFormatter: r, stroke: i, ticks: a } = e,
      o = Pe(e),
      s = te(t),
      c = Id(Id({}, o), {}, { fill: `none` }, Pe(n)),
      l = a.map((a, l) => {
        var u = Kd(a, e),
          d = qd(a, e.orientation),
          f = Jd(a),
          p = Id(
            Id(
              Id({}, o),
              {},
              { textAnchor: d, verticalAnchor: f, stroke: `none`, fill: i },
              s,
            ),
            {},
            { index: l, payload: a, x: u.x2, y: u.y2 },
          );
        return z.createElement(
          S,
          Pd(
            {
              className: zt(`recharts-polar-angle-axis-tick`, ot(t)),
              key: `tick-${a.coordinate}`,
            },
            yt(e, a, l),
          ),
          n &&
            z.createElement(
              `line`,
              Pd({ className: `recharts-polar-angle-axis-tick-line` }, c, u),
            ),
          z.createElement(Xd, {
            tick: t,
            tickProps: p,
            value: r ? r(a.value, l) : a.value,
          }),
        );
      });
    return z.createElement(
      S,
      { className: `recharts-polar-angle-axis-ticks` },
      l,
    );
  },
  Qd = (e) => {
    var { angleAxisId: t } = e,
      n = x(ie),
      r = x((e) => pd(e, `angleAxis`, t)),
      i = He(),
      a = x((e) => hd(e, `angleAxis`, t, i));
    if (n == null || !a || !a.length) return null;
    var o = Id(
      Id(Id({}, e), {}, { scale: r }, n),
      {},
      { radius: n.outerRadius },
    );
    return z.createElement(
      S,
      { className: zt(`recharts-polar-angle-axis`, Wd, o.className) },
      z.createElement(Yd, Pd({}, o, { ticks: a })),
      z.createElement(Zd, Pd({}, o, { ticks: a })),
    );
  },
  $d = class extends z.PureComponent {
    render() {
      return this.props.radius <= 0
        ? null
        : z.createElement(
            Gd,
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
            z.createElement(Qd, this.props),
          );
    }
  };
(Ld($d, `displayName`, `PolarAngleAxis`),
  Ld($d, `axisType`, Wd),
  Ld($d, `defaultProps`, _));
function ef(e, t) {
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
function tf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ef(Object(n), !0).forEach(function (t) {
          nf(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ef(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function nf(e, t, n) {
  return (
    (t = rf(t)) in e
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
function rf(e) {
  var t = af(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function af(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var of = b([$u, (e, t) => t], (e, t) =>
    e.filter((e) => e.type === `pie`).find((e) => e.id === t),
  ),
  sf = [],
  cf = (e, t, n) => (n?.length === 0 ? sf : n),
  lf = b([Se, of, cf], (e, t, n) => {
    var { chartData: r } = e;
    if (t != null) {
      var i = t?.data != null && t.data.length > 0 ? t.data : r;
      if (
        ((i && i.length) ||
          n == null ||
          (i = n.map((e) => tf(tf({}, t.presentationProps), e.props))),
        i != null)
      )
        return i;
    }
  }),
  uf = b([lf, of, cf], (e, t, n) => {
    if (e != null && t != null)
      return e.map((e, r) => {
        var i,
          a = We(e, t.nameKey, t.name),
          o =
            n != null && (i = n[r]) != null && (i = i.props) != null && i.fill
              ? n[r].props.fill
              : typeof e == `object` && e && `fill` in e
                ? e.fill
                : t.fill;
        return {
          value: Ke(a, t.dataKey),
          color: o,
          payload: e,
          type: t.legendType,
        };
      });
  }),
  df = b([lf, of, cf, ue], (e, t, n, r) => {
    if (t != null && e != null)
      return Ff({ offset: r, pieSettings: t, displayedData: e, cells: n });
  }),
  ff = e(ut()),
  pf = [`onMouseEnter`, `onClick`, `onMouseLeave`],
  mf = [`id`],
  hf = [`id`];
function gf(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = _f(e, t);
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
function _f(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function vf(e, t) {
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
      ? vf(Object(n), !0).forEach(function (t) {
          yf(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : vf(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function yf(e, t, n) {
  return (
    (t = bf(t)) in e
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
function bf(e) {
  var t = xf(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function xf(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Sf() {
  return (
    (Sf = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Sf.apply(null, arguments)
  );
}
function Cf(e) {
  var t = (0, z.useMemo)(() => ze(e.children, je), [e.children]),
    n = x((n) => uf(n, e.id, t));
  return n == null ? null : z.createElement(xe, { legendPayload: n });
}
function wf(e) {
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
      name: Ke(s, t),
      hide: c,
      type: l,
      color: o,
      unit: ``,
    },
  };
}
var Tf = (e, t) => (e > t ? `start` : e < t ? `end` : `middle`),
  Ef = (e, t, n) => it(typeof t == `function` ? t(e) : t, n, n * 0.8),
  Df = (e, t, n) => {
    var { top: r, left: i, width: a, height: o } = t,
      s = h(a, o);
    return {
      cx: i + it(e.cx, a, a / 2),
      cy: r + it(e.cy, o, o / 2),
      innerRadius: it(e.innerRadius, s, 0),
      outerRadius: Ef(n, e.outerRadius, s),
      maxRadius: e.maxRadius || Math.sqrt(a * a + o * o) / 2,
    };
  },
  Of = (e, t) => ft(t - e) * Math.min(Math.abs(t - e), 360);
function kf(e) {
  return e &&
    typeof e == `object` &&
    `className` in e &&
    typeof e.className == `string`
    ? e.className
    : ``;
}
var Af = (e, t) => {
    if (z.isValidElement(e)) return z.cloneElement(e, t);
    if (typeof e == `function`) return e(t);
    var n = zt(
      `recharts-pie-label-line`,
      typeof e == `boolean` ? `` : e.className,
    );
    return z.createElement(me, Sf({}, t, { type: `linear`, className: n }));
  },
  jf = (e, t, n) => {
    if (z.isValidElement(e)) return z.cloneElement(e, t);
    var r = n;
    if (typeof e == `function` && ((r = e(t)), z.isValidElement(r))) return r;
    var i = zt(`recharts-pie-label-text`, kf(e));
    return z.createElement(
      Ge,
      Sf({}, t, { alignmentBaseline: `middle`, className: i }),
      r,
    );
  };
function Mf(e) {
  var { sectors: t, props: n, showLabels: r } = e,
    { label: i, labelLine: a, dataKey: o } = n;
  if (!r || !i || !t) return null;
  var s = Pe(n),
    c = te(i),
    l = te(a),
    u =
      (typeof i == `object` &&
        `offsetRadius` in i &&
        typeof i.offsetRadius == `number` &&
        i.offsetRadius) ||
      20,
    d = t.map((e, t) => {
      var n = (e.startAngle + e.endAngle) / 2,
        r = Pt(e.cx, e.cy, e.outerRadius + u, n),
        d = B(
          B(B(B({}, s), e), {}, { stroke: `none` }, c),
          {},
          { index: t, textAnchor: Tf(r.x, e.cx) },
          r,
        ),
        f = B(
          B(B(B({}, s), e), {}, { fill: `none`, stroke: e.fill }, l),
          {},
          {
            index: t,
            points: [Pt(e.cx, e.cy, e.outerRadius, n), r],
            key: `line`,
          },
        );
      return z.createElement(
        S,
        { key: `label-${e.startAngle}-${e.endAngle}-${e.midAngle}-${t}` },
        a && Af(a, f),
        jf(i, d, We(e, o)),
      );
    });
  return z.createElement(S, { className: `recharts-pie-labels` }, d);
}
function Nf(e) {
  var { sectors: t, props: n, showLabels: r } = e,
    { label: i } = n;
  return typeof i == `object` && i && `position` in i
    ? z.createElement(kt, { label: i })
    : z.createElement(Mf, { sectors: t, props: n, showLabels: r });
}
function Pf(e) {
  var { sectors: t, activeShape: n, inactiveShape: r, allOtherPieProps: i } = e,
    a = x(Ft),
    { onMouseEnter: o, onClick: s, onMouseLeave: c } = i,
    l = gf(i, pf),
    u = ee(o, i.dataKey),
    d = Ve(c),
    f = qt(s, i.dataKey);
  return t == null || t.length === 0
    ? null
    : z.createElement(
        z.Fragment,
        null,
        t.map((e, o) => {
          if (e?.startAngle === 0 && e?.endAngle === 0 && t.length !== 1)
            return null;
          var s = n && String(o) === a,
            c = s ? n : a ? r : null,
            p = B(
              B({}, e),
              {},
              { stroke: e.stroke, tabIndex: -1, [Ot]: o, [ve]: i.dataKey },
            );
          return z.createElement(
            S,
            Sf(
              {
                key: `sector-${e?.startAngle}-${e?.endAngle}-${e.midAngle}-${o}`,
                tabIndex: -1,
                className: `recharts-pie-sector`,
              },
              yt(l, e, o),
              {
                onMouseEnter: u(e, o),
                onMouseLeave: d(e, o),
                onClick: f(e, o),
              },
            ),
            z.createElement(
              pe,
              Sf({ option: c, isActive: s, shapeType: `sector` }, p),
            ),
          );
        }),
      );
}
function Ff(e) {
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
    f = Of(o, s),
    p = Math.abs(f),
    m = n.length <= 1 ? 0 : (t.paddingAngle ?? 0),
    h = n.filter((e) => We(e, c, 0) !== 0).length,
    g = (p >= 360 ? h : h - 1) * m,
    _ = p - h * d - g,
    v = n.reduce((e, t) => {
      var n = We(t, c, 0);
      return e + (xt(n) ? n : 0);
    }, 0),
    y;
  if (v > 0) {
    var ee;
    y = n.map((e, n) => {
      var s = We(e, c, 0),
        p = We(e, l, n),
        h = Df(t, i, e),
        g = (xt(s) ? s : 0) / v,
        y,
        te = B(B({}, e), r && r[n] && r[n].props);
      y = n ? ee.endAngle + ft(f) * m * (s === 0 ? 0 : 1) : o;
      var ne = y + ft(f) * ((s === 0 ? 0 : d) + g * _),
        re = (y + ne) / 2,
        ie = (h.innerRadius + h.outerRadius) / 2,
        ae = [{ name: p, value: s, payload: te, dataKey: c, type: u }],
        oe = Pt(h.cx, h.cy, ie, re);
      return (
        (ee = B(
          B(
            B(
              B({}, t.presentationProps),
              {},
              {
                percent: g,
                cornerRadius: a,
                name: p,
                tooltipPayload: ae,
                midAngle: re,
                middleRadius: ie,
                tooltipPosition: oe,
              },
              te,
            ),
            h,
          ),
          {},
          {
            value: s,
            startAngle: y,
            endAngle: ne,
            payload: te,
            paddingAngle: ft(f) * m,
          },
        )),
        ee
      );
    });
  }
  return y;
}
function If(e) {
  var { showLabels: t, sectors: n, children: r } = e,
    i = (0, z.useMemo)(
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
  return z.createElement(_e, { value: t ? i : void 0 }, r);
}
function Lf(e) {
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
    f = we(t, `recharts-pie-`),
    p = n.current,
    [m, h] = (0, z.useState)(!1),
    g = (0, z.useCallback)(() => {
      (typeof d == `function` && d(), h(!1));
    }, [d]),
    _ = (0, z.useCallback)(() => {
      (typeof u == `function` && u(), h(!0));
    }, [u]);
  return z.createElement(
    If,
    { showLabels: !m, sectors: r },
    z.createElement(
      Oe,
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
              o = n > 0 ? (0, ff.default)(t, `paddingAngle`, 0) : 0;
            if (r) {
              var s = ct(
                  r.endAngle - r.startAngle,
                  t.endAngle - t.startAngle,
                  e,
                ),
                c = B(B({}, t), {}, { startAngle: a + o, endAngle: a + s + o });
              (i.push(c), (a = c.endAngle));
            } else {
              var { endAngle: l, startAngle: u } = t,
                d = ct(0, l - u, e),
                f = B(B({}, t), {}, { startAngle: a + o, endAngle: a + d + o });
              (i.push(f), (a = f.endAngle));
            }
          }),
          (n.current = i),
          z.createElement(
            S,
            null,
            z.createElement(Pf, {
              sectors: i,
              activeShape: c,
              inactiveShape: l,
              allOtherPieProps: t,
            }),
          )
        );
      },
    ),
    z.createElement(Nf, { showLabels: !m, sectors: r, props: t }),
    t.children,
  );
}
var Rf = {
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
  isAnimationActive: !be.isSsr,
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
function zf(e) {
  var { id: t } = e,
    n = gf(e, mf),
    { hide: r, className: i, rootTabIndex: a } = e,
    o = (0, z.useMemo)(() => ze(e.children, je), [e.children]),
    s = x((e) => df(e, t, o)),
    c = (0, z.useRef)(null),
    l = zt(`recharts-pie`, i);
  return r || s == null
    ? ((c.current = null), z.createElement(S, { tabIndex: a, className: l }))
    : z.createElement(
        z.Fragment,
        null,
        z.createElement(Ne, { fn: wf, args: B(B({}, e), {}, { sectors: s }) }),
        z.createElement(
          S,
          { tabIndex: a, className: l },
          z.createElement(Lf, {
            props: B(B({}, n), {}, { sectors: s }),
            previousSectorsRef: c,
          }),
        ),
      );
}
function Bf(e) {
  var t = ce(e, Rf),
    { id: n } = t,
    r = gf(t, hf),
    i = Pe(r);
  return z.createElement(he, { id: n, type: `pie` }, (e) =>
    z.createElement(
      z.Fragment,
      null,
      z.createElement(le, {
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
      z.createElement(Cf, Sf({}, r, { id: e })),
      z.createElement(zf, Sf({}, r, { id: e })),
    ),
  );
}
Bf.displayName = `Pie`;
function Vf(e, t) {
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
function Hf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Vf(Object(n), !0).forEach(function (t) {
          Uf(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Vf(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Uf(e, t, n) {
  return (
    (t = Wf(t)) in e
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
function Wf(e) {
  var t = Gf(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Gf(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Kf = (e) => {
  var { point: t, childIndex: n, mainColor: r, activeDot: i, dataKey: a } = e;
  if (i === !1 || t.x == null || t.y == null) return null;
  var o = Hf(
      Hf(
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
        te(i),
      ),
      nt(i),
    ),
    s = (0, z.isValidElement)(i)
      ? (0, z.cloneElement)(i, o)
      : typeof i == `function`
        ? i(o)
        : z.createElement(Qu, o);
  return z.createElement(S, { className: `recharts-active-dot` }, s);
};
function qf(e) {
  var { points: t, mainColor: n, activeDot: r, itemDataKey: i } = e,
    a = x(Ft),
    o = ke();
  if (t == null || o == null) return null;
  var s = t.find((e) => o.includes(e.payload));
  return Et(s)
    ? null
    : Kf({
        point: s,
        childIndex: Number(a),
        mainColor: n,
        dataKey: i,
        activeDot: r,
      });
}
function Jf(e, t) {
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
function Yf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Jf(Object(n), !0).forEach(function (t) {
          Xf(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Jf(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Xf(e, t, n) {
  return (
    (t = Zf(t)) in e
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
function Zf(e) {
  var t = Qf(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Qf(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var $f = (e, t) => pd(e, `radiusAxis`, t),
  ep = b([$f], (e) => {
    if (e != null) return { scale: e };
  }),
  tp = b([Ee, $f], (e, t) => {
    if (e != null && t != null) return Yf(Yf({}, e), {}, { scale: t });
  }),
  np = (e, t, n, r) => hd(e, `radiusAxis`, t, r),
  rp = (e, t, n) => Ie(e, n),
  ip = (e, t, n) => pd(e, `angleAxis`, n),
  ap = b([rp, ip], (e, t) => {
    if (e != null && t != null) return Yf(Yf({}, e), {}, { scale: t });
  }),
  op = (e, t, n, r) => hd(e, `angleAxis`, n, r),
  sp = b([rp, ip, ie], (e, t, n) => {
    if (n != null && t != null)
      return { scale: t, type: e.type, dataKey: e.dataKey, cx: n.cx, cy: n.cy };
  }),
  cp = (e, t, n, r, i) => i,
  lp = b([y, tp, np, ap, op], (e, t, n, r, i) =>
    Je(e, `radiusAxis`) ? ge(t, n, !1) : ge(r, i, !1),
  ),
  up = b([$u, cp], (e, t) => {
    if (e != null)
      return e.find((e) => e.type === `radar` && t === e.id)?.dataKey;
  }),
  dp = b([ep, sp, Se, up, lp], (e, t, n, r, i) => {
    var { chartData: a, dataStartIndex: o, dataEndIndex: s } = n;
    if (e != null && t != null && a != null && i != null && r != null)
      return Tp({
        radiusAxis: e,
        angleAxis: t,
        displayedData: a.slice(o, s + 1),
        dataKey: r,
        bandSize: i,
      });
  }),
  fp = e(qe()),
  pp = [`id`];
function mp(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = hp(e, t);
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
function hp(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function gp(e, t) {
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
      ? gp(Object(n), !0).forEach(function (t) {
          _p(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : gp(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function _p(e, t, n) {
  return (
    (t = vp(t)) in e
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
function vp(e) {
  var t = yp(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function yp(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function bp() {
  return (
    (bp = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    bp.apply(null, arguments)
  );
}
function xp(e, t) {
  return e && e !== `none` ? e : t;
}
var Sp = (e) => {
  var { dataKey: t, name: n, stroke: r, fill: i, legendType: a, hide: o } = e;
  return [
    {
      inactive: o,
      dataKey: t,
      type: a,
      color: xp(r, i),
      value: Ke(n, t),
      payload: e,
    },
  ];
};
function Cp(e) {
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
      name: Ke(a, t),
      hide: o,
      type: s,
      color: xp(n, i),
      unit: ``,
    },
  };
}
function wp(e, t) {
  return z.isValidElement(e)
    ? z.cloneElement(e, t)
    : typeof e == `function`
      ? e(t)
      : z.createElement(
          Qu,
          bp({}, t, {
            className: zt(
              `recharts-radar-dot`,
              typeof e == `boolean` ? `` : e.className,
            ),
          }),
        );
}
function Tp(e) {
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
    var a = We(e, n.dataKey, r),
      d = We(e, i),
      f = n.scale(a) + u,
      p = Array.isArray(d) ? (0, fp.default)(d) : d,
      m = Et(p) ? void 0 : t.scale(p);
    (Array.isArray(d) && d.length >= 2 && (c = !0),
      l.push(
        V(
          V({}, Pt(o, s, m, f)),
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
            r = Et(n) ? void 0 : t.scale(n);
          d.push(V(V({}, e), {}, { radius: r }, Pt(o, s, r, e.angle)));
        } else d.push(e);
      }),
    { points: l, isRange: c, baseLinePoints: d }
  );
}
function Ep(e) {
  var { points: t, props: n } = e,
    { dot: r, dataKey: i } = n;
  if (!r) return null;
  var { id: a } = n,
    o = mp(n, pp),
    s = Pe(o),
    c = Ht(r),
    l = t.map((e, t) =>
      wp(
        r,
        V(
          V(V({ key: `dot-${t}`, r: 3 }, s), c),
          {},
          { dataKey: i, cx: e.x, cy: e.y, index: t, payload: e },
        ),
      ),
    );
  return z.createElement(S, { className: `recharts-radar-dots` }, l);
}
function Dp(e) {
  var { showLabels: t, points: n, children: r } = e,
    i = n.map((e) => {
      var t = { x: e.x, y: e.y, width: 0, height: 0 };
      return V(
        V({}, t),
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
  return z.createElement(ye, { value: t ? i : null }, r);
}
function Op(e) {
  var { points: t, baseLinePoints: n, props: r } = e;
  if (t == null) return null;
  var { shape: i, isRange: a, connectNulls: o } = r,
    s = z.isValidElement(i)
      ? z.cloneElement(i, V(V({}, r), {}, { points: t }))
      : typeof i == `function`
        ? i(V(V({}, r), {}, { points: t }))
        : z.createElement(
            Xu,
            bp({}, et(r), {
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
  return z.createElement(
    S,
    { className: `recharts-radar-polygon` },
    s,
    z.createElement(Ep, { props: r, points: t }),
  );
}
var kp = (e, t, n) => (r, i) => {
  var a = e && e[Math.floor(i * t)];
  return a
    ? V(V({}, r), {}, { x: ct(a.x, r.x, n), y: ct(a.y, r.y, n) })
    : V(V({}, r), {}, { x: ct(r.cx, r.x, n), y: ct(r.cy, r.y, n) });
};
function Ap(e) {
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
    g = we(t, `recharts-radar-`),
    [_, v] = (0, z.useState)(!1),
    y = !_,
    ee = (0, z.useCallback)(() => {
      (typeof u == `function` && u(), v(!1));
    }, [u]),
    te = (0, z.useCallback)(() => {
      (typeof d == `function` && d(), v(!0));
    }, [d]);
  return z.createElement(
    Dp,
    { showLabels: y, points: i },
    z.createElement(
      Oe,
      {
        animationId: g,
        begin: s,
        duration: c,
        isActive: o,
        easing: l,
        key: `radar-${g}`,
        onAnimationEnd: ee,
        onAnimationStart: te,
      },
      (e) => {
        var o = e === 1 ? i : i.map(kp(f, m, e)),
          s = e === 1 ? a : a?.map(kp(p, h, e));
        return (
          e > 0 && ((n.current = o), (r.current = s)),
          z.createElement(Op, { points: o, baseLinePoints: s, props: t })
        );
      },
    ),
    z.createElement(kt, { label: t.label }),
    t.children,
  );
}
function jp(e) {
  var t = (0, z.useRef)(void 0),
    n = (0, z.useRef)(void 0);
  return z.createElement(Ap, {
    props: e,
    previousPointsRef: t,
    previousBaseLinePointsRef: n,
  });
}
var Mp = {
    angleAxisId: 0,
    radiusAxisId: 0,
    hide: !1,
    activeDot: !0,
    dot: !1,
    legendType: `rect`,
    isAnimationActive: !be.isSsr,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: `ease`,
  },
  Np = class extends z.PureComponent {
    render() {
      var { hide: e, className: t, points: n } = this.props;
      if (e || n == null) return null;
      var r = zt(`recharts-radar`, t);
      return z.createElement(
        z.Fragment,
        null,
        z.createElement(S, { className: r }, z.createElement(jp, this.props)),
        z.createElement(qf, {
          points: n,
          mainColor: xp(this.props.stroke, this.props.fill),
          itemDataKey: this.props.dataKey,
          activeDot: this.props.activeDot,
        }),
      );
    }
  };
function Pp(e) {
  var t = He(),
    n = x((n) => dp(n, e.radiusAxisId, e.angleAxisId, t, e.id));
  return z.createElement(
    Np,
    bp({}, e, {
      points: n?.points,
      baseLinePoints: n?.baseLinePoints,
      isRange: n?.isRange,
    }),
  );
}
var Fp = class extends z.PureComponent {
  render() {
    return z.createElement(he, { id: this.props.id, type: `radar` }, (e) =>
      z.createElement(
        z.Fragment,
        null,
        z.createElement(le, {
          type: `radar`,
          id: e,
          data: void 0,
          dataKey: this.props.dataKey,
          hide: this.props.hide,
          angleAxisId: this.props.angleAxisId,
          radiusAxisId: this.props.radiusAxisId,
        }),
        z.createElement(xe, { legendPayload: Sp(this.props) }),
        z.createElement(Ne, { fn: Cp, args: this.props }),
        z.createElement(Pp, bp({}, this.props, { id: e })),
      ),
    );
  }
};
(_p(Fp, `displayName`, `Radar`), _p(Fp, `defaultProps`, Mp));
function Ip(e) {
  var t = Qe();
  return (
    (0, z.useEffect)(() => {
      t(De(e));
    }, [t, e]),
    null
  );
}
var Lp = [`layout`];
function Rp() {
  return (
    (Rp = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Rp.apply(null, arguments)
  );
}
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
var Vp = {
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
  Hp = (0, z.forwardRef)(function (e, t) {
    var n = ce(e.categoricalChartProps, Vp),
      { layout: r } = n,
      i = zp(n, Lp),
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
    return z.createElement(
      ae,
      { preloadedState: { options: l }, reduxStoreName: n.id ?? a },
      z.createElement(Ce, { chartData: n.data }),
      z.createElement(se, { layout: r, margin: n.margin }),
      z.createElement(Le, {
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
      z.createElement(Ip, {
        cx: n.cx,
        cy: n.cy,
        startAngle: n.startAngle,
        endAngle: n.endAngle,
        innerRadius: n.innerRadius,
        outerRadius: n.outerRadius,
      }),
      z.createElement(Vt, Rp({}, i, { ref: t })),
    );
  }),
  Up = [`item`],
  Wp = {
    layout: `centric`,
    startAngle: 0,
    endAngle: 360,
    cx: `50%`,
    cy: `50%`,
    innerRadius: 0,
    outerRadius: `80%`,
  },
  Gp = (0, z.forwardRef)((e, t) => {
    var n = ce(e, Wp);
    return z.createElement(Hp, {
      chartName: `PieChart`,
      defaultTooltipEventType: `item`,
      validateTooltipEventTypes: Up,
      tooltipPayloadSearcher: st,
      categoricalChartProps: n,
      ref: t,
    });
  }),
  Kp = [`axis`],
  qp = {
    layout: `centric`,
    startAngle: 90,
    endAngle: -270,
    cx: `50%`,
    cy: `50%`,
    innerRadius: 0,
    outerRadius: `80%`,
  },
  Jp = (0, z.forwardRef)((e, t) => {
    var n = ce(e, qp);
    return z.createElement(Hp, {
      chartName: `RadarChart`,
      defaultTooltipEventType: `axis`,
      validateTooltipEventTypes: Kp,
      tooltipPayloadSearcher: st,
      categoricalChartProps: n,
      ref: t,
    });
  }),
  Yp = [`axis`],
  Xp = (0, z.forwardRef)((e, t) =>
    z.createElement(re, {
      chartName: `ComposedChart`,
      defaultTooltipEventType: `axis`,
      validateTooltipEventTypes: Yp,
      tooltipPayloadSearcher: st,
      categoricalChartProps: e,
      ref: t,
    }),
  ),
  H = e(o(), 1),
  Zp = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.total_playtime_seconds || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: T.readUint32,
              bw: I.writeUint32,
            },
            total_sessions: { n: 20, br: T.readUint32, bw: I.writeUint32 },
            vr_sessions: { n: 21, br: T.readUint32, bw: I.writeUint32 },
            deck_sessions: { n: 22, br: T.readUint32, bw: I.writeUint32 },
            controller_sessions: { n: 23, br: T.readUint32, bw: I.writeUint32 },
            linux_sessions: { n: 24, br: T.readUint32, bw: I.writeUint32 },
            macos_sessions: { n: 25, br: T.readUint32, bw: I.writeUint32 },
            windows_sessions: { n: 26, br: T.readUint32, bw: I.writeUint32 },
            steam_machine_sessions: {
              n: 34,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            total_playtime_percentagex100: {
              n: 27,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            vr_playtime_percentagex100: {
              n: 28,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            deck_playtime_percentagex100: {
              n: 29,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            controller_playtime_percentagex100: {
              n: 30,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            linux_playtime_percentagex100: {
              n: 31,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            macos_playtime_percentagex100: {
              n: 32,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            windows_playtime_percentagex100: {
              n: 33,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            steam_machine_playtime_percentagex100: {
              n: 35,
              br: T.readUint32,
              bw: I.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeStats`;
    }
  },
  Qp = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { appid: { n: 1, br: T.readUint32, bw: I.writeUint32 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeStreakGame`;
    }
  },
  $p = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.longest_consecutive_days || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [3], null));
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
              br: T.readUint32,
              bw: I.writeUint32,
            },
            rtime_start: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            streak_games: { n: 3, c: Qp, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeStreak`;
    }
  },
  em = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.overall_rank || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            overall_rank: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            vr_rank: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            deck_rank: { n: 3, br: T.readUint32, bw: I.writeUint32 },
            controller_rank: { n: 4, br: T.readUint32, bw: I.writeUint32 },
            linux_rank: { n: 5, br: T.readUint32, bw: I.writeUint32 },
            mac_rank: { n: 6, br: T.readUint32, bw: I.writeUint32 },
            windows_rank: { n: 7, br: T.readUint32, bw: I.writeUint32 },
            steam_machine_rank: { n: 8, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeRanks`;
    }
  },
  tm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            stats: { n: 2, c: Zp },
            playtime_streak: { n: 3, c: $p },
            playtime_ranks: { n: 4, c: em },
            rtime_first_played: { n: 5, br: T.readUint32, bw: I.writeUint32 },
            relative_game_stats: { n: 6, c: Zp },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGamePlaytimeStats`;
    }
  },
  nm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            new_this_year: { n: 2, br: T.readBool, bw: I.writeBool },
            rtime_first_played_lifetime: {
              n: 3,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            demo: { n: 4, br: T.readBool, bw: I.writeBool },
            playtest: { n: 5, br: T.readBool, bw: I.writeBool },
            played_during_early_access: {
              n: 6,
              br: T.readBool,
              bw: I.writeBool,
            },
            played_vr: { n: 7, br: T.readBool, bw: I.writeBool },
            played_deck: { n: 8, br: T.readBool, bw: I.writeBool },
            played_controller: { n: 9, br: T.readBool, bw: I.writeBool },
            played_linux: { n: 10, br: T.readBool, bw: I.writeBool },
            played_mac: { n: 11, br: T.readBool, bw: I.writeBool },
            played_windows: { n: 12, br: T.readBool, bw: I.writeBool },
            total_playtime_percentagex100: {
              n: 13,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            total_sessions: { n: 14, br: T.readUint32, bw: I.writeUint32 },
            rtime_release_date: { n: 15, br: T.readUint32, bw: I.writeUint32 },
            played_steam_machine: { n: 17, br: T.readBool, bw: I.writeBool },
            parent_appid: { n: 16, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameSummary`;
    }
  },
  rm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            total_playtime_percentagex100: {
              n: 2,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            relative_playtime_percentagex100: {
              n: 3,
              br: T.readUint32,
              bw: I.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSimpleGameSummary`;
    }
  },
  im = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            rank: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            relative_playtime_percentagex100: {
              n: 3,
              br: T.readUint32,
              bw: I.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameRank`;
    }
  },
  am = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.category || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            category: { n: 1, br: T.readString, bw: I.writeString },
            rankings: { n: 2, c: im, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CRankingCategory`;
    }
  },
  om = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.overall_ranking || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            overall_ranking: { n: 1, c: am },
            vr_ranking: { n: 2, c: am },
            deck_ranking: { n: 3, c: am },
            controller_ranking: { n: 4, c: am },
            linux_ranking: { n: 5, c: am },
            mac_ranking: { n: 6, c: am },
            windows_ranking: { n: 7, c: am },
            steam_machine_ranking: { n: 8, c: am },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameRankings`;
    }
  },
  sm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.total_achievements || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            total_achievements: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            total_games_with_achievements: {
              n: 3,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            total_rare_achievements: {
              n: 4,
              br: T.readUint32,
              bw: I.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserPlaytimeSummaryStats`;
    }
  },
  cm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.stats || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { stats: { n: 1, c: lm, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserTagStats`;
    }
  },
  lm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.tag_id || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            tag_id: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            tag_weight: { n: 2, br: T.readFloat, bw: I.writeFloat },
            tag_weight_pre_selection: {
              n: 3,
              br: T.readFloat,
              bw: I.writeFloat,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserTagStats_Tag`;
    }
  },
  um = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.screenshots_shared || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            screenshots_shared: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            gifts_sent: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            loyalty_reactions: { n: 3, br: T.readUint32, bw: I.writeUint32 },
            written_reviews: { n: 4, br: T.readUint32, bw: I.writeUint32 },
            guides_submitted: { n: 5, br: T.readUint32, bw: I.writeUint32 },
            workshop_contributions: {
              n: 6,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            badges_earned: { n: 7, br: T.readUint32, bw: I.writeUint32 },
            friends_added: { n: 8, br: T.readUint32, bw: I.writeUint32 },
            forum_posts: { n: 9, br: T.readUint32, bw: I.writeUint32 },
            workshop_subscriptions: {
              n: 10,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            guide_subscribers: { n: 11, br: T.readUint32, bw: I.writeUint32 },
            workshop_subscribers: {
              n: 12,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            games_played_pct: { n: 13, br: T.readUint32, bw: I.writeUint32 },
            achievements_pct: { n: 14, br: T.readUint32, bw: I.writeUint32 },
            game_streak_pct: { n: 15, br: T.readUint32, bw: I.writeUint32 },
            games_played_avg: { n: 16, br: T.readUint32, bw: I.writeUint32 },
            achievements_avg: { n: 17, br: T.readUint32, bw: I.writeUint32 },
            game_streak_avg: { n: 18, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPlaytimeByNumbers`;
    }
  },
  dm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.total_stats || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [2, 5, 6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            total_stats: { n: 1, c: Zp },
            games: { n: 2, c: tm, r: !0, q: !0 },
            playtime_streak: { n: 3, c: $p },
            months: { n: 5, c: fm, r: !0, q: !0 },
            game_summary: { n: 6, c: nm, r: !0, q: !0 },
            demos_played: { n: 7, br: T.readUint32, bw: I.writeUint32 },
            game_rankings: { n: 8, c: om },
            playtests_played: { n: 9, br: T.readUint32, bw: I.writeUint32 },
            summary_stats: { n: 10, c: sm },
            substantial: { n: 11, d: !0, br: T.readBool, bw: I.writeBool },
            tag_stats: { n: 12, c: cm },
            by_numbers: { n: 13, c: um },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserPlaytimeStats`;
    }
  },
  fm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.rtime_month || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [4, 6], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            rtime_month: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            stats: { n: 2, c: Zp },
            appid: { n: 4, c: tm, r: !0, q: !0 },
            relative_monthly_stats: { n: 5, c: Zp },
            game_summary: { n: 6, c: rm, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMonthlyPlaytimeStats`;
    }
  },
  pm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.account_id || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            account_id: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            year: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            playtime_stats: { n: 3, c: dm },
            privacy_state: { n: 4, br: T.readEnum, bw: I.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CUserYearInReviewStats`;
    }
  },
  mm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.from_dbo || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            from_dbo: { n: 1, br: T.readBool, bw: I.writeBool },
            overall_time_ms: {
              n: 2,
              br: T.readUint64String,
              bw: I.writeUint64String,
            },
            dbo_load_ms: {
              n: 3,
              br: T.readUint64String,
              bw: I.writeUint64String,
            },
            query_execution_ms: {
              n: 4,
              br: T.readUint64String,
              bw: I.writeUint64String,
            },
            message_population_ms: {
              n: 5,
              br: T.readUint64String,
              bw: I.writeUint64String,
            },
            dbo_lock_load_ms: {
              n: 6,
              br: T.readUint64String,
              bw: I.writeUint64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CYearInReviewPerformanceStats`;
    }
  },
  hm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.statid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            statid: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            fieldid: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            achievement_name_internal: {
              n: 3,
              br: T.readString,
              bw: I.writeString,
            },
            rtime_unlocked: { n: 4, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CAchievementDetails`;
    }
  },
  gm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            achievements: { n: 2, c: hm, r: !0, q: !0 },
            all_time_unlocked_achievements: {
              n: 3,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            unlocked_more_in_future: { n: 4, br: T.readBool, bw: I.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGameAchievements`;
    }
  },
  _m = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.median_achievements || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            median_achievements: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            median_games: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            median_streak: { n: 3, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGlobalPercentiles`;
    }
  },
  vm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.new_releases || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            new_releases: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            recent_releases: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            classic_releases: { n: 3, br: T.readUint32, bw: I.writeUint32 },
            recent_cutoff_year: { n: 4, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CGlobalPlaytimeDistribution`;
    }
  },
  ym = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.games_played || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            games_played: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            unlocked_achievements: {
              n: 2,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            longest_streak: { n: 3, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CPreviousYIRSummaryData`;
    }
  },
  bm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            force_regenerate: { n: 3, br: T.readBool, bw: I.writeBool },
            access_source: { n: 4, br: T.readInt32, bw: I.writeInt32 },
            fetch_previous_year_summary: {
              n: 5,
              d: !1,
              br: T.readBool,
              bw: I.writeBool,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReview_Request`;
    }
  },
  xm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.stats || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            stats: { n: 1, c: pm },
            performance_stats: { n: 2, c: mm },
            percentiles: { n: 3, c: _m },
            distribution: { n: 4, c: vm },
            previous_year_summary: { n: 5, c: ym },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReview_Response`;
    }
  },
  Sm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            privacy_state: { n: 3, br: T.readEnum, bw: I.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_SetUserSharingPermissions_Request`;
    }
  },
  Cm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.privacy_state || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { privacy_state: { n: 1, br: T.readEnum, bw: I.writeEnum } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_SetUserSharingPermissions_Response`;
    }
  },
  wm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserSharingPermissions_Request`;
    }
  },
  Tm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.privacy_state || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            privacy_state: { n: 1, br: T.readEnum, bw: I.writeEnum },
            generated_value: { n: 2, br: T.readBool, bw: I.writeBool },
            steamid: {
              n: 3,
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
            rt_privacy_updated: { n: 4, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserSharingPermissions_Response`;
    }
  },
  Em = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [3], null));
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
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            appids: {
              n: 3,
              r: !0,
              q: !0,
              br: T.readUint32,
              pbr: T.readPackedUint32,
              bw: I.writeRepeatedUint32,
            },
            total_only: { n: 4, br: T.readBool, bw: I.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievements_Request`;
    }
  },
  Dm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.game_achievements || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            game_achievements: { n: 1, c: gm, r: !0, q: !0 },
            total_achievements: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            total_rare_achievements: {
              n: 3,
              br: T.readUint32,
              bw: I.writeUint32,
            },
            total_games_with_achievements: {
              n: 4,
              br: T.readUint32,
              bw: I.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievements_Response`;
    }
  },
  Om = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievementSets_Request`;
    }
  },
  km = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.games || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            games: { n: 1, c: jm, r: !0, q: !0 },
            total_sets: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            total_base_game_sets: { n: 3, br: T.readUint32, bw: I.writeUint32 },
            total_dlc_sets: { n: 4, br: T.readUint32, bw: I.writeUint32 },
            total_games: { n: 5, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievementSets_Response`;
    }
  },
  Am = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.groupid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            groupid: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            rtime_completed: { n: 2, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievementSets_Response_CompletedSet`;
    }
  },
  jm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [5], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            base_sets_completed: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            dlc_sets_completed: { n: 3, br: T.readUint32, bw: I.writeUint32 },
            rtime_last_completed: { n: 4, br: T.readUint32, bw: I.writeUint32 },
            completed_sets: { n: 5, c: Am, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearAchievementSets_Response_Game`;
    }
  },
  Mm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [3], null));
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
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            appids: {
              n: 3,
              r: !0,
              q: !0,
              br: T.readUint32,
              pbr: T.readPackedUint32,
              bw: I.writeRepeatedUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearScreenshots_Request`;
    }
  },
  Nm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.apps || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { apps: { n: 1, c: Fm, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearScreenshots_Response`;
    }
  },
  Pm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.image_url || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            image_url: { n: 1, br: T.readString, bw: I.writeString },
            preview_url: { n: 2, br: T.readString, bw: I.writeString },
            image_width: { n: 3, br: T.readUint32, bw: I.writeUint32 },
            image_height: { n: 4, br: T.readUint32, bw: I.writeUint32 },
            maybe_inappropriate_sex: { n: 5, br: T.readBool, bw: I.writeBool },
            maybe_inappropriate_violence: {
              n: 6,
              br: T.readBool,
              bw: I.writeBool,
            },
            visibility: { n: 7, br: T.readUint32, bw: I.writeUint32 },
            spoiler_tag: { n: 8, br: T.readBool, bw: I.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearScreenshots_Response_Screenshot`;
    }
  },
  Fm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.appid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [2], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            appid: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            screenshots: { n: 2, c: Pm, r: !0, q: !0 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearScreenshots_Response_ScreenshotsByApp`;
    }
  },
  Im = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
            gid: { n: 2, br: T.readFixed64String, bw: I.writeFixed64String },
            type: { n: 3, br: T.readEnum, bw: I.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserActionData_Request`;
    }
  },
  Lm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.jsondata || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { jsondata: { n: 1, br: T.readString, bw: I.writeString } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserActionData_Response`;
    }
  },
  Rm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [2], null));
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
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
            gids: {
              n: 2,
              r: !0,
              q: !0,
              br: T.readFixed64String,
              pbr: T.readPackedFixed64String,
              bw: I.writeRepeatedFixed64String,
            },
            type: { n: 3, br: T.readEnum, bw: I.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetMultipleUserActionData_Request`;
    }
  },
  zm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.entries || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { entries: { n: 1, c: Bm, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetMultipleUserActionData_Response`;
    }
  },
  Bm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gid: { n: 1, br: T.readFixed64String, bw: I.writeFixed64String },
            jsondata: { n: 2, br: T.readString, bw: I.writeString },
            steamid: {
              n: 3,
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetMultipleUserActionData_Response_Entry`;
    }
  },
  Vm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gid: { n: 1, br: T.readFixed64String, bw: I.writeFixed64String },
            type: { n: 2, br: T.readEnum, bw: I.writeEnum },
            count: { n: 3, br: T.readUint32, bw: I.writeUint32 },
            last_account_index: { n: 4, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetAllUserActionDataForType_Request`;
    }
  },
  Hm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.entries || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            entries: { n: 1, c: Um, r: !0, q: !0 },
            last_account_index: { n: 2, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetAllUserActionDataForType_Response`;
    }
  },
  Um = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.gid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            gid: { n: 1, br: T.readFixed64String, bw: I.writeFixed64String },
            jsondata: { n: 2, br: T.readString, bw: I.writeString },
            steamid: {
              n: 3,
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetAllUserActionDataForType_Response_Entry`;
    }
  },
  Wm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            return_private: { n: 3, br: T.readBool, bw: I.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetFriendsSharedYearInReview_Request`;
    }
  },
  Gm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
            privacy_state: { n: 3, br: T.readEnum, bw: I.writeEnum },
            rt_privacy_updated: { n: 4, br: T.readUint32, bw: I.writeUint32 },
            privacy_override: { n: 5, br: T.readBool, bw: I.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CFriendSharedYearInView`;
    }
  },
  Km = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.friend_shares || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            friend_shares: { n: 1, c: Gm, r: !0, q: !0 },
            year: { n: 2, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetFriendsSharedYearInReview_Response`;
    }
  },
  qm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
            year: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            language: { n: 3, br: T.readString, bw: I.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReviewShareImage_Request`;
    }
  },
  Jm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.images || M(e.M()),
        H.Message.initialize(this, t, 0, -1, [1], null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { images: { n: 1, c: Ym, r: !0, q: !0 } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReviewShareImage_Response`;
    }
  },
  Ym = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.name || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            name: { n: 1, br: T.readString, bw: I.writeString },
            url_path: { n: 2, br: T.readString, bw: I.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetUserYearInReviewShareImage_Response_Image`;
    }
  },
  Xm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.steamid || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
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
              br: T.readFixed64String,
              bw: I.writeFixed64String,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetYIRCurrentMonthlySummary_Request`;
    }
  },
  Zm = class e extends H.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.year || M(e.M()),
        H.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            year: { n: 1, br: T.readUint32, bw: I.writeUint32 },
            month: { n: 2, br: T.readUint32, bw: I.writeUint32 },
            games_played: { n: 4, br: T.readUint32, bw: I.writeUint32 },
            top_played_appid: { n: 5, br: T.readUint32, bw: I.writeUint32 },
            longest_streak_days: { n: 6, br: T.readUint32, bw: I.writeUint32 },
            rt_streak_start: { n: 7, br: T.readUint32, bw: I.writeUint32 },
            achievements: { n: 8, br: T.readUint32, bw: I.writeUint32 },
            screenshots: { n: 9, br: T.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= F(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return E(e.M(), t, n);
    }
    static fromObject(t) {
      return k(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new H.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return A(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      L(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new H.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CSaleFeature_GetYIRCurrentMonthlySummary_Response`;
    }
  },
  Qm;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`SaleFeature.GetUserYearInReview#1`, fi(bm, t, n), xm, {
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
      fi(wm, t, n),
      Tm,
      { ePrivilege: 1, eWebAPIKeyRequirement: 2 },
    );
  }
  e.GetUserSharingPermissions = n;
  function r(e, t, n) {
    return e.SendMsg(
      `SaleFeature.SetUserSharingPermissions#1`,
      fi(Sm, t, n),
      Cm,
      { ePrivilege: 1, eWebAPIKeyRequirement: 2, rgBrowserAPISites: [`store`] },
    );
  }
  e.SetUserSharingPermissions = r;
  function i(e, t, n) {
    return e.SendMsg(
      `SaleFeature.GetUserYearAchievements#1`,
      fi(Em, t, n),
      Dm,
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
      fi(Om, t, n),
      km,
      { bConstMethod: !0, ePrivilege: 2, rgBrowserAPISites: [`all`] },
    );
  }
  e.GetUserYearAchievementSets = a;
  function o(e, t, n) {
    return e.SendMsg(`SaleFeature.GetUserYearScreenshots#1`, fi(Mm, t, n), Nm, {
      bConstMethod: !0,
      ePrivilege: 2,
      eWebAPIKeyRequirement: 1,
      rgBrowserAPISites: [`store`],
    });
  }
  e.GetUserYearScreenshots = o;
  function s(e, t, n) {
    return e.SendMsg(`SaleFeature.GetUserActionData#1`, fi(Im, t, n), Lm, {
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
      fi(Rm, t, n),
      zm,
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
      fi(Vm, t, n),
      Hm,
      { bConstMethod: !0, ePrivilege: 4 },
    );
  }
  e.GetAllUserActionDataForType = l;
  function u(e, t, n) {
    return e.SendMsg(
      `SaleFeature.GetFriendsSharedYearInReview#1`,
      fi(Wm, t, n),
      Km,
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
      fi(qm, t, n),
      Jm,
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
      fi(Xm, t, n),
      Zm,
      { bConstMethod: !0, ePrivilege: 1, eWebAPIKeyRequirement: 2 },
    );
  }
  e.GetYIRCurrentMonthlySummary = f;
})((Qm ||= {}));
var $m = `GwOTkls9wBU-`,
  eh = `_2KGKjN-sgQI-`,
  th = `s5xhgmFvlcc-`,
  nh = `RT0zcREZx6Q-`,
  rh = `okfAhWg-xsA-`,
  U = u();
function ih(e) {
  return e.isHidden === void 0 && e.achievement.hidden
    ? (0, U.jsx)(ah, { ...e })
    : (0, U.jsx)(oh, { ...e, isHidden: e.isHidden ?? !1 });
}
function ah(e) {
  let { appid: t, achievement: n } = e,
    r = Ql(t, j.logged_in ? j.steamid : ``),
    i = r.isSuccess && r.data?.achievements?.[n.internal_key]?.unlocked === !0;
  return (0, U.jsx)(oh, { ...e, isHidden: !i });
}
function oh(e) {
  return e.globalUnlockPercent === void 0
    ? (0, U.jsx)(sh, { ...e })
    : (0, U.jsx)(ch, { ...e });
}
function sh(e) {
  let t = ou(e.appid, e.achievement.internal_key);
  return (0, U.jsx)(ch, { ...e, globalUnlockPercent: t });
}
function ch(e) {
  let {
      achievement: t,
      progress: n,
      isHidden: r,
      globalUnlockPercent: i,
      hideUnlockLine: a,
    } = e,
    { bForce24HourClock: o } = ru(),
    s = n?.unlocked,
    c = (s ? t.icon_achieved : t.icon_unachieved) ?? ``,
    l = su(i),
    u = n?.unlock_time
      ? iu.Localize(`#Achievements_Row_UnlockedOnDate`, uu(n.unlock_time, o))
      : iu.Localize(`#Achievements_Row_UnlockedNoDate`),
    d = cu(`96`),
    { name: f, description: p } = $l(t, r);
  return (0, U.jsxs)(zn, {
    direction: `column`,
    background: `dull-8`,
    className: eh,
    style: d,
    children: [
      (0, U.jsx)(`div`, {
        className: th,
        children: (0, U.jsx)(`div`, {
          className: nh,
          children: (0, U.jsx)(au, { imgURL: c, hidden: r }),
        }),
      }),
      (0, U.jsxs)(zn, {
        direction: `row`,
        padding: `3`,
        gap: `3`,
        minWidth: `calc(4 * var(--icon-size))`,
        maxWidth: `calc(4 * var(--icon-size))`,
        children: [
          (0, U.jsx)(au, {
            style: { flexShrink: `0` },
            imgURL: c,
            glow: s && l,
            hidden: r,
          }),
          (0, U.jsxs)(zn, {
            direction: `column`,
            justify: `start`,
            gap: `3`,
            flexGrow: `1`,
            children: [
              (0, U.jsx)(Nl, { contrast: `title`, size: `4`, children: f }),
              (0, U.jsx)(Nl, { contrast: `subtitle`, children: p }),
            ],
          }),
        ],
      }),
      (0, U.jsxs)(zn, {
        direction: `column`,
        padding: `3`,
        gap: `2`,
        className: rh,
        children: [
          s && !a && (0, U.jsx)(Nl, { contrast: `description`, children: u }),
          i !== void 0 &&
            (0, U.jsx)(Nl, {
              contrast: l ? void 0 : `subtitle`,
              color: l ? `amber-9` : void 0,
              children: eu(i),
            }),
        ],
      }),
    ],
  });
}
function lh(e) {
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
    d = (0, U.jsx)(ih, {
      appid: t,
      achievement: n,
      progress: r,
      globalUnlockPercent: i,
      isHidden: a,
      hideUnlockLine: o,
    }),
    f = Ri(c, $m);
  return (0, U.jsx)(La, {
    direction: s,
    strTooltipClassname: f,
    toolTipContent: d,
    bNavStop: l,
    ...u,
  });
}
var uh = `ljyoG-DmAzQ-`,
  dh = `lZEi3h4e520-`,
  fh = `DCmcOlBUfIY-`,
  ph = `JOlv77xMG8U-`,
  mh = `wupAQDRU0Oc-`;
function hh(e) {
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
    f = Math.min(t, n, 3);
  return (0, U.jsxs)(zn, {
    direction: `row`,
    gap: `0`,
    align: `center`,
    className: i,
    children: [
      (r == 1 || (r == `overmax` && t > n && n != 0)) &&
        (0, U.jsx)(Nl, {
          marginRight: `1`,
          size: a,
          color: s ? `plum-10` : `blue-9`,
          weight: `medium`,
          children: t,
        }),
      (0, U.jsxs)(`span`, {
        className: Ri(dh, s && `TXcYUD1Db2M-`),
        style: { "--award-base": d },
        children: [
          Array.from(Array(f).keys()).map((e) =>
            (0, U.jsx)(
              `span`,
              {
                className: Ri(fh, e > 0 && `TktgU7I-jzo-`, u),
                style: { "--shine-index": e },
                children: (0, U.jsx)(Sa, {
                  dlc: s,
                  cutout: _h[e],
                  shineClassName: c ? uh : void 0,
                }),
              },
              e,
            ),
          ),
          l && (0, U.jsx)(gh, {}),
        ],
      }),
    ],
  });
}
function gh() {
  return (0, U.jsx)(`div`, {
    className: ph,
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
      return (0, U.jsx)(Fr, { style: a, className: mh }, i);
    }),
  });
}
var _h = [
    void 0,
    { scale: 1 / 0.875, overlap: 0.3 },
    { scale: 0.875 / 0.75, overlap: 0.3 },
  ],
  vh = `JEcKIoiDF1c-`,
  yh = `cHkd0vy4qdI-`,
  bh = `aQmSpTkc5b0-`,
  xh = `ZvuxYwpaHpc-`,
  Sh = `-NULgSsRwxc-`,
  Ch = `hIS1tSDMJJc-`,
  wh = `blue-8`,
  Th = `plum-10`,
  Eh = vh;
function Dh(e) {
  let { icons: t, rows: n, columns: r, iconSize: i } = e,
    a = `achievement-icons-${z.useId().replace(/\W/g, ``)}`;
  if (t.length == 0) return null;
  let o = r * i,
    s = n * i,
    c = Array.from({ length: n * r }, (e, n) => t[n % t.length]);
  return (0, U.jsx)(`div`, {
    className: bh,
    style: { "--tile-width": `${o}px` },
    children: (0, U.jsxs)(`svg`, {
      className: xh,
      "aria-hidden": `true`,
      children: [
        (0, U.jsx)(`defs`, {
          children: (0, U.jsx)(`pattern`, {
            id: a,
            patternUnits: `userSpaceOnUse`,
            width: o,
            height: s,
            children: c.map((e, t) =>
              (0, U.jsx)(
                `image`,
                {
                  href: e,
                  x: (t % r) * i,
                  y: Math.floor(t / r) * i,
                  width: i,
                  height: i,
                },
                t,
              ),
            ),
          }),
        }),
        (0, U.jsx)(`rect`, {
          width: `100%`,
          height: `100%`,
          fill: `url("#${a}")`,
        }),
      ],
    }),
  });
}
function Oh(e) {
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
  } = e;
  return (0, U.jsxs)(hi, {
    className: Ri(yh, r),
    background: i,
    children: [
      (0, U.jsx)(Dh, { icons: t, rows: o, columns: s, iconSize: c }),
      !n && (0, U.jsx)(jh, { dlcRatio: a, starCount: l }),
    ],
  });
}
var kh = [
    0.8947, 0.7895, 0.5789, 0.9474, 0.3684, 0.3158, 1, 0.1579, 0.7368, 0.002,
    0.4737, 0.2632, 0.8421, 0.4211, 0.6842, 0.1053, 0.0526, 0.6316, 0.2105,
    0.5263,
  ],
  Ah = 0.618034;
function jh(e) {
  let { dlcRatio: t = 0, starCount: n } = e;
  return (0, U.jsx)(hi, {
    className: Sh,
    children: Array.from({ length: n }, (e, r) =>
      (0, U.jsx)(
        Mh,
        {
          delay: (r + 0.5) / n,
          scale: kh[r % kh.length],
          jitter: (r * Ah) % 1,
          color: r / n < t ? Th : wh,
        },
        r,
      ),
    ),
  });
}
function Mh(e) {
  let { delay: t, scale: n, jitter: r, color: i } = e,
    a = { "--delay": `${t}`, "--scale": `${n}`, "--jitter": `${r}` };
  return (0, U.jsx)(Fr, {
    style: a,
    className: Ch,
    width: `16`,
    height: `16`,
    fill: `var(--color-${i})`,
  });
}
var Nh = {
    19: [19, tc, Ta, _n, ns, vl],
    [Il]: [Il, Hs, Gl, Ks, Rn, po, pn],
    [Va]: [Va, Gs, Ca, Zn],
    113: [113],
    21: [21, $s],
    492: [492],
    [Dn]: [Dn, va],
    [tc]: [19, tc, Ta, Za],
    9: [9, ci, Ra, Cc, Yo, Ka, to],
    [Hs]: [Il, Hs, Gl, Da, sl],
    122: [122, Qs, Ui, Tc, Ys],
    [ho]: [ho, va],
    [Ta]: [19, tc, Ta, jo],
    599: [599, Pi, Di],
    [Za]: [tc, Za],
    [Xn]: [Xn, il, El],
    [hr]: [hr, nr, Al],
    [Gs]: [Va, Gs, Us, io],
    [nr]: [hr, nr, Al],
    597: [597],
    [fc]: [fc, wa, wr, Hn],
    [_c]: [_c],
    [wo]: [wo],
    [Ca]: [Va, Ca, wc, Rr],
    [xr]: [xr, ws],
    [Gl]: [Il, Hs, Gl],
    [il]: [Xn, il],
    [Nc]: [Nc, Pc],
    [Zn]: [Va, Zn, lo],
    [zo]: [zo],
    [Mo]: [Mo],
    [Wa]: [Wa, ca],
    [As]: [As],
    [Vi]: [Vi, ac, oc],
    128: [128, Jo],
    [gl]: [gl],
    [_l]: [_l],
    [Ks]: [Il, Ks],
    [vr]: [vr],
    493: [493],
    [ol]: [ol, mo],
    [dr]: [dr, Xa],
    [Pc]: [Nc, Pc],
    [Rn]: [Il, Rn],
    [Fo]: [Fo, va],
    [ws]: [xr, ws],
    [Fl]: [Fl],
    [jl]: [jl, Ts],
    [ds]: [ds],
    [cl]: [cl, Uc],
    [dc]: [dc, ca],
    [Al]: [hr, nr, Al],
    [El]: [Xn, El],
    [Xc]: [Xc, lo],
    [Qs]: [122, Qs],
    [Uc]: [cl, Uc],
    [Ao]: [Ao],
    [mo]: [ol, mo],
    [po]: [Il, po],
    [gs]: [gs],
    [Oa]: [Oa],
    [uo]: [uo],
    [Ba]: [Ba],
    [ac]: [Vi, ac, zc, So],
    [ko]: [ko],
    699: [699],
    [is]: [is],
    [_n]: [19, _n],
    [ls]: [ls],
    [na]: [na],
    [Us]: [Gs, Us],
    [wa]: [fc, wa],
    [$s]: [21, $s],
    [mr]: [mr],
    [_i]: [_i, Ms, ia, yn],
    [ns]: [19, ns],
    [io]: [Gs, io],
    [Ya]: [Ya],
    [Rl]: [Rl],
    [Ho]: [Ho],
    [ea]: [ea],
    [Pl]: [Pl],
    [Rs]: [Rs],
    [kn]: [kn],
    [xc]: [xc],
    [_s]: [_s],
    [Nr]: [Nr],
    701: [701, ji, Qc, oo],
    [Pi]: [599, Pi, Di],
    [Nn]: [Nn],
    [Ol]: [Ol],
    [ci]: [9, ci, jc],
    [bn]: [bn, Ns],
    [Jo]: [128, Jo],
    [Gc]: [Gc],
    [Sc]: [Sc],
    [Da]: [Hs, Da, ur],
    [Ns]: [bn, Ns],
    [_o]: [_o],
    [ya]: [ya],
    [Ia]: [Ia],
    [Ra]: [9, Ra],
    [vc]: [vc],
    [Ui]: [122, Ui],
    [ms]: [ms],
    [ur]: [Da, ur, Ma, Ar, Vr],
    [Sn]: [Sn, ul],
    [Ea]: [Ea],
    [bl]: [bl],
    [Cc]: [9, Cc],
    [Ts]: [jl, Ts],
    [hc]: [hc],
    [rs]: [rs],
    [cc]: [cc],
    [Vn]: [Vn],
    [ks]: [ks],
    [gc]: [gc],
    [Ms]: [_i, Ms],
    [vs]: [vs],
    [Xa]: [dr, Xa],
    [Ro]: [Ro],
    [Bl]: [Bl],
    [wc]: [Ca, wc],
    [fa]: [fa],
    [$i]: [$i],
    [yr]: [yr],
    [Br]: [Br],
    [Mn]: [Mn],
    [si]: [si],
    [yl]: [yl],
    [Yo]: [9, Yo],
    [Ec]: [Ec],
    [oc]: [Vi, oc],
    [Jr]: [Jr],
    [Ul]: [Ul],
    [hs]: [hs],
    [Di]: [599, Pi, Di],
    [xo]: [xo],
    [Xr]: [Xr],
    [kl]: [kl, Jn],
    [Sl]: [Sl],
    [Er]: [Er],
    [$c]: [$c],
    [Gr]: [Gr, fr, Xi, br, Oc],
    [va]: [Dn, ho, Fo, va],
    [vl]: [19, vl],
    [sa]: [sa],
    [qi]: [qi],
    [ml]: [ml],
    [os]: [os],
    [qs]: [qs],
    [xl]: [xl],
    [sc]: [sc],
    [Wn]: [Wn],
    [Ha]: [Ha],
    [Rr]: [Ca, Rr],
    [Hr]: [Hr],
    [ir]: [ir],
    [ra]: [ra],
    [Ua]: [Ua],
    [gn]: [gn],
    [yo]: [yo],
    [sr]: [sr],
    [di]: [di],
    [al]: [al],
    [Ml]: [Ml],
    [Fs]: [Fs],
    [qo]: [qo],
    [za]: [za],
    [qr]: [qr],
    [In]: [In],
    [cr]: [cr],
    [ja]: [ja],
    [Kn]: [Kn],
    [Bi]: [Bi],
    [xs]: [xs],
    [Wo]: [Wo],
    [qa]: [qa],
    [Es]: [Es],
    [Ma]: [ur, Ma],
    [pr]: [pr],
    [Jn]: [kl, Jn],
    [Bn]: [Bn, An],
    [Or]: [Or],
    [Wr]: [Wr],
    [wr]: [fc, wr],
    [Fa]: [Fa],
    [ha]: [ha],
    [Vc]: [Vc],
    [zs]: [zs],
    [la]: [la],
    [yi]: [yi],
    [wi]: [wi],
    [zr]: [zr],
    [zc]: [ac, zc],
    [Ka]: [9, Ka],
    [ro]: [ro],
    [dl]: [dl],
    [Wi]: [Wi],
    [el]: [el],
    [$a]: [$a],
    [jo]: [Ta, jo],
    [so]: [so],
    [Kc]: [Kc],
    [Gi]: [Gi],
    [Tc]: [122, Tc],
    872: [872],
    [er]: [er],
    [ec]: [ec],
    [aa]: [aa],
    [hl]: [hl],
    [us]: [us],
    [tl]: [tl],
    [Ei]: [Ei],
    [To]: [To],
    [Os]: [Os],
    [Ss]: [Ss],
    [fo]: [fo],
    [ji]: [701, ji, Qc],
    [ps]: [ps],
    [Yc]: [Yc],
    [co]: [co],
    [yc]: [yc],
    [Yn]: [Yn],
    [mn]: [mn],
    [Is]: [Is],
    [On]: [On],
    [Zc]: [Zc],
    [es]: [es],
    [to]: [9, to],
    [Wl]: [Wl],
    [Qn]: [Qn],
    [xn]: [xn],
    [ll]: [ll],
    87: [87],
    [Ys]: [122, Ys],
    [ul]: [Sn, ul],
    84: [84],
    [gr]: [gr],
    [sl]: [Hs, sl],
    [Do]: [Do],
    [cs]: [cs],
    [Fi]: [Fi],
    [Lo]: [Lo],
    [Io]: [Io],
    [ga]: [ga],
    [ti]: [ti],
    [dn]: [dn],
    [fn]: [fn],
    [En]: [En],
    [xa]: [xa],
    [bs]: [bs],
    [Qc]: [701, ji, Qc],
    [Oi]: [Oi],
    [ca]: [Wa, dc, ca],
    [mi]: [mi],
    [Si]: [Si],
    [Qi]: [Qi],
    [rr]: [rr],
    [Mr]: [Mr],
    [Tn]: [Tn],
    [ba]: [ba],
    [Bo]: [Bo],
    [Ci]: [Ci],
    [Po]: [Po],
    [Ws]: [Ws],
    [Na]: [Na],
    [Kr]: [Kr],
    [lr]: [lr],
    [Un]: [Un],
    [Dc]: [Dc],
    [vi]: [vi],
    [fr]: [Gr, fr],
    [Pa]: [Pa],
    [Ti]: [Ti],
    [Fn]: [Fn],
    [Dl]: [Dl],
    [_a]: [_a],
    [Xi]: [Gr, Xi, br],
    [Cr]: [Cr],
    [fl]: [fl],
    [uc]: [uc],
    [Yi]: [Yi],
    [kr]: [kr],
    [lc]: [lc],
    [eo]: [eo],
    [Sr]: [Sr],
    [lo]: [Zn, Xc, lo],
    [An]: [Bn, An],
    [ts]: [ts],
    [rc]: [rc],
    [ai]: [ai],
    [Li]: [Li],
    [Vo]: [Vo],
    [Hi]: [Hi],
    [Xs]: [Xs],
    [No]: [No],
    [Wc]: [Wc],
    [bi]: [bi],
    [Ps]: [Ps],
    [Bs]: [Bs],
    [li]: [li],
    [da]: [da],
    [Ur]: [Ur],
    [ei]: [ei],
    [ql]: [ql],
    [Ar]: [ur, Ar, Vr],
    [Dr]: [Dr],
    [Hc]: [Hc],
    [Xo]: [Xo],
    [wn]: [wn],
    [br]: [Gr, Xi, br],
    [Js]: [Js],
    [Ll]: [Ll],
    [Ko]: [Ko],
    [ri]: [ri],
    [Oo]: [Oo],
    [tr]: [tr],
    784: [784],
    [Ai]: [Ai],
    [js]: [js],
    [ta]: [ta],
    [Ki]: [Ki],
    [pn]: [Il, pn],
    [Ga]: [Ga],
    [oa]: [oa],
    [mc]: [mc],
    [Mc]: [Mc],
    [$o]: [$o],
    [Hn]: [fc, Hn],
    [jc]: [ci, jc],
    [Ic]: [Ic],
    [Zr]: [Zr],
    [Ji]: [Ji],
    [Kl]: [Kl],
    [qn]: [qn],
    [Qo]: [Qo],
    [ki]: [ki],
    [hn]: [hn],
    [Lr]: [Lr],
    [ar]: [ar],
    [ss]: [ss],
    [Mi]: [Mi],
    [Pn]: [Pn],
    [un]: [un],
    [Vr]: [ur, Ar, Vr],
    [Uo]: [Uo],
    [So]: [ac, So],
    [nc]: [nc],
    [go]: [go],
    [yn]: [_i, yn],
    809: [809],
    [Zs]: [Zs],
    [ui]: [ui],
    [vn]: [vn],
    [Zo]: [Zo],
    [qc]: [qc],
    [Vs]: [Vs, Eo],
    [Oc]: [Gr, Oc],
    [rl]: [rl],
    [Eo]: [Vs, Eo],
    [no]: [no],
    [Ja]: [Ja],
    [ia]: [_i, ia],
    [oo]: [701, oo],
    [gi]: [gi],
  },
  Ph = [hr, nr, Al, il];
function Fh(e, t) {
  let n = e.filter((e) => Ph.findIndex((t) => t == e.nTagId) == -1),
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
      Nh[e] &&
        Nh[e].forEach((e) => {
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
function Ih() {
  return j.country_code.toLowerCase() === `cn`;
}
function Lh(e, t, n) {
  let { rgRankings: r, nTotalResultCount: i } = zh(e, t),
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
function Rh(e, t, n, r) {
  let { rgRankings: i, nTotalResultCount: a } = zh(e, t, n);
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
        let a = Bh(t, r, e.GetRawStats().playtime_stats.games[i]);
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
function zh(e, t, n) {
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
function Bh(e, t, n) {
  let r = n.stats.total_playtime_percentagex100,
    i = `${e}_playtime_percentagex100`,
    a = n.relative_game_stats[i] ?? 0;
  return Aa((a * r) / t, 0, 1e4);
}
function Vh(e, t) {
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
    case `demo`:
      n = (e) => !!e.demo;
      break;
    case `playtest`:
      n = (e) => !!e.playtest;
  }
  return e.playtime_stats.game_summary.filter(n);
}
function Hh(e, t) {
  if (t != `demo` && t != `playtest`) {
    let n = `${t === `overall` ? `total` : t}_sessions`,
      r = `${t === `overall` ? `total` : t}_playtime_percentagex100`;
    return {
      nTotalGames: Vh(e, t).length || 0,
      nTotalSessions: e.playtime_stats.total_stats[n] || 0,
      nTotalPercentage: e.playtime_stats.total_stats[r] || 0,
    };
  }
  {
    let n = Vh(e, t);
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
var Uh = `percentMonthOfOverall`,
  Wh = `percentOtherGamesRelativeMonth`;
function Gh(e, t, n, r) {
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
          (a[Uh] = l),
          (a[Wh] = l - u),
          (o[Wh] = 1e4 - d),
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
function Kh(e) {
  e.game_summary?.length &&
    O(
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
function qh(e) {
  return (
    O(
      typeof e.account_id == `number` &&
        typeof e.year == `number` &&
        typeof e.privacy_state == `number` &&
        e.playtime_stats,
      `YIR stats missing expected fields!`,
    ),
    e.playtime_stats && Kh(e.playtime_stats),
    e
  );
}
function Jh(e) {
  if (typeof e?.new_releases == `number`)
    return (
      O(
        typeof e.recent_releases == `number` &&
          typeof e.classic_releases == `number` &&
          typeof e.recent_cutoff_year == `number`,
        `YIR global playtime distribution missing expected fields!`,
      ),
      e
    );
}
function Yh(e) {
  if (typeof e?.games_played == `number`)
    return (
      O(
        typeof e.unlocked_achievements == `number` &&
          typeof e.longest_streak == `number`,
        `YIR previous year summary missing expected fields!`,
      ),
      e
    );
}
function Xh(e) {
  if (typeof e?.total_sets == `number`)
    return (
      O(
        typeof e.total_base_game_sets == `number` &&
          typeof e.total_dlc_sets == `number` &&
          typeof e.total_games == `number`,
        `YIR achievement sets missing expected fields!`,
      ),
      { ...e, games: e.games ?? [] }
    );
}
var Zh = class {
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
      return new Ii(this.m_steamid).GetAccountID();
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
      let a = qh(e);
      if (
        ((this.m_allStats = a),
        (this.m_steamid = Ii.InitFromAccountID(
          a.account_id,
          N.EUNIVERSE,
        ).ConvertTo64BitString()),
        (this.m_globalPercentiles = t ?? void 0),
        (this.m_globalGameplayDistribution = Jh(n)),
        (this.m_previousYearSummary = Yh(r)),
        (this.m_achievementSets = Xh(i)),
        this.m_achievementSets?.games.forEach((e) =>
          this.m_mapGameAchievementSets.set(e.appid, e),
        ),
        this.BHasPlaytimeData() &&
          a.playtime_stats.total_stats.total_sessions > 0)
      ) {
        (a.playtime_stats.game_summary.forEach((e) => {
          (O(
            !this.m_mapGameSummary.has(e.appid),
            `Found at least two record of appid ${e.appid} in stats.playtime_stats.game_summary`,
          ),
            this.m_mapGameSummary.set(e.appid, e));
        }),
          a.playtime_stats.games.forEach((e) => {
            (O(
              !this.m_mapGameStats.has(e.appid),
              `Found at least two record of appid ${e.appid} in stats.playtime_stats.games`,
            ),
              this.m_mapGameStats.set(e.appid, e));
          }));
        let { rgResults: e } = Lh(this, `overall`, 8),
          t = e.map((e) => e.appid);
        ((this.m_rgTopGameMonthsChartIdsAndRanks = t.map((e, t) => ({
          appid: e,
          rank: t,
        }))),
          (this.m_rgTopGamesShown = e.slice(0, 5)),
          (this.m_rgTopGameShownAppIDs = this.m_rgTopGamesShown.map(
            (e) => e.appid,
          )),
          (this.m_rgMonthChartData = Gh(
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
        this.m_rgAggregateTagData = Fh(e, 6);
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
        let a = (n - t) / Bc.PerYear,
          o = e.findIndex((e) => a < e);
        o >= 0
          ? (r[o] += i.total_playtime_percentagex100)
          : (r[r.length - 1] += i.total_playtime_percentagex100);
      }
      return r;
    }
  },
  Qh = `0px 0px 100% 0px`,
  $h = e(f(), 1);
function eg(e, t) {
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
function tg(e, t) {
  return [`YIR`, `Get`, e, t];
}
function ng(e, t, n, r = {}) {
  return {
    queryKey: tg(t, n),
    queryFn: async () => {
      let i = await Qm.GetUserYearInReview(e, {
        steamid: t,
        year: n,
        fetch_previous_year_summary: !0,
        access_source: r.eAccessSource,
        force_regenerate: r.bForceRegenerate,
      });
      return eg(i.GetEResult(), i.Body().toObject());
    },
    staleTime: 1 / 0,
  };
}
function rg(e, t) {
  return d(ng(Ln(), e, t));
}
function ig(e, t, n) {
  return {
    queryKey: [`YIR`, `achievementsets`, t, n],
    queryFn: async () => {
      let r = await Qm.GetUserYearAchievementSets(e, { steamid: t, year: n }),
        i = r.GetEResult();
      if (i == 1) return r.Body().toObject();
      if (i == 80 || i == 15) return null;
      throw Error(`GetUserYearAchievementSets failed: ${i}`);
    },
    staleTime: 1 / 0,
  };
}
function ag(e, t) {
  let { data: n, isLoading: r } = rg(e, t),
    {
      eResult: i,
      stats: a,
      percentiles: o,
      distribution: s,
      previous_year_summary: c,
    } = n ?? {},
    { data: l } = d({ ...ig(Ln(), e, t), enabled: i == 1 });
  return {
    userYearInReview: z.useMemo(() => {
      if (i == 1 && a) return new Zh(a, o, s, c, l);
    }, [i, a, o, s, c, l]),
    isLoading: r,
  };
}
function og(e, t) {
  return rg(e, t).data?.privacy_state;
}
function sg(e, t) {
  let n = Ln(),
    r = p();
  return c({
    mutationFn: async (r) => {
      let i = await Qm.SetUserSharingPermissions(n, {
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
        r.setQueryData(tg(e, t), (e) => e && { ...e, privacy_state: i });
    },
  });
}
function cg(e, t, n) {
  return {
    steamid: t,
    nYear: n,
    achievements: new $h.default((r) => dg(e, t, n, r), { cache: !1 }),
    screenshots: new $h.default((r) => _g(e, t, n, r), { cache: !1 }),
  };
}
var lg = z.createContext(void 0);
function ug() {
  let e = z.useContext(lg);
  return (O(e, `Cannot use YIR data loaders outside of Steam Replay page!`), e);
}
async function dg(e, t, n, r) {
  try {
    let i = await Qm.GetUserYearAchievements(e, {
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
function fg(e, t) {
  return {
    queryKey: [`YIR`, `achievements`, `apps`, e.steamid, e.nYear, t],
    queryFn: () => e.achievements.load(t),
    staleTime: 1 / 0,
  };
}
function pg(e) {
  let t = ug();
  l({ queries: e.GetTopGamesShownAppIDs().map((e) => fg(t, e)) });
}
function mg(e) {
  let { data: t } = d({ ...fg(ug(), e), enabled: !!e });
  return t;
}
function hg(e) {
  let { data: t } = nu(e);
  return z.useMemo(() => {
    let e = new Map();
    for (let n of t?.groups ?? [])
      for (let t of n.achievements) e.set(t.api_name.toLowerCase(), t);
    return e;
  }, [t]);
}
function gg(e) {
  let { data: t } = nu(e);
  return t?.groups.reduce((e, t) => e + t.achievements.length, 0) ?? 0;
}
async function _g(e, t, n, r) {
  let i = await Qm.GetUserYearScreenshots(e, {
    steamid: t,
    year: n,
    appids: [...r],
  });
  if (!i.BSuccess()) throw `Load Screenshots failed: ${i.GetErrorMessage()}`;
  let { apps: a = [] } = i.Body().toObject(),
    o = a.reduce((e, t) => ((e[t.appid] = t), e), {});
  return r.map((e) => o[e]?.screenshots);
}
function vg(e, t) {
  return {
    queryKey: [`YIR`, `Screenshots`, e.steamid, e.nYear, t],
    queryFn: async () => (await e.screenshots.load(t)) ?? null,
    staleTime: 1 / 0,
  };
}
function yg(e) {
  let { data: t } = d({ ...vg(ug(), e), enabled: !!e });
  return t ?? void 0;
}
function bg(e, t, n, r) {
  return {
    queryKey: [`YIR`, `Friends`, t, n, r],
    queryFn: async () => {
      let i = await Qm.GetFriendsSharedYearInReview(e, {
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
function xg(e, t) {
  return d(bg(Ln(), e, t, j.is_support));
}
function Sg(e, t) {
  return {
    queryKey: [`YIR`, `FamilyGroup`, t],
    queryFn: async () => {
      let n = await Jl.GetFamilyGroupForUser(e, {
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
function Cg(e) {
  return d(Sg(Ln(), e));
}
function wg(e, t, n, r) {
  return {
    queryKey: [`YIR`, `ShareImages`, t, n, r],
    queryFn: async () => {
      let i = await Qm.GetUserYearInReviewShareImage(e, {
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
function Tg(e, t, n) {
  return d(wg(Ln(), e, t, n));
}
var Eg = z.createContext(void 0);
function Dg() {
  let e = z.useContext(Eg);
  return (O(e, `Cannot use YIR page data outside of Steam Replay page!`), e);
}
function Og(e) {
  return e?.success === 1 || e?.success === 15;
}
function kg(e) {
  let t = e ? { appid: e } : void 0,
    { data: n, isLoading: r } = Ir(t),
    { data: i, isLoading: a } = ka(t);
  return {
    item: z.useMemo(
      () => (Og(n) ? { info: n, assets: i ?? null } : void 0),
      [n, i],
    ),
    bLoading: r || a,
  };
}
function Ag(e, t = !1) {
  return d({ ...jg(p(), Tl(), e, t), placeholderData: m });
}
function jg(e, t, n, r = !1) {
  return {
    queryKey: [`YIR`, `storeitems`, n, r],
    queryFn: async () => {
      let i = await Promise.all(
          n.map(async (n) => {
            let [i, a] = await Promise.allSettled([
              e.fetchQuery(Cn(t, { appid: n })),
              e.fetchQuery(xi(t, { appid: n })),
              r && e.fetchQuery(Tr(t, { appid: n })),
            ]);
            return i.status === `rejected` || !Og(i.value)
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
  C(() => import(`./chunk~e848daa62e.js`), [], import.meta.url)),
  (W.brazilian = () =>
    C(() => import(`./chunk~c38582be51.js`), [], import.meta.url)),
  (W.bulgarian = () =>
    C(() => import(`./chunk~ccfa18fa3d.js`), [], import.meta.url)),
  (W.czech = () =>
    C(() => import(`./chunk~1f89df6a13.js`), [], import.meta.url)),
  (W.danish = () =>
    C(() => import(`./chunk~fc2bbceb5d.js`), [], import.meta.url)),
  (W.dutch = () =>
    C(() => import(`./chunk~da5799f81f.js`), [], import.meta.url)),
  (W.english = () =>
    C(() => import(`./chunk~2516855c32.js`), [], import.meta.url)),
  (W.finnish = () =>
    C(() => import(`./chunk~d587003d0a.js`), [], import.meta.url)),
  (W.french = () =>
    C(() => import(`./chunk~ed4ff863ac.js`), [], import.meta.url)),
  (W.german = () =>
    C(() => import(`./chunk~81227c1f72.js`), [], import.meta.url)),
  (W.greek = () =>
    C(() => import(`./chunk~8e60606527.js`), [], import.meta.url)),
  (W.hungarian = () =>
    C(() => import(`./chunk~75ebecc6b1.js`), [], import.meta.url)),
  (W.indonesian = () =>
    C(() => import(`./chunk~0098d8b0af.js`), [], import.meta.url)),
  (W.italian = () =>
    C(() => import(`./chunk~957a796a0a.js`), [], import.meta.url)),
  (W.japanese = () =>
    C(() => import(`./chunk~7629d9c89e.js`), [], import.meta.url)),
  (W.koreana = () =>
    C(() => import(`./chunk~b6086b9c24.js`), [], import.meta.url)),
  (W.latam = () =>
    C(() => import(`./chunk~7e7a28ac3e.js`), [], import.meta.url)),
  (W.malay = () =>
    C(() => import(`./chunk~4ee96a1953.js`), [], import.meta.url)),
  (W.norwegian = () =>
    C(() => import(`./chunk~da887fc950.js`), [], import.meta.url)),
  (W.polish = () =>
    C(() => import(`./chunk~c56820d9a8.js`), [], import.meta.url)),
  (W.portuguese = () =>
    C(() => import(`./chunk~e06c119adf.js`), [], import.meta.url)),
  (W.romanian = () =>
    C(() => import(`./chunk~369394c631.js`), [], import.meta.url)),
  (W.russian = () =>
    C(() => import(`./chunk~d7addddcd5.js`), [], import.meta.url)),
  (W.sc_schinese = () =>
    C(() => import(`./chunk~c3ba49c415.js`), [], import.meta.url)),
  (W.schinese = () =>
    C(() => import(`./chunk~8b81f35864.js`), [], import.meta.url)),
  (W.spanish = () =>
    C(() => import(`./chunk~050cba1d23.js`), [], import.meta.url)),
  (W.swedish = () =>
    C(() => import(`./chunk~052acd148b.js`), [], import.meta.url)),
  (W.tchinese = () =>
    C(() => import(`./chunk~bb59787bf8.js`), [], import.meta.url)),
  (W.thai = () =>
    C(() => import(`./chunk~e8f199b312.js`), [], import.meta.url)),
  (W.turkish = () =>
    C(() => import(`./chunk~6cc30891b5.js`), [], import.meta.url)),
  (W.ukrainian = () =>
    C(() => import(`./chunk~75429e242c.js`), [], import.meta.url)),
  (W.vietnamese = () =>
    C(() => import(`./chunk~96e64272d7.js`), [], import.meta.url)));
async function Mg(e) {
  if (W[e]) return await W[e]();
}
var Ng = pa(Mg),
  G = {};
((G.arabic = () =>
  C(() => import(`./chunk~2a9ee28e4f.js`), [], import.meta.url)),
  (G.brazilian = () =>
    C(() => import(`./chunk~f8d7ac36da.js`), [], import.meta.url)),
  (G.bulgarian = () =>
    C(() => import(`./chunk~aaa9c40b3c.js`), [], import.meta.url)),
  (G.czech = () =>
    C(() => import(`./chunk~a1b78a4c90.js`), [], import.meta.url)),
  (G.danish = () =>
    C(() => import(`./chunk~a91207123e.js`), [], import.meta.url)),
  (G.dutch = () =>
    C(() => import(`./chunk~435b527bf1.js`), [], import.meta.url)),
  (G.english = () =>
    C(() => import(`./chunk~d172c03b1c.js`), [], import.meta.url)),
  (G.finnish = () =>
    C(() => import(`./chunk~bfb6237bed.js`), [], import.meta.url)),
  (G.french = () =>
    C(() => import(`./chunk~2c42f52255.js`), [], import.meta.url)),
  (G.german = () =>
    C(() => import(`./chunk~ad973f8cdb.js`), [], import.meta.url)),
  (G.greek = () =>
    C(() => import(`./chunk~8d234bc224.js`), [], import.meta.url)),
  (G.hungarian = () =>
    C(() => import(`./chunk~b331777e11.js`), [], import.meta.url)),
  (G.indonesian = () =>
    C(() => import(`./chunk~618ee32f14.js`), [], import.meta.url)),
  (G.italian = () =>
    C(() => import(`./chunk~f1ffa65450.js`), [], import.meta.url)),
  (G.japanese = () =>
    C(() => import(`./chunk~76a55c4c25.js`), [], import.meta.url)),
  (G.koreana = () =>
    C(() => import(`./chunk~cdde58a513.js`), [], import.meta.url)),
  (G.latam = () =>
    C(() => import(`./chunk~8b4e3972ff.js`), [], import.meta.url)),
  (G.malay = () =>
    C(() => import(`./chunk~2595da3066.js`), [], import.meta.url)),
  (G.norwegian = () =>
    C(() => import(`./chunk~5afd320c84.js`), [], import.meta.url)),
  (G.polish = () =>
    C(() => import(`./chunk~9282844403.js`), [], import.meta.url)),
  (G.portuguese = () =>
    C(() => import(`./chunk~c163bd573d.js`), [], import.meta.url)),
  (G.romanian = () =>
    C(() => import(`./chunk~09a2963a34.js`), [], import.meta.url)),
  (G.russian = () =>
    C(() => import(`./chunk~e3d6765cd6.js`), [], import.meta.url)),
  (G.sc_schinese = () =>
    C(() => import(`./chunk~a0a45dd693.js`), [], import.meta.url)),
  (G.schinese = () =>
    C(() => import(`./chunk~3893a6c80f.js`), [], import.meta.url)),
  (G.spanish = () =>
    C(() => import(`./chunk~685c663764.js`), [], import.meta.url)),
  (G.swedish = () =>
    C(() => import(`./chunk~1ba18ad10d.js`), [], import.meta.url)),
  (G.tchinese = () =>
    C(() => import(`./chunk~6765789f0d.js`), [], import.meta.url)),
  (G.thai = () =>
    C(() => import(`./chunk~0ebe7e9b63.js`), [], import.meta.url)),
  (G.turkish = () =>
    C(() => import(`./chunk~3b6d72df14.js`), [], import.meta.url)),
  (G.ukrainian = () =>
    C(() => import(`./chunk~0c6c7fcccd.js`), [], import.meta.url)),
  (G.vietnamese = () =>
    C(() => import(`./chunk~c45856eefb.js`), [], import.meta.url)));
async function Pg(e) {
  if (G[e]) return await G[e]();
}
var Fg = pa(Pg),
  K = {};
((K.arabic = () =>
  C(() => import(`./chunk~2fe7aa2317.js`), [], import.meta.url)),
  (K.brazilian = () =>
    C(() => import(`./chunk~5e4fd7dc0f.js`), [], import.meta.url)),
  (K.bulgarian = () =>
    C(() => import(`./chunk~88092a0904.js`), [], import.meta.url)),
  (K.czech = () =>
    C(() => import(`./chunk~1b633fa830.js`), [], import.meta.url)),
  (K.danish = () =>
    C(() => import(`./chunk~5ef149ef0c.js`), [], import.meta.url)),
  (K.dutch = () =>
    C(() => import(`./chunk~6e9c13f2b2.js`), [], import.meta.url)),
  (K.english = () =>
    C(() => import(`./chunk~ab24f40556.js`), [], import.meta.url)),
  (K.finnish = () =>
    C(() => import(`./chunk~6152752886.js`), [], import.meta.url)),
  (K.french = () =>
    C(() => import(`./chunk~6b67b676cb.js`), [], import.meta.url)),
  (K.german = () =>
    C(() => import(`./chunk~fbf253d943.js`), [], import.meta.url)),
  (K.greek = () =>
    C(() => import(`./chunk~3428bc53a5.js`), [], import.meta.url)),
  (K.hungarian = () =>
    C(() => import(`./chunk~3cfb626910.js`), [], import.meta.url)),
  (K.indonesian = () =>
    C(() => import(`./chunk~f2ddcf973a.js`), [], import.meta.url)),
  (K.italian = () =>
    C(() => import(`./chunk~7bf1420f7c.js`), [], import.meta.url)),
  (K.japanese = () =>
    C(() => import(`./chunk~83852f9c50.js`), [], import.meta.url)),
  (K.koreana = () =>
    C(() => import(`./chunk~f6b67c2a99.js`), [], import.meta.url)),
  (K.latam = () =>
    C(() => import(`./chunk~0e50e7bbbb.js`), [], import.meta.url)),
  (K.malay = () =>
    C(() => import(`./chunk~c4ff866828.js`), [], import.meta.url)),
  (K.norwegian = () =>
    C(() => import(`./chunk~8b1d1eb8bd.js`), [], import.meta.url)),
  (K.polish = () =>
    C(() => import(`./chunk~62e22aebed.js`), [], import.meta.url)),
  (K.portuguese = () =>
    C(() => import(`./chunk~5bd109855c.js`), [], import.meta.url)),
  (K.romanian = () =>
    C(() => import(`./chunk~25da5b8e6d.js`), [], import.meta.url)),
  (K.russian = () =>
    C(() => import(`./chunk~0d8846738b.js`), [], import.meta.url)),
  (K.sc_schinese = () =>
    C(() => import(`./chunk~c68b2602f6.js`), [], import.meta.url)),
  (K.schinese = () =>
    C(() => import(`./chunk~724571da0c.js`), [], import.meta.url)),
  (K.spanish = () =>
    C(() => import(`./chunk~293f64f382.js`), [], import.meta.url)),
  (K.swedish = () =>
    C(() => import(`./chunk~19cb7f6cba.js`), [], import.meta.url)),
  (K.tchinese = () =>
    C(() => import(`./chunk~42b1a18a7a.js`), [], import.meta.url)),
  (K.thai = () =>
    C(() => import(`./chunk~75c28cc2a3.js`), [], import.meta.url)),
  (K.turkish = () =>
    C(() => import(`./chunk~d8552b3afe.js`), [], import.meta.url)),
  (K.ukrainian = () =>
    C(() => import(`./chunk~e6018f1bdb.js`), [], import.meta.url)),
  (K.vietnamese = () =>
    C(() => import(`./chunk~5e649757bf.js`), [], import.meta.url)));
async function Ig(e) {
  if (K[e]) return await K[e]();
}
var Lg = pa(Ig),
  q = {};
((q.arabic = () =>
  C(() => import(`./chunk~2ccce839d9.js`), [], import.meta.url)),
  (q.brazilian = () =>
    C(() => import(`./chunk~a4b02e3aec.js`), [], import.meta.url)),
  (q.bulgarian = () =>
    C(() => import(`./chunk~323e3dd751.js`), [], import.meta.url)),
  (q.czech = () =>
    C(() => import(`./chunk~ab1c53a7a8.js`), [], import.meta.url)),
  (q.danish = () =>
    C(() => import(`./chunk~d7df11c444.js`), [], import.meta.url)),
  (q.dutch = () =>
    C(() => import(`./chunk~499b67db82.js`), [], import.meta.url)),
  (q.english = () =>
    C(() => import(`./chunk~f9dcc7ae33.js`), [], import.meta.url)),
  (q.finnish = () =>
    C(() => import(`./chunk~8e3265a9b2.js`), [], import.meta.url)),
  (q.french = () =>
    C(() => import(`./chunk~65bde88826.js`), [], import.meta.url)),
  (q.german = () =>
    C(() => import(`./chunk~7558ac0638.js`), [], import.meta.url)),
  (q.greek = () =>
    C(() => import(`./chunk~80d5e98417.js`), [], import.meta.url)),
  (q.hungarian = () =>
    C(() => import(`./chunk~7cfa6da95d.js`), [], import.meta.url)),
  (q.indonesian = () =>
    C(() => import(`./chunk~f523ee529d.js`), [], import.meta.url)),
  (q.italian = () =>
    C(() => import(`./chunk~a9dcad5016.js`), [], import.meta.url)),
  (q.japanese = () =>
    C(() => import(`./chunk~8f28cd54ad.js`), [], import.meta.url)),
  (q.koreana = () =>
    C(() => import(`./chunk~4db0d8d0b7.js`), [], import.meta.url)),
  (q.latam = () =>
    C(() => import(`./chunk~ba0a093efb.js`), [], import.meta.url)),
  (q.malay = () =>
    C(() => import(`./chunk~8ee08d7313.js`), [], import.meta.url)),
  (q.norwegian = () =>
    C(() => import(`./chunk~ed2c9b4b07.js`), [], import.meta.url)),
  (q.polish = () =>
    C(() => import(`./chunk~be96f85c04.js`), [], import.meta.url)),
  (q.portuguese = () =>
    C(() => import(`./chunk~9623731241.js`), [], import.meta.url)),
  (q.romanian = () =>
    C(() => import(`./chunk~aea2485f2f.js`), [], import.meta.url)),
  (q.russian = () =>
    C(() => import(`./chunk~229cf520cb.js`), [], import.meta.url)),
  (q.sc_schinese = () =>
    C(() => import(`./chunk~f3360eb1b0.js`), [], import.meta.url)),
  (q.schinese = () =>
    C(() => import(`./chunk~95fc239b12.js`), [], import.meta.url)),
  (q.spanish = () =>
    C(() => import(`./chunk~33841c653b.js`), [], import.meta.url)),
  (q.swedish = () =>
    C(() => import(`./chunk~89ccff5b84.js`), [], import.meta.url)),
  (q.tchinese = () =>
    C(() => import(`./chunk~6ff3439c0c.js`), [], import.meta.url)),
  (q.thai = () =>
    C(() => import(`./chunk~116fb5962a.js`), [], import.meta.url)),
  (q.turkish = () =>
    C(() => import(`./chunk~30207c52bc.js`), [], import.meta.url)),
  (q.ukrainian = () =>
    C(() => import(`./chunk~7ab9abd8ae.js`), [], import.meta.url)),
  (q.vietnamese = () =>
    C(() => import(`./chunk~58fcf52d61.js`), [], import.meta.url)));
async function Rg(e) {
  if (q[e]) return await q[e]();
}
var zg = pa(Rg),
  Bg = new Map([
    [2022, Ng],
    [2023, Fg],
    [2024, Lg],
    [2025, zg],
  ]);
function Vg(e) {
  return Bg.get(e);
}
function Hg() {
  let e = wl(R),
    t = wl(Ng),
    n = wl(Fg),
    r = wl(Lg),
    i = wl(zg);
  return e && t && n && r && i;
}
var Ug = new URL(
    `../../../images/applications/store/defaultappimage.png?v=valveisgoodatcaching`,
    import.meta.url,
  ).href,
  Wg = t({
    AddToWishlist: () => g_,
    AnimateCap: () => G_,
    Appear: () => j_,
    BackgroundImage: () => d_,
    BackgroundImageFull: () => l_,
    BadgeBarFiller: () => sv,
    BadgeBoxIntro: () => ov,
    BigNum: () => y_,
    ButtonCtn: () => $_,
    ButtonIcon: () => ev,
    CapRow: () => U_,
    CapsuleCtn: () => A_,
    ChartStuff: () => b_,
    ChartWidthHelper: () => w_,
    ContentWrapper: () => Q_,
    DemoPlayDetails: () => P_,
    Disabled: () => tv,
    ElementFadeIn: () => u_,
    EvenGradient: () => s_,
    FirstPlayCtn: () => M_,
    FullWidth: () => Yg,
    GameChart: () => S_,
    GameChartCtn: () => x_,
    GameChartFirstPlayed: () => C_,
    GameContentCtn: () => T_,
    GameCtn: () => E_,
    GameDetailsPopup: () => X_,
    GameItemDetails: () => D_,
    GameLink: () => h_,
    GameLinks: () => m_,
    GamePlayDetails: () => O_,
    GameTitle: () => Y_,
    GameWrapper: () => nv,
    GamepadUI: () => rv,
    GraphTitle: () => B_,
    HoursPlayed: () => qg,
    InfoContainer: () => p_,
    InfoContentSpacing: () => f_,
    IntroLine: () => i_,
    LoadingCtn: () => e_,
    LongestStreak: () => W_,
    LongestStreakGamesWrapper: () => H_,
    MoreButtonContainer: () => iv,
    NumSubtitle: () => r_,
    OddGradient: () => t_,
    PieCtn: () => z_,
    PlatformChartsCtn: () => I_,
    PlatformChartsRow: () => R_,
    PlatformDetailsSetup: () => V_,
    PlatformSpacing: () => L_,
    PlaytestPlayDetails: () => F_,
    SelectedInfoCtn: () => c_,
    ShowMoreBtn: () => av,
    SpecialFlags: () => N_,
    StandardInfoCtn: () => n_,
    StatContainer: () => v_,
    StatsGroup: () => o_,
    SteamDeckGameCapRow: () => k_,
    StreakCtn: () => K_,
    TimePlayed: () => q_,
    Title: () => a_,
    TitleLongName: () => __,
    TopGameBlockContainer: () => $g,
    TopGameTitle: () => Qg,
    TopGameTitleCtn: () => Zg,
    TopGamesContainer: () => Xg,
    TotalHoursContainer: () => Kg,
    TotalHoursSubtitle: () => Jg,
    UnavailableGame: () => J_,
    Visible: () => Z_,
    default: () => cv,
    strGameDetailsTransitionTimeMS: () => Gg,
  }),
  Gg = `300ms`,
  Kg = `wIYiBzezGYc-`,
  qg = `VnoH-uQh03Y-`,
  Jg = `-NNdNMK5dTk-`,
  Yg = `nFWRruBwpxI-`,
  Xg = `JM6qKRW4grY-`,
  Zg = `_4RT2F1qWDf0-`,
  Qg = `mNRC0alPlMM-`,
  $g = `ZUs2MlmX1nw-`,
  e_ = `xsI-Ph4IYTU-`,
  t_ = `EunXAzl3zkY-`,
  n_ = `orlaFahxAKc-`,
  r_ = `ao7jCFf5gSI-`,
  i_ = `GfwKvHYeK18-`,
  a_ = `Y3O3VXtp-D8-`,
  o_ = `XGhwjejL9wI-`,
  s_ = `_9nzY-F9xpiE-`,
  c_ = `_3-uTrEiiMzE-`,
  l_ = `Qh0Qui4WgT0-`,
  u_ = `itZDEq-F1CU-`,
  d_ = `QSp4obZnVo0-`,
  f_ = `_3o5wxwNyWus-`,
  p_ = `idhrMs53sfk-`,
  m_ = `ulgSRWu9qlw-`,
  h_ = `_3zY6l-RwMbM-`,
  g_ = `mlF-EqS-dRc-`,
  __ = `FKqdvD3uF8E-`,
  v_ = `XEHQVJnV1Do-`,
  y_ = `Jsbe84OZILs-`,
  b_ = `QJCEe-O2tKI-`,
  x_ = `v6AigbmQ0CY-`,
  S_ = `xPrgBVyuYEE-`,
  C_ = `_1X4tYa2ADHY-`,
  w_ = `AJaOL928lBE-`,
  T_ = `YDlYx-AV0BQ-`,
  E_ = `WWkwetmW1kk-`,
  D_ = `w-Y5hex-hO4-`,
  O_ = `v6qwr186rUA-`,
  k_ = `AdwjekHqa-w-`,
  A_ = `I9igJfhUSos-`,
  j_ = `_4mSZbBPxm6s-`,
  M_ = `SjRQa1Q12OA-`,
  N_ = `onO-DMSltE0-`,
  P_ = `qEnvz1uXbQU-`,
  F_ = `pvLpzVIEyJQ-`,
  I_ = `FrX7CkXY94E-`,
  L_ = `MAfKrCX7pZU-`,
  R_ = `_8yz-q4EfKbc-`,
  z_ = `finR-g0jShM-`,
  B_ = `zt5AycfIbtY-`,
  V_ = `_2fuIOljIHpg-`,
  H_ = `hvOxlXCSt2s-`,
  U_ = `X6gvHabLLJk-`,
  W_ = `mcYlyLIeBhs-`,
  G_ = `c42w8bI3Dx0-`,
  K_ = `yVvCXO9ZLwg-`,
  q_ = `x6rpHBjxzTg-`,
  J_ = `_--0ITpMloRU-`,
  Y_ = `h9g2oo0APag-`,
  X_ = `_9tm73MPUptI-`,
  Z_ = `eAjysxH-TgY-`,
  Q_ = `eFHWwCj3bVQ-`,
  $_ = `p6eqlCr2YT0-`,
  ev = `mzZt1E4LKBc-`,
  tv = `sNJz4ri3Yvk-`,
  nv = `_2y76lTJ5USE-`,
  rv = `maE92CVTDsk-`,
  iv = `z4JPVbkRELk-`,
  av = `dUBouRPf5BM-`,
  ov = `i798-6QCweY-`,
  sv = `_6FvqHneqGds-`,
  cv = {
    strGameDetailsTransitionTimeMS: Gg,
    TotalHoursContainer: Kg,
    HoursPlayed: qg,
    TotalHoursSubtitle: Jg,
    FullWidth: Yg,
    TopGamesContainer: Xg,
    TopGameTitleCtn: Zg,
    TopGameTitle: Qg,
    TopGameBlockContainer: $g,
    LoadingCtn: e_,
    OddGradient: t_,
    StandardInfoCtn: n_,
    NumSubtitle: r_,
    IntroLine: i_,
    Title: a_,
    StatsGroup: o_,
    EvenGradient: s_,
    SelectedInfoCtn: c_,
    BackgroundImageFull: l_,
    ElementFadeIn: u_,
    BackgroundImage: d_,
    InfoContentSpacing: f_,
    InfoContainer: p_,
    GameLinks: m_,
    GameLink: h_,
    AddToWishlist: g_,
    TitleLongName: __,
    StatContainer: v_,
    BigNum: y_,
    ChartStuff: b_,
    GameChartCtn: x_,
    GameChart: S_,
    GameChartFirstPlayed: C_,
    ChartWidthHelper: w_,
    GameContentCtn: T_,
    GameCtn: E_,
    GameItemDetails: D_,
    GamePlayDetails: O_,
    SteamDeckGameCapRow: k_,
    CapsuleCtn: A_,
    Appear: j_,
    FirstPlayCtn: M_,
    SpecialFlags: N_,
    DemoPlayDetails: P_,
    PlaytestPlayDetails: F_,
    PlatformChartsCtn: I_,
    PlatformSpacing: L_,
    PlatformChartsRow: R_,
    PieCtn: z_,
    GraphTitle: B_,
    PlatformDetailsSetup: V_,
    LongestStreakGamesWrapper: H_,
    CapRow: U_,
    LongestStreak: W_,
    AnimateCap: G_,
    StreakCtn: K_,
    TimePlayed: q_,
    UnavailableGame: J_,
    GameTitle: Y_,
    GameDetailsPopup: X_,
    Visible: Z_,
    ContentWrapper: Q_,
    ButtonCtn: $_,
    ButtonIcon: ev,
    Disabled: tv,
    GameWrapper: nv,
    GamepadUI: rv,
    MoreButtonContainer: iv,
    ShowMoreBtn: av,
    BadgeBoxIntro: ov,
    BadgeBarFiller: sv,
  },
  lv = z.createContext({
    bIsUser: !1,
    persona_name: ``,
    avatar_url: ``,
    themeStyle: {},
  });
function uv() {
  return (0, z.useContext)(lv).bIsUser;
}
function J() {
  return (0, z.useContext)(lv).themeStyle;
}
function dv(e) {
  let t = j.logged_in,
    n = e?.content_descriptorids ?? [],
    r = uv(),
    i = p(),
    { data: a } = pc(),
    o = a ?? Go(i),
    s =
      !!e &&
      (n.some((e) => o.setExcludedContentDescriptors.has(e)) ||
        (!!e.appid && o.mapIgnoredApps.has(e.appid)));
  return t ? !r && s : n.length > 0;
}
function fv() {
  return (0, z.useContext)(lv).persona_name;
}
function Y() {
  let { persona_name: e, bIsUser: t } = (0, z.useContext)(lv);
  return z.useCallback((n, ...r) => mu(R, n, t, e, ...r) ?? n, [t, e]);
}
function pv() {
  let { persona_name: e, bIsUser: t } = (0, z.useContext)(lv);
  return z.useCallback(
    (n, r, ...i) => {
      let a = Vg(n);
      return a && mu(a, r, t, e, ...i);
    },
    [t, e],
  );
}
function mv(e) {
  return e < 100
    ? R.Localize(`#YIR_Percent_Low`, `1`)
    : R.Localize(`#YIR_Percent`, Math.round(e / 100).toFixed(0));
}
function hv() {
  return !0;
}
function gv() {
  let e = hv(),
    t = nl();
  return z.useCallback(
    (n) =>
      Ni(n, { weekday: `short`, year: e ? void 0 : `numeric`, timeZone: t }),
    [e, t],
  );
}
var _v = { index: void 0, appids: [] },
  vv = z.createContext(_v),
  yv = z.createContext(() => {});
function bv(e) {
  let [t, n] = z.useState(_v);
  return (0, U.jsx)(yv.Provider, {
    value: n,
    children: (0, U.jsx)(vv.Provider, { value: t, children: e.children }),
  });
}
function xv(e) {
  return typeof e.index == `number` && e.appids.length > e.index
    ? e.appids[e.index]
    : null;
}
function Sv() {
  let e = z.useContext(vv);
  return { unAppID: xv(e), length: e.appids.length, index: e.index };
}
function Cv() {
  let e = z.useContext(yv);
  return z.useCallback((t, n) => e({ index: t, appids: n }), [e]);
}
function wv(e, t) {
  let n = Cv();
  return z.useCallback(() => n(e, t), [n, e, t]);
}
function Tv(e) {
  let t = z.useContext(yv);
  return z.useCallback(() => {
    t((t) => (e >= 0 && e < t.appids.length ? { ...t, index: e } : t));
  }, [t, e]);
}
function Ev() {
  let e = z.useContext(yv);
  return z.useCallback(
    (t) => {
      e((e) => (xv(e) == t ? _v : e));
    },
    [e],
  );
}
var Dv = t({
    AchievementSetsCtn: () => Ry,
    Achievements: () => vy,
    AllFirstPlayedCtn: () => Hy,
    AllPlayedContentCtn: () => Vy,
    AllPlayedCtn: () => By,
    Answer: () => tb,
    Appear: () => Vv,
    ArrowDownCtn: () => Ny,
    ArrowUpCtn: () => My,
    AvatarName: () => Iv,
    BackgroundImage: () => $v,
    BackgroundImageCover: () => _y,
    BadgeBarFiller: () => ab,
    BadgeBoxIntro: () => ib,
    Big: () => xy,
    BigNum: () => ny,
    BottomCtn: () => nb,
    CompareArrow: () => Ay,
    CompareCtn: () => ky,
    CompareText: () => jy,
    ConclusionCtn: () => Xy,
    ContentCtn: () => cy,
    ControllerPortion: () => dy,
    DevToggle: () => Uy,
    DeviceBlock: () => iy,
    DeviceSummary: () => Py,
    ElementFadeIn: () => rb,
    ErrorMsg: () => Jy,
    FAQSection: () => Qy,
    Game0: () => Yv,
    Game1: () => Xv,
    Game2: () => Zv,
    GenericBackground: () => Ky,
    GraphRelatedCtn: () => Iy,
    GridItem: () => Jv,
    HardwareBlock: () => ry,
    HardwareStats: () => Fy,
    HardwareSummary: () => sy,
    HeaderCtn: () => Pv,
    HeaderShareCtn: () => Yy,
    InlineUserName: () => zv,
    KeyboardPortion: () => ly,
    Large: () => py,
    LogInCtn: () => Gy,
    LoginButtonCtn: () => qy,
    LongestStreakStat: () => wy,
    MissingUserCtn: () => Wy,
    OverviewBlock: () => Qv,
    Question: () => eb,
    QuestionCtn: () => $y,
    Questions: () => Zy,
    RewindHeader: () => Fv,
    SectionSubTitle: () => Hv,
    SectionTitle: () => Bv,
    SixNumbers: () => Dy,
    Small: () => fy,
    SmallLightText: () => Oy,
    SmallText: () => Ty,
    Stat: () => uy,
    StatBox: () => Sy,
    StreakBlock: () => ey,
    SubSummaryCtn: () => Cy,
    Subtitle: () => my,
    SubtleBorder: () => oy,
    SummaryArea: () => Uv,
    SummaryBlockExtrasCtn: () => gy,
    SummaryBlockGameName: () => hy,
    SummaryBlockHugeNumCtn: () => ty,
    SummaryBlockTitle: () => yy,
    SummaryCtn: () => ay,
    SummaryCtnShadow: () => Gv,
    SummaryGridCtn: () => Wv,
    SummaryGridSparse: () => qv,
    SummaryGridStandard: () => Kv,
    Tab: () => Nv,
    TabBar: () => Mv,
    TabCtn: () => jv,
    ThreeNumbers: () => Ey,
    TimeRelatedCtn: () => Ly,
    TopAreaSizer: () => kv,
    TopHonorsContent: () => Av,
    TopHonorsSection: () => zy,
    UserAvatar: () => Lv,
    UserName: () => Rv,
    YearInReviewContainer: () => Ov,
    YearInReviewContent: () => X,
    YearSubtitle: () => by,
    default: () => ob,
  }),
  Ov = `KoPRGmgJJqo-`,
  X = `hJYEynQkmdU-`,
  kv = `wbSwZ4ddIBM-`,
  Av = `_06vjX6-LZ3o-`,
  jv = `rb53CfOiFDE-`,
  Mv = `vK7--H0SAkw-`,
  Nv = `gMb-gEMJz-o-`,
  Pv = `ubb8Zl0avoo-`,
  Fv = `f5HUQVPUdec-`,
  Iv = `skidEiMf2PY-`,
  Lv = `_6BJlyLcB6b0-`,
  Rv = `EzNrIbLqFyI-`,
  zv = `D317B3qRUg4-`,
  Bv = `jKX9urC1MxY-`,
  Vv = `_4nPP92NisYg-`,
  Hv = `bXtzee8AefM-`,
  Uv = `zn9KZEp--BA-`,
  Wv = `xJQGByL-21g-`,
  Gv = `Ir5Sa8Wyk54-`,
  Kv = `Du1AFzeoCqQ-`,
  qv = `DtJ29CA3-5w-`,
  Jv = `gIuYhaWQ4fc-`,
  Yv = `fKe87BWrvfQ-`,
  Xv = `_-5OsCs7YPk8-`,
  Zv = `Zg95Ba7p3Qw-`,
  Qv = `_8Y3H4R2pQus-`,
  $v = `GAtCzNnRjO8-`,
  ey = `dEuc93cpmYk-`,
  ty = `nZ9-nfKNk0k-`,
  ny = `ERwgqbs67Y0-`,
  ry = `e6T89MsSCU4-`,
  iy = `PSZWXs0q2BA-`,
  ay = `ojW6P77M2CU-`,
  oy = `gq51gWeAGwg-`,
  sy = `y29Eo6crp1Y-`,
  cy = `lVezcGtu14c-`,
  ly = `XrqoWcWOWto-`,
  uy = `nuUlfFr-4go-`,
  dy = `BJLPLEcobNA-`,
  fy = `pM0nmAh-JmE-`,
  py = `czEXrqIBjoY-`,
  my = `V22nqpPVUDE-`,
  hy = `r7SaWklbiLk-`,
  gy = `WQbJEJwrh6A-`,
  _y = `yhKq8JqyhHU-`,
  vy = `NFRRVbS6gNQ-`,
  yy = `quOp3zDhs0Q-`,
  by = `WtmqBEWwXUU-`,
  xy = `OiCGsb3ZVjo-`,
  Sy = `-DExq33nuLc-`,
  Cy = `iO7bySBmLDQ-`,
  wy = `rakWUwgngNs-`,
  Ty = `Ro3m9drEqnI-`,
  Ey = `L57SkFUBplo-`,
  Dy = `YLnkFjFOQOs-`,
  Oy = `_0XQzOjcNRaw-`,
  ky = `kCKbop9CpRg-`,
  Ay = `_9tAN2yCIirs-`,
  jy = `kK5H6hWa6D4-`,
  My = `BEY87Y5nD4o-`,
  Ny = `HaiVKIU8Khw-`,
  Py = `qg0kxFOh1tk-`,
  Fy = `qK-bv0Ju3ZE-`,
  Iy = `Tyh9FPCHRrc-`,
  Ly = `xan-F7AKHTg-`,
  Ry = `EsP2uoTBMDw-`,
  zy = `msW7t3zPawc-`,
  By = `zWuJ9eO1deE-`,
  Vy = `HguwBviDKIo-`,
  Hy = `_2m4YMjqffsc-`,
  Uy = `GDQOIFoBCP4-`,
  Wy = `GM1A55ZEulI-`,
  Gy = `jvwbuCbEfxI-`,
  Ky = `tGzVeFXNEfc-`,
  qy = `CTJEahoyd2c-`,
  Jy = `gHS2We-nxiI-`,
  Yy = `-vTPvlHUL7g-`,
  Xy = `ofmH8EfaBy4-`,
  Zy = `fGLzTigSNnY-`,
  Qy = `_6ALXCVcszOs-`,
  $y = `X-87SlZ9MKU-`,
  eb = `_38wDSMap-gY-`,
  tb = `bXJ94GBFl3U-`,
  nb = `DALsnbbp3sE-`,
  rb = `VgC9GOlWj28-`,
  ib = `XJWfnQSYNt8-`,
  ab = `FlPXt8CIBlI-`,
  ob = {
    YearInReviewContainer: Ov,
    YearInReviewContent: X,
    TopAreaSizer: kv,
    TopHonorsContent: Av,
    TabCtn: jv,
    TabBar: Mv,
    Tab: Nv,
    HeaderCtn: Pv,
    RewindHeader: Fv,
    AvatarName: Iv,
    UserAvatar: Lv,
    UserName: Rv,
    InlineUserName: zv,
    SectionTitle: Bv,
    Appear: Vv,
    SectionSubTitle: Hv,
    SummaryArea: Uv,
    SummaryGridCtn: Wv,
    SummaryCtnShadow: Gv,
    SummaryGridStandard: Kv,
    SummaryGridSparse: qv,
    GridItem: Jv,
    Game0: Yv,
    Game1: Xv,
    Game2: Zv,
    OverviewBlock: Qv,
    BackgroundImage: $v,
    StreakBlock: ey,
    SummaryBlockHugeNumCtn: ty,
    BigNum: ny,
    HardwareBlock: ry,
    DeviceBlock: iy,
    SummaryCtn: ay,
    SubtleBorder: oy,
    HardwareSummary: sy,
    ContentCtn: cy,
    KeyboardPortion: ly,
    Stat: uy,
    ControllerPortion: dy,
    Small: fy,
    Large: py,
    Subtitle: my,
    SummaryBlockGameName: hy,
    SummaryBlockExtrasCtn: gy,
    BackgroundImageCover: _y,
    Achievements: vy,
    SummaryBlockTitle: yy,
    YearSubtitle: by,
    Big: xy,
    StatBox: Sy,
    SubSummaryCtn: Cy,
    LongestStreakStat: wy,
    SmallText: Ty,
    ThreeNumbers: Ey,
    SixNumbers: Dy,
    SmallLightText: Oy,
    CompareCtn: ky,
    CompareArrow: Ay,
    CompareText: jy,
    ArrowUpCtn: My,
    ArrowDownCtn: Ny,
    DeviceSummary: Py,
    HardwareStats: Fy,
    GraphRelatedCtn: Iy,
    TimeRelatedCtn: Ly,
    AchievementSetsCtn: Ry,
    TopHonorsSection: zy,
    AllPlayedCtn: By,
    AllPlayedContentCtn: Vy,
    AllFirstPlayedCtn: Hy,
    DevToggle: Uy,
    MissingUserCtn: Wy,
    LogInCtn: Gy,
    GenericBackground: Ky,
    LoginButtonCtn: qy,
    ErrorMsg: Jy,
    HeaderShareCtn: Yy,
    ConclusionCtn: Xy,
    Questions: Zy,
    FAQSection: Qy,
    QuestionCtn: $y,
    Question: eb,
    Answer: tb,
    BottomCtn: nb,
    ElementFadeIn: rb,
    BadgeBoxIntro: ib,
    BadgeBarFiller: ab,
  },
  sb = `C5cdndOEHt4-`,
  cb = `-q0-kXkWN9U-`,
  lb = `TB8Ftf6yNUE-`,
  ub = `EOEvelxRXZw-`,
  db = `vCsbBq7knm8-`,
  fb = `_4hgWT24Sdeo-`,
  pb = `_7yIZmyI8qQk-`,
  mb = `omJUDnVgRY4-`,
  hb = `wqTsvDkdQRg-`,
  gb = `HJLVd81kwnI-`,
  _b = `TwAc8u5RE4g-`,
  vb = `_2dQ-fNFsnAo-`,
  yb = `nDPpMWikWgc-`,
  bb = `_6qFV0psARg8-`,
  xb = `Di5p4F2SHus-`,
  Sb = `p34Ga9p9kxA-`,
  Cb = `_6dXzDQP9ksI-`,
  wb = `_8-zKy--vwkI-`,
  Tb = `iKMpkIE2CyM-`,
  Eb = `S9H5nON1Nw0-`,
  Db = `-c1ti2-skhU-`,
  Ob = `uvBrTjofppg-`,
  Z = {
    Section: sb,
    Windows: cb,
    Linux: lb,
    Controller: ub,
    Mac: db,
    Deck: fb,
    CapRow: pb,
    PlatformContentsCtn: mb,
    VR: hb,
    SectionTitle: gb,
    BackgroundImage: _b,
    Playtest: vb,
    BG_Playtest: yb,
    Demo: bb,
    BG_Demo: xb,
    GameImage: Sb,
    SectionSubTitle: Cb,
    ElementFadeIn: wb,
    StatsRow: Tb,
    StatBlock: Eb,
    BigNum: Db,
    StatDescription: Ob,
    DemoSash: `WwCfmup4R-o-`,
    BadgeBoxIntro: `XGtVJBBHDi4-`,
    BadgeBarFiller: `_-0RNm-50A-I-`,
    Appear: `_52VPPk07IBk-`,
  },
  Q = e(a(), 1);
function $(e) {
  let { className: t, children: n, strClassOnFirstVisible: r } = e,
    [i, a] = (0, z.useState)(!1);
  return (0, U.jsx)(zl, {
    trigger: `once`,
    onVisibilityChange: a,
    className: (0, Q.default)(t, i ? r || `NowVisible` : void 0),
    children: n,
  });
}
function kb(e) {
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
    } = (0, z.useMemo)(() => Hh(l, t), [l, t]),
    { rgResults: p, nTotalResultCount: m } = (0, z.useMemo)(
      () => Rh(n, t, 5, f),
      [n, t, f, 5],
    ),
    h = (0, z.useMemo)(() => p.map((e) => e.parent_appid || e.appid), [p]),
    [g, _] = (0, z.useState)(
      p.length > 0 ? p[0].parent_appid || p[0].appid : 0,
    ),
    { isLoading: v, data: y } = Ag(h, t == `vr`),
    ee = Ab(p, t, v, y),
    te =
      t === `overall` || t === `controller` || t == `demo` || t == `playtest`;
  return (0, U.jsxs)(`div`, {
    className: (0, Q.default)(r, t, mb),
    children: [
      (0, U.jsx)(`div`, { className: gb, children: a }),
      !!i && (0, U.jsx)(`img`, { alt: ``, src: i, className: `TwAc8u5RE4g-` }),
      t === `vr` && g > 0 && (0, U.jsx)(jb, { appid: g }),
      (0, U.jsxs)(`div`, {
        className: (0, Q.default)(X, Tb),
        children: [
          (0, U.jsxs)(`div`, {
            className: Eb,
            children: [
              (0, U.jsx)(`div`, { className: Db, children: D(u) }),
              (0, U.jsx)(`div`, {
                className: Ob,
                children: R.LocalizePlural(`#YIR_NewLine_Games`, u),
              }),
            ],
          }),
          (0, U.jsxs)(`div`, {
            className: Eb,
            children: [
              (0, U.jsx)(`div`, { className: Db, children: D(d) }),
              (0, U.jsx)(`div`, {
                className: Ob,
                children: R.LocalizePlural(`#YIR_NewLine_Session`, d),
              }),
            ],
          }),
          !te && (0, U.jsx)(Fb, { percentVal: f, subToken: `#YIR_NewLine` }),
        ],
      }),
      !!o && (0, U.jsx)(`div`, { className: `_6dXzDQP9ksI-`, children: o }),
      !o &&
        !!c &&
        m > 5 &&
        ee > 0 &&
        (0, U.jsx)(`div`, {
          className: `_6dXzDQP9ksI-`,
          children: R.Localize(c, ee),
        }),
      !!s && (0, U.jsx)(`div`, { className: void 0, children: s }),
      (0, U.jsx)($, {
        className: k_,
        children: (0, U.jsx)(Mb, {
          rgGamePercentages: p,
          category: t,
          fnOnHoverApp: _,
        }),
      }),
    ],
  });
}
function Ab(e, t, n, r) {
  return (0, z.useMemo)(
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
function jb(e) {
  let { appid: t } = e,
    { data: n } = Rc({ appid: t }),
    r = $r();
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
  return (0, U.jsx)(`img`, {
    alt: ``,
    src: ma(a),
    className: (0, Q.default)({ [Sb]: !0, [void 0]: o }),
  });
}
function Mb(e) {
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
  return (0, U.jsx)(w, {
    "flow-children": `grid`,
    className: (0, Q.default)(X, pb, U_),
    children: t.map((e, t) =>
      (0, U.jsx)(
        Nb,
        {
          appid: e.appid,
          strInfo:
            e.nPercentagex100 === void 0 ? void 0 : mv(e.nPercentagex100),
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
function Nb(e) {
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
    { item: l, bLoading: u } = kg(c == null ? t : s),
    d = wv(i, r);
  if (u) return null;
  if (!l || !l.info.visible)
    return s && (c == 1 || c == 12)
      ? (0, U.jsx)(Nb, { ...e, nParentAppID: s, eChildType: 0 })
      : null;
  let f = Hl(l.assets, `library_capsule`);
  return (0, U.jsxs)(`a`, {
    className: A_,
    onClick: d,
    onMouseEnter: o,
    children: [
      f
        ? (0, U.jsxs)(U.Fragment, {
            children: [
              (0, U.jsxs)(`div`, {
                className: N_,
                children: [
                  s &&
                    c == 1 &&
                    (0, U.jsx)(`div`, {
                      className: `qEnvz1uXbQU-`,
                      children: R.Localize(`#YIR_Played_Demo`),
                    }),
                  s &&
                    c == 12 &&
                    (0, U.jsx)(`div`, {
                      className: `pvLpzVIEyJQ-`,
                      children: R.Localize(`#YIR_Played_PlayTest`),
                    }),
                ],
              }),
              (0, U.jsx)(`img`, { loading: a, src: f, alt: l.info.name }),
            ],
          })
        : (0, U.jsx)(Pb, { item: l.info }),
      !!n && (0, U.jsx)(`div`, { className: `x6rpHBjxzTg-`, children: n }),
    ],
  });
}
function Pb(e) {
  let { item: t } = e;
  return (0, U.jsxs)(`div`, {
    className: J_,
    children: [
      (0, U.jsx)(`img`, { src: Ug, alt: t.name || `` + t.appid }),
      (0, U.jsx)(`div`, { className: Y_, children: t.name }),
    ],
  });
}
function Fb(e) {
  let { percentVal: t, subToken: n } = e,
    r = mv(t),
    i = `${n}_Percent`;
  return (0, U.jsxs)(`div`, {
    className: Eb,
    children: [
      (0, U.jsx)(`div`, { className: Db, children: r }),
      (0, U.jsx)(`div`, { className: Ob, children: R.Localize(i) }),
    ],
  });
}
var Ib = `_1zHgawHGZQ8-`,
  Lb = `maZLLs320ng-`,
  Rb = `FBNO-i1eCDU-`,
  zb = `lvInkGaT6tc-`,
  Bb = `CdHUHmprZLc-`,
  Vb = `_0Di7EGWRhhg-`,
  Hb = `xhff4YTQuUs-`,
  Ub = `KxbX2VmSNpY-`;
function Wb(e) {
  let { userYearInReview: t, nYear: n } = e,
    r = J(),
    i = (0, z.useMemo)(() => {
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
    { isLoading: a } = Ag(i),
    o = Y(),
    s = [
      {
        name: R.Localize(`#YIR_FirstTime_Tab_MonthlyGrid`),
        key: `firsttimebymonth`,
        contents: (0, U.jsx)(P, {
          children: (0, U.jsx)(`div`, {
            className: Ib,
            children: (0, U.jsx)(Jb, { userYearInReview: t, nYear: n }),
          }),
        }),
      },
      {
        name: R.Localize(`#YIR_FirstTime_Tab_Grid`),
        key: `firsttimegrid`,
        contents: (0, U.jsx)(P, {
          children: (0, U.jsx)(qb, { userYearInReview: t, nYear: n }),
        }),
      },
    ];
  return i.length == 0
    ? null
    : (0, U.jsxs)($, {
        className: Hy,
        children: [
          (0, U.jsx)(`div`, {
            className: (0, Q.default)(Vb, r.AllGamesBGImage),
          }),
          (0, U.jsxs)(`div`, {
            className: X,
            children: [
              (0, U.jsx)(`div`, {
                className: Bv,
                children: o(`#YIR_FirstTime_Title`, i.length),
              }),
              a
                ? (0, U.jsx)(rn, {
                    size: `medium`,
                    position: `center`,
                    string: Vl.Localize(`#Loading`),
                  })
                : (0, U.jsx)(`div`, {
                    className: jv,
                    children: (0, U.jsx)(Gb, {
                      className: Mv,
                      classNameTab: (0, Q.default)(Nv, r.Tab),
                      tabs: s,
                    }),
                  }),
            ],
          }),
        ],
      });
}
function Gb(e) {
  let { className: t, classNameTab: n, tabs: r } = e,
    [i, a] = (0, z.useState)(r[0]?.key);
  if (!r.length) return null;
  let o = r.find(({ key: e }) => e === i) ?? r[0];
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(w, {
        className: (0, Q.default)(Hb, t),
        navEntryPreferPosition: Ds.FIRST,
        children: r.map((e) =>
          (0, U.jsx)(
            Kb,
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
      (0, U.jsx)(w, { children: o.contents }),
    ],
  });
}
function Kb(e) {
  let { className: t, active: n, onActivate: r, children: i } = e;
  return (0, U.jsx)(w, {
    className: (0, Q.default)(Ub, n && `_2Nz6-T0g-zc-`, n && `ActiveTab`, t),
    onActivate: r,
    children: i,
  });
}
function qb(e) {
  let { nYear: t, userYearInReview: n } = e,
    r = n.GetPlayTimeStats().game_summary,
    i = Y(),
    [a, o] = z.useState(!1),
    { bShouldShowMore: s, rgGamesInOrderOfPlaytime: c } = (0, z.useMemo)(() => {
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
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(Xb, {
        nYear: t,
        rgGamesInOrderOfPlaytime: c,
        strTooltip: i(`#YIR_FirstTime_Percentages`),
      }),
      s &&
        (0, U.jsx)(`div`, {
          className: `z4JPVbkRELk-`,
          children: (0, U.jsx)(`button`, {
            type: `button`,
            className: `dUBouRPf5BM-`,
            onClick: () => o(!0),
            children: R.Localize(`#YIR_ShowMore`),
          }),
        }),
    ],
  });
}
function Jb(e) {
  let { nYear: t, userYearInReview: n } = e,
    r = n.GetRawStats().playtime_stats.months;
  return (0, U.jsx)(U.Fragment, {
    children: r
      .filter((e) => e.stats.total_sessions > 0)
      .map((e) =>
        (0, U.jsx)(
          Yb,
          { month: e, userYearInReview: n, nYear: t },
          `outermonth` + e.rtime_month,
        ),
      ),
  });
}
function Yb(e) {
  let { nYear: t, userYearInReview: n, month: r } = e,
    i = hv(),
    a = Y(),
    [o, s] = z.useState(!1),
    { bShouldShowMore: c, rgGameStats: l } = (0, z.useMemo)(() => {
      let e = r.game_summary
          .filter((e) => {
            let t = n.GetGameSummaryForApp(e.appid);
            return (
              O(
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
  return (0, U.jsxs)(
    `div`,
    {
      className: Lb,
      children: [
        (0, U.jsx)(`div`, {
          className: zb,
          children: i
            ? R.Localize(
                `#YIR_MonthlyGrid_MonthSingular_${u.getUTCMonth() + 1}`,
              )
            : jr(u),
        }),
        (0, U.jsx)(Xb, {
          rgGamesInOrderOfPlaytime: l,
          nYear: t,
          strTooltip: a(`#YIR_FirstTime_MonthlyPercentages`),
        }),
        c &&
          (0, U.jsx)(`div`, {
            className: `z4JPVbkRELk-`,
            children: (0, U.jsx)(`button`, {
              type: `button`,
              className: `dUBouRPf5BM-`,
              onClick: () => s(!0),
              children: R.Localize(`#YIR_ShowMore`),
            }),
          }),
      ],
    },
    `monthgroup_` + r.rtime_month,
  );
}
function Xb(e) {
  let { nYear: t, rgGamesInOrderOfPlaytime: n, strTooltip: r } = e,
    i = Cv(),
    { data: a } = Ag(
      (0, z.useMemo)(() => n.map((e) => e.nParentAppID || e.appid), [n]),
    ),
    o = n.filter((e) => a?.has(e.nParentAppID || e.appid)),
    s = o.map((e) => e.appid),
    c = o.map((e, n) =>
      (0, U.jsx)(
        Zb,
        {
          appid: e.nParentAppID || e.appid,
          bNewThisYear: e.bNewThisYear,
          fnOnClick: () => i(n, s),
          nYear: t,
          strPercentage:
            e.nPercentagex100 === void 0 ? void 0 : mv(e.nPercentagex100),
          strTooltip: r,
          bIsDemo: e.bIsDemo,
          bIsPlayTest: e.bIsPlaytest,
        },
        e.appid,
      ),
    );
  return (0, U.jsx)(w, {
    "flow-children": `grid`,
    className: (0, Q.default)(M_, Rb),
    children: c,
  });
}
function Zb(e) {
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
    { item: l } = kg(n),
    u = Co(l && Qt(l.info)) || ``,
    d = J();
  if (!l || !l.info.visible) return null;
  let f = Hl(l.assets, `library_capsule`);
  return (0, U.jsx)(`div`, {
    className: (0, Q.default)({ [E_]: !0, [Bb]: !0, [void 0]: r }),
    onClick: (e) => {
      i && (e.preventDefault(), i());
    },
    children: (0, U.jsx)(Zt, {
      appid: n,
      children: (0, U.jsxs)(`a`, {
        href: i ? void 0 : u,
        className: A_,
        children: [
          (!!r || !!s || !!c) &&
            (0, U.jsxs)(`div`, {
              className: `onO-DMSltE0-`,
              children: [
                !!r &&
                  (0, U.jsx)(`div`, {
                    className: (0, Q.default)(
                      `v6qwr186rUA-`,
                      d.GamePlayDetails,
                    ),
                    children: R.Localize(`#YIR_FirstTime_Played`, t),
                  }),
                !!s &&
                  (0, U.jsx)(`div`, {
                    className: (0, Q.default)(
                      `qEnvz1uXbQU-`,
                      d.DemoPlayDetails,
                    ),
                    children: R.Localize(`#YIR_Played_Demo`),
                  }),
                !!c &&
                  (0, U.jsx)(`div`, {
                    className: (0, Q.default)(
                      `pvLpzVIEyJQ-`,
                      d.PlaytestPlayDetails,
                    ),
                    children: R.Localize(`#YIR_Played_PlayTest`),
                  }),
              ],
            }),
          f
            ? (0, U.jsx)(`img`, { alt: ``, loading: `lazy`, src: f })
            : (0, U.jsx)(Pb, { item: l.info }),
          !!a &&
            (0, U.jsx)(Qa, {
              toolTipContent: o,
              className: `x6rpHBjxzTg-`,
              children: a,
            }),
        ],
      }),
    }),
  });
}
var Qb = `-mIgF6AA5LY-`,
  $b = `_6-qe6OwxbGw-`,
  ex = `Vi83-LkMtoI-`,
  tx = `YXohyZxdvfQ-`,
  nx = `-XC-c1uz0Ko-`,
  rx = `zZFozEpTZI0-`,
  ix = `xUqkAY4Oj3o-`,
  ax = `rwGMj4tdqJs-`,
  ox = `j0W76427BJs-`,
  sx = `-F6YVRDK5LU-`,
  cx = `Y--QEtA1ZRM-`,
  lx = `vhVXp-NJd5Y-`,
  ux = `yqFgGpjFdcE-`,
  dx = `-ZlfMJZNVtw-`,
  fx = `F6KTgf9lssw-`,
  px = 9e3,
  mx = 1,
  hx = 50;
function gx(e) {
  let t = e
    .GetPlayTimeStats()
    .games.map((t) => e.GetGameSummaryForApp(t.appid))
    .filter((e) => e && (e.parent_appid || (!e.demo && !e.playtest)));
  if (t.length == 0) return { eType: `basic` };
  let n = t[0].total_playtime_percentagex100 ?? 0;
  return e.GetPlayTimeStats().game_summary.length < mx || n >= px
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
              .slice(0, hx)
              .map((e) => e.parent_appid || e.appid),
          ),
        ),
      };
}
var _x = `ugL-G4FTy2w-`,
  vx = `c8-WfKGtCq8-`,
  yx = `OsIwsZtSRZQ-`,
  bx = `_1RZIc4-Ydv8-`,
  xx = `_4Q73gvvwSoU-`,
  Sx = `_6LO5BaihEDc-`,
  Cx = `bV66XEiP5a8-`;
function wx(e) {
  let {
    children: t,
    className: n,
    squareClassName: r,
    gridClassName: i,
    bEvenTiles: a,
    bFadeInTiles: o,
    bDrift: s,
  } = e;
  return (0, U.jsx)(`div`, {
    className: Ri(_x, n),
    children: (0, U.jsx)(`div`, {
      className: Ri(vx, !o && `dXaS0YLAPWg-`),
      children: (0, U.jsx)(`div`, {
        className: Ri(yx, s && `dKtBrMD331I-`, r),
        children: (0, U.jsx)(`div`, {
          className: Ri({ [bx]: !0, [Sx]: !a, [Cx]: o }, i),
          children: t,
        }),
      }),
    }),
  });
}
function Tx(e) {
  return (0, U.jsx)(`img`, {
    className: Ri(xx, e.className),
    src: e.strImageURL,
    alt: ``,
  });
}
function Ex(e) {
  let { userYearInReview: t, children: n } = e,
    r = (0, z.useMemo)(() => gx(t), [t]);
  return r.eType == `basic`
    ? (0, U.jsx)(Ax, { children: n })
    : r.eType == `single`
      ? (0, U.jsx)(kx, { appid: r.appid, children: n })
      : (0, U.jsx)(Dx, { rgAppIDs: r.rgAppIDs, children: n });
}
function Dx(e) {
  let { rgAppIDs: t, children: n } = e,
    r = J(),
    { data: i } = Ag(t),
    { rgStoreItems: a, rgImageURLs: o } = (0, z.useMemo)(() => {
      if (!i) return { rgStoreItems: null, rgImageURLs: null };
      let e = t.map((e) => i.get(e)).filter((e) => !!e && !!e.assets);
      return { rgStoreItems: e, rgImageURLs: Ox(e) };
    }, [t, i]);
  return a
    ? (0, U.jsxs)(U.Fragment, {
        children: [
          (0, U.jsx)(`div`, { className: (0, Q.default)(Qb, r.ImagesCtn) }),
          (0, U.jsx)(wx, {
            className: $b,
            squareClassName: ex,
            gridClassName: (0, Q.default)({
              [tx]: !0,
              [ix]: a.length <= 10,
              [rx]: a.length <= 20,
              [nx]: a.length <= 40,
            }),
            bFadeInTiles: !0,
            bDrift: !0,
            children: o.map((e, t) =>
              (0, U.jsx)(Tx, { strImageURL: e, className: ax }, t),
            ),
          }),
          (0, U.jsxs)(`div`, {
            className: ox,
            children: [
              (0, U.jsx)(`div`, {
                className: (0, Q.default)(sx, cx, r.ImagesCtn),
              }),
              (0, U.jsx)(`div`, {
                className: (0, Q.default)(sx, lx, r.ImagesCtn),
              }),
              (0, U.jsx)(`div`, {
                className: (0, Q.default)(sx, ux, r.ImagesCtn),
              }),
            ],
          }),
          n,
        ],
      })
    : (0, U.jsx)(Ax, { children: n });
}
function Ox(e) {
  let t = (e) => (
      O(e.assets, `Cannot get image without assets`),
      Hl(e.assets, `library_hero`, `main_capsule`)
    ),
    n = (e) => (
      O(e.assets, `Cannot get image without assets`),
      Hl(e.assets, `raw_page_background`, `main_capsule`)
    ),
    r = e.map(t);
  return (
    e.length <= 50 && r.push(...e.map(n)),
    e.length <= 20 && r.push(...e.map(t)),
    r
  );
}
function kx(e) {
  let { appid: t, children: n } = e,
    { item: r } = kg(t),
    i = J();
  return r
    ? (0, U.jsxs)(U.Fragment, {
        children: [
          (0, U.jsx)(`div`, {
            className: (0, Q.default)(Qb, i.ImagesCtn),
            children: (0, U.jsx)(`div`, {
              className: (0, Q.default)(dx, i.SingleGame),
              children: (0, U.jsx)(`div`, {
                className: (0, Q.default)(fx, i.ImageTint),
                children: (0, U.jsx)(`img`, {
                  alt: ``,
                  src: Hl(r.assets, `library_hero`),
                }),
              }),
            }),
          }),
          n,
        ],
      })
    : (0, U.jsx)(Ax, { children: n });
}
function Ax(e) {
  return (0, U.jsx)(`div`, { className: void 0, children: e.children });
}
var jx = `uCIgYz-9ebQ-`,
  Mx = `Eyayn3r-nME-`,
  Nx = `_9NwW08WwHSA-`,
  Px = `did7czdIs5M-`,
  Fx = `IHBF00PNkmE-`,
  Ix = `_9bDNT-blDuQ-`,
  Lx = `NvE8Opox2MU-`,
  Rx = `TbskqAESNmw-`,
  zx = `SbJpOKZlAoU-`,
  Bx = `HEvG9-oZXSE-`,
  Vx = `r0zjhcG6tMs-`,
  Hx = `F4mAC98Q-xc-`,
  Ux = 7,
  Wx = 10,
  Gx = 128,
  Kx = 40;
function qx(e) {
  let { userYearInReview: t, icons: n, children: r } = e,
    i = t.GetAchievementSets(),
    a = i?.total_sets ? i.total_dlc_sets / i.total_sets : 0;
  return (0, U.jsxs)(`div`, {
    className: (0, Q.default)(zx, Eh),
    children: [
      (0, U.jsx)(`div`, {
        className: Bx,
        children: (0, U.jsx)(Oh, {
          className: Vx,
          icons: n,
          dlcRatio: a,
          rows: Ux,
          columns: Wx,
          iconSize: Gx,
          starCount: Kx,
        }),
      }),
      (0, U.jsx)(`div`, { className: Hx, children: r }),
    ],
  });
}
var Jx = 10;
function Yx(e) {
  let { userYearInReview: t } = e,
    n = t.GetAchievementSets(),
    r = n?.total_sets ?? 0,
    [i, a] = z.useState(!1),
    o = Y(),
    s = z.useMemo(
      () =>
        (n?.games ?? [])
          .flatMap((e) =>
            (e.completed_sets ?? []).map((t) => ({ appid: e.appid, ...t })),
          )
          .sort((e, t) => t.rtime_completed - e.rtime_completed),
      [n],
    ),
    c = z.useMemo(() => (i ? s : s.slice(0, Jx)), [s, i]),
    l = z.useMemo(() => Array.from(new Set(c.map((e) => e.appid))), [c]),
    u = Zl(l),
    d = z.useMemo(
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
    f = z.useMemo(() => d.slice(0, Jx), [d]),
    p = z.useMemo(
      () =>
        Zx(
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
    : (0, U.jsx)(qx, {
        userYearInReview: t,
        icons: p,
        children: (0, U.jsxs)(`div`, {
          className: (0, Q.default)(X, jx),
          children: [
            (0, U.jsx)(`div`, {
              className: Bv,
              children: o(
                r > 1
                  ? `#YIR_CompletedSets_Title`
                  : `#YIR_CompletedSets_Title_Singular`,
                D(r),
              ),
            }),
            (0, U.jsx)(w, {
              "flow-children": `grid`,
              className: Mx,
              children: d.map((e) =>
                (0, U.jsx)(
                  Xx,
                  { set: e, drawerAppIDs: l },
                  `${e.appid}_${e.groupid}`,
                ),
              ),
            }),
            !i &&
              s.length > Jx &&
              (0, U.jsx)(`div`, {
                className: `z4JPVbkRELk-`,
                children: (0, U.jsx)(`button`, {
                  type: `button`,
                  className: `dUBouRPf5BM-`,
                  onClick: () => a(!0),
                  children: R.Localize(`#YIR_ShowMore`),
                }),
              }),
          ],
        }),
      });
}
function Xx(e) {
  let { set: t, drawerAppIDs: n } = e,
    r = gv(),
    i = wv(n.indexOf(t.appid), n),
    { item: a, bLoading: o } = kg(t.appid),
    { item: s, bLoading: c } = kg(t.group?.dlcappid || void 0),
    l = o || c,
    u = Hl(s?.assets, `header`, `small_capsule`),
    d = Hl(a?.assets, `header`, `small_capsule`),
    [f, p] = z.useState(),
    m = [u, d].find((e) => e && e !== f),
    h = (m && m === d ? void 0 : s?.info.name) ?? a?.info.name,
    g = t.groupid === 0 && (o || a?.info.name) ? a?.info.name : t.group?.name;
  return (0, U.jsxs)(w, {
    className: Nx,
    onActivate: i,
    children: [
      (0, U.jsxs)(`div`, {
        className: Px,
        children: [
          m &&
            (0, U.jsx)(`img`, {
              loading: `lazy`,
              src: m,
              alt: h ?? ``,
              onError: () => p(m),
            }),
          !m &&
            h &&
            (0, U.jsx)(`div`, { className: `Ing2FUTokDQ-`, children: h }),
          !m && !h && !l && (0, U.jsx)(`img`, { src: nn, alt: `` }),
        ],
      }),
      (0, U.jsx)(hh, {
        containerClassName: Fx,
        complete: 1,
        isDlc: !!t.group?.dlcappid,
        showCount: !1,
        size: `var(--award-height)`,
        shine: !0,
        sparkles: !0,
      }),
      (0, U.jsxs)(`div`, {
        className: Ix,
        children: [
          (0, U.jsx)(`div`, { className: Lx, children: g }),
          (0, U.jsx)(`div`, {
            className: Rx,
            children: R.Localize(
              `#YIR_CompletedSets_CompletedOn`,
              r(t.rtime_completed),
            ),
          }),
        ],
      }),
    ],
  });
}
function Zx(e) {
  let t = [],
    n = Math.max(0, ...e.map((e) => e.length));
  for (let r = 0; r < n; r++) for (let n of e) r < n.length && t.push(n[r]);
  return t;
}
var Qx = t({
    Active: () => sC,
    Appear: () => XS,
    BadgeBarFiller: () => hS,
    BadgeBox: () => eS,
    BadgeBoxIntro: () => tS,
    BadgeContents: () => nS,
    BadgeDesc: () => yS,
    BadgeGetBtn: () => bS,
    BadgeImgCtn: () => vS,
    BadgeName: () => _S,
    BadgeRarity_common: () => rS,
    BadgeRarity_epic: () => sS,
    BadgeRarity_legendary: () => cS,
    BadgeRarity_rare: () => oS,
    BadgeRarity_uncommon: () => aS,
    DataBox: () => dC,
    DataBoxArrow: () => mC,
    DataBoxesContainer: () => lC,
    Disabled: () => PS,
    ElementFadeIn: () => gC,
    FillerBar: () => pS,
    FillerDots: () => NS,
    FlavorLabel: () => uC,
    GameNewnessComparisonContainer: () => rC,
    GameNewnessDataCnt: () => iC,
    GameNewnessTitle: () => hC,
    Glitter: () => VS,
    GlitterBox: () => zS,
    GlitterSecond: () => BS,
    GraphBox: () => wS,
    HalfwidthColumn: () => SS,
    NumbersLabel: () => jS,
    NumbersRow: () => AS,
    NumbersRowsCnt: () => kS,
    NumbersValue: () => MS,
    PercentageDescriptionLabel: () => pC,
    PercentageLabel: () => fC,
    PlayBehaviorContainer: () => LS,
    PlayBehaviorSectionSubTitle: () => WS,
    PlayNewnessContainer: () => nC,
    PlayerBehaviorProgressCnt: () => GS,
    ProgressBar: () => eC,
    ProgressBarFilled: () => RS,
    ProgressBarWrapper: () => KS,
    ProgressIcon: () => ZS,
    ProgressIconSVG: () => QS,
    ProgressLabel: () => tC,
    ProgressLabelsCnt: () => qS,
    ProgressRightSide: () => $S,
    ProgressSteamAvgLabel: () => JS,
    RadarChartLegend: () => OS,
    RadarText: () => TS,
    RadarTextContainer: () => ES,
    RarityBar: () => dS,
    RarityBarSegment: () => fS,
    RarityDesc: () => gS,
    RarityInfoCtn: () => uS,
    RarityText: () => iS,
    RightCol: () => lS,
    RightSideContainer: () => cC,
    SectionDesc: () => IS,
    SectionLabel: () => FS,
    SegmentCap: () => mS,
    SpiderAndNumbersCnt: () => xS,
    SpiderResponsiveContainer: () => DS,
    SpidergraphContainer: () => CS,
    TopHonorsCtn: () => $x,
    WheelArc: () => oC,
    WheelChart: () => aC,
    default: () => _C,
    glitterMove: () => HS,
    glitterMove2: () => US,
    progressBar: () => YS,
  }),
  $x = `_8MMZZOMlBHA-`,
  eS = `kjlSrD84bUs-`,
  tS = `CnBmGiFtNT0-`,
  nS = `_2H6regBFr4A-`,
  rS = `xMSIrz8QNm4-`,
  iS = `IveJy5QZXYo-`,
  aS = `_571YhehUkx4-`,
  oS = `-nnBxrwGwuc-`,
  sS = `J6oM-PiOKAA-`,
  cS = `KSTPULVW5bQ-`,
  lS = `gUjbsGPoR4E-`,
  uS = `x3GiOuwvZgI-`,
  dS = `_2z5eG5DUYNA-`,
  fS = `OcZxMthyO1Q-`,
  pS = `dogr49iCxO0-`,
  mS = `xIw4nr0zmDU-`,
  hS = `hrrpNs-t5os-`,
  gS = `d2u0-poYQ6Q-`,
  _S = `RP9sAnKzwq4-`,
  vS = `YCkJBRdHX74-`,
  yS = `wsZ4D5OBXxA-`,
  bS = `VbvjmHdYZUs-`,
  xS = `PMUu6aR8bT0-`,
  SS = `NTDxIz9hpZQ-`,
  CS = `-LL-rRwXHvQ-`,
  wS = `udPMl22PhSc-`,
  TS = `URBSKU-uKts-`,
  ES = `p7VrPSl4acM-`,
  DS = `xPpu-EhMrzM-`,
  OS = `e5EFq580oLg-`,
  kS = `lkrsOd-pN7M-`,
  AS = `gdGCZIz-fdM-`,
  jS = `_2AcQ3eLZpqQ-`,
  MS = `aBL1S716KHI-`,
  NS = `_9kf74DPWJHs-`,
  PS = `MvmFmRp0gao-`,
  FS = `qFjJzWZ5t6U-`,
  IS = `lBH0gHt22Fc-`,
  LS = `EcABZ-m3zvk-`,
  RS = `ntvLkao7PkE-`,
  zS = `NJBuZKTDzAE-`,
  BS = `n62MYB6VP4U-`,
  VS = `FVHCXXtwkMc-`,
  HS = `FZJGl5gD9TA-`,
  US = `_9WKfAIJ7GYg-`,
  WS = `_0jnwL-HxS8o-`,
  GS = `r-PiY57GlY8-`,
  KS = `E8dRIfC8z8U-`,
  qS = `qffLKsSHu0M-`,
  JS = `aKnZAgIhrq0-`,
  YS = `MAhYpOkM9Zs-`,
  XS = `_4xkdBuilUW8-`,
  ZS = `_1paAUH9-U80-`,
  QS = `QwRTqCa5RJI-`,
  $S = `_54a2wTltSQo-`,
  eC = `ACraqmlP6JQ-`,
  tC = `Em-W-2-scx4-`,
  nC = `_93HCZZaF-GQ-`,
  rC = `Lj6zc-CzUcI-`,
  iC = `PPF1V2vagl4-`,
  aC = `Os1d9o6QJ48-`,
  oC = `ncAmk-wH-LE-`,
  sC = `DXcvT92GGo8-`,
  cC = `AaHMu4lT7dk-`,
  lC = `xBfnjHBm-1E-`,
  uC = `mJeXM2yr-2Q-`,
  dC = `RRGyT0y5ixE-`,
  fC = `GKnUCAKm6-M-`,
  pC = `_3mHbUC3OZ1w-`,
  mC = `eeacvOJIz2s-`,
  hC = `TUUDCjzjuow-`,
  gC = `f5WBpNOlO1E-`,
  _C = {
    TopHonorsCtn: $x,
    BadgeBox: eS,
    BadgeBoxIntro: tS,
    BadgeContents: nS,
    BadgeRarity_common: rS,
    RarityText: iS,
    BadgeRarity_uncommon: aS,
    BadgeRarity_rare: oS,
    BadgeRarity_epic: sS,
    BadgeRarity_legendary: cS,
    RightCol: lS,
    RarityInfoCtn: uS,
    RarityBar: dS,
    RarityBarSegment: fS,
    FillerBar: pS,
    SegmentCap: mS,
    BadgeBarFiller: hS,
    RarityDesc: gS,
    BadgeName: _S,
    BadgeImgCtn: vS,
    BadgeDesc: yS,
    BadgeGetBtn: bS,
    SpiderAndNumbersCnt: xS,
    HalfwidthColumn: SS,
    SpidergraphContainer: CS,
    GraphBox: wS,
    RadarText: TS,
    RadarTextContainer: ES,
    SpiderResponsiveContainer: DS,
    RadarChartLegend: OS,
    NumbersRowsCnt: kS,
    NumbersRow: AS,
    NumbersLabel: jS,
    NumbersValue: MS,
    FillerDots: NS,
    Disabled: PS,
    SectionLabel: FS,
    SectionDesc: IS,
    PlayBehaviorContainer: LS,
    ProgressBarFilled: RS,
    GlitterBox: zS,
    GlitterSecond: BS,
    Glitter: VS,
    glitterMove: HS,
    glitterMove2: US,
    PlayBehaviorSectionSubTitle: WS,
    PlayerBehaviorProgressCnt: GS,
    ProgressBarWrapper: KS,
    ProgressLabelsCnt: qS,
    ProgressSteamAvgLabel: JS,
    progressBar: YS,
    Appear: XS,
    ProgressIcon: ZS,
    ProgressIconSVG: QS,
    ProgressRightSide: $S,
    ProgressBar: eC,
    ProgressLabel: tC,
    PlayNewnessContainer: nC,
    GameNewnessComparisonContainer: rC,
    GameNewnessDataCnt: iC,
    WheelChart: aC,
    WheelArc: oC,
    Active: sC,
    RightSideContainer: cC,
    DataBoxesContainer: lC,
    FlavorLabel: uC,
    DataBox: dC,
    PercentageLabel: fC,
    PercentageDescriptionLabel: pC,
    DataBoxArrow: mC,
    GameNewnessTitle: hC,
    ElementFadeIn: gC,
  },
  vC = ({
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
    let [u, d] = (0, z.useState)(0),
      f = z.useRef(null),
      p = (e) => (e < 0.5 ? 4 * e ** 3 : 1 - (-2 * e + 2) ** 3 / 2);
    return (
      (0, z.useEffect)(() => {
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
        ? (0, U.jsxs)(U.Fragment, { children: [`\xA0`, Zi(u), `\xA0`] })
        : (0, U.jsx)(U.Fragment, { children: Zi(u) })
    );
  };
function yC() {
  typeof Ye == `function`
    ? Ye({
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
yC();
var bC = () => {
    let e = J();
    return (0, U.jsxs)(`svg`, {
      className: (0, Q.default)(QS, void 0, e.IconStreak),
      x: `0px`,
      y: `0px`,
      width: `100px`,
      height: `100px`,
      viewBox: `0 0 220 256`,
      fill: `none`,
      xmlns: `http://www.w3.org/2000/svg`,
      children: [
        (0, U.jsx)(`path`, {
          d: `M62.8236 111.578C62.8236 118.539 57.1801 124.183 50.2186 124.183C43.257 124.183 37.6135 118.539 37.6135 111.578C37.6135 104.616 43.257 98.9728 50.2186 98.9728C57.1801 98.9728 62.8236 104.616 62.8236 111.578Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          d: `M104.84 111.578C104.84 118.539 99.197 124.183 92.2354 124.183C85.2738 124.183 79.6304 118.539 79.6304 111.578C79.6304 104.616 85.2738 98.9728 92.2354 98.9728C99.197 98.9728 104.84 104.616 104.84 111.578Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          d: `M146.857 111.578C146.857 118.539 141.214 124.183 134.252 124.183C127.29 124.183 121.647 118.539 121.647 111.578C121.647 104.616 127.29 98.9728 134.252 98.9728C141.214 98.9728 146.857 104.616 146.857 111.578Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          d: `M188.874 111.578C188.874 118.539 183.23 124.183 176.269 124.183C169.307 124.183 163.664 118.539 163.664 111.578C163.664 104.616 169.307 98.9728 176.269 98.9728C183.23 98.9728 188.874 104.616 188.874 111.578Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          d: `M62.8236 153.595C62.8236 160.556 57.1801 166.2 50.2186 166.2C43.257 166.2 37.6135 160.556 37.6135 153.595C37.6135 146.633 43.257 140.99 50.2186 140.99C57.1801 140.99 62.8236 146.633 62.8236 153.595Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          d: `M104.84 153.595C104.84 160.556 99.197 166.2 92.2354 166.2C85.2738 166.2 79.6304 160.556 79.6304 153.595C79.6304 146.633 85.2738 140.99 92.2354 140.99C99.197 140.99 104.84 146.633 104.84 153.595Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          d: `M146.857 153.595C146.857 160.556 141.214 166.2 134.252 166.2C127.29 166.2 121.647 160.556 121.647 153.595C121.647 146.633 127.29 140.99 134.252 140.99C141.214 140.99 146.857 146.633 146.857 153.595Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          d: `M188.874 153.595C188.874 160.556 183.23 166.2 176.269 166.2C169.307 166.2 163.664 160.556 163.664 153.595C163.664 146.633 169.307 140.99 176.269 140.99C183.23 140.99 188.874 146.633 188.874 153.595Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          d: `M62.8236 195.611C62.8236 202.573 57.1801 208.216 50.2186 208.216C43.257 208.216 37.6135 202.573 37.6135 195.611C37.6135 188.65 43.257 183.006 50.2186 183.006C57.1801 183.006 62.8236 188.65 62.8236 195.611Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          d: `M104.84 195.611C104.84 202.573 99.197 208.216 92.2354 208.216C85.2738 208.216 79.6304 202.573 79.6304 195.611C79.6304 188.65 85.2738 183.006 92.2354 183.006C99.197 183.006 104.84 188.65 104.84 195.611Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          d: `M146.857 195.611C146.857 202.573 141.214 208.216 134.252 208.216C127.29 208.216 121.647 202.573 121.647 195.611C121.647 188.65 127.29 183.006 134.252 183.006C141.214 183.006 146.857 188.65 146.857 195.611Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M216.696 196.876C218.637 198.84 218.617 202.006 216.653 203.947L197.527 222.839C194.78 225.552 190.355 225.529 187.636 222.787L177.266 212.324C175.322 210.363 175.336 207.197 177.297 205.253C179.258 203.309 182.424 203.323 184.368 205.284L192.63 213.62L209.625 196.832C211.59 194.892 214.755 194.911 216.696 196.876Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M169.538 8H156.974V44.6175L169.538 44.6175V8ZM156.974 0C152.556 0 148.974 3.58172 148.974 7.99999V12.8068H78.3153V8C78.3153 3.58172 74.7335 0 70.3153 0H57.7515C53.3332 0 49.7515 3.58172 49.7515 7.99999V12.8068H12C5.37258 12.8068 0 18.1794 0 24.8068V108.777C0 110.986 1.79086 112.777 4 112.777C6.20914 112.777 8 110.986 8 108.777V77.7627H162.73C164.939 77.7627 166.73 75.9718 166.73 73.7627C166.73 71.5536 164.939 69.7627 162.73 69.7627H8V24.8068C8 22.5976 9.79086 20.8068 12 20.8068H49.7515V44.6175C49.7515 49.0358 53.3332 52.6175 57.7515 52.6175H70.3153C74.7335 52.6175 78.3153 49.0358 78.3153 44.6175V20.8068H148.974V44.6175C148.974 49.0358 152.556 52.6175 156.974 52.6175H169.538C173.956 52.6175 177.538 49.0358 177.538 44.6175V20.8068H214.487C216.696 20.8068 218.487 22.5976 218.487 24.8068V69.7627H181.404C179.195 69.7627 177.404 71.5536 177.404 73.7627C177.404 75.9718 179.195 77.7627 181.404 77.7627H218.487V174.637C212.078 170.481 204.434 168.067 196.227 168.067C173.602 168.067 155.26 186.408 155.26 209.034C155.26 216.458 157.235 223.421 160.689 229.426H12C9.79086 229.426 8 227.636 8 225.426V127.918C8 125.709 6.20914 123.918 4 123.918C1.79086 123.918 0 125.709 0 127.918V225.426C0 232.054 5.37256 237.426 12 237.426H166.695C174.149 245.177 184.625 250 196.227 250C218.852 250 237.193 231.659 237.193 209.034C237.193 198.394 233.137 188.702 226.487 181.419V24.8068C226.487 18.1794 221.115 12.8068 214.487 12.8068H177.538V8C177.538 3.58172 173.956 0 169.538 0H156.974ZM229.193 209.034C229.193 227.24 214.434 242 196.227 242C178.02 242 163.26 227.24 163.26 209.034C163.26 190.827 178.02 176.067 196.227 176.067C214.434 176.067 229.193 190.827 229.193 209.034ZM57.7515 8H70.3153V44.6175L57.7515 44.6175V8Z`,
          fill: `#E5E5E5`,
        }),
      ],
    });
  },
  xC = () => {
    let e = J();
    return (0, U.jsxs)(`svg`, {
      className: (0, Q.default)(QS, void 0, e.IconGamesPlayed),
      x: `0px`,
      y: `0px`,
      width: `100px`,
      height: `100px`,
      viewBox: `0 0 215 215`,
      fill: `none`,
      xmlns: `http://www.w3.org/2000/svg`,
      children: [
        (0, U.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M37.6146 37.7144C-0.630497 75.9444 -0.631195 137.928 37.6151 176.159C66.7056 205.238 109.551 212.205 145.234 197.037C147.268 196.173 149.617 197.12 150.481 199.153C151.345 201.186 150.397 203.534 148.364 204.399C109.781 220.8 63.4338 213.28 31.9583 181.817C-9.41226 140.463 -9.41295 73.4128 31.9588 32.0574C33.5213 30.4955 36.0541 30.4957 37.6159 32.0578C39.1777 33.6199 39.1771 36.1525 37.6146 37.7144Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M57.6852 17.4447C56.6914 15.4719 57.4852 13.0669 59.4583 12.0728C99.1749 -7.93684 148.868 -1.37195 182.042 31.7888C223.412 73.143 223.413 140.193 182.041 181.548C180.479 183.11 177.946 183.11 176.384 181.548C174.822 179.986 174.823 177.453 176.385 175.891C214.63 137.661 214.631 75.6779 176.385 37.4467C145.724 6.79791 99.7824 0.714176 63.0573 19.2167C61.0842 20.2108 58.679 19.4174 57.6852 17.4447Z`,
          fill: `#E5E5E5`,
        }),
        (0, U.jsx)(`path`, {
          fillRule: `evenodd`,
          clipRule: `evenodd`,
          d: `M106.838 188.612C152.036 188.612 188.676 151.986 188.676 106.806C188.676 61.6257 152.036 25 106.838 25C61.6402 25 25 61.6257 25 106.806C25 151.986 61.6402 188.612 106.838 188.612ZM142.994 113.577C148.329 110.499 148.329 102.799 142.994 99.7197L93.9972 71.4425C88.6639 68.3645 81.9984 72.2136 81.9984 78.3714L81.9984 134.926C81.9984 141.084 88.6639 144.933 93.9972 141.855L142.994 113.577Z`,
          fill: `#E5E5E5`,
        }),
      ],
    });
  },
  SC = () => {
    let e = J();
    return (0, U.jsx)(`svg`, {
      className: (0, Q.default)(QS, void 0, e.IconAchievement),
      x: `0px`,
      y: `0px`,
      width: `100px`,
      height: `120px`,
      viewBox: `0 0 240 276`,
      fill: `none`,
      xmlns: `http://www.w3.org/2000/svg`,
      children: (0, U.jsx)(`path`, {
        fillRule: `evenodd`,
        clipRule: `evenodd`,
        d: `M107.636 23.0644L120.478 8.96963L133.319 23.0644C137.003 27.1077 142.704 28.6353 147.916 26.9756L166.085 21.19L170.159 39.8174C171.327 45.1608 175.501 49.3343 180.844 50.5029L199.472 54.5768L193.686 72.7455C192.026 77.9573 193.554 83.6585 197.597 87.3422L211.692 100.184L197.597 113.026C193.554 116.709 192.026 122.411 193.686 127.622L199.472 145.791L180.844 149.865C175.501 151.034 171.327 155.207 170.159 160.551L166.085 179.178L147.916 173.392C142.704 171.733 137.003 173.26 133.319 177.303L120.478 191.398L107.636 177.303C103.952 173.26 98.251 171.733 93.0392 173.392L74.8705 179.178L70.7966 160.551C69.628 155.207 65.4545 151.034 60.1111 149.865L41.4837 145.791L47.2693 127.622C48.929 122.411 47.4014 116.709 43.3581 113.026L29.2633 100.184L43.3581 87.3422C47.4014 83.6584 48.929 77.9573 47.2693 72.7455L41.4837 54.5768L60.1111 50.5029C65.4545 49.3343 69.628 45.1608 70.7966 39.8174L74.8705 21.19L93.0391 26.9756C98.251 28.6353 103.952 27.1077 107.636 23.0644ZM116.042 1.95909C118.422 -0.653032 122.533 -0.653031 124.913 1.9591L139.233 17.6766C140.812 19.4094 143.255 20.0641 145.489 19.3528L165.749 12.9011C169.116 11.8289 172.676 13.8842 173.431 17.3363L177.974 38.1081C178.475 40.3982 180.263 42.1868 182.553 42.6877L203.325 47.2305C206.777 47.9855 208.833 51.5454 207.76 54.9125L201.309 75.1729C200.598 77.4065 201.252 79.8499 202.985 81.4286L218.703 95.7488C221.315 98.1287 221.315 102.239 218.703 104.619L202.985 118.939C201.252 120.518 200.598 122.961 201.309 125.195L207.76 145.455C208.833 148.823 206.777 152.382 203.325 153.137L190.801 155.876L239.847 236.34C242.331 240.415 239.521 245.659 234.753 245.849L206.74 246.963C204.683 247.045 202.798 248.133 201.698 249.874L186.727 273.576C184.178 277.611 178.232 277.422 175.945 273.234L131.275 191.426L124.913 198.409C122.533 201.021 118.422 201.021 116.042 198.409L109.564 191.298L64.8244 273.234C62.5373 277.422 56.5913 277.611 54.0427 273.576L39.0711 249.874C37.9718 248.133 36.0867 247.045 34.0298 246.963L6.01687 245.849C1.24829 245.659 -1.56099 240.415 0.922882 236.34L49.9904 155.841L37.63 153.137C34.1779 152.382 32.1226 148.823 33.1948 145.455L39.6465 125.195C40.3578 122.961 39.7031 120.518 37.9703 118.939L22.2528 104.619C19.6407 102.239 19.6407 98.1286 22.2528 95.7487L37.9703 81.4286C39.7031 79.8499 40.3578 77.4065 39.6465 75.1729L33.1948 54.9125C32.1226 51.5454 34.1779 47.9855 37.63 47.2305L58.4018 42.6877C60.6919 42.1868 62.4805 40.3982 62.9814 38.1081L67.5242 17.3363C68.2792 13.8842 71.8391 11.8289 75.2062 12.9011L95.4666 19.3528C97.7002 20.0641 100.144 19.4094 101.722 17.6766L116.042 1.95909ZM58.2574 157.649L9.29666 237.973L34.3478 238.969C39.0346 239.156 43.3299 241.636 45.8348 245.601L59.2235 266.798L103.865 185.043L101.722 182.691C100.144 180.959 97.7002 180.304 95.4666 181.015L75.2062 187.467C71.8391 188.539 68.2792 186.484 67.5242 183.032L62.9814 162.26C62.4805 159.97 60.6919 158.181 58.4018 157.68L58.2574 157.649ZM136.974 185.17L181.546 266.798L194.935 245.601C197.44 241.636 201.735 239.156 206.422 238.969L231.473 237.973L182.534 157.684C180.253 158.191 178.473 159.976 177.974 162.26L173.431 183.032C172.676 186.484 169.116 188.539 165.749 187.467L145.489 181.015C143.255 180.304 140.812 180.959 139.233 182.691L136.974 185.17ZM146.738 53.2766C121.119 38.4858 88.3612 47.2633 73.5704 72.8818C62.3219 92.3648 64.7011 115.986 77.7705 132.691C79.1317 134.431 78.8247 136.945 77.0848 138.307C75.3449 139.668 72.8309 139.361 71.4697 137.621C56.4587 118.434 53.7068 91.2865 66.6422 68.8818C83.6422 39.437 121.293 29.3484 150.738 46.3484C152.651 47.453 153.307 49.8993 152.202 51.8125C151.097 53.7257 148.651 54.3812 146.738 53.2766ZM167.979 60.9959C166.588 59.2794 164.069 59.0153 162.353 60.406C160.636 61.7967 160.372 64.3156 161.763 66.032C175.326 82.7723 177.936 106.79 166.527 126.551C151.737 152.169 118.978 160.947 93.3599 146.156C91.4467 145.051 89.0003 145.707 87.8957 147.62C86.7912 149.533 87.4467 151.98 89.3599 153.084C118.805 170.084 156.456 159.996 173.456 130.551C186.575 107.827 183.558 80.2246 167.979 60.9959Z`,
        fill: `#E5E5E5`,
      }),
    });
  };
function CC(e) {
  let { userYearInReview: t } = e,
    n = J();
  return (0, U.jsx)($, {
    className: (0, Q.default)(zy, n.TopHonorsSection),
    children: (0, U.jsx)(`div`, {
      className: (0, Q.default)(X, Av),
      children: (0, U.jsxs)(`div`, {
        className: $x,
        children: [
          (0, U.jsx)(wC, { userYearInReview: t }),
          (0, U.jsxs)(`div`, {
            className: xS,
            children: [
              (0, U.jsx)(OC, { userYearInReview: t }),
              (0, U.jsx)(MC, { userYearInReview: t }),
            ],
          }),
        ],
      }),
    }),
  });
}
function wC(e) {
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
    u = o > 0 && l > 0 && !Ih();
  (s >= 99 && (s = 100),
    c >= 99 && (c = 100),
    l >= 99 && (l = 100),
    i == t.GetPlayTimeStats().by_numbers?.achievements_avg && (s = 50),
    a == t.GetPlayTimeStats().by_numbers?.games_played_avg && (c = 50),
    o == t.GetPlayTimeStats().by_numbers?.game_streak_avg && (l = 50),
    i == 0 && (s = 0),
    a == 0 && (c = 0),
    o == 0 && (l = 0));
  let [d, f] = z.useState(!1),
    [p, m] = z.useState(!1),
    [h, g] = z.useState(!1),
    _ = z.useCallback(async (e) => {
      e && (f(!0), m(!0), g(!0));
    }, []),
    v = (0, U.jsx)(vC, {
      endValue: i,
      maxValue: (i * 100) / s,
      duration: 2e3,
      startAnimation: d,
      delay: 500,
    }),
    y = (0, U.jsx)(vC, {
      endValue: a,
      maxValue: (a * 100) / c,
      duration: 2e3,
      startAnimation: p,
      delay: 700,
    }),
    ee = (0, U.jsx)(vC, {
      endValue: o,
      maxValue: (o * 100) / l,
      duration: 2e3,
      startAnimation: h,
      delay: 900,
    });
  return (0, U.jsxs)(`div`, {
    className: (0, Q.default)(LS, r.PlayBehaviorContainer),
    children: [
      (0, U.jsx)(`div`, {
        className: Bv,
        children: n(`#YIR_Compare_Title_Label`),
      }),
      (0, U.jsx)(`div`, {
        className: (0, Q.default)(Hv, WS),
        children: n(`#YIR_Compare_Subtitle_Label`),
      }),
      (0, U.jsxs)(zl, {
        onVisibilityChange: _,
        children: [
          (0, U.jsx)(TC, {
            progressLabel: n(
              i == 1
                ? `#YIR_Compare_PlayerProgress_Achievements_Single`
                : `#YIR_Compare_PlayerProgress_Achievements_Label`,
              v,
            ),
            userPercent: s,
            steamAverage: t.GetPlayTimeStats().by_numbers?.achievements_avg,
            progressIcon: (0, U.jsx)(SC, {}),
          }),
          (0, U.jsx)(TC, {
            progressLabel: n(
              a == 1
                ? `#YIR_Compare_PlayerProgress_PlayedGames_Single`
                : `#YIR_Compare_PlayerProgress_PlayedGames_Label`,
              y,
            ),
            userPercent: c,
            steamAverage: t.GetPlayTimeStats().by_numbers?.games_played_avg,
            progressIcon: (0, U.jsx)(xC, {}),
          }),
          u &&
            (0, U.jsx)(TC, {
              progressLabel: n(
                o == 1
                  ? `#YIR_Compare_PlayerProgress_LongestStreak_Single`
                  : `#YIR_Compare_PlayerProgress_LongestStreak_Label`,
                ee,
              ),
              userPercent: l,
              steamAverage: t.GetPlayTimeStats().by_numbers?.game_streak_avg,
              progressIcon: (0, U.jsx)(bC, {}),
            }),
        ],
      }),
      (0, U.jsx)(`div`, {
        className: nC,
        children: (0, U.jsx)(DC, { userYearInReview: t }),
      }),
    ],
  });
}
function TC(e) {
  let {
      progressLabel: t,
      steamAverage: n,
      progressIcon: r,
      userPercent: i,
    } = e,
    a = J();
  return (
    (i = Aa(i, 0, 100)),
    (0, U.jsxs)($, {
      className: GS,
      children: [
        (0, U.jsx)(`div`, { className: ZS, children: r }),
        (0, U.jsxs)(`div`, {
          className: $S,
          children: [
            (0, U.jsx)(`div`, {
              className: (0, Q.default)(tC, a.ProgressLabel),
              children: t,
            }),
            (0, U.jsx)(`div`, {
              className: eC,
              children: (0, U.jsx)(`div`, {
                className: KS,
                children: (0, U.jsx)(`div`, {
                  className: (0, Q.default)(
                    RS,
                    a.ProgressBarFilled,
                    a.ProgressBarFilledGradient,
                  ),
                  style: {
                    clipPath:
                      `polygon(0% 0, ` + i + `% 0%, ` + i + `% 100%, 0% 100%)`,
                  },
                  children: (0, U.jsxs)(`div`, {
                    className: zS,
                    children: [
                      (0, U.jsx)(`div`, { className: VS }),
                      (0, U.jsx)(`div`, { className: (0, Q.default)(VS, BS) }),
                    ],
                  }),
                }),
              }),
            }),
            (0, U.jsx)(`div`, {
              className: qS,
              children:
                n &&
                (0, U.jsx)(`div`, {
                  className: `aKnZAgIhrq0-`,
                  children: R.Localize(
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
var EC = {
  NewActive: `#YIR_Compare_NewGames_Flavor`,
  UsedActive: `#YIR_Compare_ComfortGames_Flavor`,
  OldActive: `#YIR_Compare_OldGames_Flavor`,
};
function DC(e) {
  let { userYearInReview: t } = e,
    n = t.GetYear(),
    r = J(),
    i = r.new_games_color,
    a = r.used_games_color,
    o = r.old_games_color,
    [s, c] = (0, z.useState)(`NewActive`),
    l = Y(),
    u = t.GetGlobalGameplayDistribition(),
    d = {
      NewActive: u?.new_releases || 0,
      UsedActive: u?.recent_releases || 0,
      OldActive: u?.classic_releases || 0,
    },
    f = u && u.new_releases ? u.recent_cutoff_year : 7,
    p = f + 1,
    [m, h, g] = z.useMemo(() => {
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
      NewActive: R.Localize(`#YIR_Compare_NewGames_Desc_AvgSteam`, n),
      UsedActive: R.Localize(`#YIR_Compare_ComfortGames_Desc_AvgSteam`, f),
      OldActive: R.Localize(`#YIR_Compare_OldGames_Desc_AvgSteam`, p),
    },
    ee = (0, z.useMemo)(() => {
      let e = [];
      return (
        e.push({ name: `new`, value: m > 0 ? m : 1 }),
        e.push({ name: `used`, value: h > 0 ? h : 1 }),
        e.push({ name: `old`, value: g > 0 ? g : 1 }),
        e
      );
    }, [m, h, g]);
  return (0, U.jsxs)(`div`, {
    className: (0, Q.default)(rC, Qx[s], r[s]),
    children: [
      (0, U.jsx)(`div`, {
        className: (0, Q.default)(hC, r.GameNewnessTitle),
        children: R.LocalizeReact(
          `#YIR_Compare_Flavor_Title`,
          (0, U.jsx)(`div`, {}),
        ),
      }),
      (0, U.jsxs)(`div`, {
        className: iC,
        children: [
          (0, U.jsx)(`div`, {
            className: aC,
            children: (0, U.jsx)(Gp, {
              responsive: !0,
              style: { width: `100%`, aspectRatio: 1 },
              children: (0, U.jsxs)(Bf, {
                data: ee,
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
                  (0, U.jsx)(
                    je,
                    {
                      onMouseEnter: () => c(`NewActive`),
                      className: (0, Q.default)(
                        oC,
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
                  (0, U.jsx)(
                    je,
                    {
                      onMouseEnter: () => c(`UsedActive`),
                      className: (0, Q.default)(
                        oC,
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
                  (0, U.jsx)(
                    je,
                    {
                      onMouseEnter: () => c(`OldActive`),
                      className: (0, Q.default)(
                        oC,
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
          (0, U.jsx)(`div`, {
            className: cC,
            children: (0, U.jsxs)(`div`, {
              className: lC,
              children: [
                (0, U.jsxs)(`div`, {
                  className: (0, Q.default)(
                    void 0,
                    r.UserData,
                    dC,
                    r.DataBox,
                    r.Background,
                  ),
                  children: [
                    (0, U.jsx)(`div`, {
                      className: (0, Q.default)(
                        mC,
                        r.DataBoxArrow,
                        r.Background,
                      ),
                    }),
                    (0, U.jsxs)(`div`, {
                      className: (0, Q.default)(fC, r.PercentageLabel, r.Color),
                      children: [
                        R.Localize(`#YIR_Compare_Percentage`, _[s]),
                        (0, U.jsx)(`div`, {
                          className: uC,
                          children: R.Localize(EC[s]),
                        }),
                      ],
                    }),
                    (0, U.jsx)(`div`, {
                      className: (0, Q.default)(
                        pC,
                        r.PercentageDescriptionLabel,
                        r.Color,
                      ),
                      children: v[s],
                    }),
                  ],
                }),
                (0, U.jsxs)(`div`, {
                  className: (0, Q.default)(
                    void 0,
                    r.SteamData,
                    dC,
                    r.DataBox,
                    r.Border,
                  ),
                  children: [
                    (0, U.jsx)(`div`, {
                      className: (0, Q.default)(fC, r.PercentageLabel, r.Color),
                      children: R.Localize(`#YIR_Compare_Percentage`, d[s]),
                    }),
                    (0, U.jsx)(`div`, {
                      className: (0, Q.default)(
                        pC,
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
function OC(e) {
  let { userYearInReview: t } = e,
    n = t.GetUserAggregateTagData(),
    { data: r } = zi(N.LANGUAGE),
    i = Y(),
    a = J(),
    o = kC(),
    s = n.map((e) => e.nPreSelectionWeight).sort((e, t) => t - e),
    c = n.map((e, t) => {
      let n = s.findIndex((t) => t - e.nPreSelectionWeight < 1e-5);
      return { subject: r && r[e.nTagId], A: (6 - n) * 10 + 2 * t + 0.5 };
    });
  if (c.length == 0) return null;
  let l = c.map((e, t) => (0, U.jsx)(`li`, { children: e.subject }, t));
  return (0, U.jsxs)(`div`, {
    className: (0, Q.default)(CS, SS),
    children: [
      (0, U.jsx)(`div`, {
        className: FS,
        children: R.Localize(`#YIR_Spider_Title`),
      }),
      (0, U.jsx)(`div`, {
        className: (0, Q.default)(IS, a.SectionDesc),
        children: i(`#YIR_Spider_Desc`, t.GetYear()),
      }),
      (0, U.jsx)(`div`, {
        className: wS,
        children: (0, U.jsxs)(Jp, {
          responsive: !0,
          className: DS,
          style: { width: `100%`, height: `100%` },
          cx: `50%`,
          cy: `50%`,
          outerRadius: `70%`,
          data: c,
          children: [
            (0, U.jsx)(Md, {}),
            (0, U.jsx)($d, {
              tick: (0, U.jsx)(AC, { bNumberedLabels: o }),
              dataKey: `subject`,
            }),
            (0, U.jsx)(Fp, {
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
        (0, U.jsxs)(`ol`, {
          className: `e5EFq580oLg-`,
          children: [` `, l, ` `],
        }),
    ],
  });
}
function kC() {
  let [e, t] = (0, z.useState)(!1);
  return ((0, z.useEffect)(() => t(as() || window.innerWidth <= 300), []), e);
}
function AC(e) {
  let { payload: t, x: n, verticalAnchor: r, bNumberedLabels: i, ...a } = e;
  return i
    ? (0, U.jsx)(`text`, {
        x: n,
        ...a,
        children: (0, U.jsx)(`tspan`, {
          x: n,
          dy: `20px`,
          children: t.index + 1,
        }),
      })
    : (0, U.jsx)(`svg`, {
        x: n - 85,
        ...a,
        width: `170px`,
        height: `100%`,
        children: (0, U.jsx)(`foreignObject`, {
          className: ES,
          dy: `20px`,
          width: `170`,
          height: `150`,
          children: (0, U.jsx)(`div`, { className: TS, children: t.value }),
        }),
      });
}
function jC(e) {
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
function MC(e) {
  let { userYearInReview: t } = e,
    n = jC(t);
  if (n.length == 0) return null;
  let r = n.map(([e, t]) =>
    (0, U.jsx)(NC, { label: R.Localize(e), value: t }, e),
  );
  return (0, U.jsxs)(`div`, {
    className: (0, Q.default)(void 0, SS),
    children: [
      (0, U.jsx)(`div`, {
        className: FS,
        children: R.Localize(`#YIR_ByTheNum_Title`),
      }),
      (0, U.jsx)(`div`, { className: kS, children: r }),
    ],
  });
}
function NC(e) {
  let { label: t, value: n } = e,
    r = n ? D(n) : `-`;
  return (0, U.jsxs)(`div`, {
    className: (0, Q.default)(AS, n == 0 && `MvmFmRp0gao-`),
    children: [
      (0, U.jsx)(`div`, { className: jS, children: t }),
      (0, U.jsx)(`div`, { className: NS }),
      (0, U.jsx)(`div`, { className: MS, children: r }),
    ],
  });
}
var PC = `Wdvtmz-DIUA-`,
  FC = `_30hJH5z6jtk-`,
  IC = `nFsP-fXNWUA-`,
  LC = `c1gySWWvs3I-`;
function RC(e) {
  let { userYearInReview: t } = e;
  if (j.is_support || j.accountid == t.GetAccountID()) {
    let e = t.GetSteamID(),
      n = t.GetYear();
    return (0, U.jsxs)(sn, {
      rootMargin: `0px 0px 100% 0px`,
      children: [
        (0, U.jsx)(zC, { steamid: e, year: n }),
        (0, U.jsx)(VC, { steamid: e, year: n }),
      ],
    });
  }
  return null;
}
function zC(e) {
  let { steamid: t, year: n } = e,
    { data: r } = Cg(t);
  if (!r || r.is_not_member_of_any_group || !r.family_group) return null;
  let i = (r.family_group.members ?? [])
    .map((e) => e.steamid)
    .filter((e) => !!e && e !== t);
  return i.length == 0
    ? null
    : (0, U.jsxs)(`div`, {
        className: FC,
        children: [
          (0, U.jsx)(`div`, {
            className: IC,
            children: R.Localize(`#YIR_FamilyShared`),
          }),
          (0, U.jsx)(`div`, {
            className: LC,
            children: i.map((e) =>
              (0, U.jsx)(
                HC,
                { steamid: e, year: n, ePrivacy: 3, bPrivacyOverride: !1 },
                `family_` + e,
              ),
            ),
          }),
        ],
      });
}
var BC = 50;
function VC(e) {
  let { steamid: t, year: n } = e,
    { isLoading: r, data: i } = xg(t, n),
    a = (0, z.useMemo)(
      () =>
        i
          ? [...i]
              .sort(
                (e, t) =>
                  (t.rt_privacy_updated ?? 0) - (e.rt_privacy_updated ?? 0),
              )
              .slice(0, BC)
          : [],
      [i],
    ),
    o = (0, z.useMemo)(
      () => a.map((e) => new Ii(e.steamid).GetAccountID()),
      [a],
    ),
    s = du(o);
  if (r || o?.length == 0 || !s) return null;
  let c = new Map();
  for (let e of s) e && e.steamid && c.set(e.steamid, e.persona_name ?? ``);
  return (
    a.sort((e, t) => c.get(e.steamid).localeCompare(c.get(t.steamid))),
    (0, U.jsxs)(`div`, {
      className: FC,
      children: [
        (0, U.jsx)(`div`, {
          className: IC,
          children: R.Localize(`#YIR_FriendShared`),
        }),
        (0, U.jsx)(w, {
          className: LC,
          "flow-children": `grid`,
          children: a
            .slice(0, BC)
            .map((e) =>
              (0, U.jsx)(
                HC,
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
          (0, U.jsx)(`div`, {
            style: {
              backgroundColor: `#461F28`,
              border: `1px solid #761F28`,
              padding: `4px`,
            },
            children: R.Localize(`#YIR_FriendShared_support`),
          }),
      ],
    })
  );
}
function HC(e) {
  let { steamid: t, year: n, ePrivacy: r } = e,
    i = J();
  return (0, U.jsx)(vo, {
    href: `${N.STORE_BASE_URL}replay/${t}/${n}`,
    className: (0, Q.default)({
      [void 0]: r == 1,
      [PC]: !0,
      [i.FriendCtn]: !0,
    }),
    children: (0, U.jsx)(hu, {
      accountID: new Ii(t).GetAccountID(),
      bHideWhenNotAvailable: !0,
      bLink: !1,
    }),
  });
}
function UC(e) {
  return `${N.STORE_CDN_URL}public/images/yearinreview/${e}`;
}
var WC = `cQe-oob-ixY-`,
  GC = `tv7SmCaHL8c-`,
  KC = `QEvd6eyhjtk-`,
  qC = `VKJxuXZg9J4-`,
  JC = `_8fQsxmA8PSo-`,
  YC = `UNBAK8TydWc-`,
  XC = `qxLHCRfIBjM-`;
yC();
var ZC = 100;
function QC(e) {
  let { userYearInReview: t } = e,
    n = t.GetPlayTimeStats(),
    r = n.total_stats,
    i = n.game_summary,
    a = Y(),
    o = J(),
    s = (0, z.useMemo)(() => {
      let e = [];
      return (
        typeof r.windows_playtime_percentagex100 == `number` &&
          r.windows_playtime_percentagex100 > ZC &&
          e.push({
            id: `windows`,
            name: R.Localize(`#YIR_Platfrom_windows`),
            value: r.windows_playtime_percentagex100,
          }),
        typeof r.linux_playtime_percentagex100 == `number` &&
          r.linux_playtime_percentagex100 > ZC &&
          e.push({
            id: `linux`,
            name: R.Localize(`#YIR_Platfrom_linux`),
            value: r.linux_playtime_percentagex100,
          }),
        typeof r.macos_playtime_percentagex100 == `number` &&
          r.macos_playtime_percentagex100 > ZC &&
          e.push({
            id: `mac`,
            name: R.Localize(`#YIR_Platfrom_macos`),
            value: r.macos_playtime_percentagex100,
          }),
        typeof r.vr_playtime_percentagex100 == `number` &&
          r.vr_playtime_percentagex100 > ZC &&
          e.push({
            id: `vr`,
            name: R.Localize(`#YIR_Platfrom_vr`),
            value: r.vr_playtime_percentagex100,
          }),
        typeof r.deck_playtime_percentagex100 == `number` &&
          r.deck_playtime_percentagex100 > ZC &&
          e.push({
            id: `deck`,
            name: R.Localize(`#YIR_Platfrom_deck`),
            value: r.deck_playtime_percentagex100,
          }),
        e
      );
    }, [r]),
    c = (0, z.useMemo)(() => {
      let e = [];
      return (
        typeof r.windows_playtime_percentagex100 == `number` &&
          r.windows_playtime_percentagex100 > ZC &&
          e.push({
            id: `windows`,
            name: R.Localize(`#YIR_Platfrom_windows`),
            value: i.filter((e) => e.played_windows).length,
          }),
        typeof r.linux_playtime_percentagex100 == `number` &&
          r.linux_playtime_percentagex100 > ZC &&
          e.push({
            id: `linux`,
            name: R.Localize(`#YIR_Platfrom_linux`),
            value: i.filter((e) => e.played_linux).length,
          }),
        typeof r.macos_playtime_percentagex100 == `number` &&
          r.macos_playtime_percentagex100 > ZC &&
          e.push({
            id: `mac`,
            name: R.Localize(`#YIR_Platfrom_macos`),
            value: i.filter((e) => e.played_mac).length,
          }),
        typeof r.vr_playtime_percentagex100 == `number` &&
          r.vr_playtime_percentagex100 > ZC &&
          e.push({
            id: `vr`,
            name: R.Localize(`#YIR_Platfrom_vr`),
            value: i.filter((e) => e.played_vr).length,
          }),
        typeof r.deck_playtime_percentagex100 == `number` &&
          r.deck_playtime_percentagex100 > ZC &&
          e.push({
            id: `deck`,
            name: R.Localize(`#YIR_Platfrom_deck`),
            value: i.filter((e) => e.played_deck).length,
          }),
        e
      );
    }, [r, i]);
  if (s.length < 2) return null;
  let l = rw(r);
  return (0, U.jsx)($, {
    className: (0, Q.default)(I_, o.PlatformChartsCtn),
    children: (0, U.jsxs)(`div`, {
      className: (0, Q.default)(X, L_),
      children: [
        (0, U.jsx)(`div`, { className: Bv, children: a(`#YIR_Platform`) }),
        (0, U.jsxs)(`div`, {
          className: R_,
          children: [
            (0, U.jsxs)(`div`, {
              className: z_,
              children: [
                (0, U.jsx)(`div`, {
                  className: B_,
                  children: R.Localize(`#YIR_Platfrom_playtime`),
                }),
                (0, U.jsxs)(Gp, {
                  responsive: !0,
                  style: { width: `90%`, aspectRatio: 1 },
                  children: [
                    (0, U.jsx)(Bf, {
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
                        (0, U.jsx)(je, { fill: o[`pie_${e.id}`] }, `cell-${t}`),
                      ),
                    }),
                    (0, U.jsx)(g, {
                      content: (e) =>
                        (0, U.jsx)($C, {
                          active: e.active,
                          payload: e.payload,
                        }),
                    }),
                    (0, U.jsx)(Vu, {}),
                  ],
                }),
              ],
            }),
            (0, U.jsxs)(`div`, {
              className: z_,
              children: [
                (0, U.jsx)(`div`, {
                  className: B_,
                  children: R.Localize(`#YIR_Platfrom_games`),
                }),
                (0, U.jsxs)(Gp, {
                  responsive: !0,
                  style: { width: `90%`, aspectRatio: 1 },
                  children: [
                    (0, U.jsx)(Bf, {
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
                        (0, U.jsx)(je, { fill: o[`pie_${e.id}`] }, `cell-${t}`),
                      ),
                    }),
                    (0, U.jsx)(g, {
                      content: (e) =>
                        (0, U.jsx)(ew, {
                          active: e.active,
                          payload: e.payload,
                        }),
                    }),
                    (0, U.jsx)(Vu, {}),
                  ],
                }),
              ],
            }),
          ],
        }),
        (l.bDeck || l.bVR) &&
          (0, U.jsx)(`div`, {
            className: (0, Q.default)(`jKX9urC1MxY-`, `_2fuIOljIHpg-`),
            children: a(`#YIR_Platform_DiveIn`),
          }),
      ],
    }),
  });
}
function $C(e) {
  let { active: t, payload: n } = e;
  if (t && n && n.length) {
    let e = n[0].value;
    return (0, U.jsxs)(Pr, {
      children: [n[0].name, `: `, R.Localize(`#YIR_Percent_Playtime`, mv(e))],
    });
  }
  return null;
}
function ew(e) {
  let { active: t, payload: n } = e;
  if (t && n && n.length) {
    let e = n[0].value,
      t = n[0].name;
    return (0, U.jsx)(Pr, {
      children: R.Localize(
        e === 1
          ? `#YIR_Platfrom_gamesplays_tooltip`
          : `#YIR_Platfrom_gamesplays_tooltip_Plural`,
        D(e),
        t,
      ),
    });
  }
  return null;
}
function tw(e) {
  let { userYearInReview: t } = e;
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(QC, { userYearInReview: t }),
      (0, U.jsx)(iw, { userYearInReview: t }),
    ],
  });
}
function nw(e) {
  let { userYearInReview: t, strClassName: n, nYear: r } = e,
    i = t.GetRawStats(),
    a = Y(),
    o = a(`#YIR_TopGames_deck_subtitle`),
    {
      nTotalGames: s,
      nTotalSessions: c,
      nTotalPercentage: l,
    } = (0, z.useMemo)(() => Hh(i, `deck`), [i]),
    { rgResults: u } = (0, z.useMemo)(() => Rh(t, `deck`, 5, l), [t, l]),
    d = Number(Math.round(l / 100).toFixed(0)),
    f = a(`#YIR_TopGames_deck_new`);
  d > 50 && (f = a(`#YIR_TopGames_deck_mostly`));
  let p = (0, z.useRef)(null),
    m = pl((e) => {
      p.current &&
        p.current.style.setProperty(
          `--contentSize`,
          `${e.contentRect.width}px`,
        );
    }),
    [h, g] = z.useState(!1),
    _ = z.useCallback((e) => {
      e && g(!0);
    }, []),
    v = (0, U.jsx)(vC, { endValue: s, duration: 2e3, startAnimation: h }),
    y = (0, U.jsx)(vC, { endValue: c, duration: 2e3, startAnimation: h }),
    ee = (0, z.useRef)(null);
  return (
    Xl(ee),
    (0, U.jsxs)(`div`, {
      className: (0, Q.default)(n, Z.PlatformContentsCtn, KC),
      ref: p,
      children: [
        (0, U.jsx)(`div`, {
          className: (0, Q.default)(Z.SectionTitle, YC),
          children: f,
        }),
        (0, U.jsxs)(`div`, {
          className: XC,
          ref: m,
          children: [
            (0, U.jsxs)(`div`, {
              className: GC,
              children: [
                (0, U.jsxs)(zl, {
                  onVisibilityChange: _,
                  className: (0, Q.default)(X, Z.StatsRow, qC),
                  children: [
                    (0, U.jsxs)(`div`, {
                      className: Z.StatBlock,
                      children: [
                        (0, U.jsx)(`div`, { className: Z.BigNum, children: v }),
                        (0, U.jsx)(`div`, {
                          className: Z.StatDescription,
                          children: R.LocalizePlural(`#YIR_NewLine_Games`, s),
                        }),
                      ],
                    }),
                    (0, U.jsxs)(`div`, {
                      className: Z.StatBlock,
                      children: [
                        (0, U.jsx)(`div`, { className: Z.BigNum, children: y }),
                        (0, U.jsx)(`div`, {
                          className: Z.StatDescription,
                          children: R.LocalizePlural(`#YIR_NewLine_Session`, c),
                        }),
                      ],
                    }),
                    (0, U.jsx)(Fb, { percentVal: l, subToken: `#YIR_NewLine` }),
                  ],
                }),
                !1,
                (0, U.jsx)($, {
                  className: k_,
                  children: (0, U.jsx)(Mb, {
                    rgGamePercentages: u,
                    category: `deck`,
                  }),
                }),
              ],
            }),
            (0, U.jsxs)(`video`, {
              className: WC,
              poster: `https://cdn.akamai.steamstatic.com/store/promo/replay2023/yirDeckGamesPoster.jpg`,
              playsInline: !0,
              loop: !0,
              muted: !0,
              autoPlay: !0,
              controls: !1,
              ref: ee,
              children: [
                (0, U.jsx)(`source`, {
                  src: `https://cdn.akamai.steamstatic.com/store/promo/replay2023/yirDeckGamesExport.webm`,
                  type: `video/webm`,
                }),
                (0, U.jsx)(`source`, {
                  src: `https://cdn.akamai.steamstatic.com/store/promo/replay2023/yirDeckGamesExport.mp4`,
                  type: `video/mp4`,
                }),
              ],
            }),
          ],
        }),
        (0, U.jsx)(`div`, {
          className: (0, Q.default)(Z.Disclaimer, JC),
          children: o,
        }),
      ],
    })
  );
}
function rw(e) {
  return {
    bDeck:
      typeof e.deck_playtime_percentagex100 == `number` &&
      e.deck_playtime_percentagex100 > 100,
    bVR:
      typeof e.vr_playtime_percentagex100 == `number` &&
      e.vr_playtime_percentagex100 > 100,
  };
}
function iw(e) {
  let { userYearInReview: t } = e,
    n = t.GetYear(),
    r = Y(),
    i = t.GetPlayTimeStats().total_stats,
    a = i.controller_playtime_percentagex100 + i.deck_playtime_percentagex100,
    o = !1;
  a > 7e3 && (o = !0);
  let s = rw(i);
  return (0, U.jsxs)(sn, {
    rootMargin: `0px 0px 100% 0px`,
    children: [
      !!s.bDeck &&
        (0, U.jsx)($, {
          className: (0, Q.default)(Z.Section, Z.Deck),
          children: (0, U.jsx)(nw, { userYearInReview: t, nYear: n }),
        }),
      !!s.bVR &&
        (0, U.jsx)($, {
          className: (0, Q.default)(Z.Section, Z.VR),
          children: (0, U.jsx)(kb, {
            category: `vr`,
            userYearInReview: t,
            bgImageURL: UC(`vr_background6.webp`),
            title: r(`#YIR_TopGames_vr`),
            subTitle: void 0,
          }),
        }),
      a > 1e3 &&
        (0, U.jsx)($, {
          className: (0, Q.default)(Z.Section, Z.Controller),
          children: (0, U.jsx)(kb, {
            category: `controller`,
            userYearInReview: t,
            title: r(
              o ? `#YIR_TopGames_controllerMost` : `#YIR_TopGames_controller`,
              mv(a),
            ),
            subTitle: r(
              `#YIR_Platform_subtitle_controller`,
              R.Localize(`#YIR_Platfrom_controller_forsubtitle`),
            ),
          }),
        }),
      n >= 2024 &&
        (0, U.jsx)(P, { children: (0, U.jsx)(aw, { userYearInReview: t }) }),
    ],
  });
}
function aw(e) {
  let { userYearInReview: t } = e,
    n = Y(),
    [r, i] = (0, z.useMemo)(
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
  return (0, U.jsxs)(U.Fragment, {
    children: [
      r > 100 &&
        (0, U.jsxs)($, {
          className: (0, Q.default)(Z.Section, Z.Demo),
          children: [
            (0, U.jsx)(`div`, { className: Z.BG_Demo }),
            (0, U.jsx)(kb, {
              category: `demo`,
              userYearInReview: t,
              title: n(`#YIR_TopGames_demo`),
              subTitleTokenIfMax: `#YIR_TopGames_demoMax`,
            }),
          ],
        }),
      i > 100 &&
        (0, U.jsxs)($, {
          className: (0, Q.default)(Z.Section, Z.Playtest),
          children: [
            (0, U.jsx)(`div`, { className: Z.BG_Playtest }),
            (0, U.jsx)(kb, {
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
var ow = `Zyx-HjZHUjo-`,
  sw = `_1lcI3rMkINQ-`,
  cw = `qHBQax2jUhc-`,
  lw = `O1K2KPMCdBU-`,
  uw = `vNi0RlyomPM-`,
  dw = `TX-ZbWuG6nU-`,
  fw = `IrsybK-NCqg-`,
  pw = `-cwbu3H1bWI-`,
  mw = `N6MvnixTrWs-`,
  hw = `jYZcHfHVJ7Q-`,
  gw = `pMnJje5ddJk-`,
  _w = `_2hCwBXP7Dak-`,
  vw = `yvIttucwtMQ-`,
  yw = `yy3vzELgSfc-`,
  bw = `SOTrGkaPWt0-`,
  xw = `ttuzGl2s44c-`;
function Sw(e) {
  let { userYearInReview: t } = e;
  if (Ih()) return null;
  let n = t.GetPlayTimeStats().playtime_streak;
  return !n ||
    (typeof n.longest_consecutive_days == `number` &&
      n.longest_consecutive_days < 5)
    ? null
    : (0, U.jsx)(Cw, { ...e, longestStreak: n });
}
function Cw(e) {
  let { userYearInReview: t, longestStreak: n } = e,
    r = Y(),
    i = gv(),
    a = J(),
    [o, s] = z.useState(!1),
    c = z.useCallback((e) => {
      e && s(!0);
    }, []),
    [l, u] = z.useState(!1),
    d = z.useCallback((e) => {
      e &&
        window.setTimeout(() => {
          u(!0);
        }, 30);
    }, []),
    [f, p] = z.useState(!1),
    m = n.streak_games.length > 12 && !f,
    h = m
      ? n.streak_games.sort((e, t) => e.appid - t.appid).slice(0, 12)
      : n.streak_games.sort((e, t) => e.appid - t.appid),
    g = h.map((e) => e.appid),
    _ = n.streak_games.length,
    v = n.longest_consecutive_days ?? 0;
  return (0, U.jsxs)(`div`, {
    className: (0, Q.default)(K_, mw, ow, a.Section),
    children: [
      (0, U.jsx)(`div`, {
        className: (0, Q.default)(xw, a.LongestStreakBgImage),
      }),
      (0, U.jsxs)(`div`, {
        className: X,
        children: [
          (0, U.jsxs)(`div`, {
            className: sw,
            children: [
              (0, U.jsx)(zl, {
                className: cw,
                onVisibilityChange: c,
                children: r(
                  `#YIR_Longest_Streak_Title`,
                  (0, U.jsx)(vC, {
                    className: uw,
                    endValue: v,
                    duration: 2e3,
                    startAnimation: o,
                  }),
                ),
              }),
              (0, U.jsxs)($, {
                className: gw,
                children: [
                  (0, U.jsx)(`div`, { className: lw }),
                  (0, U.jsx)(`div`, {
                    className: (0, Q.default)(_w, a.StreakSizeFullBar),
                  }),
                  (0, U.jsx)(`div`, {
                    className: (0, Q.default)({ [yw]: !0, [bw]: v < 40 }),
                    children: (0, U.jsx)(Tw, { nDays: v - 1 }),
                  }),
                  (0, U.jsx)(`div`, { className: lw }),
                ],
              }),
              (0, U.jsxs)($, {
                className: dw,
                children: [
                  (0, U.jsx)(`div`, {
                    className: void 0,
                    children: i(n.rtime_start ?? 0),
                  }),
                  (0, U.jsx)(`div`, {
                    className: void 0,
                    children: i((n.rtime_start ?? 0) + v * 24 * 60 * 60),
                  }),
                ],
              }),
            ],
          }),
          (0, U.jsxs)(zl, {
            onVisibilityChange: d,
            className: (0, Q.default)(H_, fw),
            children: [
              (0, U.jsx)(`div`, {
                className: (0, Q.default)(pw, l && `JoDLfdcjJPY-`),
                children: r(
                  _ > 1
                    ? `#YIR_Longest_Streak_Games`
                    : `#YIR_Longest_Streak_Games_Singular`,
                  D(_),
                ),
              }),
              (0, U.jsx)(`div`, {
                className: (0, Q.default)(hw),
                children: (0, U.jsx)(w, {
                  "flow-children": `grid`,
                  className: (0, Q.default)(U_, W_, l && `c42w8bI3Dx0-`),
                  children: h.map((e, n) => {
                    let r = t.GetGameSummaryForApp(e.appid);
                    return (0, U.jsx)(
                      Nb,
                      {
                        appid: e.appid,
                        index: n,
                        loading: `lazy`,
                        rgAppIDs: g,
                        nParentAppID: r?.parent_appid,
                        eChildType: ww(r),
                      },
                      `longest_` + e.appid,
                    );
                  }),
                }),
              }),
            ],
          }),
          m &&
            (0, U.jsx)(`div`, {
              className: `z4JPVbkRELk-`,
              children: (0, U.jsx)(`button`, {
                type: `button`,
                className: `dUBouRPf5BM-`,
                onClick: () => p(!0),
                children: R.Localize(`#YIR_ShowMore`),
              }),
            }),
        ],
      }),
    ],
  });
}
function ww(e) {
  if (e?.demo) return 1;
  if (e?.playtest) return 12;
}
function Tw(e) {
  let { nDays: t } = e,
    n = [];
  if (t > 0) {
    for (let e = 0; e < t + 2; ++e)
      n.push((0, U.jsx)(`div`, { className: vw }, `DrawNDivForStreakDays` + e));
    return (0, U.jsx)(U.Fragment, { children: n });
  }
  return null;
}
var Ew = `qdYD-Nli-BU-`,
  Dw = `ocrq1-0nW8Y-`,
  Ow = `uvsrpXUQL6E-`,
  kw = `JSoZ402xLkY-`;
function Aw(e) {
  let { steamid: t, year: n } = e,
    r = J(),
    { rgOtherYears: i } = Dg(),
    a = Y();
  return i.length === 0
    ? null
    : (0, U.jsxs)(`div`, {
        className: Ew,
        children: [
          (0, U.jsx)(`div`, {
            className: (0, Q.default)(Dw, r.OtherYearsHeader),
            children: a(`#YearInReview_OtherYearLinks_Header`),
          }),
          (0, U.jsx)(`div`, {
            className: (0, Q.default)(Ow, r.OtherYearLinks),
            children: i.map((e) =>
              (0, U.jsx)(
                vo,
                {
                  href: `${N.STORE_BASE_URL}replay/${t}/${e}?src=8`,
                  className: (0, Q.default)(kw, r.OtherYearLink),
                  children: e,
                },
                e,
              ),
            ),
          }),
        ],
      });
}
var jw = t({
    ActiveHint: () => AT,
    Appear: () => QT,
    Arrow: () => fT,
    ArrowDisabled: () => hT,
    BadgeBarFiller: () => ZT,
    BadgeBoxIntro: () => XT,
    CarouselCtn: () => nT,
    CarouselHint: () => kT,
    CarouselHintCtn: () => OT,
    CenterImage: () => _T,
    CenterImg: () => CT,
    CloseIcon: () => sT,
    Disabled: () => WT,
    DropDownSizer: () => Ww,
    DropdownButton: () => Kw,
    DropdownOption: () => Jw,
    ElementFadeIn: () => YT,
    Error: () => qw,
    FB: () => VT,
    FeedBtn: () => BT,
    FooterCtn: () => MT,
    FormatHint: () => jT,
    ImageArrowCtn: () => dT,
    ImagesCtn: () => gT,
    ImgAndPreviewCtn: () => vT,
    InteractButton: () => TT,
    InteractButtonIcon: () => ET,
    InteractButtonText: () => DT,
    LangaugeDropdown: () => tT,
    LanguageLabel: () => eT,
    Left: () => pT,
    LeftPeak: () => ST,
    LoadingCtn: () => rT,
    MobileCtn: () => KT,
    PeakImg: () => wT,
    Peek: () => bT,
    PreviewAndIconCtn: () => oT,
    PreviewClickCtn: () => aT,
    PreviewImageCtn: () => iT,
    PreviewImage_1080x1080: () => cT,
    PreviewImage_1080x1920: () => lT,
    PreviewImage_1200x628: () => uT,
    PreviewMask: () => yT,
    PrivacyWarning: () => zw,
    RD: () => UT,
    Right: () => mT,
    RightPeak: () => xT,
    SeeRewindButton: () => Hw,
    ShareArea: () => Vw,
    ShareButton: () => Rw,
    ShareColumns: () => Pw,
    ShareCtn: () => Iw,
    ShareHeader: () => Gw,
    ShareIcon: () => Xw,
    ShareLanguagePicker: () => $w,
    ShareLinkButton: () => FT,
    ShareLinkIcon: () => qT,
    ShareLinkText: () => JT,
    ShareModal: () => Qw,
    ShareModalDialogCtn: () => Zw,
    ShareOptions: () => Mw,
    ShareShortUrl: () => IT,
    ShareText: () => Yw,
    ShareTitle: () => Nw,
    ShareTypeTitle: () => Bw,
    ShareURLCtn: () => PT,
    ShareURLTitle: () => LT,
    ShowcaseInfo: () => Fw,
    SocialButtons: () => zT,
    SteamButtons: () => RT,
    TW: () => HT,
    TooltipCtn: () => NT,
    VisBorder: () => GT,
    Visible: () => Uw,
    YIRShareCtn: () => Lw,
    default: () => $T,
  }),
  Mw = `GQ15KBYq0dM-`,
  Nw = `aXiQBfYGO9I-`,
  Pw = `QsTph6fo6tE-`,
  Fw = `MqMesN--4dY-`,
  Iw = `mPg8ksPIypA-`,
  Lw = `ql9xSqCdaH0-`,
  Rw = `j8A4NpxJ0t0-`,
  zw = `wzkr-U2Espw-`,
  Bw = `smzKi1RTbdQ-`,
  Vw = `PmXhnAChGR0-`,
  Hw = `F8tObD0Db8k-`,
  Uw = `_74rjTvdFGHA-`,
  Ww = `_3K3tDOC4GJc-`,
  Gw = `r3ltIfNjuPk-`,
  Kw = `PzQjhUmqibw-`,
  qw = `n1Fb28gGkQA-`,
  Jw = `IvgYPzwuDSc-`,
  Yw = `_2-Cr-SQJps0-`,
  Xw = `CnI2waDfQ34-`,
  Zw = `YKCweqawRAg-`,
  Qw = `WoxdMMqJPdU-`,
  $w = `xH2JulcKe14-`,
  eT = `UDsOCbvSZIU-`,
  tT = `Gr4dorQ7W5c-`,
  nT = `ANCmTxdRftQ-`,
  rT = `p0yOORO-3xk-`,
  iT = `v3ht7HUJu3M-`,
  aT = `DIelFHIZzhU-`,
  oT = `_7cpnCIhhrPY-`,
  sT = `_1sB-7CAJZ8k-`,
  cT = `xPVASClAx0k-`,
  lT = `MUHNnGqkOqY-`,
  uT = `vBdHL5mBGrg-`,
  dT = `Zhn0fcf8K0A-`,
  fT = `e1abu676--0-`,
  pT = `H-DDc-hfx8I-`,
  mT = `YH-nSsaJzMU-`,
  hT = `pOiTs551keM-`,
  gT = `IwfOPZqUlI0-`,
  _T = `J3x0rrHLezU-`,
  vT = `fmGqpqE4kNI-`,
  yT = `boHwEaOCYyc-`,
  bT = `IyLe07FQrvw-`,
  xT = `XJ0X2gf4Bj8-`,
  ST = `G3q0v1ojD1Y-`,
  CT = `qfIY3K5wcM0-`,
  wT = `_7c1acrIAHH4-`,
  TT = `wNE8ANE5TsM-`,
  ET = `cHPBGtpOoh8-`,
  DT = `W6T4-MeSpIc-`,
  OT = `hbAE9JcKwtk-`,
  kT = `OOKPlPQEH-w-`,
  AT = `a5nzDP5fAS8-`,
  jT = `OKLgRZL9G-8-`,
  MT = `YZ3SbPJqfpo-`,
  NT = `mhqjR9vpV54-`,
  PT = `vYxszMZbMu8-`,
  FT = `gCfLNYFfCkY-`,
  IT = `Fszxyt7mMys-`,
  LT = `LFvgTxoh4cM-`,
  RT = `O8FfPGGUfsk-`,
  zT = `DT0tk4O37yI-`,
  BT = `ICd7j4gYWCY-`,
  VT = `h96vh8Y0dDU-`,
  HT = `_0XH6IlZcmBQ-`,
  UT = `CJhunxWUcHo-`,
  WT = `Vpkqj7M1WBw-`,
  GT = `_7V5HmtHlzMQ-`,
  KT = `RsGMBAZHmro-`,
  qT = `uc6rSxuiYYU-`,
  JT = `_6S7z8D0l51A-`,
  YT = `W42-VaMVayE-`,
  XT = `-Lm3gVp9t28-`,
  ZT = `Bp9o640kQcU-`,
  QT = `F-nVb84xjt4-`,
  $T = {
    ShareOptions: Mw,
    ShareTitle: Nw,
    ShareColumns: Pw,
    ShowcaseInfo: Fw,
    ShareCtn: Iw,
    YIRShareCtn: Lw,
    ShareButton: Rw,
    PrivacyWarning: zw,
    ShareTypeTitle: Bw,
    ShareArea: Vw,
    SeeRewindButton: Hw,
    Visible: Uw,
    DropDownSizer: Ww,
    ShareHeader: Gw,
    DropdownButton: Kw,
    Error: `n1Fb28gGkQA-`,
    DropdownOption: Jw,
    ShareText: Yw,
    ShareIcon: Xw,
    ShareModalDialogCtn: Zw,
    ShareModal: Qw,
    ShareLanguagePicker: $w,
    LanguageLabel: eT,
    LangaugeDropdown: tT,
    CarouselCtn: nT,
    LoadingCtn: rT,
    PreviewImageCtn: iT,
    PreviewClickCtn: aT,
    PreviewAndIconCtn: oT,
    CloseIcon: sT,
    PreviewImage_1080x1080: cT,
    PreviewImage_1080x1920: lT,
    PreviewImage_1200x628: uT,
    ImageArrowCtn: dT,
    Arrow: fT,
    Left: pT,
    Right: mT,
    ArrowDisabled: hT,
    ImagesCtn: gT,
    CenterImage: _T,
    ImgAndPreviewCtn: vT,
    PreviewMask: yT,
    Peek: bT,
    RightPeak: xT,
    LeftPeak: ST,
    CenterImg: CT,
    PeakImg: wT,
    InteractButton: TT,
    InteractButtonIcon: ET,
    InteractButtonText: DT,
    CarouselHintCtn: OT,
    CarouselHint: kT,
    ActiveHint: AT,
    FormatHint: jT,
    FooterCtn: MT,
    TooltipCtn: NT,
    ShareURLCtn: PT,
    ShareLinkButton: FT,
    ShareShortUrl: IT,
    ShareURLTitle: LT,
    SteamButtons: RT,
    SocialButtons: zT,
    FeedBtn: BT,
    FB: VT,
    TW: HT,
    RD: UT,
    Disabled: WT,
    VisBorder: GT,
    MobileCtn: KT,
    ShareLinkIcon: qT,
    ShareLinkText: JT,
    ElementFadeIn: YT,
    BadgeBoxIntro: XT,
    BadgeBarFiller: ZT,
    Appear: QT,
  },
  eE = `0123456789abcdef`,
  tE = `bcdfghjkmnpqrtvw`;
function nE(e, t, n) {
  return Array.from(e, (e) => {
    let r = t.indexOf(e);
    return r >= 0 ? n[r] : e;
  }).join(``);
}
function rE(e) {
  return e ? nE(new Ii(e).GetAccountID().toString(16), eE, tE) : ``;
}
function iE(e) {
  let { steamid: t, nYear: n } = e,
    r = uv(),
    i = J();
  return j.logged_in
    ? !r && j.logged_in
      ? (0, U.jsx)(vo, {
          className: (0, Q.default)(Hw, i.SeeRewindButton),
          href: `${N.STORE_BASE_URL}replay/${j.steamid}/${n}?src=9`,
          children: R.Localize(`#YIR_SeeYourRewind`),
        })
      : (0, U.jsxs)(w, {
          className: Lw,
          children: [
            (0, U.jsx)(aE, { steamid: t, nYear: n }),
            (0, U.jsxs)(w, {
              className: Rw,
              onActivate: () => {
                ua((0, U.jsx)(lE, { steamid: t, nYear: n }), window, {
                  strTitle: Vl.Localize(`#Button_Share`),
                });
              },
              children: [
                (0, U.jsx)(Cl, { className: (0, Q.default)(Xw) }),
                (0, U.jsx)(`span`, {
                  className: (0, Q.default)(Yw),
                  children: Vl.Localize(`#Button_Share`),
                }),
              ],
            }),
          ],
        })
    : null;
}
function aE(e) {
  let { steamid: t, nYear: n } = e,
    [r, i] = (0, z.useState)(``),
    a = og(t, n),
    { mutateAsync: o } = sg(t, n),
    s = (0, z.useMemo)(() => a === 3 || a === 2, [a]),
    c = [
      { data: 1, label: R.Localize(`#YIR_ShareVisbility_Private`) },
      { data: 2, label: R.Localize(`#YIR_ShareVisbility_FriendsOnly`) },
      { data: 3, label: R.Localize(`#YIR_ShareVisbility_Public`) },
    ];
  return (0, U.jsxs)(w, {
    "flow-children": `column`,
    children: [
      (0, U.jsx)(`div`, {
        className: (0, Q.default)(zw, s ? Uw : ``),
        children: s
          ? R.Localize(`#YIR_ShareVisbility`)
          : R.Localize(`#YIR_ShareModal_DisabledShareTtp`),
      }),
      (0, U.jsx)(`div`, {
        className: Ww,
        children: (0, U.jsx)(Fc, {
          strDropDownButtonClassName: Kw,
          strDropDownClassName: Jw,
          rgOptions: c,
          selectedOption: a,
          onChange: async (e) => {
            if (e.data !== a) {
              let { eResult: t } = await o(e.data),
                n = t == 1 ? `` : oE(t);
              n && i(n);
            }
          },
        }),
      }),
      r && (0, U.jsx)(`div`, { className: `n1Fb28gGkQA-`, children: r }),
    ],
  });
}
function oE(e) {
  switch (e) {
    case 10:
      return `Servers are busy, please try again later`;
    default:
      return ``;
  }
}
function sE(e) {
  return `y${e % 100}`;
}
var cE = `l`;
function lE(e) {
  let { closeModal: t, steamid: n, nYear: r } = e,
    [i, a] = (0, z.useState)(),
    o = og(n, r),
    s = (0, z.useMemo)(() => o === 3 || o === 2, [o]),
    [c, l] = (0, z.useState)(ii(N.LANGUAGE)),
    u = (0, z.useMemo)(() => pi(c), [c]),
    d = rE(n),
    f = `https://s.team/${sE(r)}/${d}`,
    p = (0, z.useMemo)(() => {
      let e = new URL(f);
      return (e.searchParams.set(cE, u), e.href);
    }, [u, f]),
    m = () => {
      a(!0);
    };
  return i
    ? (0, U.jsx)(cn, { eventLink: p, closeModal: t })
    : (0, U.jsx)(Yr, {
        strDescription: ``,
        strTitle: R.Localize(`#YIR_ShareModal_Title`),
        onCancel: t,
        onOK: t,
        bAlertDialog: !0,
        modalClassName: Zw,
        children: (0, U.jsxs)(`div`, {
          className: Qw,
          children: [
            (0, U.jsx)(`div`, {
              className: $w,
              children: (0, U.jsx)(`div`, {
                className: tT,
                children: (0, U.jsx)(on, {
                  selectedLang: c,
                  fnOnLanguageChanged: l,
                  fnFilterLanguage: (e) => e !== 25,
                }),
              }),
            }),
            (0, U.jsx)(uE, { language: u, steamid: n, nYear: r, shareUrl: p }),
            (0, U.jsxs)(`div`, {
              className: MT,
              children: [
                (0, U.jsx)(aE, { steamid: n, nYear: r }),
                (0, U.jsx)(`div`, {
                  className: (0, Q.default)(GT, !s && `Vpkqj7M1WBw-`),
                  children: N.IN_MOBILE_WEBVIEW
                    ? (0, U.jsx)(hE, {
                        bCanShare: s,
                        shareUrl: p,
                        shareOnSteamActivityFeed: m,
                      })
                    : (0, U.jsx)(mE, {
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
function uE(e) {
  let { language: t, steamid: n, nYear: r, shareUrl: i } = e,
    [a, o] = (0, z.useState)(0),
    [s, c] = (0, z.useState)(!1),
    { isLoading: l, data: u } = Tg(n, r, t),
    d = u ? u.length - 1 : 0,
    f = `${N.BASE_URL_SHARED_CDN}social_sharing/`,
    p = (e) => {
      a > 0 && (o(a - 1), e.stopPropagation());
    },
    m = (e) => {
      a < d && (o(a + 1), e.stopPropagation());
    };
  return (
    tn(`ArrowLeft`, p),
    tn(`Left`, p),
    tn(`ArrowRight`, m),
    tn(`Right`, m),
    l
      ? (0, U.jsx)(`div`, {
          className: (0, Q.default)(nT, rT),
          children: (0, U.jsx)(rn, { position: `center` }),
        })
      : u
        ? (0, U.jsxs)(`div`, {
            className: nT,
            children: [
              s &&
                (0, U.jsx)(dE, {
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
              (0, U.jsxs)(`div`, {
                className: dT,
                children: [
                  (0, U.jsx)(`div`, {
                    className: (0, Q.default)(
                      fT,
                      pT,
                      a === 0 && `pOiTs551keM-`,
                    ),
                    onClick: p,
                    children: (0, U.jsx)(_r, { angle: 270 }),
                  }),
                  (0, U.jsx)(`div`, {
                    className: (0, Q.default)(
                      fT,
                      mT,
                      a === d && `pOiTs551keM-`,
                    ),
                    onClick: m,
                    children: (0, U.jsx)(_r, { angle: 90 }),
                  }),
                  (0, U.jsxs)(`div`, {
                    className: gT,
                    children: [
                      (0, U.jsx)(`div`, {
                        className: (0, Q.default)(bT, ST),
                        children:
                          a !== 0 &&
                          (0, U.jsx)(`img`, {
                            alt: ``,
                            className: `_7c1acrIAHH4-`,
                            src: `${f}${u[a - 1].url_path}`,
                          }),
                      }),
                      (0, U.jsx)(`div`, {
                        className: _T,
                        children: (0, U.jsxs)(`div`, {
                          className: vT,
                          children: [
                            (0, U.jsx)(`div`, {
                              onClick: (e) => {
                                (c(!0), e.stopPropagation());
                              },
                              className: yT,
                              children: R.Localize(
                                `#YIR_ShareModal_FullscreenPreview`,
                              ),
                            }),
                            (0, U.jsx)(`img`, {
                              alt: ``,
                              className: CT,
                              src: `${f}${u[a].url_path}`,
                            }),
                          ],
                        }),
                      }),
                      (0, U.jsx)(`div`, {
                        className: (0, Q.default)(bT, xT),
                        children:
                          a !== d &&
                          (0, U.jsx)(`img`, {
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
                ? (0, U.jsx)(pE, {
                    imageUrl: `${f}${u[a].url_path}`,
                    shareUrl: i,
                  })
                : N.IN_CLIENT
                  ? null
                  : (0, U.jsx)(fE, { imageUrl: `${f}${u[a].url_path}` }),
              (0, U.jsx)(`div`, {
                className: OT,
                children: u.map((e, t) =>
                  (0, U.jsx)(
                    `div`,
                    { className: (0, Q.default)(kT, t === a ? AT : null) },
                    `${t}_hint`,
                  ),
                ),
              }),
              (0, U.jsx)(`div`, {
                className: jT,
                children: R.Localize(
                  `#YIR_ShareModal_ImageCaption_${u[a].name}`,
                ),
              }),
            ],
          })
        : (0, U.jsx)(`div`, {
            className: (0, Q.default)(nT, rT),
            children: (0, U.jsx)(`div`, {
              children: R.Localize(`#YIR_ShareModal_FailedToGenerateImages`),
            }),
          })
  );
}
function dE(e) {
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
    tn(`Escape`, a),
    tn(`Esc`, a),
    (0, U.jsx)(`div`, {
      className: iT,
      children: (0, U.jsx)(`div`, {
        className: aT,
        onClick: a,
        children: (0, U.jsxs)(`div`, {
          className: oT,
          children: [
            (0, U.jsx)(`div`, { className: sT, children: (0, U.jsx)($n, {}) }),
            (0, U.jsx)(`div`, {
              className: (0, Q.default)(fT, pT, t === 0 && `pOiTs551keM-`),
              onClick: r,
              children: (0, U.jsx)(_r, { angle: 270 }),
            }),
            (0, U.jsx)(`div`, {
              className: (0, Q.default)(fT, mT, t === n && `pOiTs551keM-`),
              onClick: i,
              children: (0, U.jsx)(_r, { angle: 90 }),
            }),
            (0, U.jsx)(`img`, {
              alt: ``,
              className: jw[`PreviewImage_${o}`],
              src: s,
            }),
          ],
        }),
      }),
    })
  );
}
function fE(e) {
  return (0, U.jsxs)(`div`, {
    className: TT,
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
      (0, U.jsx)(bo, { className: ET }),
      (0, U.jsx)(`span`, {
        className: (0, Q.default)(DT),
        children: R.Localize(`#YIR_ShareModal_SaveImage`),
      }),
    ],
  });
}
function pE(e) {
  let { imageUrl: t, shareUrl: n } = e;
  return (0, U.jsxs)(`div`, {
    className: TT,
    onClick: () => {
      let e = Reflect.get(window, `ReactNativeWebView`);
      if (e?.postMessage) {
        let r = {
          event_name: `shareimage`,
          link: t,
          url: t,
          subject: R.Localize(`#YIR_ShareModal_MobileSubject`),
          message: n,
          title: R.Localize(`#YIR_ShareModal_MobileMessage`),
        };
        e.postMessage(JSON.stringify(r));
      }
    },
    children: [
      (0, U.jsx)(Cl, { className: ET }),
      (0, U.jsx)(`span`, {
        className: (0, Q.default)(DT),
        children: R.Localize(`#YIR_ShareModal_ShareImage`),
      }),
    ],
  });
}
function mE(e) {
  let {
      bCanShare: t,
      shareUrl: n,
      shortAccountCode: r,
      language: i,
      nYear: a,
      shareOnSteamActivityFeed: o,
    } = e,
    [s, c] = (0, z.useState)(!1);
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(`div`, {
        className: LT,
        children: R.Localize(`#YIR_ShareModal_YourLink`),
      }),
      (0, U.jsxs)(`div`, {
        className: PT,
        children: [
          (0, U.jsx)(`div`, { className: IT, children: n }),
          (0, U.jsxs)(`div`, {
            className: (0, Q.default)(FT),
            onClick: () => {
              (navigator.clipboard.writeText(n), c(!0));
            },
            children: [
              (0, U.jsx)(Cl, { className: qT }),
              (0, U.jsx)(`span`, {
                className: (0, Q.default)(JT),
                children: R.Localize(
                  s
                    ? `#YIR_ShareModal_CopyLink_Success`
                    : `#YIR_ShareModal_CopyLink`,
                ),
              }),
            ],
          }),
        ],
      }),
      (0, U.jsxs)(`div`, {
        className: (0, Q.default)(zT, RT),
        children: [
          (0, U.jsxs)(`div`, {
            onClick: o,
            className: (0, Q.default)(FT, BT),
            children: [
              (0, U.jsx)(Ac, { className: qT }),
              (0, U.jsx)(`span`, {
                className: (0, Q.default)(JT),
                children: R.Localize(`#YIR_ShareModal_ShareOnFriendsActivity`),
              }),
            ],
          }),
          (0, U.jsxs)(`a`, {
            href: `${N.COMMUNITY_BASE_URL}profiles/${j.steamid}/edit/showcases`,
            className: (0, Q.default)(FT, BT),
            children: [
              (0, U.jsx)(jn, { className: qT }),
              (0, U.jsx)(`span`, {
                className: (0, Q.default)(JT),
                children: R.Localize(`#YIR_ShareModal_AddShowcase`),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function hE(e) {
  let { bCanShare: t, shareUrl: n, shareOnSteamActivityFeed: r } = e;
  return (0, U.jsx)(U.Fragment, {
    children: (0, U.jsxs)(`div`, {
      className: KT,
      children: [
        (0, U.jsxs)(`div`, {
          className: (0, Q.default)(FT, !t && `Vpkqj7M1WBw-`),
          onClick: () => {
            let e = Reflect.get(window, `ReactNativeWebView`);
            if (e?.postMessage) {
              let t = {
                event_name: `share`,
                link: n,
                url: n,
                subject: R.Localize(`#YIR_ShareModal_MobileSubject`),
                message: R.Localize(`#YIR_ShareModal_MobileMessage`),
                title: R.Localize(`#YIR_ShareModal_MobileMessage`),
              };
              e.postMessage(JSON.stringify(t));
            }
          },
          children: [
            (0, U.jsx)(Cl, { className: qT }),
            (0, U.jsx)(`span`, {
              className: (0, Q.default)(JT),
              children: R.Localize(`#YIR_ShareModal_ShareLink`),
            }),
          ],
        }),
        (0, U.jsxs)(`div`, {
          onClick: r,
          className: (0, Q.default)(FT, !t && `Vpkqj7M1WBw-`),
          children: [
            (0, U.jsx)(Ac, { className: qT }),
            (0, U.jsx)(`span`, {
              className: (0, Q.default)(JT),
              children: R.Localize(`#YIR_ShareModal_ShareOnFriendsActivity`),
            }),
          ],
        }),
      ],
    }),
  });
}
function gE(e) {
  return e >= 2024;
}
function _E(e) {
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
    f = (0, z.useMemo)(() => u.slice(0, 5), [u]),
    { data: p } = Ag((0, z.useMemo)(() => f.map((e) => e.appid), [f])),
    m = f
      .map((e, t) =>
        p?.has(e.appid)
          ? (0, U.jsx)(
              kE,
              { gameStat: e, gridClass: `Game${t}` },
              `${t}_${e.appid}`,
            )
          : null,
      )
      .filter((e) => e !== null),
    h = [
      yE(s, t),
      SE(n, r),
      bE(n, l, gE(n) ? t.GetPreviousYearSummary()?.longest_streak : void 0),
    ].filter((e) => e !== null),
    g = (0, U.jsx)(
      wE,
      {
        rgGamesLength: o.length,
        nNewGames: c,
        nDemoPlayed: i,
        nPlaytestPlayed: a,
        nYear: t.GetYear(),
        nPreviousYearsGames: gE(n)
          ? t.GetPreviousYearSummary()?.games_played
          : void 0,
      },
      `overview`,
    );
  return (0, U.jsx)($, {
    children: (0, U.jsxs)(`div`, {
      className: (0, Q.default)(X, Uv),
      children: [
        (0, U.jsx)(CE, {
          rgGamesLength: o.length,
          nNewGames: c,
          totalAchievementUnlocked: s,
          nTotalPlaytimeSeconds: r.total_playtime_seconds || 0,
          nTotalPercentagePlaytimex100: r.total_playtime_percentagex100,
        }),
        o.length !== 1 &&
          (0, U.jsx)(U.Fragment, {
            children: (0, U.jsxs)(`div`, {
              className: `xJQGByL-21g-`,
              children: [
                (0, U.jsx)(`div`, {
                  className: `bXtzee8AefM-`,
                  children: d(`#YIR_YourSummary_SubTitle`),
                }),
                (0, U.jsx)(vE, { overview: g, statFillers: h, gameFillers: m }),
              ],
            }),
          }),
      ],
    }),
  });
}
function vE(e) {
  let { statFillers: t, gameFillers: n, overview: r } = e;
  return n.length > 2 && t.length > 1
    ? (0, U.jsx)(`div`, {
        className: Kv,
        children: [r, t[0], t[1], n[0], n[1], n[2]],
      })
    : n.length > 1 && t.length > 2
      ? (0, U.jsx)(`div`, {
          className: Kv,
          children: [r, t[1], t[2], t[0], n[0], n[1]],
        })
      : t.length == 1 && n.length > 3
        ? (0, U.jsx)(`div`, {
            className: Kv,
            children: [r, t[0], n[0], n[1], n[2], n[3]],
          })
        : n.length > 1
          ? (0, U.jsx)(`div`, { className: qv, children: [r, n[0], n[1]] })
          : null;
}
function yE(e, t) {
  return e > 0
    ? (0, U.jsx)(EE, { userYearInReview: t }, `totalAchievements`)
    : null;
}
function bE(e, t, n) {
  return t &&
    typeof t.longest_consecutive_days == `number` &&
    typeof n == `number` &&
    t.longest_consecutive_days <= 1 &&
    n <= 1
    ? null
    : t &&
        typeof t.longest_consecutive_days == `number` &&
        t.longest_consecutive_days > 0 &&
        !Ih()
      ? (0, U.jsx)(
          DE,
          { oLongestStreak: t, nYear: e, nPrevLongestStreamDays: n },
          `longestStreak`,
        )
      : null;
}
var xE = 1e3;
function SE(e, t) {
  let n = t.controller_playtime_percentagex100 + t.deck_playtime_percentagex100,
    r =
      t.total_playtime_percentagex100 -
      t.controller_playtime_percentagex100 -
      t.vr_playtime_percentagex100 -
      t.deck_playtime_percentagex100;
  return n < xE || r < xE
    ? null
    : (0, U.jsx)(OE, { oTotalStats: t, nYear: e }, `hardwareTime`);
}
function CE(e) {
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
    (0, U.jsx)(`div`, { className: Bv, children: s })
  );
}
function wE(e) {
  let t = fv(),
    {
      rgGamesLength: n,
      nNewGames: r,
      nDemoPlayed: i,
      nPlaytestPlayed: a,
      nYear: o,
      nPreviousYearsGames: s,
    } = e,
    c = J(),
    l = UC(`bg_2023.svg`),
    u;
  return (
    n > 99999 ? (u = Dy) : n > 99 && (u = Ey),
    (0, U.jsx)(`div`, {
      className: (0, Q.default)(Gv, c.SummaryCtnShadow),
      children: (0, U.jsxs)(`div`, {
        className: (0, Q.default)(ay, Jv, c.GridItem, Qv, c.SummaryCtn),
        children: [
          (0, U.jsx)(`div`, { className: oy }),
          (0, U.jsx)(`div`, {
            className: (0, Q.default)($v, _y),
            style: { backgroundImage: `url(${l})` },
          }),
          (0, U.jsxs)(`div`, {
            className: yy,
            children: [
              (0, U.jsx)(`div`, {
                className: Fv,
                children: R.LocalizeReact(
                  `#YearInReview_SteamRewindHeader`,
                  (0, U.jsx)(`span`, {
                    className: (0, Q.default)(Rv, c.UserName),
                    children: R.Localize(`#YearInReview_PossessiveUserName`, t),
                  }),
                  Vl.Localize(`#date_year`, o),
                ),
              }),
              (0, U.jsxs)(`div`, {
                className: (0, Q.default)(Sy, xy),
                children: [
                  (0, U.jsx)(`div`, {
                    className: (0, Q.default)(ny, u),
                    children: D(n),
                  }),
                  (0, U.jsx)(`div`, {
                    className: Ty,
                    children: R.LocalizePlural(`#YIR_YourSummary_Games`, n),
                  }),
                  (0, U.jsx)(TE, {
                    strTokenPrefix: `#YIR_YourSummary_PrevYear_Game`,
                    nCurValue: n,
                    nPrevValue: s,
                  }),
                ],
              }),
            ],
          }),
          (0, U.jsxs)(`div`, {
            className: Cy,
            children: [
              !!r &&
                (0, U.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, U.jsx)(`div`, {
                      className: `ERwgqbs67Y0-`,
                      children: D(r),
                    }),
                    (0, U.jsx)(`div`, {
                      className: `Ro3m9drEqnI-`,
                      children: R.LocalizePlural(
                        `#YIR_YourSummary_GamesFirst`,
                        r,
                      ),
                    }),
                  ],
                }),
              !!i &&
                (0, U.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, U.jsx)(`div`, {
                      className: `ERwgqbs67Y0-`,
                      children: D(i),
                    }),
                    (0, U.jsx)(`div`, {
                      className: `Ro3m9drEqnI-`,
                      children: R.LocalizePlural(`#YIR_YourSummary_Demos`, i),
                    }),
                  ],
                }),
              !!a &&
                (0, U.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, U.jsx)(`div`, {
                      className: `ERwgqbs67Y0-`,
                      children: D(a),
                    }),
                    (0, U.jsx)(`div`, {
                      className: `Ro3m9drEqnI-`,
                      children: R.LocalizePlural(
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
function TE(e) {
  let { strTokenPrefix: t, nCurValue: n, nPrevValue: r } = e;
  if (r != null && r !== 0 && n !== 0)
    return n == r
      ? null
      : n < r
        ? (0, U.jsxs)(`div`, {
            className: ky,
            children: [
              (0, U.jsx)(`div`, { className: (0, Q.default)(Ay, Ny) }),
              (0, U.jsx)(`div`, {
                className: jy,
                children: R.LocalizePlural(`${t}Less`, r - n, D(r - n)),
              }),
            ],
          })
        : (0, U.jsxs)(`div`, {
            className: ky,
            children: [
              (0, U.jsx)(`div`, { className: (0, Q.default)(Ay, My) }),
              (0, U.jsx)(`div`, {
                className: jy,
                children: R.LocalizePlural(`${t}More`, n - r, D(n - r)),
              }),
            ],
          });
}
function EE(e) {
  let { userYearInReview: t } = e,
    n = t.GetPlayTimeStats().summary_stats;
  t.GetFilteredGameSummary();
  let r = t.GetYear(),
    i = J();
  if (!n) return null;
  let a = t.GetAchievementSets(),
    o = a && a.total_sets > 0,
    s = UC(`achievement_grid_02.webp`),
    c;
  return (
    typeof n.total_achievements == `number` && n.total_achievements > 99999
      ? (c = Dy)
      : typeof n.total_achievements == `number` &&
        n.total_achievements > 99 &&
        (c = Ey),
    (0, U.jsx)(`div`, {
      className: (0, Q.default)(Gv, i.SummaryCtnShadow),
      children: (0, U.jsxs)(`div`, {
        className: (0, Q.default)(
          ay,
          Jv,
          i.GridItem,
          vy,
          void 0,
          i.SummaryCtn,
          i.AchievementBlock,
        ),
        children: [
          (0, U.jsx)(`div`, { className: oy }),
          (0, U.jsx)(`div`, {
            className: (0, Q.default)($v, _y),
            style: { backgroundImage: `url(${s})` },
          }),
          (0, U.jsxs)(`div`, {
            className: (0, Q.default)(Sy, ty),
            children: [
              (0, U.jsx)(`div`, {
                className: (0, Q.default)(ny, c),
                children: D(n.total_achievements),
              }),
              (0, U.jsx)(`div`, {
                className: Ty,
                children: R.LocalizePlural(
                  `#YIR_YourSummary_Achievement`,
                  n.total_achievements,
                ),
              }),
              (0, U.jsx)(TE, {
                strTokenPrefix: `#YIR_YourSummary_PrevYear_Ach`,
                nCurValue: n.total_achievements,
                nPrevValue: gE(r)
                  ? t.GetPreviousYearSummary()?.unlocked_achievements
                  : void 0,
              }),
            ],
          }),
          (0, U.jsxs)(`div`, {
            className: gy,
            children: [
              !o &&
                (0, U.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, U.jsx)(`div`, {
                      className: (0, Q.default)(`ERwgqbs67Y0-`),
                      children: D(n.total_games_with_achievements || 0),
                    }),
                    (0, U.jsx)(`div`, {
                      className: `Ro3m9drEqnI-`,
                      children: R.LocalizePlural(
                        `#YIR_YourSummary_Achievement_Games`,
                        n.total_games_with_achievements,
                      ),
                    }),
                  ],
                }),
              (0, U.jsxs)(`div`, {
                className: Sy,
                children: [
                  (0, U.jsx)(`div`, {
                    className: ny,
                    children: D(n.total_rare_achievements || 0),
                  }),
                  (0, U.jsx)(`div`, {
                    className: Ty,
                    children: R.LocalizePlural(
                      `#YIR_YourSummary_Achievement_Rare`,
                      n.total_rare_achievements,
                    ),
                  }),
                ],
              }),
              o &&
                (0, U.jsxs)(`div`, {
                  className: `-DExq33nuLc-`,
                  children: [
                    (0, U.jsx)(`div`, {
                      className: `ERwgqbs67Y0-`,
                      children: D(a.total_sets),
                    }),
                    (0, U.jsx)(`div`, {
                      className: `Ro3m9drEqnI-`,
                      children: R.Localize(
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
function DE(e) {
  let { oLongestStreak: t, nPrevLongestStreamDays: n } = e,
    r = t.rtime_start ?? 0,
    i = t.longest_consecutive_days ?? 0,
    a = gv(),
    o = a(r),
    s = a(r + i * 24 * 60 * 60),
    c = J();
  if (Ih()) return null;
  let l = UC(`streak_bg.jpg`);
  return (0, U.jsx)(`div`, {
    className: (0, Q.default)(Gv, c.SummaryCtnShadow),
    children: (0, U.jsxs)(`div`, {
      className: (0, Q.default)(
        ay,
        Jv,
        c.GridItem,
        ey,
        c.SummaryCtn,
        c.StreakBlock,
      ),
      children: [
        (0, U.jsx)(`div`, { className: oy }),
        (0, U.jsx)(`div`, {
          className: (0, Q.default)($v, _y),
          style: { backgroundImage: `url(${l})` },
        }),
        (0, U.jsxs)(`div`, {
          className: (0, Q.default)(Sy, ty),
          children: [
            (0, U.jsx)(`div`, {
              className: ny,
              children: R.LocalizePlural(
                `#YIR_Game_LongestStreak_DaysPlayed`,
                i,
              ),
            }),
            (0, U.jsx)(`div`, {
              className: Ty,
              children: R.Localize(`#YIR_YourSummary_Stat_Streak`),
            }),
            (0, U.jsx)(`div`, {
              className: Oy,
              children: R.Localize(
                `#YIR_Game_LongestStreak_FromDateToDate`,
                o,
                s,
              ),
            }),
            (0, U.jsx)(TE, {
              strTokenPrefix: `#YIR_YourSummary_PrevYear_Day`,
              nCurValue: i,
              nPrevValue: n,
            }),
          ],
        }),
        (0, U.jsx)(`div`, {
          className: gy,
          children: (0, U.jsxs)(`div`, {
            className: (0, Q.default)(Sy, wy),
            children: [
              (0, U.jsx)(`div`, {
                className: ny,
                children: D(t.streak_games.length),
              }),
              (0, U.jsx)(`div`, {
                className: Ty,
                children: R.LocalizePlural(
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
function OE(e) {
  let { oTotalStats: t, nYear: n } = e,
    r = mv(
      t.total_playtime_percentagex100 -
        t.controller_playtime_percentagex100 -
        t.vr_playtime_percentagex100 -
        t.deck_playtime_percentagex100,
    ),
    i = t.controller_playtime_percentagex100 + t.deck_playtime_percentagex100,
    a = mv(i),
    o = UC(`keyboard.png?v=3`),
    s = UC(`controllers.png?v=2`),
    c = J(),
    l,
    u,
    d;
  return (
    Math.floor(i / 100) < 40
      ? ((l = 40), (u = fy), (d = py))
      : Math.floor(i / 100) > 60
        ? ((l = 60), (u = py), (d = fy))
        : (l = i / 100),
    (0, U.jsx)(`div`, {
      className: (0, Q.default)(Gv, c.SummaryCtnShadow),
      children: (0, U.jsxs)(`div`, {
        className: (0, Q.default)(
          sy,
          ay,
          Jv,
          c.GridItem,
          ry,
          c.SummaryCtn,
          c.HardwareBlock,
        ),
        children: [
          (0, U.jsx)(`div`, { className: oy }),
          (0, U.jsxs)(`div`, {
            className: cy,
            children: [
              (0, U.jsxs)(`div`, {
                className: ly,
                children: [
                  (0, U.jsx)(`div`, {
                    className: $v,
                    style: { background: `url(${o}) bottom` },
                  }),
                  (0, U.jsx)(`div`, {
                    className: (0, Q.default)(uy, d),
                    children: r,
                  }),
                  (0, U.jsx)(`div`, {
                    className: (0, Q.default)(my, d),
                    children: R.Localize(`#YIR_HowYouPlayed_Keyboard_Generic`),
                  }),
                ],
              }),
              (0, U.jsxs)(`div`, {
                className: dy,
                style: { height: l + `%` },
                children: [
                  (0, U.jsx)(`div`, {
                    className: $v,
                    style: { background: `url(${s}) top` },
                  }),
                  (0, U.jsx)(`div`, {
                    className: (0, Q.default)(uy, u),
                    children: a,
                  }),
                  (0, U.jsx)(`div`, {
                    className: (0, Q.default)(my, u),
                    children: R.Localize(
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
function kE(e) {
  let { gameStat: t, gridClass: n } = e,
    { appid: r } = t,
    { item: i } = kg(r),
    a = wv(0, [r]),
    o = J();
  if (!i) return null;
  let s = Hl(i.assets, `library_hero`),
    c = Math.trunc(t.stats.total_sessions);
  return (0, U.jsx)(`div`, {
    className: (0, Q.default)(Gv, o.SummaryCtnShadow),
    children: (0, U.jsxs)(`div`, {
      className: (0, Q.default)(ay, Jv, o.GridItem, Dv[n], o.SummaryCtn, o[n]),
      onClick: a,
      children: [
        (0, U.jsx)(`div`, { className: oy }),
        (0, U.jsx)(`div`, {
          className: (0, Q.default)($v, o.BackgroundImage),
          style: { backgroundImage: `url(${s})` },
        }),
        (0, U.jsx)(`div`, { className: hy, children: i.info.name }),
        (0, U.jsxs)(`div`, {
          className: gy,
          children: [
            (0, U.jsx)(AE, {
              percentVal: t.stats.total_playtime_percentagex100,
              subToken: `#YIR_Game_PlayStat`,
            }),
            (0, U.jsxs)(`div`, {
              className: Sy,
              children: [
                (0, U.jsx)(`div`, { className: ny, children: D(c) }),
                (0, U.jsx)(`div`, {
                  className: Ty,
                  children: R.Localize(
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
function AE(e) {
  let { percentVal: t, subToken: n, className: r } = e,
    i = mv(t),
    a = `${n}_Percent`;
  return (0, U.jsxs)(`div`, {
    className: (0, Q.default)(Sy, r),
    children: [
      (0, U.jsx)(`div`, { className: ny, children: i }),
      (0, U.jsx)(`div`, { className: Ty, children: R.Localize(a) }),
    ],
  });
}
var jE = `VliP-d3rrOA-`,
  ME = `ljhBLkfoQoA-`,
  NE = `LpT4rH42gQA-`,
  PE = `_0KyNXUd2ye8-`,
  FE = `XVKp9D8UO7c-`,
  IE = `RY2J6XyyEuM-`,
  LE = `yaLK-z4T8sw-`;
yC();
var RE = z.memo(function (e) {
    let { data: t, topMonthlyAppsAndRanks: n } = e,
      r = J(),
      i = (0, z.useCallback)((e, n) => (t[n]?.date ? kc(t[n].date) : ``), [t]),
      a = (0, z.useRef)(void 0);
    return (0, U.jsxs)(Xp, {
      responsive: !0,
      style: { width: `100%`, height: `100%` },
      data: t,
      margin: { top: 25, left: 0, right: 0, bottom: 0 },
      barGap: 30,
      children: [
        (0, U.jsx)(gt, { vertical: !1, stroke: `#a0aab6` }),
        (0, U.jsx)(vt, {
          tickFormatter: mv,
          tick: { fill: `white` },
          axisLine: !0,
        }),
        (0, U.jsx)(g, {
          wrapperStyle: { outline: `none` },
          allowEscapeViewBox: { x: !1, y: !0 },
          isAnimationActive: !1,
          offset: 0,
          content: (e) =>
            (0, U.jsx)(BE, {
              active: e.active,
              payload: e.payload,
              hoveredBarIDRef: a,
            }),
        }),
        (0, U.jsx)(Te, {
          barSize: 60,
          dataKey: `topPlayedPercentBreakdownPerMonth.${Wh}`,
          name: Wh,
          stackId: `a`,
          fill: r.monthOthersColor,
          onMouseEnter: () => (a.current = Wh),
          onMouseOut: () => (a.current = void 0),
        }),
        n.map((e, t) =>
          (0, U.jsx)(
            Te,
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
        (0, U.jsx)(v, {
          interval: 0,
          tick: (0, U.jsx)(KE, {}),
          tickFormatter: i,
        }),
      ],
    });
  }),
  zE = 7;
function BE(e) {
  let { active: t, payload: n, hoveredBarIDRef: r } = e,
    i = J(),
    a = Y();
  if (t && n && n.length) {
    let e = n[0].payload.date.getUTCMonth(),
      t = R.Localize(`#YIR_MonthlyCharts_MonthNoun_${e + 1}`),
      o = n[0].payload.topPlayedPercentBreakdownPerMonth[Uh],
      s = Object.keys(n[0].payload.otherPlayedPercentBreakdownForMonth),
      c = n[0].payload.topPlayedRelativePercentBreakdownForMonth,
      l = n.find((e) => e.name === r.current),
      u = l?.name === Wh,
      d = n
        .map((e) => {
          let r = e.name,
            i = c[e.name];
          if (r === `percentOtherGamesRelativeMonth`) {
            let a = u && n.length == 1;
            return (0, U.jsxs)(
              z.Fragment,
              {
                children: [
                  !a &&
                    (0, U.jsx)(`div`, {
                      className: (0, Q.default)(e === l && `QlEkl-Bj9Tk-`),
                      children: JE(
                        i,
                        t,
                        `#YIR_MonthlyCharts_OtherGamesTooltip`,
                      ),
                    }),
                  u &&
                    s
                      .slice(0, zE)
                      .map((e) =>
                        (0, U.jsx)(
                          UE,
                          { appId: e, className: `QlEkl-Bj9Tk-` },
                          e,
                        ),
                      ),
                  u &&
                    s.length > zE &&
                    (0, U.jsx)(`div`, {
                      className: `QlEkl-Bj9Tk-`,
                      children: R.Localize(
                        `#YIR_MonthlyCharts_OtherGamesTooltip_AndMore`,
                        s.length - zE,
                      ),
                    }),
                ],
              },
              r,
            );
          }
          return e.value
            ? (0, U.jsx)(
                WE,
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
    return (0, U.jsxs)(Pr, {
      style: { "--hovered-color": l?.color ?? i.monthOthersColor },
      className: jE,
      children: [
        (0, U.jsx)(`div`, {
          className: ME,
          children: JE(o, t, `#YIR_MonthlyCharts_PlayedTotalTooltip`),
        }),
        (0, U.jsxs)(`div`, {
          className: NE,
          children: [
            (0, U.jsx)(`div`, {
              className: FE,
              children:
                l &&
                (0, U.jsxs)(U.Fragment, {
                  children: [
                    !u && (0, U.jsx)(HE, { appId: l.name }),
                    u && (0, U.jsx)(VE, { appIds: s.slice(0, 7) }),
                  ],
                }),
            }),
            (0, U.jsxs)(`div`, {
              className: PE,
              children: [
                !f &&
                  (0, U.jsxs)(U.Fragment, {
                    children: [
                      (0, U.jsx)(`div`, {
                        children: R.Localize(
                          `#YIR_MonthlyCharts_PlayedSubtitleTooltip`,
                        ),
                      }),
                      d,
                    ],
                  }),
                f &&
                  l &&
                  (0, U.jsxs)(U.Fragment, {
                    children: [
                      (0, U.jsx)(`div`, {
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
function VE({ appIds: e }) {
  return (0, U.jsx)(`div`, {
    className: IE,
    children: e?.map((t, n) =>
      (0, U.jsx)(
        HE,
        { appId: t, style: { zIndex: e.length - n, "--stack-position": n } },
        t,
      ),
    ),
  });
}
function HE({ appId: e, style: t }) {
  let { item: n } = kg(parseInt(e));
  if (!n?.assets) return null;
  let r = Hl(n.assets, `library_capsule`) || Ug;
  return (0, U.jsx)(`img`, { alt: ``, style: t, className: LE, src: r });
}
function UE({ appId: e, className: t }) {
  let { item: n } = kg(parseInt(e));
  return n
    ? (0, U.jsx)(`div`, { className: t, children: n.info.name }, e)
    : null;
}
function WE(e) {
  let { appId: t, className: n, value: r, date: i } = e,
    { item: a } = kg(parseInt(t));
  return a
    ? (0, U.jsx)(
        `div`,
        {
          className: n,
          children: JE(
            r,
            i,
            `#YIR_MonthlyCharts_TopPlayedTooltip`,
            (0, U.jsx)(`b`, { children: a.info.name }),
          ),
        },
        t,
      )
    : null;
}
var GE = z.memo(function (e) {
  let { data: t, name: n, color: r } = e,
    i = J(),
    a = (0, z.useCallback)((e, n) => (t[n]?.date ? kc(t[n].date) : ``), [t]),
    [o, s] = (0, z.useState)(!1);
  (0, z.useEffect)(() => {
    s(document.documentElement.matches(`:dir(rtl)`));
  }, []);
  let c = `left`;
  return (
    o && (c = `right`),
    (0, U.jsxs)(Xp, {
      responsive: !0,
      style: { width: `100%`, height: `100%` },
      data: t,
      margin: { top: 25, left: 0, right: 0, bottom: 0 },
      barGap: 30,
      children: [
        (0, U.jsx)(g, {
          wrapperStyle: {
            outline: `1px solid ` + (r ?? i.chartAccentColorAlt),
          },
          allowEscapeViewBox: { x: !1, y: !0 },
          reverseDirection: { x: o, y: !1 },
          isAnimationActive: !1,
          content: (e) =>
            (0, U.jsx)(qE, { active: e.active, payload: e.payload, name: n }),
        }),
        (0, U.jsx)(gt, { vertical: !1, stroke: `#a0aab6` }),
        (0, U.jsx)(vt, {
          tickFormatter: mv,
          tick: { fill: `white` },
          axisLine: !0,
          orientation: c,
        }),
        (0, U.jsx)(Te, {
          barSize: 60,
          dataKey: `percent`,
          fill: r ?? i.chartAccentColorAlt,
        }),
        (0, U.jsx)(v, {
          interval: 0,
          tick: (0, U.jsx)(KE, { bRTL: o }),
          tickFormatter: a,
          color: `#ffffff`,
          reversed: o,
        }),
      ],
    })
  );
});
function KE(e) {
  let { x: t, y: n, payload: r, bRTL: i } = e,
    a = e.tickFormatter(r.value, r.index),
    o = `end`,
    s = `rotate(-35)`;
  return (
    i && ((o = `start`), (s = `rotate(35)`)),
    (0, U.jsx)(`g`, {
      transform: `translate(${t},${n})`,
      children: (0, U.jsx)(`text`, {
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
function qE(e) {
  let { active: t, payload: n, name: r } = e,
    i = J(),
    a = n[0];
  if (t && a?.value) {
    let e = a.payload.date.getUTCMonth(),
      t = R.Localize(`#YIR_MonthlyCharts_MonthNoun_${e + 1}`),
      n = a.value;
    return (0, U.jsx)(Pr, {
      style: { background: `#0e1014` },
      children: (0, U.jsx)(
        `div`,
        {
          style: { color: i.chartAccentColor },
          children: R.LocalizeReact(
            `#YIR_MonthlyCharts_TopPlayedGameTooltip_Percent`,
            (0, U.jsx)(`b`, { children: mv(n) }),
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
function JE(e, t, n, ...r) {
  let i = `${n}_Percent`;
  return R.LocalizeReact(i, (0, U.jsx)(`b`, { children: mv(e) }), t, ...r);
}
var YE = `Md96G4kZDAE-`;
function XE(e) {
  let { userYearInReview: t } = e,
    n = Y(),
    r = t.GetChartMonthlyData(),
    i = t.GetTopGameIdsAndRanks(),
    a = t.GetPlayTimeStats().games?.length ?? 0;
  return (0, U.jsx)(`div`, {
    className: YE,
    children:
      a > 1 &&
      (0, U.jsxs)($, {
        className: void 0,
        children: [
          (0, U.jsx)(`div`, {
            className: `jKX9urC1MxY-`,
            children: n(`#YIR_MonthlyCharts_Title`),
          }),
          (0, U.jsx)(`div`, {
            className: `-q3HKBZo0Fg-`,
            children: (0, U.jsx)(`div`, {
              className: `J-KteziHcsY-`,
              children: (0, U.jsx)(RE, { data: r, topMonthlyAppsAndRanks: i }),
            }),
          }),
        ],
      }),
  });
}
var ZE = 2022,
  QE = `_2fXTkYFuLL0-`,
  $E = `_5hU6-LHkC9I-`,
  eD = `zDLaFJWW2Nk-`,
  tD = `N5WJoNh0dWc-`,
  nD = `JIuGrMQYevI-`,
  rD = `WzRwXnpcz6g-`,
  iD = `_4AJ91mlqTEg-`,
  aD = `OetAU-ImB-A-`,
  oD = `qRqoeOi-LW0-`,
  sD = `wlHDLgvcDaY-`,
  cD = `_7HxW8ABT2Qw-`,
  lD = `_1XiF5sig4jA-`;
function uD(e) {
  let { appid: t, userYearInReview: n } = e,
    r = mg(t);
  return !r || !((r?.achievements?.length ?? 0) > 0)
    ? null
    : (0, U.jsx)(P, {
        children: (0, z.createElement)(dD, {
          ...e,
          key: `achievementunlucklist_` + t,
          userUnlockedAchievements: r,
        }),
      });
}
function dD(e) {
  let {
      appid: t,
      userYearInReview: n,
      bBlurContent: r,
      userUnlockedAchievements: i,
    } = e,
    [a, o] = (0, z.useState)(r),
    s = Y(),
    c = gg(t),
    l = () => o(!1),
    u = i.achievements?.length ?? 0,
    d = i.all_time_unlocked_achievements,
    f = d == c && c > 0 && u > 0 && d > 0 && !i.unlocked_more_in_future,
    p = tu({ appid: t, profileUrl: ln(n.GetSteamID()) }),
    m = ic();
  return (0, U.jsxs)(`div`, {
    className: (0, Q.default)(X, QE),
    children: [
      a &&
        (0, U.jsx)(`div`, {
          onClick: l,
          className: `_2i6-GdwcqFw-`,
          children: R.Localize(`#YIR_TopGames_ContentRestrictionAchievements`),
        }),
      (0, U.jsxs)(`div`, {
        className: $E,
        children: [
          (0, U.jsx)(`div`, {
            className: tD,
            children: s(`#YIR_TopGames_Achievements`),
          }),
          (0, U.jsxs)(`div`, {
            className: eD,
            children: [
              m &&
                (0, U.jsx)(`a`, {
                  href: p,
                  className: `cOnRdqZh5ak-`,
                  children: R.Localize(`#YIR_SeeAllAchievements`),
                }),
              !m &&
                (0, U.jsx)(vo, {
                  href: p,
                  target: `_blank`,
                  className: `cOnRdqZh5ak-`,
                  children: R.Localize(`#YIR_SeeAllAchievements`),
                }),
            ],
          }),
        ],
      }),
      (0, U.jsx)(`div`, {
        className: (0, Q.default)({ [void 0]: f, [nD]: !0 }),
        children: (0, U.jsxs)(`div`, {
          className: rD,
          children: [
            (0, U.jsxs)(`div`, {
              className: iD,
              children: [
                (0, U.jsx)(`div`, { className: aD, children: D(u) }),
                (0, U.jsx)(`div`, {
                  className: oD,
                  children: R.LocalizeReact(
                    `#YIR_UnlockedThisYear_Short`,
                    (0, U.jsx)(`br`, {}),
                  ),
                }),
              ],
            }),
            (0, U.jsx)(fD, { userUnlockedAchievements: i }),
          ],
        }),
      }),
    ],
  });
}
function fD(e) {
  let { userUnlockedAchievements: t } = e,
    n = t.appid;
  O(n, `Missing appid for achievements list!`);
  let r = hg(n),
    { data: i } = lu(n),
    a = (0, z.useMemo)(
      () =>
        [...(t.achievements ?? [])].sort(
          (e, t) => (e.rtime_unlocked ?? 0) - (t.rtime_unlocked ?? 0),
        ),
      [t],
    );
  return a?.length > 0
    ? (0, U.jsx)(U.Fragment, {
        children: a
          .map((e) => r.get(e.achievement_name_internal ?? ``))
          .filter((e) => !!e?.icon_achieved)
          .map((e) =>
            (0, U.jsx)(
              pD,
              {
                appid: n,
                achievement: e,
                globalUnlockPercent: i?.percentages[e.internal_key],
              },
              `displayAch_` + e.api_name,
            ),
          ),
      })
    : (0, U.jsx)(rn, { size: `small`, string: Vl.Localize(`#Loading`) });
}
function pD(e) {
  let { achievement: t, appid: n, globalUnlockPercent: r } = e,
    i = su(r),
    a = { internal_key: t.internal_key, unlocked: !0, unlock_time: 0 };
  return (0, U.jsx)(lh, {
    appid: n,
    achievement: t,
    progress: a,
    globalUnlockPercent: r,
    isHidden: !1,
    hideUnlockLine: !0,
    children: (0, U.jsx)(`div`, {
      className: (0, Q.default)({ [cD]: i, [sD]: !0 }),
      children: (0, U.jsx)(au, {
        imgURL: t.icon_achieved,
        className: lD,
        alt: t.name ?? t.api_name,
        glow: i,
        hideNativeTooltip: !0,
      }),
    }),
  });
}
var mD = `l-51YapU23U-`,
  hD = `MFK0ZYn4p8Y-`,
  gD = `z5SvMUtFD4c-`,
  _D = `Pj3LFELaj0I-`;
function vD(e) {
  let { appid: t, bBlurContent: n, nYear: r } = e,
    i = yg(t),
    [a, o] = $t(),
    s = Y();
  return !i || i.length == 0
    ? null
    : (0, U.jsxs)(`div`, {
        className: (0, Q.default)(X, mD),
        children: [
          o,
          (0, U.jsx)(`div`, {
            className: hD,
            children: s(`#YIR_ScreenshotsThisYear`),
          }),
          (0, U.jsx)(`div`, {
            className: gD,
            children: i.map((e, t) =>
              (0, U.jsx)(
                bD,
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
var yD = `?imw=375&&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false`;
function bD(e) {
  let {
      screenshot: t,
      fnSetExpandScreenShot: n,
      bBlurContent: r,
      nYear: i,
    } = e,
    [a, o] = (0, z.useState)(r),
    s = { backgroundImage: `url(${t.image_url + yD})` };
  return (0, U.jsxs)(`div`, {
    className: _D,
    onClick: () => {
      (a && o(!1), n());
    },
    style: s,
    children: [
      a &&
        (0, U.jsx)(`div`, {
          className: `L83TMGRMjs8-`,
          children: R.Localize(`#YIR_TopGames_ContentRestrictionScreenshots`),
        }),
      (0, U.jsx)(`img`, { alt: ``, src: UC(`screenshot_placeholder.png`) }),
    ],
  });
}
function xD(e) {
  let { userYearInReview: t } = e,
    n = t.GetTopGamesShownAppIDs(),
    r = Y(),
    i = (0, z.useMemo)(() => n?.slice(0, 5), [0, 5, n]);
  if (!n || n.length == 0 || 0 > n.length) return null;
  let a = n.length > 1;
  return (0, U.jsx)(`div`, {
    className: (0, Q.default)(Xg),
    children: (0, U.jsxs)(sn, {
      placeholderHeight: `100vh`,
      rootMargin: Qh,
      className: Yg,
      children: [
        !!a &&
          (0, U.jsx)(`div`, {
            className: (0, Q.default)(`_4RT2F1qWDf0-`, void 0),
            children: (0, U.jsx)(`div`, {
              className: `mNRC0alPlMM-`,
              children: r(`#YIR_TopGame_mostplayed_intro`),
            }),
          }),
        i.map((e, n) =>
          (0, U.jsx)(
            $,
            {
              children: (0, U.jsx)(
                ED,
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
function SD(e) {
  let { gameSummary: t, index: n, userYearInReview: r } = e,
    i = Y(),
    a = pv(),
    o = t.appid,
    s = r.GetYear();
  for (let e = s; e >= ZE; --e) {
    let t = `#steamrewind${e}_gametext_appid_${o}`,
      n = a(e, t, s);
    if (n !== void 0)
      return (0, U.jsxs)(`div`, { className: i_, children: [n, ` `] });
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
      ? (0, U.jsx)(`div`, {
          className: (0, Q.default)(i_, void 0),
          children: i(c, r.GetYear()),
        })
      : null
  );
}
function CD(e) {
  let [t, n] = z.useState(!1),
    r = z.useRef(null),
    i = r.current,
    a = Ev();
  (z.useEffect(() => {
    (e !== null && e != i && n(!0), e === null && t && n(!1));
  }, [n, t, e, i]),
    (r.current = e));
  let o = z.useRef(void 0),
    s = z.useCallback(() => {
      ((o.current = setTimeout(() => a(e), parseInt(Gg))), n(!1));
    }, [a, e]);
  return (
    z.useEffect(
      () => () => {
        (o.current && clearTimeout(o.current), (o.current = void 0));
      },
      [],
    ),
    [t, s]
  );
}
function wD(e) {
  return z.useCallback(
    (t) => {
      t.target == t.currentTarget && e();
    },
    [e],
  );
}
function TD(e) {
  let { userYearInReview: t } = e,
    { unAppID: n, length: r, index: i = 0 } = Sv(),
    [a, o] = CD(n),
    s = wD(o),
    c = Tv(i + 1),
    l = Tv(i - 1),
    u = Lc();
  if (n == null && !a) return null;
  let d = (0, Q.default)(X_, a && `eAjysxH-TgY-`, u && `maE92CVTDsk-`),
    f = (0, U.jsx)(`div`, {
      className: d,
      onClick: s,
      children: (0, U.jsxs)(`div`, {
        className: Q_,
        children: [
          (0, U.jsx)(`div`, {
            className: nv,
            children:
              n !== null &&
              (0, U.jsx)(ED, { unAppID: n, userYearInReview: t, index: 1 }),
          }),
          (0, U.jsx)(en, {
            index: i,
            numElements: r,
            fnForward: c,
            fnBackwards: l,
            fnClose: o,
          }),
        ],
      }),
    });
  return typeof document > `u` ? null : Tu.createPortal(f, document.body);
}
var ED = z.memo(function (e) {
  let { unAppID: t, userYearInReview: n, index: r } = e,
    i = n.GetGameStats(t),
    a = Math.trunc(i?.playtime_streak?.longest_consecutive_days || 1),
    o = n.GetGameSummaryForApp(t),
    s = o ? o.parent_appid || t : 0,
    { item: c, bLoading: l } = kg(s),
    u = n.GetAchievementSetsForApp(s)?.completed_sets?.length ?? 0,
    d = u > 0,
    f = Co(c ? Qt(c.info) : void 0),
    p = Y(),
    m = r % 2 ? `OddGradient` : `EvenGradient`,
    h = Lc(),
    g = uv(),
    _ = J(),
    v = ic(),
    { gameChartData: y, rank: ee } = (0, z.useMemo)(
      () => n.GetChartMonthlyDataForApp(t),
      [t, n],
    );
  if (l)
    return (0, U.jsx)(`div`, {
      className: (0, Q.default)($g, Wg[m], _.TopGameBlockContainer, _[m], e_),
      children: (0, U.jsx)(rn, { position: `center` }),
    });
  if (!c || !o) return null;
  let te = f;
  N.IN_CLIENT && (te = `steam://openurl/` + te);
  let ne = y?.find((e) => e.percent > 0),
    re = ne ? ne.date.getUTCMonth() : null,
    ie = re ? R.Localize(`#YIR_MonthlyCharts_MonthNoun_${re + 1}`) : ``,
    ae = Math.trunc(o.total_sessions),
    oe = ``;
  g && h
    ? (oe = `steam://open/games/details/${t}`)
    : g && !N.IN_MOBILE_WEBVIEW && (oe = `steam://open/library/details/${t}`);
  let se = c.info.name ?? ``,
    ce = se;
  return (
    o.demo
      ? (ce = R.Localize(`#YIR_GameName_PlusDemo`, ce))
      : o.playtest && (ce = R.Localize(`#YIR_GameName_PlusPlaytest`, ce)),
    (0, U.jsxs)($, {
      className: (0, Q.default)($g, Wg[m], _.TopGameBlockContainer, _[m]),
      children: [
        (0, U.jsx)(OD, { item: c }),
        (0, U.jsxs)(`div`, {
          className: n_,
          children: [
            (0, U.jsx)(DD, { item: c }),
            (0, U.jsxs)(`div`, {
              className: (0, Q.default)(X, f_),
              children: [
                (0, U.jsxs)(`div`, {
                  className: p_,
                  children: [
                    (0, U.jsxs)(w, {
                      className: m_,
                      "flow-children": `row`,
                      children: [
                        v &&
                          (0, U.jsx)(`a`, {
                            href: te,
                            className: `_3zY6l-RwMbM-`,
                            children: R.Localize(`#YIR_TopGames_VisitInStore`),
                          }),
                        !v &&
                          (0, U.jsx)(vo, {
                            href: te,
                            target: `_blank`,
                            className: `_3zY6l-RwMbM-`,
                            children: R.Localize(`#YIR_TopGames_VisitInStore`),
                          }),
                        !!oe &&
                          (0, U.jsx)(vo, {
                            href: oe,
                            className: `_3zY6l-RwMbM-`,
                            children: R.Localize(
                              `#YIR_TopGames_VisitInLibrary`,
                            ),
                          }),
                        !g && (0, U.jsx)(AD, { appID: s }),
                      ],
                    }),
                    (0, U.jsx)(`div`, {
                      className: (0, Q.default)({
                        [a_]: !0,
                        [__]: (ce?.length ?? 0) > 25,
                      }),
                      children: ce,
                    }),
                    (0, U.jsx)(SD, {
                      gameSummary: o,
                      userYearInReview: n,
                      index: r,
                    }),
                    (0, U.jsxs)(`div`, {
                      className: o_,
                      children: [
                        !!o.total_playtime_percentagex100 &&
                          (0, U.jsxs)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: [
                              (0, U.jsx)(`div`, {
                                className: `Jsbe84OZILs-`,
                                children: mv(
                                  Math.ceil(o.total_playtime_percentagex100),
                                ),
                              }),
                              (0, U.jsx)(`div`, {
                                className: `ao7jCFf5gSI-`,
                                children: R.Localize(
                                  `#YIR_Game_PercentPlaytime`,
                                ),
                              }),
                            ],
                          }),
                        !!o.total_sessions &&
                          (0, U.jsxs)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: [
                              (0, U.jsx)(`div`, {
                                className: `Jsbe84OZILs-`,
                                children: D(ae),
                              }),
                              (0, U.jsx)(`div`, {
                                className: `ao7jCFf5gSI-`,
                                children: R.Localize(
                                  ae == 1
                                    ? `#YIR_Game_PlaySession_Singular`
                                    : `#YIR_Game_PlaySessions`,
                                ),
                              }),
                            ],
                          }),
                        !Ih() &&
                          a > 1 &&
                          (0, U.jsx)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: (0, U.jsxs)(Qa, {
                              toolTipContent: R.LocalizeReact(
                                `#YIR_Game_LongestStreak_ttip`,
                              ),
                              children: [
                                (0, U.jsx)(`div`, {
                                  className: `Jsbe84OZILs-`,
                                  children: D(a),
                                }),
                                (0, U.jsx)(`div`, {
                                  className: `ao7jCFf5gSI-`,
                                  children: R.Localize(
                                    `#YIR_Game_LongestStreak`,
                                  ),
                                }),
                              ],
                            }),
                          }),
                        !!o?.new_this_year &&
                          (0, U.jsx)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: (0, U.jsxs)(Qa, {
                              toolTipContent: p(
                                `#YIR_TopGames_NewThisYEar_ttip`,
                              ),
                              children: [
                                (0, U.jsx)(`div`, {
                                  className: `Jsbe84OZILs-`,
                                  children: (0, U.jsx)(fs, {}),
                                }),
                                (0, U.jsx)(`div`, {
                                  className: `ao7jCFf5gSI-`,
                                  children: R.Localize(
                                    `#YIR_TopGames_NewThisYEar`,
                                  ),
                                }),
                              ],
                            }),
                          }),
                        !!d &&
                          (0, U.jsxs)(`div`, {
                            className: `XEHQVJnV1Do-`,
                            children: [
                              (0, U.jsxs)(`div`, {
                                className: `Jsbe84OZILs-`,
                                children: [D(u), (0, U.jsx)(or, {})],
                              }),
                              (0, U.jsx)(`div`, {
                                className: `ao7jCFf5gSI-`,
                                children: R.LocalizePlural(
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
                  (0, U.jsxs)(`div`, {
                    className: (0, Q.default)(`v6AigbmQ0CY-`, `AJaOL928lBE-`),
                    children: [
                      (0, U.jsx)(`div`, {
                        className: `_1X4tYa2ADHY-`,
                        children: ie
                          ? p(
                              o?.new_this_year
                                ? `#YIR_TopGames_firstplayedNew`
                                : `#YIR_TopGames_firstplayed`,
                              ie,
                            )
                          : null,
                      }),
                      (0, U.jsx)(`div`, {
                        className: `xPrgBVyuYEE-`,
                        children: (0, U.jsx)(GE, {
                          data: y,
                          name: se,
                          color: _[`topApp_${ee}`],
                        }),
                      }),
                    ],
                  }),
              ],
            }),
          ],
        }),
        (0, U.jsx)(kD, { appid: s, userYearInReview: n, item: c }),
      ],
    })
  );
});
function DD(e) {
  let { item: t } = e,
    n = dv(t.info),
    r = Hl(t.assets, `library_hero`);
  return (0, U.jsx)(`div`, {
    className: d_,
    style: n ? void 0 : { backgroundImage: `url(${r})` },
  });
}
function OD(e) {
  let { item: t } = e,
    n = J(),
    r = dv(t.info),
    i = Hl(t.assets, `library_hero`);
  return (0, U.jsx)(U.Fragment, {
    children: (0, U.jsx)(`div`, {
      className: (0, Q.default)(l_, n.BackgroundImageFull),
      style: r ? void 0 : { backgroundImage: `url(${i})` },
    }),
  });
}
function kD(e) {
  let { appid: t, userYearInReview: n, item: r } = e,
    i = dv(r.info);
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(uD, { bBlurContent: i, appid: t, userYearInReview: n }),
      (0, U.jsx)(vD, { bBlurContent: i, appid: t, nYear: n.GetYear() }),
    ],
  });
}
function AD(e) {
  let { appID: t } = e,
    n = Xt(t),
    r = ys(t),
    { bIsOwned: i } = Jt(n),
    a = Ls(),
    { mutate: o } = Yt(t, !r, a);
  return !j.logged_in || i
    ? null
    : (0, U.jsxs)(w, {
        className: (0, Q.default)(g_),
        onActivate: (e) => {
          (e.preventDefault(), e.stopPropagation(), o());
        },
        children: [
          r ? (0, U.jsx)(Qr, {}) : (0, U.jsx)(oi, {}),
          Vl.Localize(r ? `#Sale_RemoveFromWishlist` : `#Sale_AddToWishlist`),
        ],
      });
}
function jD(e) {
  let { pageData: t } = e,
    { steamid: n, nYear: r, eResult: i } = t;
  z.useEffect(() => {
    let e = new URL(window.location.href),
      t = [`src`, `snr`, `sP`].filter((t) => e.searchParams.has(t));
    t.length &&
      (t.forEach((t) => e.searchParams.delete(t)),
      window.history.replaceState(window.history.state, ``, e));
  }, []);
  let a = z.useRef(null);
  return (
    z.useEffect(() => {
      a.current && a.current.NavTree()?.Activate(!0);
    }, []),
    i == 15
      ? (0, U.jsx)(zD, {
          message: R.Localize(`#YIR_Error_NoShareNoGameplayNotUser`),
        })
      : !n || !r
        ? (0, U.jsx)(zD, { message: R.Localize(`#YIR_Error_NoData`) })
        : (0, U.jsx)(Eg.Provider, {
            value: t,
            children: (0, U.jsx)(w, {
              navRef: a,
              children: (0, U.jsx)(MD, { steamid: n, year: r }),
            }),
          })
  );
}
function MD(e) {
  let { steamid: t, year: n } = e,
    r = new Ii(t),
    [i, a] = fu(r.GetAccountID()),
    { userYearInReview: o, isLoading: s } = ag(t, n),
    { isLoading: c, isError: l } = Ag(o?.GetTopGamesShownAppIDs() ?? []),
    u = Hg();
  if (a || s || c || !u)
    return (0, U.jsx)(rn, {
      string: Vl.Localize(`#Loading`),
      position: `center`,
    });
  if (!i || !r.BIsIndividualAccount())
    return (0, U.jsx)(zD, { message: R.Localize(`#YIR_Error_NoUser`) });
  if (!o || l)
    return (0, U.jsx)(zD, { message: R.Localize(`#YIR_Error_PageLoadFailed`) });
  let d = !o.GetPlayTimeStats()?.game_summary?.length;
  return j.steamid !== i.steamid && d
    ? (0, U.jsx)(zD, {
        message: R.Localize(`#YIR_Error_NoShareNoGameplayNotUser`),
      })
    : d
      ? (0, U.jsx)(zD, { message: R.Localize(`#YIR_Error_NoShareNoGameplay`) })
      : (0, U.jsx)(w, {
          autoFocus: !0,
          noFocusRing: !0,
          focusable: !1,
          scrollIntoViewType: ni.NoTransformSparseContent,
          children: (0, U.jsx)(`div`, {
            className: Ov,
            children: (0, U.jsx)(PD, {
              userYearInReview: o,
              avatarAndPersona: i,
            }),
          }),
        });
}
function ND(e) {
  let {
      viewAsUser: t,
      avatarAndPersona: n,
      userYearInReview: r,
      themeYear: i,
      children: a,
    } = e,
    o = pu(i),
    s = Ln(),
    c = r.GetSteamID(),
    l = r.GetYear(),
    u = z.useMemo(() => cg(s, c, l), [s, c, l]),
    d = z.useMemo(
      () => ({
        bIsUser: t,
        persona_name: n.persona_name,
        avatar_url: n.avatar_url,
        themeStyle: o,
      }),
      [t, n.persona_name, n.avatar_url, o],
    );
  return (0, U.jsx)(lv.Provider, {
    value: d,
    children: (0, U.jsx)(Cs, {
      eAdultOnlyMediaBehavior: t ? `allowed` : `masked`,
      children: (0, U.jsx)(lg.Provider, {
        value: u,
        children: (0, U.jsx)(bv, { children: a }),
      }),
    }),
  });
}
function PD(e) {
  let { userYearInReview: t, avatarAndPersona: n } = e,
    r = t.GetYear(),
    i = j.logged_in && j.steamid === n.steamid,
    [a, o] = (0, z.useState)(i),
    [s, c] = (0, z.useState)(r);
  return (0, U.jsxs)(ND, {
    viewAsUser: a,
    userYearInReview: t,
    avatarAndPersona: n,
    themeYear: s,
    children: [
      (0, U.jsx)(RD, {
        viewAsUser: a,
        setViewAsUser: o,
        themeYear: s,
        setThemeYear: c,
      }),
      (0, U.jsx)(FD, { ...e, viewAsUser: a }),
    ],
  });
}
function FD(e) {
  let { userYearInReview: t, viewAsUser: n } = e,
    r = t.GetSteamID(),
    i = t.GetYear();
  pg(t);
  let { persona_name: a } = (0, z.useContext)(lv),
    o = t.GetPlayTimeStats().game_summary?.length;
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(LD, { userYearInReview: t }),
      (0, U.jsx)(P, {
        children: (0, U.jsxs)(Ex, {
          userYearInReview: t,
          children: [
            (0, U.jsx)(_E, { userYearInReview: t }),
            o === 1 && (0, U.jsx)(xD, { userYearInReview: t }),
          ],
        }),
      }),
      (0, U.jsx)(P, { children: (0, U.jsx)(CC, { userYearInReview: t }) }),
      typeof o == `number` &&
        o > 1 &&
        (0, U.jsxs)(U.Fragment, {
          children: [
            (0, U.jsx)(xD, { userYearInReview: t }),
            (0, U.jsx)(`div`, {
              className: `xan-F7AKHTg-`,
              children: (0, U.jsx)(P, {
                children: (0, U.jsx)(XE, { userYearInReview: t }),
              }),
            }),
          ],
        }),
      (0, U.jsx)(`div`, {
        className: Ry,
        children: (0, U.jsx)(P, {
          children: (0, U.jsx)(Yx, { userYearInReview: t }),
        }),
      }),
      (0, U.jsx)(`div`, {
        className: Iy,
        children: (0, U.jsx)(P, {
          children: (0, U.jsx)(tw, { userYearInReview: t }),
        }),
      }),
      !!t.GetPlayTimeStats().playtime_streak &&
        (0, U.jsx)(P, { children: (0, U.jsx)(Sw, { userYearInReview: t }) }),
      typeof o == `number` &&
        o > 5 &&
        (0, U.jsx)(P, {
          children: (0, U.jsx)(Wb, { userYearInReview: t, nYear: i }),
        }),
      (0, U.jsx)(P, {
        children: (0, U.jsxs)(`div`, {
          className: nb,
          children: [
            (0, U.jsx)(Ex, {
              userYearInReview: t,
              children: (0, U.jsx)(BD, { playerName: a, userYearInReview: t }),
            }),
            n &&
              (0, U.jsxs)(`div`, {
                className: `GQ15KBYq0dM-`,
                children: [
                  (0, U.jsx)(`div`, {
                    className: `aXiQBfYGO9I-`,
                    children: R.Localize(`#YIR_ShareOptionsTitle`),
                  }),
                  (0, U.jsxs)(w, {
                    className: `QsTph6fo6tE-`,
                    children: [
                      (0, U.jsxs)(`div`, {
                        className: (0, Q.default)(`PmXhnAChGR0-`),
                        children: [
                          (0, U.jsx)(`div`, {
                            className: `smzKi1RTbdQ-`,
                            children: R.Localize(`#YIR_ShareModal_TitleSocial`),
                          }),
                          (0, U.jsx)(iE, { steamid: r, nYear: i }),
                        ],
                      }),
                      (0, U.jsxs)(`div`, {
                        className: (0, Q.default)(`PmXhnAChGR0-`),
                        children: [
                          (0, U.jsx)(`div`, {
                            className: `smzKi1RTbdQ-`,
                            children: R.Localize(
                              `#YIR_ShareModal_TitleProfile`,
                            ),
                          }),
                          (0, U.jsxs)(vo, {
                            href: `${N.COMMUNITY_BASE_URL}profiles/${j.steamid}/edit/showcases`,
                            className: (0, Q.default)(`j8A4NpxJ0t0-`),
                            children: [
                              (0, U.jsx)(jn, { className: `uc6rSxuiYYU-` }),
                              (0, U.jsx)(`span`, {
                                className: (0, Q.default)(`_2-Cr-SQJps0-`),
                                children: R.Localize(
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
      (0, U.jsx)(P, { children: (0, U.jsx)(RC, { userYearInReview: t }) }),
      (0, U.jsx)(P, { children: (0, U.jsx)(Aw, { steamid: r, year: i }) }),
      (0, U.jsx)(P, { children: (0, U.jsx)(VD, { year: i }) }),
      (0, U.jsx)(P, { children: (0, U.jsx)(TD, { userYearInReview: t }) }),
    ],
  });
}
function ID() {
  let e = J(),
    { persona_name: t, avatar_url: n } = (0, z.useContext)(lv);
  return (0, U.jsxs)(`div`, {
    className: Iv,
    children: [
      (0, U.jsx)(Yl, {
        strAvatarURL: n.replace(/\.jpg$/, `_full.jpg`),
        className: Lv,
      }),
      (0, U.jsx)(`span`, {
        className: (0, Q.default)(Rv, e.UserName),
        children: R.Localize(`#YearInReview_PossessiveUserName`, t),
      }),
    ],
  });
}
function LD(e) {
  let { userYearInReview: t } = e,
    n = t.GetSteamID(),
    r = t.GetYear();
  return (0, U.jsx)(`div`, {
    className: (0, Q.default)(X, kv),
    children: (0, U.jsxs)(`div`, {
      className: Pv,
      children: [
        (0, U.jsx)(`div`, {
          className: Fv,
          children: R.LocalizeReact(
            `#YearInReview_SteamRewindHeader`,
            (0, U.jsx)(ID, {}),
            Vl.Localize(`#date_year`, r, ` `),
          ),
        }),
        j.logged_in &&
          (0, U.jsx)(`div`, {
            className: `-vTPvlHUL7g-`,
            children: (0, U.jsx)(`div`, {
              className: (0, Q.default)(`PmXhnAChGR0-`),
              children: (0, U.jsx)(P, {
                children: (0, U.jsx)(iE, { steamid: n, nYear: r }),
              }),
            }),
          }),
      ],
    }),
  });
}
function RD(e) {
  let { viewAsUser: t, setViewAsUser: n, themeYear: r, setThemeYear: i } = e,
    a = [
      { data: 2022, label: `2022` },
      { data: 2023, label: `2023` },
      { data: 2024, label: `2024` },
      { data: 2025, label: `2025` },
      { data: 2026, label: `2026` },
    ],
    o = (0, z.useCallback)(
      (e) => {
        i(e.data);
      },
      [i],
    ),
    s = Lc(),
    { bAllowDevToggles: c } = Dg();
  return !c || s
    ? null
    : (0, U.jsxs)(`div`, {
        className: (0, Q.default)(Uy, an),
        children: [
          (0, U.jsx)(`div`, {
            children: `Debug Only: Toggle First Person View`,
          }),
          (0, U.jsx)(Gn, { onChange: n, checked: t }),
          (0, U.jsx)(`div`, {
            children: `Debug Only: Change to view the contents in the css style of a different year`,
          }),
          (0, U.jsx)(Fc, { rgOptions: a, selectedOption: r, onChange: o }),
        ],
      });
}
function zD(e) {
  let { message: t } = e;
  return (0, U.jsxs)(`div`, {
    className: Wy,
    children: [
      (0, U.jsx)(`div`, { className: Ky }),
      (0, U.jsxs)(`div`, {
        className: (0, Q.default)(Ov, Jy),
        children: [
          (0, U.jsx)(`div`, { className: Bv, children: t }),
          (0, U.jsx)(`div`, {}),
        ],
      }),
    ],
  });
}
function BD(e) {
  let { userYearInReview: t } = e,
    n = J();
  if (!j.is_support && j.accountid != t.GetAccountID()) return null;
  let r = t.GetYear();
  return (0, U.jsx)(`div`, {
    className: (0, Q.default)(X, Xy),
    children: (0, U.jsx)(`div`, {
      className: Bv,
      children: R.LocalizeReact(
        `#YIR_Conclusion`,
        (0, U.jsx)(`span`, {
          className: (0, Q.default)(void 0, n.ConclusionName),
          children: e.playerName,
        }),
        r,
      ),
    }),
  });
}
function VD(e) {
  let { year: t } = e;
  return (0, U.jsxs)(`div`, {
    className: (0, Q.default)(void 0, Qy),
    children: [
      (0, U.jsx)(`div`, {
        className: Bv,
        children: R.Localize(`#YIR_FAQ_Title`),
      }),
      (0, U.jsxs)(`div`, {
        className: Zy,
        children: [
          (0, U.jsxs)(`div`, {
            className: $y,
            children: [
              (0, U.jsx)(`div`, {
                className: eb,
                children: R.Localize(`#YIR_FAQ_Dates_Q`),
              }),
              (0, U.jsx)(`div`, {
                className: tb,
                children: R.Localize(`#YIR_FAQ_Dates_A`, t),
              }),
            ],
          }),
          (0, U.jsxs)(`div`, {
            className: $y,
            children: [
              (0, U.jsx)(`div`, {
                className: eb,
                children: R.Localize(`#YIR_FAQ_Offline_Q`),
              }),
              (0, U.jsx)(`div`, {
                className: tb,
                children: R.Localize(`#YIR_FAQ_Offline_A`),
              }),
            ],
          }),
          (0, U.jsxs)(`div`, {
            className: $y,
            children: [
              (0, U.jsx)(`div`, {
                className: eb,
                children: R.Localize(`#YIR_FAQ_Types_Q`),
              }),
              (0, U.jsx)(`div`, {
                className: tb,
                children: R.Localize(`#YIR_FAQ_Types_A`),
              }),
            ],
          }),
          (0, U.jsxs)(`div`, {
            className: $y,
            children: [
              (0, U.jsx)(`div`, {
                className: eb,
                children: R.Localize(`#YIR_FAQ_Share_Q`),
              }),
              (0, U.jsxs)(`div`, {
                className: tb,
                children: [
                  R.Localize(`#YIR_FAQ_Share_A`),
                  (0, U.jsxs)(`ol`, {
                    children: [
                      (0, U.jsx)(`li`, {
                        children: R.Localize(`#YIR_FAQ_Share_A_b1`),
                      }),
                      (0, U.jsx)(`li`, {
                        children: R.Localize(`#YIR_FAQ_Share_A_b2`),
                      }),
                      (0, U.jsx)(`li`, {
                        children: R.Localize(`#YIR_FAQ_Share_A_b3`),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, U.jsxs)(`div`, {
            className: $y,
            children: [
              (0, U.jsx)(`div`, {
                className: eb,
                children: R.Localize(`#YIR_FAQ_ShareFamily_Q`),
              }),
              (0, U.jsx)(`div`, {
                className: tb,
                children: R.Localize(`#YIR_FAQ_ShareFamily_A`),
              }),
            ],
          }),
          (0, U.jsxs)(`div`, {
            className: $y,
            children: [
              (0, U.jsx)(`div`, {
                className: eb,
                children: R.Localize(`#YIR_FAQ_Controller_Q`),
              }),
              (0, U.jsx)(`div`, {
                className: tb,
                children: R.Localize(`#YIR_FAQ_Controller_A1`),
              }),
              (0, U.jsx)(`br`, {}),
              (0, U.jsx)(`div`, {
                className: tb,
                children: R.Localize(`#YIR_FAQ_Controller_A2`),
              }),
            ],
          }),
          t == 2022
            ? (0, U.jsxs)(`div`, {
                className: $y,
                children: [
                  (0, U.jsx)(`div`, {
                    className: eb,
                    children: R.Localize(`#YIR_FAQ_PrivateApps_Q`),
                  }),
                  (0, U.jsx)(`div`, {
                    className: tb,
                    children: R.Localize(`#YIR_FAQ_PrivateApps_A`, t),
                  }),
                ],
              })
            : (0, U.jsxs)(`div`, {
                className: $y,
                children: [
                  (0, U.jsx)(`div`, {
                    className: eb,
                    children: R.Localize(`#YIR_FAQ_PrivateApps_v2_Q`),
                  }),
                  (0, U.jsx)(`div`, {
                    className: tb,
                    children: R.Localize(`#YIR_FAQ_PrivateApps_v2_A`, t),
                  }),
                ],
              }),
        ],
      }),
    ],
  });
}
var HD = { Home: (e, t) => `${Jc.YearInReview(e, t)}` };
function UD(e) {
  return (0, U.jsx)(ao, {
    domain: `store.steampowered.com`,
    controller: `yearinreview`,
    children: (0, U.jsx)(r, {
      children: (0, U.jsx)(s, {
        path: `${HD.Home(`:steamId?`, `:year?`)}`,
        render: (e) =>
          (0, U.jsx)(ao, {
            method: `yearinreview`,
            children: (0, U.jsx)(P, {
              children: (0, U.jsx)(WD, {
                steamId: e.match.params.steamId,
                year: e.match.params.year,
              }),
            }),
          }),
      }),
    }),
  });
}
function WD(e) {
  let { steamId: t, year: n } = e,
    r = p(),
    i = z.useMemo(() => GD(t, n), [t, n]);
  return (z.useMemo(() => KD(r, i), [r, i]), (0, U.jsx)(jD, { pageData: i }));
}
function GD(e, t) {
  let n = e == `my` ? j.steamid : e || ``,
    r = parseInt(t ?? ``),
    i = n ? new Ii(n).GetAccountID() : 0,
    a =
      j.is_support &&
      !!bc(`localization_advanced_access`, `application_config`);
  return {
    steamid: n,
    nYear: r,
    eResult: Number.parseInt(bc(`yearinreview_eresults`, `application_config`)),
    rgOtherYears:
      bc(`yearinreview_otheryears_${i}_${r}`, `application_config`) ?? [],
    bLocalizationAdvancedAccess: a,
    bAllowDevToggles: a,
  };
}
function KD(e, t) {
  let { steamid: n, nYear: r } = t;
  if (!n || !r) return;
  let i = new Ii(n),
    a = tg(i.ConvertTo64BitString(), r);
  if (e.getQueryData(a)) return;
  let o = bc(`yearinreview_${i.GetAccountID()}_${r}`, `application_config`);
  qD(o) &&
    e.setQueryData(
      a,
      eg(1, {
        stats: o,
        percentiles: bc(`yearinreview_${r}_percentiles`, `application_config`),
        distribution: bc(
          `yearinreview_${r}_distribution`,
          `application_config`,
        ),
        previous_year_summary: bc(
          `yearinreview_${r}_previous_year_summary`,
          `application_config`,
        ),
      }),
    );
}
function qD(e) {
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
export { HD as YearInReviewRoutes, UD as default };
