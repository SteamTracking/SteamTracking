/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
/* Third-party software licenses can be found at licenses.txt */
import { o as e } from "./chunk~f025431ab0.js";
import {
  J as t,
  Rt as n,
  Y as r,
  lt as i,
  yt as a,
} from "./chunk~01cfc309bf.js";
import { t as o } from "./chunk~e53a8c8667.js";
import { n as s, t as c } from "./chunk~cfd048ddd7.js";
import { n as l, t as u } from "./chunk~6e8a72cfb5.js";
import { a as d, i as f, n as p, r as m, t as h } from "./chunk~bb87983663.js";
import { t as g } from "./chunk~5412a9f1de.js";
import { t as _ } from "./chunk~93195fc4a9.js";
import {
  $ as v,
  A as y,
  B as b,
  C as x,
  D as S,
  E as C,
  F as w,
  G as T,
  H as E,
  I as D,
  J as O,
  K as ee,
  L as te,
  M as ne,
  N as re,
  O as ie,
  P as ae,
  Q as k,
  R as oe,
  S as A,
  T as se,
  U as ce,
  V as le,
  W as ue,
  Y as de,
  Z as fe,
  _ as pe,
  _t as j,
  at as me,
  b as he,
  c as ge,
  ct as _e,
  d as ve,
  dt as ye,
  et as be,
  f as xe,
  ft as Se,
  g as Ce,
  gt as we,
  h as Te,
  ht as Ee,
  i as De,
  it as Oe,
  j as ke,
  k as Ae,
  l as je,
  lt as M,
  m as Me,
  mt as N,
  nt as Ne,
  o as Pe,
  ot as Fe,
  p as Ie,
  pt as Le,
  q as Re,
  r as ze,
  rt as Be,
  s as Ve,
  st as He,
  t as Ue,
  tt as We,
  u as Ge,
  ut as Ke,
  v as qe,
  vt as Je,
  w as Ye,
  x as Xe,
  y as Ze,
  yt as Qe,
  z as $e,
} from "./chunk~cfb555d6e5.js";
import { t as et } from "./chunk~008c00a198.js";
import {
  $h as tt,
  Ah as P,
  Bt as F,
  Cp as nt,
  Cu as rt,
  Fh as I,
  It as it,
  Mh as L,
  Nh as R,
  Nt as at,
  Oh as z,
  Ph as B,
  Xt as ot,
  bh as V,
  bu as st,
  eg as ct,
  jh as H,
  jt as U,
  kh as W,
  kt as lt,
  pt as ut,
  qt as dt,
  rt as ft,
  vp as pt,
  vt as mt,
  x as ht,
  xp as gt,
  zt as G,
} from "./main.js";
var K = e(n(), 1),
  q = i();
function _t(e) {
  let { defaultValue: t = 0, currency: n, placeholder: r, ...i } = e;
  return (0, q.jsx)(u, {
    valueToString: (e) => yt(e, n.bWholeUnitsOnly),
    valueFromString: (e) => bt(e, t, n.bWholeUnitsOnly),
    checkValidText: (e, t) => !e || (t !== l && !isNaN(t)),
    beforeContent: n.bSuffixSymbol ? void 0 : n.strSymbol,
    afterContent: n.bSuffixSymbol ? n.strSymbol : void 0,
    placeholder: typeof r == `number` ? yt(r, n.bWholeUnitsOnly) : r,
    ...i,
  });
}
var vt = `∞`;
function yt(e, t) {
  return e === void 0
    ? ``
    : e === 1 / 0
      ? vt
      : t
        ? Math.round(e / 100).toString()
        : (e / 100).toFixed(2);
}
function bt(e, t, n) {
  if (e === vt) return 1 / 0;
  if (e === ``) return t;
  let r = xt(e);
  return n ? parseInt(r) * 100 : Math.round(parseFloat(r) * 100);
}
function xt(e) {
  let t = e.replace(/ /g, ``).replace(/,/g, `.`).split(`.`);
  if (t.length === 1) return t[0];
  let n = t[t.length - 1];
  return /^\d{3}$/.test(n) && t[t.length - 2] !== `0`
    ? t.join(``)
    : `${t.slice(0, -1).join(``)}.${n}`;
}
function St() {
  return (
    (St = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    St.apply(null, arguments)
  );
}
var Ct = (e) => {
  var { cx: t, cy: n, r, className: i } = e,
    a = Qe(`recharts-dot`, i);
  return t === +t && n === +n && r === +r
    ? K.createElement(
        `circle`,
        St({}, j(e), _e(e), { className: a, cx: t, cy: n, r }),
      )
    : null;
};
function wt(e, t) {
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
function Tt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? wt(Object(n), !0).forEach(function (t) {
          Et(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : wt(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Et(e, t, n) {
  return (
    (t = Dt(t)) in e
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
function Dt(e) {
  var t = Ot(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Ot(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var kt = (e) => {
  var { point: t, childIndex: n, mainColor: r, activeDot: i, dataKey: a } = e;
  if (i === !1 || t.x == null || t.y == null) return null;
  var o = Tt(
      Tt(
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
        Je(i),
      ),
      _e(i),
    ),
    s = (0, K.isValidElement)(i)
      ? (0, K.cloneElement)(i, o)
      : typeof i == `function`
        ? i(o)
        : K.createElement(Ct, o);
  return K.createElement(N, { className: `recharts-active-dot` }, s);
};
function At(e) {
  var { points: t, mainColor: n, activeDot: r, itemDataKey: i } = e,
    a = He(ae),
    o = qe();
  if (t == null || o == null) return null;
  var s = t.find((e) => o.includes(e.payload));
  return ye(s)
    ? null
    : kt({
        point: s,
        childIndex: Number(a),
        mainColor: n,
        dataKey: i,
        activeDot: r,
      });
}
function jt(e, t) {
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
function Mt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? jt(Object(n), !0).forEach(function (t) {
          Nt(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : jt(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Nt(e, t, n) {
  return (
    (t = Pt(t)) in e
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
function Pt(e) {
  var t = Ft(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Ft(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function It() {
  return (
    (It = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    It.apply(null, arguments)
  );
}
var Lt = (e, t, n, r, i, a, o) => {
    var { x1: s, x2: c, y1: l, y2: u } = o;
    if (i == null || a == null) return null;
    var d = xe({ x: i, y: a }),
      f = {
        x: e ? d.x.apply(s, { position: `start` }) : d.x.rangeMin,
        y: n ? d.y.apply(l, { position: `start` }) : d.y.rangeMin,
      },
      p = {
        x: t ? d.x.apply(c, { position: `end` }) : d.x.rangeMax,
        y: r ? d.y.apply(u, { position: `end` }) : d.y.rangeMax,
      };
    return o.ifOverflow === `discard` && (!d.isInRange(f) || !d.isInRange(p))
      ? null
      : Ie(f, p);
  },
  Rt = (e, t) =>
    K.isValidElement(e)
      ? K.cloneElement(e, t)
      : typeof e == `function`
        ? e(t)
        : K.createElement(
            E,
            It({}, t, { className: `recharts-reference-area-rect` }),
          );
function zt(e) {
  var t = Fe();
  return (
    (0, K.useEffect)(
      () => (
        t(Ge(e)),
        () => {
          t(ve(e));
        }
      ),
    ),
    null
  );
}
function Bt(e) {
  var {
      x1: t,
      x2: n,
      y1: r,
      y2: i,
      className: a,
      shape: o,
      xAxisId: s,
      yAxisId: c,
    } = e,
    l = je(),
    u = k(),
    d = He((e) => w(e, `xAxis`, s, u)),
    f = He((e) => w(e, `yAxis`, c, u));
  if (d == null || !f == null) return null;
  var p = Se(t),
    m = Se(n),
    h = Se(r),
    g = Se(i);
  if (!p && !m && !h && !g && !o) return null;
  var _ = Lt(p, m, h, g, d, f, e);
  if (!_ && !o) return null;
  var v = e.ifOverflow === `hidden` ? `url(#${l})` : void 0;
  return K.createElement(
    N,
    { className: Qe(`recharts-reference-area`, a) },
    Rt(o, Mt(Mt({ clipPath: v }, Ee(e)), _)),
    K.createElement(S, _, K.createElement(ie, { label: e.label }), e.children),
  );
}
function Vt(e) {
  return K.createElement(
    K.Fragment,
    null,
    K.createElement(zt, {
      yAxisId: e.yAxisId,
      xAxisId: e.xAxisId,
      ifOverflow: e.ifOverflow,
      x1: e.x1,
      x2: e.x2,
      y1: e.y1,
      y2: e.y2,
    }),
    K.createElement(Bt, e),
  );
}
var Ht = class extends K.Component {
  render() {
    return K.createElement(Vt, this.props);
  }
};
(Nt(Ht, `displayName`, `ReferenceArea`),
  Nt(Ht, `defaultProps`, {
    ifOverflow: `discard`,
    xAxisId: 0,
    yAxisId: 0,
    r: 10,
    fill: `#ccc`,
    fillOpacity: 0.5,
    stroke: `none`,
    strokeWidth: 1,
  }));
var Ut = (e, t, n, r) => D(e, `xAxis`, t, r),
  Wt = (e, t, n, r) => oe(e, `xAxis`, t, r),
  Gt = (e, t, n, r) => D(e, `yAxis`, n, r),
  Kt = (e, t, n, r) => oe(e, `yAxis`, n, r),
  qt = me([O, Ut, Gt, Wt, Kt], (e, t, n, r, i) =>
    Oe(e, `xAxis`) ? v(t, r, !1) : v(n, i, !1),
  ),
  Jt = (e, t, n, r, i) => i;
function Yt(e) {
  return e.type === `line`;
}
var Xt = me([$e, Jt], (e, t) => e.filter(Yt).find((e) => e.id === t)),
  Zt = me([O, Ut, Gt, Wt, Kt, Xt, qt, le], (e, t, n, r, i, a, o, s) => {
    var { chartData: c, dataStartIndex: l, dataEndIndex: u } = s;
    if (
      a != null &&
      t != null &&
      n != null &&
      r != null &&
      i != null &&
      r.length !== 0 &&
      i.length !== 0 &&
      o != null
    ) {
      var { dataKey: d, data: f } = a,
        p = f != null && f.length > 0 ? f : c?.slice(l, u + 1);
      if (p != null)
        return En({
          layout: e,
          xAxis: t,
          yAxis: n,
          xAxisTicks: r,
          yAxisTicks: i,
          dataKey: d,
          bandSize: o,
          displayedData: p,
        });
    }
  });
function Qt(e) {
  var t = Je(e),
    n = 3,
    r = 2;
  if (t != null) {
    var { r: i, strokeWidth: a } = t,
      o = Number(i),
      s = Number(a);
    return (
      (Number.isNaN(o) || o < 0) && (o = n),
      (Number.isNaN(s) || s < 0) && (s = r),
      { r: o, strokeWidth: s }
    );
  }
  return { r: n, strokeWidth: r };
}
var $t = [`id`],
  en = [`type`, `layout`, `connectNulls`, `needClip`],
  tn = [
    `activeDot`,
    `animateNewValues`,
    `animationBegin`,
    `animationDuration`,
    `animationEasing`,
    `connectNulls`,
    `dot`,
    `hide`,
    `isAnimationActive`,
    `label`,
    `legendType`,
    `xAxisId`,
    `yAxisId`,
    `id`,
  ];
function nn(e, t) {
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
function J(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? nn(Object(n), !0).forEach(function (t) {
          rn(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : nn(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function rn(e, t, n) {
  return (
    (t = an(t)) in e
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
function an(e) {
  var t = on(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function on(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function sn(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = cn(e, t);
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
function cn(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Y() {
  return (
    (Y = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Y.apply(null, arguments)
  );
}
var ln = (e) => {
  var { dataKey: t, name: n, stroke: r, legendType: i, hide: a } = e;
  return [
    { inactive: a, dataKey: t, type: i, color: r, value: Ne(n, t), payload: e },
  ];
};
function un(e) {
  var {
    dataKey: t,
    data: n,
    stroke: r,
    strokeWidth: i,
    fill: a,
    name: o,
    hide: s,
    unit: c,
  } = e;
  return {
    dataDefinedOnItem: n,
    positions: void 0,
    settings: {
      stroke: r,
      strokeWidth: i,
      fill: a,
      dataKey: t,
      nameKey: void 0,
      name: Ne(o, t),
      hide: s,
      type: e.tooltipType,
      color: e.stroke,
      unit: c,
    },
  };
}
var dn = (e, t) => `${t}px ${e - t}px`;
function fn(e, t) {
  for (var n = e.length % 2 == 0 ? e : [...e, 0], r = [], i = 0; i < t; ++i)
    r = [...r, ...n];
  return r;
}
var pn = (e, t, n) => {
  var r = n.reduce((e, t) => e + t);
  if (!r) return dn(t, e);
  for (
    var i = Math.floor(e / r), a = e % r, o = t - e, s = [], c = 0, l = 0;
    c < n.length;
    l += n[c], ++c
  )
    if (l + n[c] > a) {
      s = [...n.slice(0, c), a - l];
      break;
    }
  var u = s.length % 2 == 0 ? [0, o] : [o];
  return [...fn(n, i), ...s, ...u].map((e) => `${e}px`).join(`, `);
};
function mn(e, t) {
  var n;
  if (K.isValidElement(e)) n = K.cloneElement(e, t);
  else if (typeof e == `function`) n = e(t);
  else {
    var r = Qe(`recharts-line-dot`, typeof e == `boolean` ? `` : e.className);
    n = K.createElement(Ct, Y({}, t, { className: r }));
  }
  return n;
}
function hn(e, t) {
  return e == null ? !1 : t ? !0 : e.length === 1;
}
function gn(e) {
  var { clipPathId: t, points: n, props: r } = e,
    { dot: i, dataKey: a, needClip: o } = r;
  if (!hn(n, i)) return null;
  var { id: s } = r,
    c = sn(r, $t),
    l = Ye(i),
    u = j(c),
    d = we(i),
    f = n.map((e, t) =>
      mn(
        i,
        J(
          J(J({ key: `dot-${t}`, r: 3 }, u), d),
          {},
          {
            index: t,
            cx: e.x,
            cy: e.y,
            dataKey: a,
            value: e.value,
            payload: e.payload,
            points: n,
          },
        ),
      ),
    ),
    p = { clipPath: o ? `url(#clipPath-${l ? `` : `dots-`}${t})` : void 0 };
  return K.createElement(
    N,
    Y({ className: `recharts-line-dots`, key: `dots` }, p),
    f,
  );
}
function _n(e) {
  var { showLabels: t, children: n, points: r } = e,
    i = (0, K.useMemo)(
      () =>
        r?.map((e) => {
          var t = { x: e.x, y: e.y, width: 0, height: 0 };
          return J(
            J({}, t),
            {},
            {
              value: e.value,
              payload: e.payload,
              viewBox: t,
              parentViewBox: void 0,
              fill: void 0,
            },
          );
        }),
      [r],
    );
  return K.createElement(se, { value: t ? i : null }, n);
}
function vn(e) {
  var {
      clipPathId: t,
      pathRef: n,
      points: r,
      strokeDasharray: i,
      props: a,
    } = e,
    { type: o, layout: s, connectNulls: c, needClip: l } = a,
    u = sn(a, en),
    d = J(
      J({}, Ee(u)),
      {},
      {
        fill: `none`,
        className: `recharts-line-curve`,
        clipPath: l ? `url(#clipPath-${t})` : void 0,
        points: r,
        type: o,
        layout: s,
        connectNulls: c,
        strokeDasharray: i ?? a.strokeDasharray,
      },
    );
  return K.createElement(
    K.Fragment,
    null,
    r?.length > 1 && K.createElement(ee, Y({}, d, { pathRef: n })),
    K.createElement(gn, { points: r, clipPathId: t, props: a }),
  );
}
function yn(e) {
  try {
    return (e && e.getTotalLength && e.getTotalLength()) || 0;
  } catch {
    return 0;
  }
}
function bn(e) {
  var {
      clipPathId: t,
      props: n,
      pathRef: r,
      previousPointsRef: i,
      longestAnimatedLengthRef: a,
    } = e,
    {
      points: o,
      strokeDasharray: s,
      isAnimationActive: c,
      animationBegin: l,
      animationDuration: u,
      animationEasing: d,
      animateNewValues: f,
      width: p,
      height: m,
      onAnimationEnd: h,
      onAnimationStart: g,
    } = n,
    _ = i.current,
    v = ce(n, `recharts-line-`),
    [y, b] = (0, K.useState)(!1),
    x = !y,
    S = (0, K.useCallback)(() => {
      (typeof h == `function` && h(), b(!1));
    }, [h]),
    w = (0, K.useCallback)(() => {
      (typeof g == `function` && g(), b(!0));
    }, [g]),
    T = yn(r.current),
    E = a.current;
  return K.createElement(
    _n,
    { points: o, showLabels: x },
    n.children,
    K.createElement(
      ue,
      {
        animationId: v,
        begin: l,
        duration: u,
        isActive: c,
        easing: d,
        onAnimationEnd: S,
        onAnimationStart: w,
        key: v,
      },
      (e) => {
        var l = M(E, T + E, e),
          u = Math.min(l, T),
          d = c
            ? s
              ? pn(
                  u,
                  T,
                  `${s}`.split(/[,\s]+/gim).map((e) => parseFloat(e)),
                )
              : dn(T, u)
            : s == null
              ? void 0
              : String(s);
        if (_) {
          var h = _.length / o.length,
            g =
              e === 1
                ? o
                : o.map((t, n) => {
                    var r = Math.floor(n * h);
                    if (_[r]) {
                      var i = _[r];
                      return J(
                        J({}, t),
                        {},
                        { x: M(i.x, t.x, e), y: M(i.y, t.y, e) },
                      );
                    }
                    return f
                      ? J(
                          J({}, t),
                          {},
                          { x: M(p * 2, t.x, e), y: M(m / 2, t.y, e) },
                        )
                      : J(J({}, t), {}, { x: t.x, y: t.y });
                  });
          return (
            (i.current = g),
            K.createElement(vn, {
              props: n,
              points: g,
              clipPathId: t,
              pathRef: r,
              strokeDasharray: d,
            })
          );
        }
        return (
          e > 0 && T > 0 && ((i.current = o), (a.current = u)),
          K.createElement(vn, {
            props: n,
            points: o,
            clipPathId: t,
            pathRef: r,
            strokeDasharray: d,
          })
        );
      },
    ),
    K.createElement(C, { label: n.label }),
  );
}
function xn(e) {
  var { clipPathId: t, props: n } = e,
    r = (0, K.useRef)(null),
    i = (0, K.useRef)(0),
    a = (0, K.useRef)(null);
  return K.createElement(bn, {
    props: n,
    clipPathId: t,
    previousPointsRef: r,
    longestAnimatedLengthRef: i,
    pathRef: a,
  });
}
var Sn = (e, t) => ({
    x: e.x,
    y: e.y,
    value: e.value,
    errorVal: Be(e.payload, t),
  }),
  Cn = class extends K.Component {
    render() {
      var {
        hide: e,
        dot: t,
        points: n,
        className: r,
        xAxisId: i,
        yAxisId: a,
        top: o,
        left: s,
        width: c,
        height: l,
        id: u,
        needClip: d,
      } = this.props;
      if (e) return null;
      var f = Qe(`recharts-line`, r),
        p = u,
        { r: m, strokeWidth: h } = Qt(t),
        g = Ye(t),
        _ = m * 2 + h;
      return K.createElement(
        K.Fragment,
        null,
        K.createElement(
          N,
          { className: f },
          d &&
            K.createElement(
              `defs`,
              null,
              K.createElement(Te, { clipPathId: p, xAxisId: i, yAxisId: a }),
              !g &&
                K.createElement(
                  `clipPath`,
                  { id: `clipPath-dots-${p}` },
                  K.createElement(`rect`, {
                    x: s - _ / 2,
                    y: o - _ / 2,
                    width: c + _,
                    height: l + _,
                  }),
                ),
            ),
          K.createElement(
            pe,
            {
              xAxisId: i,
              yAxisId: a,
              data: n,
              dataPointFormatter: Sn,
              errorBarOffset: 0,
            },
            K.createElement(xn, { props: this.props, clipPathId: p }),
          ),
        ),
        K.createElement(At, {
          activeDot: this.props.activeDot,
          points: n,
          mainColor: this.props.stroke,
          itemDataKey: this.props.dataKey,
        }),
      );
    }
  },
  wn = {
    activeDot: !0,
    animateNewValues: !0,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: `ease`,
    connectNulls: !1,
    dot: !0,
    fill: `#fff`,
    hide: !1,
    isAnimationActive: !Re.isSsr,
    label: !1,
    legendType: `line`,
    stroke: `#3182bd`,
    strokeWidth: 1,
    xAxisId: 0,
    yAxisId: 0,
  };
function Tn(e) {
  var t = T(e, wn),
    {
      activeDot: n,
      animateNewValues: r,
      animationBegin: i,
      animationDuration: a,
      animationEasing: o,
      connectNulls: s,
      dot: c,
      hide: l,
      isAnimationActive: u,
      label: d,
      legendType: f,
      xAxisId: p,
      yAxisId: m,
      id: h,
    } = t,
    g = sn(t, tn),
    { needClip: _ } = Ce(p, m),
    v = Ze(),
    y = de(),
    b = k(),
    x = He((e) => Zt(e, p, m, b, h));
  if ((y !== `horizontal` && y !== `vertical`) || x == null || v == null)
    return null;
  var { height: S, width: C, x: w, y: E } = v;
  return K.createElement(
    Cn,
    Y({}, g, {
      id: h,
      connectNulls: s,
      dot: c,
      activeDot: n,
      animateNewValues: r,
      animationBegin: i,
      animationDuration: a,
      animationEasing: o,
      isAnimationActive: u,
      hide: l,
      label: d,
      legendType: f,
      xAxisId: p,
      yAxisId: m,
      points: x,
      layout: y,
      height: S,
      width: C,
      left: w,
      top: E,
      needClip: _,
    }),
  );
}
function En(e) {
  var {
    layout: t,
    xAxis: n,
    yAxis: r,
    xAxisTicks: i,
    yAxisTicks: a,
    dataKey: o,
    bandSize: s,
    displayedData: c,
  } = e;
  return c
    .map((e, c) => {
      var l = Be(e, o);
      if (t === `horizontal`)
        return {
          x: be({ axis: n, ticks: i, bandSize: s, entry: e, index: c }),
          y: ye(l) ? null : r.scale(l),
          value: l,
          payload: e,
        };
      var u = ye(l) ? null : n.scale(l),
        d = be({ axis: r, ticks: a, bandSize: s, entry: e, index: c });
      return u == null || d == null
        ? null
        : { x: u, y: d, value: l, payload: e };
    })
    .filter(Boolean);
}
function Dn(e) {
  var t = T(e, wn),
    n = k();
  return K.createElement(Xe, { id: t.id, type: `line` }, (e) =>
    K.createElement(
      K.Fragment,
      null,
      K.createElement(A, { legendPayload: ln(t) }),
      K.createElement(x, { fn: un, args: t }),
      K.createElement(he, {
        type: `line`,
        id: e,
        data: t.data,
        xAxisId: t.xAxisId,
        yAxisId: t.yAxisId,
        zAxisId: 0,
        dataKey: t.dataKey,
        hide: t.hide,
        isPanorama: n,
      }),
      K.createElement(Tn, Y({}, t, { id: e })),
    ),
  );
}
var On = K.memo(Dn);
On.displayName = `Line`;
var kn = (e, t, n, r) => D(e, `xAxis`, t, r),
  An = (e, t, n, r) => oe(e, `xAxis`, t, r),
  jn = (e, t, n, r) => D(e, `yAxis`, n, r),
  Mn = (e, t, n, r) => oe(e, `yAxis`, n, r),
  Nn = me([O, kn, jn, An, Mn], (e, t, n, r, i) =>
    Oe(e, `xAxis`) ? v(t, r, !1) : v(n, i, !1),
  ),
  Pn = me([$e, (e, t, n, r, i) => i], (e, t) =>
    e.filter((e) => e.type === `area`).find((e) => e.id === t),
  ),
  Fn = me(
    [
      O,
      kn,
      jn,
      An,
      Mn,
      (e, t, n, r, i) => {
        var a = Pn(e, t, n, r, i);
        if (a != null) {
          var o = O(e),
            s = Oe(o, `xAxis`) ? te(e, `yAxis`, n, r) : te(e, `xAxis`, t, r);
          if (s != null) {
            var { stackId: c } = a,
              l = b(a);
            if (c != null && l != null)
              return s[c]?.stackedData?.find((e) => e.key === l);
          }
        }
      },
      le,
      Nn,
      Pn,
    ],
    (e, t, n, r, i, a, o, s, c) => {
      var { chartData: l, dataStartIndex: u, dataEndIndex: d } = o;
      if (
        !(
          c == null ||
          (e !== `horizontal` && e !== `vertical`) ||
          t == null ||
          n == null ||
          r == null ||
          i == null ||
          r.length === 0 ||
          i.length === 0 ||
          s == null
        )
      ) {
        var { data: f } = c,
          p = f && f.length > 0 ? f : l?.slice(u, d + 1);
        if (p != null)
          return sr({
            layout: e,
            xAxis: t,
            yAxis: n,
            xAxisTicks: r,
            yAxisTicks: i,
            dataStartIndex: u,
            areaSettings: c,
            stackedData: a,
            displayedData: p,
            chartBaseValue: void 0,
            bandSize: s,
          });
      }
    },
  ),
  In = [`id`],
  Ln = [
    `activeDot`,
    `animationBegin`,
    `animationDuration`,
    `animationEasing`,
    `connectNulls`,
    `dot`,
    `fill`,
    `fillOpacity`,
    `hide`,
    `isAnimationActive`,
    `legendType`,
    `stroke`,
    `xAxisId`,
    `yAxisId`,
  ];
function Rn(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = zn(e, t);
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
function zn(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Bn(e, t) {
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
function X(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Bn(Object(n), !0).forEach(function (t) {
          Vn(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Bn(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Vn(e, t, n) {
  return (
    (t = Hn(t)) in e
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
function Hn(e) {
  var t = Un(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Un(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Z() {
  return (
    (Z = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Z.apply(null, arguments)
  );
}
function Wn(e, t) {
  return e && e !== `none` ? e : t;
}
var Gn = (e) => {
  var { dataKey: t, name: n, stroke: r, fill: i, legendType: a, hide: o } = e;
  return [
    {
      inactive: o,
      dataKey: t,
      type: a,
      color: Wn(r, i),
      value: Ne(n, t),
      payload: e,
    },
  ];
};
function Kn(e) {
  var {
    dataKey: t,
    data: n,
    stroke: r,
    strokeWidth: i,
    fill: a,
    name: o,
    hide: s,
    unit: c,
  } = e;
  return {
    dataDefinedOnItem: n,
    positions: void 0,
    settings: {
      stroke: r,
      strokeWidth: i,
      fill: a,
      dataKey: t,
      nameKey: void 0,
      name: Ne(o, t),
      hide: s,
      type: e.tooltipType,
      color: Wn(r, a),
      unit: c,
    },
  };
}
var qn = (e, t) => {
  var n;
  if (K.isValidElement(e)) n = K.cloneElement(e, t);
  else if (typeof e == `function`) n = e(t);
  else {
    var r = Qe(`recharts-area-dot`, typeof e == `boolean` ? `` : e.className);
    n = K.createElement(Ct, Z({}, t, { className: r }));
  }
  return n;
};
function Jn(e, t) {
  return e == null ? !1 : t ? !0 : e.length === 1;
}
function Yn(e) {
  var { clipPathId: t, points: n, props: r } = e,
    { needClip: i, dot: a, dataKey: o } = r;
  if (!Jn(n, a)) return null;
  var s = Ye(a),
    c = j(r),
    l = we(a),
    u = n.map((e, t) =>
      qn(
        a,
        X(
          X(X({ key: `dot-${t}`, r: 3 }, c), l),
          {},
          {
            index: t,
            cx: e.x,
            cy: e.y,
            dataKey: o,
            value: e.value,
            payload: e.payload,
            points: n,
          },
        ),
      ),
    ),
    d = { clipPath: i ? `url(#clipPath-${s ? `` : `dots-`}${t})` : void 0 };
  return K.createElement(N, Z({ className: `recharts-area-dots` }, d), u);
}
function Xn(e) {
  var { showLabels: t, children: n, points: r } = e,
    i = r.map((e) => {
      var t = { x: e.x, y: e.y, width: 0, height: 0 };
      return X(
        X({}, t),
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
  return K.createElement(se, { value: t ? i : null }, n);
}
function Zn(e) {
  var { points: t, baseLine: n, needClip: r, clipPathId: i, props: a } = e,
    { layout: o, type: s, stroke: c, connectNulls: l, isRange: u } = a,
    { id: d } = a,
    f = Rn(a, In),
    p = j(f);
  return K.createElement(
    K.Fragment,
    null,
    t?.length > 1 &&
      K.createElement(
        N,
        { clipPath: r ? `url(#clipPath-${i})` : void 0 },
        K.createElement(
          ee,
          Z({}, p, {
            id: d,
            points: t,
            connectNulls: l,
            type: s,
            baseLine: n,
            layout: o,
            stroke: `none`,
            className: `recharts-area-area`,
          }),
        ),
        c !== `none` &&
          K.createElement(
            ee,
            Z({}, p, {
              className: `recharts-area-curve`,
              layout: o,
              type: s,
              connectNulls: l,
              fill: `none`,
              points: t,
            }),
          ),
        c !== `none` &&
          u &&
          K.createElement(
            ee,
            Z({}, p, {
              className: `recharts-area-curve`,
              layout: o,
              type: s,
              connectNulls: l,
              fill: `none`,
              points: n,
            }),
          ),
      ),
    K.createElement(Yn, { points: t, props: f, clipPathId: i }),
  );
}
function Qn(e) {
  var { alpha: t, baseLine: n, points: r, strokeWidth: i } = e,
    a = r[0].y,
    o = r[r.length - 1].y;
  if (!fe(a) || !fe(o)) return null;
  var s = t * Math.abs(a - o),
    c = Math.max(...r.map((e) => e.x || 0));
  return (
    Le(n)
      ? (c = Math.max(n, c))
      : n &&
        Array.isArray(n) &&
        n.length &&
        (c = Math.max(...n.map((e) => e.x || 0), c)),
    Le(c)
      ? K.createElement(`rect`, {
          x: 0,
          y: a < o ? a : a - s,
          width: c + (i ? parseInt(`${i}`, 10) : 1),
          height: Math.floor(s),
        })
      : null
  );
}
function $n(e) {
  var { alpha: t, baseLine: n, points: r, strokeWidth: i } = e,
    a = r[0].x,
    o = r[r.length - 1].x;
  if (!fe(a) || !fe(o)) return null;
  var s = t * Math.abs(a - o),
    c = Math.max(...r.map((e) => e.y || 0));
  return (
    Le(n)
      ? (c = Math.max(n, c))
      : n &&
        Array.isArray(n) &&
        n.length &&
        (c = Math.max(...n.map((e) => e.y || 0), c)),
    Le(c)
      ? K.createElement(`rect`, {
          x: a < o ? a : a - s,
          y: 0,
          width: s,
          height: Math.floor(c + (i ? parseInt(`${i}`, 10) : 1)),
        })
      : null
  );
}
function er(e) {
  var { alpha: t, layout: n, points: r, baseLine: i, strokeWidth: a } = e;
  return n === `vertical`
    ? K.createElement(Qn, { alpha: t, points: r, baseLine: i, strokeWidth: a })
    : K.createElement($n, { alpha: t, points: r, baseLine: i, strokeWidth: a });
}
function tr(e) {
  var {
      needClip: t,
      clipPathId: n,
      props: r,
      previousPointsRef: i,
      previousBaselineRef: a,
    } = e,
    {
      points: o,
      baseLine: s,
      isAnimationActive: c,
      animationBegin: l,
      animationDuration: u,
      animationEasing: d,
      onAnimationStart: f,
      onAnimationEnd: p,
    } = r,
    m = ce(r, `recharts-area-`),
    [h, g] = (0, K.useState)(!1),
    _ = !h,
    v = (0, K.useCallback)(() => {
      (typeof p == `function` && p(), g(!1));
    }, [p]),
    y = (0, K.useCallback)(() => {
      (typeof f == `function` && f(), g(!0));
    }, [f]),
    b = i.current,
    x = a.current;
  return K.createElement(
    Xn,
    { showLabels: _, points: o },
    r.children,
    K.createElement(
      ue,
      {
        animationId: m,
        begin: l,
        duration: u,
        isActive: c,
        easing: d,
        onAnimationEnd: v,
        onAnimationStart: y,
        key: m,
      },
      (e) => {
        if (b) {
          var l = b.length / o.length,
            u =
              e === 1
                ? o
                : o.map((t, n) => {
                    var r = Math.floor(n * l);
                    if (b[r]) {
                      var i = b[r];
                      return X(
                        X({}, t),
                        {},
                        { x: M(i.x, t.x, e), y: M(i.y, t.y, e) },
                      );
                    }
                    return t;
                  }),
            d = Le(s)
              ? M(x, s, e)
              : ye(s) || Ke(s)
                ? M(x, 0, e)
                : s.map((t, n) => {
                    var r = Math.floor(n * l);
                    if (Array.isArray(x) && x[r]) {
                      var i = x[r];
                      return X(
                        X({}, t),
                        {},
                        { x: M(i.x, t.x, e), y: M(i.y, t.y, e) },
                      );
                    }
                    return t;
                  });
          return (
            e > 0 && ((i.current = u), (a.current = d)),
            K.createElement(Zn, {
              points: u,
              baseLine: d,
              needClip: t,
              clipPathId: n,
              props: r,
            })
          );
        }
        return (
          e > 0 && ((i.current = o), (a.current = s)),
          K.createElement(
            N,
            null,
            c &&
              K.createElement(
                `defs`,
                null,
                K.createElement(
                  `clipPath`,
                  { id: `animationClipPath-${n}` },
                  K.createElement(er, {
                    alpha: e,
                    points: o,
                    baseLine: s,
                    layout: r.layout,
                    strokeWidth: r.strokeWidth,
                  }),
                ),
              ),
            K.createElement(
              N,
              { clipPath: `url(#animationClipPath-${n})` },
              K.createElement(Zn, {
                points: o,
                baseLine: s,
                needClip: t,
                clipPathId: n,
                props: r,
              }),
            ),
          )
        );
      },
    ),
    K.createElement(C, { label: r.label }),
  );
}
function nr(e) {
  var { needClip: t, clipPathId: n, props: r } = e,
    i = (0, K.useRef)(null),
    a = (0, K.useRef)();
  return K.createElement(tr, {
    needClip: t,
    clipPathId: n,
    props: r,
    previousPointsRef: i,
    previousBaselineRef: a,
  });
}
var rr = class extends K.PureComponent {
    render() {
      var {
        hide: e,
        dot: t,
        points: n,
        className: r,
        top: i,
        left: a,
        needClip: o,
        xAxisId: s,
        yAxisId: c,
        width: l,
        height: u,
        id: d,
        baseLine: f,
      } = this.props;
      if (e) return null;
      var p = Qe(`recharts-area`, r),
        m = d,
        { r: h, strokeWidth: g } = Qt(t),
        _ = Ye(t),
        v = h * 2 + g;
      return K.createElement(
        K.Fragment,
        null,
        K.createElement(
          N,
          { className: p },
          o &&
            K.createElement(
              `defs`,
              null,
              K.createElement(Te, { clipPathId: m, xAxisId: s, yAxisId: c }),
              !_ &&
                K.createElement(
                  `clipPath`,
                  { id: `clipPath-dots-${m}` },
                  K.createElement(`rect`, {
                    x: a - v / 2,
                    y: i - v / 2,
                    width: l + v,
                    height: u + v,
                  }),
                ),
            ),
          K.createElement(nr, {
            needClip: o,
            clipPathId: m,
            props: this.props,
          }),
        ),
        K.createElement(At, {
          points: n,
          mainColor: Wn(this.props.stroke, this.props.fill),
          itemDataKey: this.props.dataKey,
          activeDot: this.props.activeDot,
        }),
        this.props.isRange &&
          Array.isArray(f) &&
          K.createElement(At, {
            points: f,
            mainColor: Wn(this.props.stroke, this.props.fill),
            itemDataKey: this.props.dataKey,
            activeDot: this.props.activeDot,
          }),
      );
    }
  },
  ir = {
    activeDot: !0,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: `ease`,
    connectNulls: !1,
    dot: !1,
    fill: `#3182bd`,
    fillOpacity: 0.6,
    hide: !1,
    isAnimationActive: !Re.isSsr,
    legendType: `line`,
    stroke: `#3182bd`,
    xAxisId: 0,
    yAxisId: 0,
  };
function ar(e) {
  var t = T(e, ir),
    {
      activeDot: n,
      animationBegin: r,
      animationDuration: i,
      animationEasing: a,
      connectNulls: o,
      dot: s,
      fill: c,
      fillOpacity: l,
      hide: u,
      isAnimationActive: d,
      legendType: f,
      stroke: p,
      xAxisId: m,
      yAxisId: h,
    } = t,
    g = Rn(t, Ln),
    _ = de(),
    v = re(),
    { needClip: y } = Ce(m, h),
    b = k(),
    {
      points: x,
      isRange: S,
      baseLine: C,
    } = He((t) => Fn(t, m, h, b, e.id)) ?? {},
    w = Ze();
  if (
    (_ !== `horizontal` && _ !== `vertical`) ||
    w == null ||
    (v !== `AreaChart` && v !== `ComposedChart`)
  )
    return null;
  var { height: E, width: D, x: O, y: ee } = w;
  return !x || !x.length
    ? null
    : K.createElement(
        rr,
        Z({}, g, {
          activeDot: n,
          animationBegin: r,
          animationDuration: i,
          animationEasing: a,
          baseLine: C,
          connectNulls: o,
          dot: s,
          fill: c,
          fillOpacity: l,
          height: E,
          hide: u,
          layout: _,
          isAnimationActive: d,
          isRange: S,
          legendType: f,
          needClip: y,
          points: x,
          stroke: p,
          width: D,
          left: O,
          top: ee,
          xAxisId: m,
          yAxisId: h,
        }),
      );
}
var or = (e, t, n, r, i) => {
  var a = n ?? t;
  if (Le(a)) return a;
  var o = e === `horizontal` ? i : r,
    s = o.scale.domain();
  if (o.type === `number`) {
    var c = Math.max(s[0], s[1]),
      l = Math.min(s[0], s[1]);
    return a === `dataMin`
      ? l
      : a === `dataMax` || c < 0
        ? c
        : Math.max(Math.min(s[0], s[1]), 0);
  }
  return a === `dataMin` ? s[0] : a === `dataMax` ? s[1] : s[0];
};
function sr(e) {
  var {
      areaSettings: { connectNulls: t, baseValue: n, dataKey: r },
      stackedData: i,
      layout: a,
      chartBaseValue: o,
      xAxis: s,
      yAxis: c,
      displayedData: l,
      dataStartIndex: u,
      xAxisTicks: d,
      yAxisTicks: f,
      bandSize: p,
    } = e,
    m = i && i.length,
    h = or(a, o, n, s, c),
    g = a === `horizontal`,
    _ = !1,
    v = l.map((e, n) => {
      var a;
      m
        ? (a = i[u + n])
        : ((a = Be(e, r)), Array.isArray(a) ? (_ = !0) : (a = [h, a]));
      var o = a[1] == null || (m && !t && Be(e, r) == null);
      return g
        ? {
            x: be({ axis: s, ticks: d, bandSize: p, entry: e, index: n }),
            y: o ? null : c.scale(a[1]),
            value: a,
            payload: e,
          }
        : {
            x: o ? null : s.scale(a[1]),
            y: be({ axis: c, ticks: f, bandSize: p, entry: e, index: n }),
            value: a,
            payload: e,
          };
    });
  return {
    points: v,
    baseLine:
      m || _
        ? v.map((e) => {
            var t = Array.isArray(e.value) ? e.value[0] : null;
            return g
              ? {
                  x: e.x,
                  y: t != null && e.y != null ? c.scale(t) : null,
                  payload: e.payload,
                }
              : {
                  x: t == null ? null : s.scale(t),
                  y: e.y,
                  payload: e.payload,
                };
          })
        : g
          ? c.scale(h)
          : s.scale(h),
    isRange: _,
  };
}
function cr(e) {
  var t = T(e, ir),
    n = k();
  return K.createElement(Xe, { id: t.id, type: `area` }, (e) =>
    K.createElement(
      K.Fragment,
      null,
      K.createElement(A, { legendPayload: Gn(t) }),
      K.createElement(x, { fn: Kn, args: t }),
      K.createElement(he, {
        type: `area`,
        id: e,
        data: t.data,
        dataKey: t.dataKey,
        xAxisId: t.xAxisId,
        yAxisId: t.yAxisId,
        zAxisId: 0,
        stackId: We(t.stackId),
        hide: t.hide,
        barSize: void 0,
        baseValue: t.baseValue,
        isPanorama: n,
        connectNulls: t.connectNulls,
      }),
      K.createElement(ar, Z({}, t, { id: e })),
    ),
  );
}
var lr = K.memo(cr);
lr.displayName = `Area`;
var ur = [`axis`],
  dr = (0, K.forwardRef)((e, t) =>
    K.createElement(De, {
      chartName: `ComposedChart`,
      defaultTooltipEventType: `axis`,
      validateTooltipEventTypes: ur,
      tooltipPayloadSearcher: ne,
      categoricalChartProps: e,
      ref: t,
    }),
  );
function fr(e, t, n = NaN) {
  let { strSymbol: r, strDecimalSymbol: i, strThousandsSeparator: a } = ze(t);
  ((e = e
    .replace(r, ``)
    .replace(`.--`, `.00`)
    .replace(/ /g, ``)
    .replace(pr(a), ``)),
    i !== `.` && (e = e.replace(pr(i), `.`)));
  let o = e.indexOf(`.`),
    s = e.lastIndexOf(`.`);
  if (o !== -1 && o !== s) {
    let t = e.split(`.`);
    t[t.length - 1].length > 0 &&
      (e = `${t.slice(0, -1).join(``)}.${t[t.length - 1]}`);
  }
  let c = parseFloat(e) * 100;
  return isNaN(c) ? n : Math.floor(c + 1e-6);
}
function pr(e) {
  return e === `.` ? /\./g : new RegExp(e, `g`);
}
function mr(e) {
  let { children: t } = e;
  return (0, q.jsx)(ke, {
    isAnimationActive: !1,
    content: (e) => {
      let n = typeof t == `function` ? t(e) : t;
      return n
        ? (0, q.jsx)(F, {
            background: `dull-7`,
            radius: `md`,
            padding: `2`,
            elevation: `1`,
            children: n,
          })
        : null;
    },
  });
}
K.memo(function () {
  return (0, q.jsx)(ge, { stroke: `#FFFFFF10`, fill: `var(--color-dull-5)` });
});
function hr(e) {
  let [t, n] = (0, K.useState)(null);
  return {
    props: {
      onMouseDown: (e, t) => {
        e.activeCoordinate &&
          (n([e, e]), t.preventDefault(), t.stopPropagation());
      },
      onMouseUp: (r, i) => {
        if (
          t &&
          r.activeCoordinate &&
          t[0].activeCoordinate.x !== r.activeCoordinate.x
        ) {
          let n = t[0];
          n.activeCoordinate.x < r.activeCoordinate.x
            ? e.onSelection(n, r)
            : e.onSelection(r, n);
        }
        n(null);
      },
      onMouseMove: t ? (e) => n((t) => t && [t[0], e]) : void 0,
    },
    activeDrag: t,
  };
}
function gr(e) {
  let {
    id: t,
    color: n,
    stops: r = [
      [`0%`, 0.7],
      [`100%`, 0],
    ],
    gradientUnits: i,
  } = e;
  return (0, q.jsx)(`linearGradient`, {
    id: t,
    x1: `0`,
    y1: `0`,
    x2: `0`,
    y2: `100%`,
    gradientUnits: i,
    children: r.map(([e, t, r], i) =>
      (0, q.jsx)(`stop`, { offset: e, stopColor: r ?? n, stopOpacity: t }, i),
    ),
  });
}
function _r(e) {
  let { dataKey: t, color: n, numPoints: r, ...i } = e;
  return (0, q.jsx)(On, {
    dataKey: t,
    stroke: n,
    dot: r === 1,
    strokeWidth: 2,
    yAxisId: `price`,
    isAnimationActive: !1,
    connectNulls: !0,
    ...i,
  });
}
function vr(e) {
  let { scale: t, dataKey: n } = e,
    r = (0, K.useId)(),
    i = {
      dataKey: n,
      fill: `url(#${r})`,
      yAxisId: `purchases`,
      isAnimationActive: !1,
    };
  return (0, q.jsxs)(q.Fragment, {
    children: [
      (0, q.jsx)(`defs`, {
        children: (0, q.jsx)(gr, {
          id: r,
          color: `var(--color-blue-9)`,
          stops: [
            [`0%`, 1],
            [
              `50%`,
              1,
              `color-mix(in srgb, var(--color-blue-9) 25%, var(--color-dull-5))`,
            ],
          ],
          gradientUnits: `userSpaceOnUse`,
        }),
      }),
      t === `lifetime`
        ? (0, q.jsx)(lr, { ...i, strokeOpacity: 0.25, connectNulls: !0 })
        : (0, q.jsx)(Me, { ...i }),
    ],
  });
}
function yr() {
  typeof y == `function`
    ? y({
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
var Q = e(a(), 1),
  br = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.webcookie || z(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { webcookie: { n: 1, br: H.readString, bw: I.writeString } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= L(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return B(e.M(), t, n);
    }
    static fromObject(t) {
      return P(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return W(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CEconMarket_IsMarketplaceAllowed_Request`;
    }
  },
  xr = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.allowed || z(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            allowed: { n: 1, br: H.readBool, bw: I.writeBool },
            reason: { n: 2, br: H.readUint32, bw: I.writeUint32 },
            allowed_at_time: { n: 3, br: H.readUint32, bw: I.writeUint32 },
            steamguard_required_days: {
              n: 4,
              br: H.readUint32,
              bw: I.writeUint32,
            },
            forms_requested: { n: 7, br: H.readBool, bw: I.writeBool },
            forms_require_verification: {
              n: 8,
              br: H.readBool,
              bw: I.writeBool,
            },
            new_device_cooldown_days: {
              n: 9,
              br: H.readUint32,
              bw: I.writeUint32,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= L(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return B(e.M(), t, n);
    }
    static fromObject(t) {
      return P(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return W(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CEconMarket_IsMarketplaceAllowed_Response`;
    }
  },
  Sr;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`EconMarket.IsMarketplaceAllowed#1`, V(br, t, n), xr, {
      ePrivilege: 1,
    });
  }
  e.IsMarketplaceAllowed = t;
})((Sr ||= {}));
var Cr = {
    resultsView: `grid`,
    priceTimeScale: `month`,
    searchSort: 0,
    homeMyOrders: !0,
    homeMyListingsCount: `15`,
    homeMyBuyOrdersCount: `15`,
    listsPageSize: `50`,
  },
  wr = (0, K.createContext)({
    prefs: Cr,
    onChange: () =>
      console.error(
        `Cannot update market display preferences. Missing provider.`,
      ),
  });
function Tr(e) {
  let { prefs: t, onChange: n, children: r } = e,
    i = (0, K.useRef)(t);
  i.current = t;
  let a = (0, K.useMemo)(() => ({ ...Cr, ...t }), [t]),
    o = (0, K.useCallback)(
      (e) => {
        let t = (e) => {
          let t = { ...e };
          for (let [e, n] of Object.entries(Cr)) t[e] === n && delete t[e];
          return t;
        };
        n(
          typeof e == `function`
            ? (n) => {
                let r = e({ ...Cr, ...n });
                return t(r);
              }
            : e,
        );
      },
      [n],
    ),
    s = (0, K.useMemo)(() => ({ prefs: a, onChange: o }), [a, o]);
  return (0, q.jsx)(wr, { value: s, children: r });
}
function Er() {
  let { prefs: e, onChange: t } = (0, K.useContext)(wr);
  return [e, t];
}
function Dr(e) {
  let [t, n] = Er();
  return [
    t[e],
    (0, K.useCallback)((t) => n((n) => ({ ...n, [e]: t })), [n, e]),
  ];
}
var Or = `VJlhvA2sWGg-`,
  kr = 86400,
  Ar = 604800;
yr();
var jr = { week: kr / 4, month: kr, year: Ar, lifetime: Ar },
  Mr = { week: kr / 48, month: kr / 48, year: kr / 2, lifetime: kr / 2 };
function Nr(e, t) {
  let n = new Date(e * 1e3);
  switch (t) {
    case `week`:
      n.setDate(n.getDate() - 7);
      break;
    case `month`:
      n.setMonth(n.getMonth() - 1);
      break;
    case `year`:
    case `lifetime`:
      n.setFullYear(n.getFullYear() - 1);
      break;
    default:
      ct(t, `Unhandled graph scale: ${t}`);
  }
  return Math.floor(n.getTime() / 1e3);
}
function Pr(e) {
  let { priceHistory: t, height: n } = e,
    [r, i] = Dr(`priceTimeScale`),
    a = Vr(t, r),
    o = (0, K.useMemo)(
      () => a.reduce((e, t) => e + +(t.purchases > 0), 0),
      [a],
    ),
    s = (0, K.useId)();
  return (0, q.jsxs)(Fr, {
    currency: t.ecurrency,
    data: a,
    scale: r,
    onScaleChange: i,
    height: n,
    children: [
      (0, q.jsx)(ge, {
        horizontal: !1,
        vertical: !1,
        fill: `var(--color-dull-5)`,
        yAxisId: `price`,
      }),
      (0, q.jsxs)(`defs`, {
        children: [
          (0, q.jsx)(gr, {
            id: `${s}price`,
            color: `var(--color-green-7)`,
            stops: [
              [`0%`, 0.5],
              [`90%`, 0],
            ],
            gradientUnits: `userSpaceOnUse`,
          }),
          (0, q.jsxs)(`filter`, {
            id: `${s}band`,
            children: [
              (0, q.jsx)(`feColorMatrix`, {
                in: `SourceAlpha`,
                values: `0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 100 0`,
                result: `solid`,
              }),
              (0, q.jsx)(`feOffset`, {
                in: `solid`,
                dy: `60`,
                result: `shifted`,
              }),
              (0, q.jsx)(`feGaussianBlur`, {
                in: `shifted`,
                stdDeviation: `25`,
                result: `blurred`,
              }),
              (0, q.jsx)(`feComposite`, {
                in: `SourceGraphic`,
                in2: `blurred`,
                operator: `out`,
              }),
            ],
          }),
        ],
      }),
      (0, q.jsx)(vr, { dataKey: `purchases`, scale: r }),
      (0, q.jsx)(lr, {
        dataKey: `price`,
        yAxisId: `price`,
        stroke: `none`,
        fill: `url(#${s}price)`,
        fillOpacity: 1,
        filter: `url(#${s}band)`,
        activeDot: !1,
        tooltipType: `none`,
        isAnimationActive: !1,
        connectNulls: !0,
      }),
      (0, q.jsx)(_r, {
        dataKey: `price`,
        color: `var(--color-green-7)`,
        numPoints: o,
        strokeWidth: 1.5,
        className: Or,
      }),
      a.length === 0 &&
        (0, q.jsx)(Ae, {
          position: `center`,
          children: d.Localize(`#Graph_NoData`),
        }),
    ],
  });
}
function Fr(e) {
  let {
      children: t,
      currency: n,
      data: r,
      scale: i,
      onScaleChange: a,
      tooltipComponent: s,
      height: c,
    } = e,
    l = i === `week` || i === `month`,
    u = new Intl.DateTimeFormat(mt(), {
      year: `numeric`,
      month: `numeric`,
      day: `numeric`,
      hour: l ? `numeric` : void 0,
    }),
    [f, p] = (0, K.useState)(null),
    m = (0, K.useMemo)(
      () => (f ? r.filter((e) => e.time >= f[0] && e.time <= f[1]) : r),
      [r, f],
    ),
    { props: h, activeDrag: _ } = hr({
      onSelection: (e, t) =>
        e.activeLabel && t.activeLabel && p([e.activeLabel, t.activeLabel]),
    }),
    v = !!a,
    y = (e) => {
      (p(null), a && a(e));
    },
    b = !ot(`sm`),
    x =
      v &&
      (0, q.jsx)(g, {
        value: f ? null : i,
        onValueChange: y,
        options: [`week`, `month`, `year`, `lifetime`],
        getOptionLabel: Br,
        radius: `sm`,
        variant: `dim`,
      });
  return (0, q.jsxs)(F, {
    children: [
      (0, q.jsxs)(G, {
        align: `end`,
        justify: `between`,
        marginBottom: `2`,
        children: [
          (0, q.jsx)(o, {
            size: `5`,
            contrast: `subtitle`,
            children: d.Localize(`#MedianSalePrice_Graph_Title`),
          }),
          !b &&
            (0, q.jsxs)(G, {
              justify: `center`,
              gap: `2`,
              children: [
                f &&
                  (0, q.jsxs)(at, {
                    color: `dull`,
                    onClick: () => p(null),
                    children: [
                      (0, q.jsxs)(U, {
                        size: `2`,
                        contrast: `title`,
                        children: [
                          u.format(f[0] * 1e3),
                          ` - `,
                          u.format(f[1] * 1e3),
                        ],
                      }),
                      (0, q.jsx)(lt, { marginLeft: `2` }),
                    ],
                  }),
                x,
              ],
            }),
        ],
      }),
      (0, q.jsx)(F, {
        background: `dull-6`,
        padding: { initial: `1`, sm: `4` },
        paddingTop: `5`,
        children: (0, q.jsxs)(dr, {
          style: {
            width: `100%`,
            ...(c
              ? { height: c }
              : { maxHeight: `min( 70vh, 350px )`, minHeight: `320px` }),
            fontSize: `var(--text-size-3)`,
          },
          data: m,
          responsive: !0,
          ...h,
          margin: { left: 20, right: 20 },
          children: [
            (0, q.jsx)(Ir, {
              currency: n,
              scale: i,
              customDomain: f,
              tooltipComponent: s,
            }),
            t,
            _ &&
              (0, q.jsx)(Ht, {
                x1: _[0].activeLabel,
                x2: _[1].activeLabel,
                fill: `#FFFFFF`,
                fillOpacity: 0.3,
                yAxisId: `price`,
                ifOverflow: `visible`,
              }),
          ],
        }),
      }),
      b && (0, q.jsx)(F, { marginTop: `2`, children: x }),
    ],
  });
}
var Ir = K.memo(function (e) {
    let { scale: t, currency: n, customDomain: r, tooltipComponent: i } = e,
      [
        {
          rtMount: a,
          dayDateFormatter: o,
          hourDateFormatter: s,
          numberFormatter: c,
        },
      ] = (0, K.useState)(() => ({
        rtMount: Math.floor(Date.now() / 1e3),
        dayDateFormatter: new Intl.DateTimeFormat(mt(), {
          year: `numeric`,
          month: `numeric`,
          day: `numeric`,
          hour: void 0,
        }),
        hourDateFormatter: new Intl.DateTimeFormat(mt(), {
          year: `numeric`,
          month: `numeric`,
          day: `numeric`,
          hour: `numeric`,
        }),
        numberFormatter: new Intl.NumberFormat(mt()),
      })),
      l = i || Rr,
      u = t === `week` || t === `month` ? s : o,
      f = (0, K.useCallback)((e) => c.format(e), [c]),
      p = (0, K.useCallback)((e) => Ue(Math.round(e * 100), n), [n]);
    return (0, q.jsxs)(q.Fragment, {
      children: [
        (0, q.jsx)(Lr, {
          dateFormatter: u,
          mountTime: a,
          scale: t,
          customDomain: r,
        }),
        (0, q.jsx)(Pe, {
          yAxisId: `price`,
          tickMargin: 3,
          tickFormatter: p,
          width: `auto`,
          children: (0, q.jsx)(Ae, {
            angle: -90,
            position: `left`,
            offset: 10,
            fill: `var(--color-green-7)`,
            children: d.Localize(`#Graph_Label_Price`),
          }),
        }),
        (0, q.jsx)(Pe, {
          yAxisId: `purchases`,
          tickMargin: 3,
          orientation: `right`,
          tickFormatter: f,
          width: `auto`,
          allowDecimals: !1,
          children: (0, q.jsx)(Ae, {
            angle: 90,
            position: `right`,
            offset: 10,
            fill: `var(--color-blue-8)`,
            children: d.Localize(`#Graph_Label_Volume`),
          }),
        }),
        (0, q.jsx)(l, { dateFormatter: u, currency: n }),
      ],
    });
  }),
  Lr = K.memo(function (e) {
    let { dateFormatter: t, mountTime: n, scale: r, customDomain: i } = e,
      a = (0, K.useMemo)(
        () => [
          (e) => Math.min(e - Mr[r], Nr(n, r)),
          (e) => Math.max(e + Mr[r], n),
        ],
        [n, r],
      ),
      o = i || a,
      s = (0, K.useCallback)((e) => t.format(e * 1e3), [t]);
    return (0, q.jsx)(Ve, {
      dataKey: `time`,
      tickMargin: 3,
      minTickGap: 24,
      tickFormatter: s,
      scale: `time`,
      type: `number`,
      domain: o,
      allowDataOverflow: !0,
    });
  });
function Rr(e) {
  let {
      dateFormatter: t,
      currency: n,
      priceKey: r = `price`,
      purchasesKey: i = `purchases`,
    } = e,
    a = new Intl.NumberFormat();
  return (0, q.jsx)(mr, {
    children: (e) => {
      if (!e.active || !e.payload?.length || !e.payload[0].payload) return null;
      let o = e.payload[0].payload,
        s = o[r],
        c = o[i],
        l = o.time;
      if (s === void 0 || c === void 0) return null;
      let u = Ue(Math.round(s * 100), n),
        f = d.Localize(`#Graph_NumberSold`, a.format(c)),
        p = t.format(l * 1e3);
      return (0, q.jsxs)(G, {
        direction: `column`,
        gap: `2`,
        children: [
          (0, q.jsx)(U, { weight: `medium`, contrast: `title`, children: p }),
          (0, q.jsx)(U, { color: `green-7`, children: u }),
          (0, q.jsx)(U, { color: `blue-9`, children: f }),
        ],
      });
    },
  });
}
var zr = {
  week: `#Graph_TimeScale_Week`,
  month: `#Graph_TimeScale_Month`,
  year: `#Graph_TimeScale_Year`,
  lifetime: `#Graph_TimeScale_Lifetime`,
};
function Br(e) {
  return d.Localize(zr[e]);
}
function Vr(e, t) {
  let [n] = (0, K.useState)(() => Math.floor(Date.now() / 1e3));
  return (0, K.useMemo)(() => Hr(e, n), [e, n])[t];
}
function Hr(e, t) {
  let n = { week: [], month: [], year: [], lifetime: [] },
    r,
    i = new Date();
  i.setDate(i.getDate() - 7);
  let a = Math.floor(i.getTime() / 1e3),
    o = new Date();
  o.setMonth(o.getMonth() - 1);
  let s = Math.floor(o.getTime() / 1e3),
    c = new Date();
  c.setFullYear(c.getFullYear() - 1);
  let l = Math.floor(c.getTime() / 1e3);
  for (let t of e.prices || []) {
    let e = Yr(t);
    (t.time >= a && n.week.push(e), t.time >= s && n.month.push(e));
    let i = !!r && qr(r.time, e.time);
    if (t.time >= l) {
      if (!i) n.year.push(e);
      else {
        let t = n.year[n.year.length - 1];
        Array.isArray(t) ? t.push(e) : (n.year[n.year.length - 1] = [t, e]);
      }
    }
    if (!i) n.lifetime.push(e);
    else {
      let t = n.lifetime[n.lifetime.length - 1];
      Array.isArray(t)
        ? t.push(e)
        : (n.lifetime[n.lifetime.length - 1] = [t, e]);
    }
    r = e;
  }
  let u = (e, n) => {
    if (n.length === 0) return [];
    let r = n.map((e) => (Array.isArray(e) ? Xr(e) : e));
    return [...Wr(e, t, r), ...Ur(e, r), ...Gr(e, t, r)];
  };
  return {
    week: u(`week`, n.week),
    month: u(`month`, n.month),
    year: u(`year`, n.year),
    lifetime: u(`lifetime`, n.lifetime),
  };
}
function Ur(e, t) {
  if (t.length <= 1) return t;
  let n = [t[0]];
  for (let r = 1; r < t.length; r++) {
    let i = t[r - 1],
      a = t[r],
      o = i.time + jr[e];
    for (; o < a.time && !Kr(o, a.time, e);)
      (n.push({ time: o, price: void 0, purchases: 0 }), (o += jr[e]));
    n.push(a);
  }
  return n;
}
function Wr(e, t, n) {
  let r = Nr(t, e);
  if (!n.length || Kr(r, n[0].time, e)) return [];
  let i = n[0].time - jr[e],
    a = [];
  for (; i >= r;)
    (a.push({ time: i, price: void 0, purchases: 0 }), (i -= jr[e]));
  return a.reverse();
}
function Gr(e, t, n) {
  if (!n.length || Kr(t, n[n.length - 1].time, e)) return [];
  let r = t,
    i = [],
    a = n[n.length - 1].time;
  for (; r > a && !Kr(r, a, e);)
    (i.push({ time: r, price: void 0, purchases: 0 }), (r -= jr[e]));
  return i.reverse();
}
function Kr(e, t, n) {
  switch (n) {
    case `lifetime`:
    case `year`:
      return qr(e, t);
    case `month`:
    case `week`:
      return Jr(e, t);
    default:
      return (ct(n, `Unhandled time scale "${n}"`), !1);
  }
}
function qr(e, t) {
  let n = new Date(e * 1e3),
    r = new Date(t * 1e3);
  return (
    n.getFullYear() === r.getFullYear() &&
    n.getMonth() === r.getMonth() &&
    n.getDate() === r.getDate()
  );
}
function Jr(e, t) {
  return (
    qr(e, t) && new Date(e * 1e3).getHours() === new Date(t * 1e3).getHours()
  );
}
function Yr(e) {
  return { time: e.time, price: e.price_median, purchases: e.purchases };
}
function Xr(e) {
  if (
    (tt(e.length, `Cannot merge a list of zero data points!`), e.length === 1)
  )
    return e[0];
  let { unAvgSum: t, cTotal: n } = e.reduce(
      (e, t) => (
        t.price === void 0 ||
          t.purchases === void 0 ||
          ((e.unAvgSum += t.price * t.purchases), (e.cTotal += t.purchases)),
        e
      ),
      { unAvgSum: 0, cTotal: 0 },
    ),
    r = t / n;
  return { time: e[0].time, price: r, purchases: n };
}
var Zr = 1e-5;
function Qr(e) {
  return {
    nFloor: parseInt(e.wallet_market_minimum) || 1,
    nIncrement: parseInt(e.wallet_currency_increment) || 1,
  };
}
function $r(e, t, n) {
  let r = e;
  if (t > 1) {
    let i = e / t,
      a = i < 0 ? -1 : 1,
      o = Math.abs(i);
    r = a * (n ? Math.ceil(o) : Math.floor(o + 0.5)) * t;
  }
  return Math.max(r, t);
}
function ei(e, t, n, r) {
  return e <= t ? t : $r(e, n, r);
}
function ti(e, t) {
  let { nFloor: n, nIncrement: r } = Qr(t);
  return ei(e, n, r, !0);
}
function ni(e, t, n, r) {
  let i = t.fee_rate ?? 0;
  if (i <= Zr) return { nFee: 0, bCapped: !1 };
  let a = ei(Math.trunc(e * i), n, r, !1),
    o = t.fee_cap ? parseInt(t.fee_cap) : 0;
  return o > 0 && a >= o ? { nFee: o, bCapped: !0 } : { nFee: a, bCapped: !1 };
}
function ri(e) {
  return !!e?.steam_fee && !!e?.publisher_fee;
}
function $(e, t, n) {
  if (e == 0)
    return {
      nBasePrice: 0,
      nSteamFee: 0,
      nPublisherFee: 0,
      nTotal: 0,
      bSteamFeeCapped: !1,
      bPublisherFeeCapped: !1,
    };
  let { nFloor: r, nIncrement: i } = Qr(n),
    a = ei(e, r, i, !0),
    o = ni(a, t.publisher_fee ?? {}, r, i),
    s = ni(a, t.steam_fee ?? {}, r, i);
  return {
    nBasePrice: a,
    nSteamFee: s.nFee,
    nPublisherFee: o.nFee,
    nTotal: a + s.nFee + o.nFee,
    bSteamFeeCapped: s.bCapped,
    bPublisherFeeCapped: o.bCapped,
  };
}
function ii(e, t, n) {
  let { nFloor: r, nIncrement: i } = Qr(n),
    a = t.publisher_fee?.fee_rate ?? 0,
    o = t.steam_fee?.fee_rate ?? 0,
    s = e - 2 * r,
    c = (t, n) => Math.min(Math.trunc((e - n) / (1 + t)), s),
    l = $(c(a + o, 0), t, n);
  (l.bSteamFeeCapped != l.bPublisherFeeCapped &&
    (l.bPublisherFeeCapped
      ? (l = $(c(o, l.nPublisherFee), t, n))
      : l.bSteamFeeCapped && (l = $(c(a, l.nSteamFee), t, n))),
    l.bPublisherFeeCapped &&
      l.bSteamFeeCapped &&
      (l = $(e - (l.nSteamFee + l.nPublisherFee), t, n)));
  for (let r = 0; r < 3 && l.nTotal != e; r++)
    if (l.nTotal < e) l = $(l.nBasePrice + i, t, n);
    else {
      l = $(l.nBasePrice - i, t, n);
      break;
    }
  return l.nBasePrice < r ? $(r, t, n) : l;
}
function ai(e, t, n) {
  return $(e, t, n).nTotal;
}
function oi(e, t, n) {
  return ii(e, t, n).nBasePrice;
}
var si = `_37rzH4CvbMw-`;
function ci(e) {
  let {
      value: t,
      defaultValue: n,
      currency: r,
      editable: i,
      onValueChange: a,
      status: o,
      inputRef: s,
      placeholder: c,
      wide: l,
    } = e,
    u = t ?? 0,
    d = r.bWholeUnitsOnly
      ? Math.round(u / 100).toString()
      : (u / 100).toFixed(2),
    f = Math.max(d.length, l ? 9 : 4) + r.strSymbol.length + 1,
    p = i || l,
    m = p ? `calc( ${f}ch + 2 * var(--spacing-2) )` : `${f}ch`;
  return (0, q.jsx)(F, {
    className: st(si, !p && `YVYRIADuxks-`),
    width: l ? { initial: `100%`, sm: m } : m,
    children: (0, q.jsx)(_t, {
      size: `2`,
      variant: p ? `inset` : `bare`,
      currency: r,
      value: t,
      defaultValue: n,
      onValueChange: a ?? (() => void 0),
      readOnly: !i,
      tabIndex: i ? void 0 : -1,
      gamepadFocusable: i,
      status: o,
      inputRef: s,
      placeholder: c,
    }),
  });
}
function li(e) {
  let { children: t, type: n } = e;
  return n == `warning`
    ? (0, q.jsx)(F, {
        background: `dull-5`,
        padding: { initial: `3`, sm: `5` },
        width: `100%`,
        children: (0, q.jsx)(U, {
          as: `div`,
          size: `3`,
          align: `center`,
          color: `amber-9`,
          whiteSpace: `pre-wrap`,
          children: t,
        }),
      })
    : n == `error`
      ? (0, q.jsx)(F, {
          radius: `sm`,
          background: `red-3`,
          outline: `red-5`,
          padding: { initial: `3`, sm: `5` },
          width: `100%`,
          children: (0, q.jsx)(U, {
            as: `div`,
            size: `3`,
            align: `center`,
            color: `red-10`,
            whiteSpace: `pre-wrap`,
            children: t,
          }),
        })
      : (0, q.jsx)(U, {
          size: `3`,
          align: `end`,
          color: `green-11`,
          whiteSpace: `pre-wrap`,
          children: t,
        });
}
var ui = `Xice-lU-2-8-`,
  di = `Pv3PuwbbHSo-`,
  fi = `oZO2DSFoyy4-`;
function pi(e) {
  let {
      onClose: t,
      children: n,
      capHeight: r,
      fitContent: i,
      onSubmit: a,
      ...o
    } = e,
    s = st(
      ui,
      i && `wr8reWdSeMQ-`,
      r && `_5ODqSmieNFc-`,
      `noOpinionatedGlobalStyles`,
    );
  return (0, q.jsxs)(ht, {
    onClose: t,
    className: s,
    children: [
      (0, q.jsx)(`div`, {
        className: fi,
        children: (0, q.jsx)(lt, { size: `5`, onClick: t }),
      }),
      (0, q.jsx)(`form`, {
        onSubmit: (e) => {
          (e.preventDefault(), a && a());
        },
        className: st(di, r && `ELsvkQVzGqY-`),
        children: (0, q.jsx)(G, {
          direction: `column`,
          gap: `4`,
          padding: { initial: `3`, sm: `5` },
          minHeight: r ? `0` : void 0,
          flexGrow: r ? `1` : void 0,
          ...o,
          children: n,
        }),
      }),
    ],
  });
}
function mi(e) {
  let { lastUpdate: t, agreed: n, onAgreeChange: r, disabled: i } = e,
    a = ut(t),
    o = `${pt.STORE_BASE_URL}subscriber_agreement`;
  return (0, q.jsx)(ft, {
    checked: n,
    onChange: r,
    disabled: i,
    align: `start`,
    children: (0, q.jsx)(U, {
      size: `3`,
      style: { paddingTop: `2px` },
      children: d.LocalizeReact(
        `#PurchaseDialog_SSA_Link`,
        (0, q.jsx)(c, {
          href: o,
          target: `_blank`,
          children: d.Localize(`#PurchaseDialog_SSA_Link_Title`),
        }),
        a,
      ),
    }),
  });
}
function hi(e) {
  let { selling: t } = e;
  return (0, q.jsx)(U, {
    size: `3`,
    children: d.Localize(t ? `#SellDialog_EU_SSA` : `#PurchaseDialog_EU_SSA`),
  });
}
function gi(e, t) {
  if (typeof window > `u`) return;
  let n = Reflect.get(window, `ReactNativeWebView`);
  typeof n?.postMessage == `function` &&
    n.postMessage(
      JSON.stringify({ event_name: `marketconfirm`, type: e, creator_id: t }),
    );
}
var _i = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Q.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMobilePerAccount_GetSettings_Request`;
    }
  },
  vi = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.has_settings || z(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            has_settings: { n: 4, br: H.readBool, bw: I.writeBool },
            allow_sale_push: { n: 2, br: H.readBool, bw: I.writeBool },
            allow_wishlist_push: { n: 3, br: H.readBool, bw: I.writeBool },
            chat_notification_level: {
              n: 5,
              br: H.readUint32,
              bw: I.writeUint32,
            },
            notify_direct_chat: { n: 6, br: H.readBool, bw: I.writeBool },
            notify_group_chat: { n: 7, br: H.readBool, bw: I.writeBool },
            allow_event_push: { n: 8, d: !0, br: H.readBool, bw: I.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= L(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return B(e.M(), t, n);
    }
    static fromObject(t) {
      return P(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return W(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMobilePerAccount_GetSettings_Response`;
    }
  },
  yi = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.allow_sale_push || z(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            allow_sale_push: { n: 2, br: H.readBool, bw: I.writeBool },
            allow_wishlist_push: { n: 3, br: H.readBool, bw: I.writeBool },
            chat_notification_level: {
              n: 4,
              br: H.readUint32,
              bw: I.writeUint32,
            },
            notify_direct_chat: { n: 5, br: H.readBool, bw: I.writeBool },
            notify_group_chat: { n: 6, br: H.readBool, bw: I.writeBool },
            allow_event_push: { n: 7, d: !0, br: H.readBool, bw: I.writeBool },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= L(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return B(e.M(), t, n);
    }
    static fromObject(t) {
      return P(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return W(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMobilePerAccount_SetSettings_Request`;
    }
  },
  bi = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(e = null) {
      (super(), Q.Message.initialize(this, e, 0, -1, void 0, null));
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
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(e, t) {
      return e;
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(e, t) {}
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMobilePerAccount_SetSettings_Response`;
    }
  },
  xi = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.deviceid || z(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            deviceid: { n: 1, br: H.readString, bw: I.writeString },
            language: { n: 2, br: H.readString, bw: I.writeString },
            push_enabled: { n: 3, br: H.readBool, bw: I.writeBool },
            app_version: { n: 4, br: H.readString, bw: I.writeString },
            os_version: { n: 5, br: H.readString, bw: I.writeString },
            device_model: { n: 6, br: H.readString, bw: I.writeString },
            twofactor_device_identifier: {
              n: 7,
              br: H.readString,
              bw: I.writeString,
            },
            mobile_app: { n: 8, br: H.readEnum, bw: I.writeEnum },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= L(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return B(e.M(), t, n);
    }
    static fromObject(t) {
      return P(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return W(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMobileDevice_RegisterMobileDevice_Request`;
    }
  },
  Si = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.unique_deviceid || z(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            unique_deviceid: { n: 2, br: H.readUint32, bw: I.writeUint32 },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= L(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return B(e.M(), t, n);
    }
    static fromObject(t) {
      return P(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return W(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMobileDevice_RegisterMobileDevice_Response`;
    }
  },
  Ci = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.deviceid || z(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: { deviceid: { n: 1, br: H.readString, bw: I.writeString } },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= L(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return B(e.M(), t, n);
    }
    static fromObject(t) {
      return P(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return W(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMobileDevice_DeregisterMobileDevice_Notification`;
    }
  },
  wi = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.app_type || z(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            app_type: { n: 1, br: H.readEnum, bw: I.writeEnum },
            push_enabled_only: { n: 2, br: H.readBool, bw: I.writeBool },
            minimum_version: { n: 3, br: H.readString, bw: I.writeString },
            twofactor_device_identifier: {
              n: 4,
              br: H.readString,
              bw: I.writeString,
            },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= L(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return B(e.M(), t, n);
    }
    static fromObject(t) {
      return P(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return W(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMobileDevice_HasMobileDevice_Request`;
    }
  },
  Ti = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.found_device || z(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            found_device: { n: 1, br: H.readBool, bw: I.writeBool },
            up_to_date: { n: 2, br: H.readBool, bw: I.writeBool },
            max_version: { n: 3, br: H.readString, bw: I.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= L(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return B(e.M(), t, n);
    }
    static fromObject(t) {
      return P(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return W(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMobileDevice_HasMobileDevice_Response`;
    }
  },
  Ei = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.authenticator_gid || z(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            authenticator_gid: {
              n: 1,
              br: H.readFixed64String,
              bw: I.writeFixed64String,
            },
            device_identifier: { n: 2, br: H.readString, bw: I.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= L(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return B(e.M(), t, n);
    }
    static fromObject(t) {
      return P(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return W(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMobileApp_GetMobileSummary_Request`;
    }
  },
  Di = class e extends Q.Message {
    static ImplementsStaticInterface() {}
    constructor(t = null) {
      (super(),
        e.prototype.stale_time_seconds || z(e.M()),
        Q.Message.initialize(this, t, 0, -1, void 0, null));
    }
    static sm_m;
    static sm_mbf;
    static M() {
      return (
        (e.sm_m ||= {
          proto: e,
          fields: {
            stale_time_seconds: { n: 1, br: H.readUint32, bw: I.writeUint32 },
            is_authenticator_valid: { n: 2, br: H.readBool, bw: I.writeBool },
            owned_games: { n: 3, br: H.readUint32, bw: I.writeUint32 },
            friend_count: { n: 4, br: H.readUint32, bw: I.writeUint32 },
            wallet_balance: { n: 5, br: H.readString, bw: I.writeString },
            language: { n: 6, br: H.readString, bw: I.writeString },
          },
        }),
        e.sm_m
      );
    }
    static MBF() {
      return ((e.sm_mbf ||= L(e.M())), e.sm_mbf);
    }
    toObject(t = !1) {
      return e.toObject(t, this);
    }
    static toObject(t, n) {
      return B(e.M(), t, n);
    }
    static fromObject(t) {
      return P(e.M(), t);
    }
    static deserializeBinary(t) {
      let n = new Q.BinaryReader(t),
        r = new e();
      return e.deserializeBinaryFromReader(r, n);
    }
    static deserializeBinaryFromReader(t, n) {
      return W(e.MBF(), t, n);
    }
    serializeBinary() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBuffer());
    }
    static serializeBinaryToWriter(t, n) {
      R(e.M(), t, n);
    }
    serializeBase64String() {
      var t = new Q.BinaryWriter();
      return (e.serializeBinaryToWriter(this, t), t.getResultBase64String());
    }
    getClassName() {
      return `CMobileApp_GetMobileSummary_Response`;
    }
  },
  Oi;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`MobilePerAccount.GetSettings#1`, V(_i, t, n), vi, {
      ePrivilege: 1,
    });
  }
  e.GetSettings = t;
  function n(e, t, n) {
    return e.SendMsg(`MobilePerAccount.SetSettings#1`, V(yi, t, n), bi, {
      ePrivilege: 1,
    });
  }
  e.SetSettings = n;
})((Oi ||= {}));
var ki;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`MobileDevice.RegisterMobileDevice#1`, V(xi, t, n), Si, {
      ePrivilege: 1,
      eWebAPIKeyRequirement: 2,
    });
  }
  e.RegisterMobileDevice = t;
  function n(e, t) {
    return e.SendNotification(
      `MobileDevice.DeregisterMobileDevice#1`,
      V(Ci, t),
      { ePrivilege: 1, eWebAPIKeyRequirement: 2 },
    );
  }
  e.DeregisterMobileDevice = n;
  function r(e, t, n) {
    return e.SendMsg(`MobileDevice.HasMobileDevice#1`, V(wi, t, n), Ti, {
      bConstMethod: !0,
      ePrivilege: 1,
    });
  }
  e.HasMobileDevice = r;
})((ki ||= {}));
var Ai;
(function (e) {
  function t(e, t, n) {
    return e.SendMsg(`MobileApp.GetMobileSummary#1`, V(Ei, t, n), Di, {
      ePrivilege: 1,
    });
  }
  e.GetMobileSummary = t;
})((Ai ||= {}));
function ji(e) {
  let [t, n] = (0, K.useState)(null);
  (0, K.useEffect)(() => {
    let e = window;
    return (
      (e.ShowReactSellItemDialog = (e, t, r) =>
        n({ item: e, appContext: t, onSold: r })),
      e.g_PendingReactSellItemDialog &&
        (n(e.g_PendingReactSellItemDialog),
        delete e.g_PendingReactSellItemDialog),
      () => {
        delete e.ShowReactSellItemDialog;
      }
    );
  }, []);
  let [r, i] = (0, K.useState)({});
  return t
    ? (0, q.jsx)(m, {
        steamidOwner: gt.steamid,
        children: (0, q.jsx)(Tr, {
          prefs: r,
          onChange: i,
          children: (0, q.jsx)(rt, {
            children: (0, q.jsx)(
              Mi,
              {
                ...e,
                item: t.item,
                appContext: t.appContext,
                onSold: t.onSold,
                onClose: () => n(null),
              },
              `${t.item.appid}_${t.item.contextid}_${t.item.assetid}`,
            ),
          }),
        }),
      })
    : null;
}
function Mi(e) {
  let {
      item: n,
      appContext: r,
      walletInfo: i,
      newFeeRates: a,
      inPlaceListing: s,
      holdDays: c,
      holdReason: l,
      ssaUpdateTime: u,
      showEUSSA: f,
      onSold: p,
      onClose: m,
    } = e,
    { description: h } = n,
    g = i.wallet_currency,
    _ = n.appid,
    v = Ni(h),
    y = parseInt(String(n.amount)) || 1,
    b = (0, K.useMemo)(
      () => ({
        wallet_market_minimum: String(i.wallet_market_minimum ?? 1),
        wallet_currency_increment: String(i.wallet_currency_increment ?? 1),
      }),
      [i],
    ),
    x = Fi(_, a, i, r),
    S = zi(g, _, v),
    C = ri(x.data) ? x.data : void 0,
    [w, T] = (0, K.useState)(`edit`),
    [E, D] = (0, K.useState)(void 0),
    [O, ee] = (0, K.useState)(1),
    [te, ne] = (0, K.useState)(!1),
    [re, ie] = (0, K.useState)(null),
    ae = C && E ? ai(E, C, b) : void 0,
    k = parseInt(b.wallet_market_minimum) || 1,
    oe = (0, K.useRef)(!1);
  (0, K.useEffect)(() => {
    if (oe.current || !C || !S) return;
    oe.current = !0;
    let e = fr(S, g);
    E === void 0 && e > 0 && D(oi(e, C, b));
  }, [C, S, g, b, E]);
  let A = t({
      mutationFn: Wi,
      onSuccess: (e, t) => {
        if (!e.success) return;
        let n = !!e.requires_confirmation;
        (p({ quantity: t.amount, requires_confirmation: n }),
          n
            ? (e.needs_mobile_confirmation && e.listingid && gi(3, e.listingid),
              T(`confirm`))
            : m());
      },
    }),
    se = () => {
      let e = Pi({
        bAgreedSSA: te,
        nQuantity: O,
        nAvailable: y,
        nSellerPrice: E ?? 0,
        nBuyerPrice: ae ?? 0,
        nFloor: k,
        nMaxBalance: parseInt(String(i.wallet_trade_max_balance ?? 0)) || 0,
        eCurrency: g,
      });
      (ie(e), e || T(`review`));
    },
    ce = () => {
      !A.isPending &&
        E &&
        A.mutate({
          appid: _,
          contextid: n.contextid,
          assetid: n.assetid,
          amount: O,
          price: ti(E, b),
        });
    },
    le = () => {
      (A.reset(), T(`edit`));
    },
    ue = w === `edit` && !!C,
    de = (0, K.useRef)(null),
    fe = (0, K.useRef)(!1);
  (0, K.useEffect)(() => {
    ue &&
      !fe.current &&
      ((fe.current = !0),
      window.UseTouchFriendlyMode?.() || de.current?.focus());
  }, [ue]);
  let pe = d.Localize(
      w === `edit` ? `#SellDialog_Title` : `#SellDialog_Confirm_Title`,
    ),
    j = null;
  return (
    w === `confirm` && A.data
      ? (j = (0, q.jsx)(Vi, { result: A.data }))
      : A.isError || (A.isSuccess && !A.data.success)
        ? (j = (0, q.jsx)(li, {
            type: `error`,
            children:
              A.data?.message || d.Localize(`#SellDialog_Error_Generic`),
          }))
        : re
          ? (j = (0, q.jsx)(li, { type: `error`, children: re }))
          : (x.isError || (x.isSuccess && !C)) &&
            (j = (0, q.jsx)(li, {
              type: `error`,
              children: d.Localize(`#SellDialog_PriceEntryUnavailable`),
            })),
    (0, q.jsxs)(pi, {
      onClose: m,
      fitContent: !0,
      onSubmit: () => {
        w === `edit` ? se() : w === `review` && ce();
      },
      children: [
        (0, q.jsx)(o, { size: `6`, weight: `heavy`, children: pe }),
        (0, q.jsx)(Ii, { item: n }),
        (0, q.jsxs)(F, {
          children: [
            (0, q.jsx)(Li, {
              inPlace: s && !!r?.inplace_listing,
              holdDays: c,
              holdReason: l,
            }),
            (0, q.jsx)(et, {
              visible: w === `edit`,
              keepMounted: !0,
              children: (0, q.jsx)(F, {
                paddingTop: `4`,
                children: (0, q.jsx)(Ri, {
                  appid: _,
                  hashName: v,
                  currency: g,
                }),
              }),
            }),
          ],
        }),
        (0, q.jsx)(Hi, {
          message: j,
          prices: (0, q.jsx)(Ui, {
            currency: g,
            marketLow: w === `confirm` ? void 0 : S,
            buyerPrice: ae,
            sellerPrice: E,
            onBuyerPriceChange:
              ue && C ? (e) => D(e ? oi(e, C, b) : void 0) : void 0,
            onSellerPriceChange: ue ? (e) => D(e || void 0) : void 0,
            sellerPriceStatus: E !== void 0 && E < k ? `error` : void 0,
            sellerInputRef: de,
            summary:
              y > 1 &&
              (0, q.jsx)(U, {
                size: `3`,
                align: `center`,
                children: d.Localize(
                  `#SellDialog_TotalYouReceive`,
                  Ue((E ?? 0) * O, g),
                ),
              }),
            children:
              y > 1 &&
              (0, q.jsx)(Bi, {
                value: O,
                available: y,
                editable: w === `edit`,
                onChange: ee,
              }),
          }),
          children: (0, q.jsxs)(G, {
            justify: `between`,
            wrap: `wrap`,
            gap: `2`,
            align: `center`,
            children: [
              (0, q.jsx)(et, {
                visible: w !== `confirm`,
                children: (0, q.jsxs)(G, {
                  direction: `column`,
                  gap: `2`,
                  children: [
                    (0, q.jsx)(mi, {
                      lastUpdate: u,
                      agreed: te,
                      onAgreeChange: ne,
                      disabled: w !== `edit`,
                    }),
                    f && (0, q.jsx)(hi, { selling: !0 }),
                  ],
                }),
              }),
              (0, q.jsxs)(G, {
                flexGrow: `1`,
                justify: `end`,
                align: `center`,
                gap: `2`,
                children: [
                  w === `edit` &&
                    (0, q.jsx)(at, {
                      type: `submit`,
                      minWidth: `120px`,
                      disabled: !C,
                      children: d.Localize(`#SellDialog_Button_Continue`),
                    }),
                  w === `review` &&
                    (0, q.jsxs)(q.Fragment, {
                      children: [
                        (0, q.jsx)(at, {
                          color: `dull`,
                          onClick: le,
                          disabled: A.isPending,
                          children: d.Localize(`#ManageListing_Dialog_Back`),
                        }),
                        (0, q.jsx)(at, {
                          type: `submit`,
                          minWidth: `120px`,
                          loading: A.isPending,
                          children: d.Localize(`#SellDialog_Button_Confirm`),
                        }),
                      ],
                    }),
                  w === `confirm` &&
                    (0, q.jsx)(at, {
                      color: `dull`,
                      onClick: m,
                      children: d.Localize(`#Button_Close`),
                    }),
                ],
              }),
            ],
          }),
        }),
      ],
    })
  );
}
function Ni(e) {
  return e.market_hash_name || e.market_name || e.name || ``;
}
function Pi(e) {
  let {
    bAgreedSSA: t,
    nQuantity: n,
    nAvailable: r,
    nSellerPrice: i,
    nBuyerPrice: a,
    nFloor: o,
    nMaxBalance: s,
    eCurrency: c,
  } = e;
  return t
    ? n < 1 || n > r
      ? d.Localize(`#SellDialog_Error_InvalidQuantity`)
      : a > s || i > s
        ? d.Localize(`#SellDialog_Error_PriceExceedsMaximum`, Ue(s, c))
        : i < o || a < 3 * o
          ? d.Localize(`#SellDialog_Error_MinPrice`, Ue(o, c))
          : null
    : d.Localize(`#SellDialog_Error_SSA`);
}
function Fi(e, t, n, i) {
  return r({
    queryKey: [`inventory`, `sellfees`, e, t],
    queryFn: async () => {
      if (!t)
        return {
          steam_fee: {
            fee_rate: parseFloat(String(n.wallet_fee_percent ?? 0.05)),
          },
          publisher_fee: {
            fee_rate: parseFloat(
              String(
                i?.market_pubfee_rate ??
                  n.wallet_publisher_fee_percent_default ??
                  0.1,
              ),
            ),
          },
        };
      let r = new URLSearchParams({ appid: e.toString() }),
        a = await fetch(
          `${pt.COMMUNITY_BASE_URL}market/ajaxfeestructure/?${r.toString()}`,
          { credentials: `include` },
        );
      if (!a.ok) throw Error(`Fee structure request failed: ${a.status}`);
      let o = await a.json();
      return {
        ...o,
        steam_fee: o.steam_fee && {
          ...o.steam_fee,
          fee_rate: parseFloat(String(o.steam_fee.fee_rate ?? 0)),
        },
        publisher_fee: o.publisher_fee && {
          ...o.publisher_fee,
          fee_rate: parseFloat(String(o.publisher_fee.fee_rate ?? 0)),
        },
      };
    },
    staleTime: 1 / 0,
  });
}
function Ii(e) {
  let { item: t } = e,
    { description: n } = t,
    r = (0, K.useMemo)(
      () => ({
        appid: t.appid,
        contextid: t.contextid,
        assetid: t.assetid,
        amount: t.amount,
        asset_properties: t.asset_properties,
      }),
      [t],
    ),
    i = f(n),
    a = { initial: `64px`, sm: `96px` };
  return (0, q.jsx)(h.Root, {
    description: n,
    asset: r,
    bInteractable: !1,
    children: (0, q.jsxs)(G, {
      align: `center`,
      gap: `3`,
      children: [
        (0, q.jsx)(G, {
          flexShrink: `0`,
          width: a,
          height: a,
          align: `center`,
          justify: `center`,
          style: {
            border: `1px solid ${n.name_color ? `#${n.name_color}` : `var(--color-dull-8)`}`,
            background: n.background_color ? `#${n.background_color}` : void 0,
          },
          children: (0, q.jsx)(`img`, {
            src: i,
            alt: n.name,
            style: { maxWidth: `100%`, maxHeight: `100%` },
          }),
        }),
        (0, q.jsxs)(G, {
          direction: `column`,
          gap: `2`,
          minWidth: `0`,
          children: [
            (0, q.jsx)(h.Name, { size: `5` }),
            (0, q.jsx)(h.GameInfo, {}),
          ],
        }),
      ],
    }),
  });
}
function Li(e) {
  let { inPlace: t, holdDays: n, holdReason: r } = e,
    i = () => window.ShowEscrowExplanationDialog?.(!0),
    a = null;
  return (
    r === `no2fa` || r === `recently_activated`
      ? (a = d.Localize(`#SellDialog_WarningOnHoldUser`, 7))
      : r === `recently_transferred` &&
        (a = d.Localize(`#SellDialog_WarningOnHoldForTransfer`)),
    (0, q.jsxs)(G, {
      direction: `column`,
      gap: `2`,
      background: `dull-5`,
      padding: `3`,
      children: [
        (0, q.jsx)(U, {
          size: `3`,
          color: `text-warning`,
          children: d.Localize(
            t ? `#SellDialog_Warning_InPlace` : `#SellDialog_Warning`,
          ),
        }),
        n > 0 &&
          (0, q.jsxs)(G, {
            direction: `column`,
            gap: `1`,
            children: [
              (0, q.jsx)(U, {
                size: `3`,
                color: `text-warning`,
                children: d.Localize(`#SellDialog_WarningOnHoldForDays`, n),
              }),
              a &&
                (0, q.jsx)(U, {
                  size: `3`,
                  color: `text-warning`,
                  children: a,
                }),
              (0, q.jsx)(F, {
                children: (0, q.jsx)(s, {
                  size: `3`,
                  onClick: i,
                  children: d.Localize(`#SellDialog_WarningOnHoldRemove`),
                }),
              }),
            ],
          }),
      ],
    })
  );
}
function Ri(e) {
  let { appid: t, hashName: n, currency: i } = e,
    a = dt({ initial: `200px`, sm: `240px` }),
    o = r({
      queryKey: [`inventory`, `sellpricehistory`, t, n],
      queryFn: async () => {
        let e = new URLSearchParams({
            raw: `1`,
            appid: t.toString(),
            market_hash_name: n,
          }),
          r = await (
            await fetch(
              `${pt.COMMUNITY_BASE_URL}market/pricehistory/?${e.toString()}`,
              { credentials: `include` },
            )
          ).json();
        if (!r?.success) throw Error(`Price history unavailable`);
        return { ecurrency: r.ecurrency, prices: r.prices ?? [] };
      },
      staleTime: 1 / 0,
      retry: !1,
    });
  if (o.isPending)
    return (0, q.jsx)(G, {
      align: `center`,
      justify: `center`,
      minHeight: `calc( ${a} + 60px )`,
      children: (0, q.jsx)(it, { size: `5` }),
    });
  let s = o.data ?? { ecurrency: i, prices: [] };
  return (0, q.jsx)(Pr, { priceHistory: s, height: a });
}
function zi(e, t, n) {
  let { data: i } = r(p(e, t, n));
  return i?.lowest_price || void 0;
}
function Bi(e) {
  let { value: t, available: n, editable: r, onChange: i } = e;
  return (0, q.jsxs)(G, {
    align: `center`,
    gap: `2`,
    children: [
      (0, q.jsx)(U, {
        size: `3`,
        weight: `heavy`,
        whiteSpace: `nowrap`,
        children: d.Localize(`#SellDialog_Quantity`),
      }),
      (0, q.jsx)(F, {
        width: `8ch`,
        children: (0, q.jsx)(u, {
          size: `2`,
          variant: r ? `inset` : `bare`,
          value: t,
          onValueChange: i,
          valueToString: (e) => e.toString(),
          valueFromString: (e) => (isNaN(parseInt(e)) ? l : parseInt(e)),
          readOnly: !r,
          tabIndex: r ? void 0 : -1,
        }),
      }),
      (0, q.jsx)(U, {
        size: `3`,
        contrast: `description`,
        whiteSpace: `nowrap`,
        children: d.Localize(`#SellDialog_QuantityAvailable`, n),
      }),
    ],
  });
}
function Vi(e) {
  let { result: t } = e,
    n = t.needs_mobile_confirmation
      ? `${d.Localize(`#SellDialog_MobileConfirmation`)}\n\n${d.Localize(`#SellDialog_MobileConfirmation_CheckVersion`)}`
      : d.Localize(`#SellDialog_EmailConfirmation`, t.email_domain ?? ``);
  return (0, q.jsx)(li, { type: `warning`, children: n });
}
function Hi(e) {
  let { message: t, prices: n, children: r } = e,
    i = (0, K.useRef)(t);
  return (
    t && (i.current = t),
    (0, q.jsxs)(G, {
      direction: `column`,
      paddingTop: `3`,
      children: [
        n,
        (0, q.jsx)(et, {
          visible: !!t,
          children: (0, q.jsx)(G, {
            justify: `center`,
            paddingTop: `4`,
            children: i.current,
          }),
        }),
        (0, q.jsx)(F, { paddingTop: `4`, children: r }),
      ],
    })
  );
}
function Ui(e) {
  let {
      currency: t,
      marketLow: n,
      buyerPrice: r,
      sellerPrice: i,
      onBuyerPriceChange: a,
      onSellerPriceChange: o,
      sellerPriceStatus: s,
      sellerInputRef: c,
      children: l,
      summary: u,
    } = e,
    f = ze(t),
    p = !ot(`sm`),
    m = (0, K.useRef)(n);
  n != null && (m.current = n);
  let h = (0, q.jsx)(U, {
      size: `3`,
      weight: `heavy`,
      whiteSpace: `nowrap`,
      children: d.Localize(`#RepriceListing_Dialog_BuyerPays`),
    }),
    g = (0, q.jsx)(ci, {
      currency: f,
      value: r,
      defaultValue: 0,
      editable: !!a,
      onValueChange: a,
      wide: !0,
      placeholder: 0,
    }),
    v = (0, q.jsx)(U, {
      size: `3`,
      weight: `heavy`,
      whiteSpace: `nowrap`,
      children: d.Localize(`#RepriceListing_Dialog_YouReceive`),
    }),
    y = (0, q.jsx)(ci, {
      currency: f,
      value: i,
      defaultValue: 0,
      editable: !!o,
      onValueChange: o,
      status: s,
      inputRef: c,
      wide: !0,
      placeholder: 0,
    });
  return (0, q.jsxs)(G, {
    direction: `column`,
    gap: `2`,
    align: p ? `stretch` : `center`,
    children: [
      (0, q.jsxs)(G, {
        align: `center`,
        justify: `center`,
        gap: p ? `3` : `5`,
        wrap: `wrap`,
        children: [
          l,
          p
            ? (0, q.jsxs)(_, {
                columns: `max-content minmax( 0, 1fr )`,
                gap: `2`,
                alignItems: `center`,
                width: `100%`,
                children: [h, g, v, y],
              })
            : (0, q.jsxs)(G, {
                align: `center`,
                gap: `5`,
                children: [
                  (0, q.jsxs)(G, {
                    align: `center`,
                    gap: `2`,
                    children: [h, g],
                  }),
                  (0, q.jsxs)(G, {
                    align: `center`,
                    gap: `2`,
                    children: [v, y],
                  }),
                ],
              }),
        ],
      }),
      (0, q.jsx)(et, {
        visible: n != null,
        children: (0, q.jsxs)(G, {
          align: `center`,
          justify: `center`,
          gap: `2`,
          children: [
            (0, q.jsx)(U, {
              size: `3`,
              contrast: `description`,
              whiteSpace: `nowrap`,
              children: d.Localize(`#ManageListing_Dialog_MarketLow`),
            }),
            (0, q.jsx)(U, {
              size: `3`,
              contrast: `description`,
              whiteSpace: `nowrap`,
              children: m.current,
            }),
          ],
        }),
      }),
      u,
    ],
  });
}
async function Wi(e) {
  let t = new URLSearchParams({
      sessionid: nt(),
      appid: e.appid.toString(),
      contextid: e.contextid,
      assetid: e.assetid,
      amount: e.amount.toString(),
      price: e.price.toString(),
    }),
    n = await fetch(`${pt.COMMUNITY_BASE_URL}market/sellitem/`, {
      method: `POST`,
      body: t,
      credentials: `include`,
    });
  try {
    return await n.json();
  } catch {
    return { success: !1 };
  }
}
export { ji as default };
