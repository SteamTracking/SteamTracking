/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chunk~8cde87c702.js",
      "./chunk~d3515eca4e.js",
      "../../css/react/chunk~8cde87c702.css",
      "./chunk~0280da068b.js",
      "../../css/react/chunk~0280da068b.css",
    ]),
) => i.map((i) => d[i]);
/* Third-party software licenses can be found at licenses.txt */
import {
  A as e,
  C as t,
  D as n,
  E as r,
  M as i,
  N as a,
  O as o,
  S as s,
  T as c,
  _ as l,
  a as u,
  b as d,
  c as f,
  d as p,
  f as m,
  g as h,
  h as g,
  i as _,
  j as v,
  k as y,
  l as b,
  n as x,
  p as S,
  r as ee,
  s as te,
  u as C,
  v as w,
  w as T,
  x as ne,
  y as re,
} from "./chunk~d3515eca4e.js";
var ie = (e, t, n) => {
    let r = t.lastIndexOf(`?`),
      i = e[r === -1 || r < t.lastIndexOf(`/`) ? t : t.slice(0, r)];
    return i
      ? typeof i == `function`
        ? i()
        : Promise.resolve(i)
      : new Promise((e, r) => {
          (typeof queueMicrotask == `function` ? queueMicrotask : setTimeout)(
            r.bind(
              null,
              Error(
                `Unknown variable dynamic import: ` +
                  t +
                  (t.split(`/`).length === n
                    ? ``
                    : `. Note that variables only represent file names one level deep.`),
              ),
            ),
          );
        });
  },
  ae = (function (e) {
    return (
      (e[(e.EBrowserType_OffScreen = 0)] = `EBrowserType_OffScreen`),
      (e[(e.EBrowserType_OpenVROverlay = 1)] = `EBrowserType_OpenVROverlay`),
      (e[(e.EBrowserType_OpenVROverlay_Dashboard = 2)] =
        `EBrowserType_OpenVROverlay_Dashboard`),
      (e[(e.EBrowserType_DirectHWND = 3)] = `EBrowserType_DirectHWND`),
      (e[(e.EBrowserType_DirectHWND_Borderless = 4)] =
        `EBrowserType_DirectHWND_Borderless`),
      (e[(e.EBrowserType_ChildHWNDNative = 6)] =
        `EBrowserType_ChildHWNDNative`),
      (e[(e.EBrowserType_Offscreen_SteamUI = 12)] =
        `EBrowserType_Offscreen_SteamUI`),
      (e[(e.EBrowserType_OpenVROverlay_Subview = 13)] =
        `EBrowserType_OpenVROverlay_Subview`),
      e
    );
  })({});
function oe(e) {
  return (
    e == ae.EBrowserType_OpenVROverlay ||
    e == ae.EBrowserType_OpenVROverlay_Dashboard ||
    e == ae.EBrowserType_OpenVROverlay_Subview
  );
}
function se(e, t, n) {
  return e == null || isNaN(e) ? e : Math.max(t, Math.min(n, e));
}
var E = {
  base: () => `${h.PROJECT_ROOT}`,
  root: () => `/`,
  other: (e) => `/`,
  oldgods: () => `/oldgods`,
  cityneversleeps: () => `/cityneversleeps`,
};
function D(e) {
  var t = [...arguments].slice(1);
  throw Error(
    typeof e == `number`
      ? `[MobX] minified error nr: ` +
          e +
          (t.length ? ` ` + t.map(String).join(`,`) : ``) +
          `. Find the full error at: https://github.com/mobxjs/mobx/blob/main/packages/mobx/src/errors.ts`
      : `[MobX] ` + e,
  );
}
var ce = {};
function le() {
  return typeof globalThis < `u`
    ? globalThis
    : typeof window < `u`
      ? window
      : typeof global < `u`
        ? global
        : typeof self < `u`
          ? self
          : ce;
}
var ue = Object.assign,
  de = Object.getOwnPropertyDescriptor,
  O = Object.defineProperty,
  k = Object.prototype,
  fe = [];
Object.freeze(fe);
var pe = {};
Object.freeze(pe);
var me = typeof Proxy < `u`,
  he = Object.toString();
function ge() {
  me || D(`Proxy not available`);
}
function _e(e) {
  var t = !1;
  return function () {
    if (!t) return ((t = !0), e.apply(this, arguments));
  };
}
var ve = function () {};
function ye(e) {
  return typeof e == `function`;
}
function be(e) {
  switch (typeof e) {
    case `string`:
    case `symbol`:
    case `number`:
      return !0;
  }
  return !1;
}
function xe(e) {
  return typeof e == `object` && !!e;
}
function Se(e) {
  if (!xe(e)) return !1;
  var t = Object.getPrototypeOf(e);
  if (t == null) return !0;
  var n = Object.hasOwnProperty.call(t, `constructor`) && t.constructor;
  return typeof n == `function` && n.toString() === he;
}
function Ce(e) {
  var t = e?.constructor;
  return t
    ? t.name === `GeneratorFunction` || t.displayName === `GeneratorFunction`
    : !1;
}
function we(e, t, n) {
  O(e, t, { enumerable: !1, writable: !0, configurable: !0, value: n });
}
function Te(e, t, n) {
  O(e, t, { enumerable: !1, writable: !1, configurable: !0, value: n });
}
function Ee(e, t) {
  var n = `isMobX` + e;
  return (
    (t.prototype[n] = !0),
    function (e) {
      return xe(e) && e[n] === !0;
    }
  );
}
function De(e) {
  return e != null && Object.prototype.toString.call(e) === `[object Map]`;
}
function Oe(e) {
  var t = Object.getPrototypeOf(e),
    n = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(n) === null;
}
function ke(e) {
  return e != null && Object.prototype.toString.call(e) === `[object Set]`;
}
var Ae = Object.getOwnPropertySymbols !== void 0;
function je(e) {
  var t = Object.keys(e);
  if (!Ae) return t;
  var n = Object.getOwnPropertySymbols(e);
  return n.length
    ? [].concat(
        t,
        n.filter(function (t) {
          return k.propertyIsEnumerable.call(e, t);
        }),
      )
    : t;
}
var Me =
  typeof Reflect < `u` && Reflect.ownKeys
    ? Reflect.ownKeys
    : Ae
      ? function (e) {
          return Object.getOwnPropertyNames(e).concat(
            Object.getOwnPropertySymbols(e),
          );
        }
      : Object.getOwnPropertyNames;
function Ne(e) {
  return e === null ? null : typeof e == `object` ? `` + e : e;
}
function Pe(e, t) {
  return k.hasOwnProperty.call(e, t);
}
var Fe =
  Object.getOwnPropertyDescriptors ||
  function (e) {
    var t = {};
    return (
      Me(e).forEach(function (n) {
        t[n] = de(e, n);
      }),
      t
    );
  };
function Ie(e, t) {
  return !!(e & t);
}
function Le(e, t, n) {
  return (n ? (e |= t) : (e &= ~t), e);
}
function Re(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function ze(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, Ke(r.key), r));
  }
}
function Be(e, t, n) {
  return (
    t && ze(e.prototype, t),
    n && ze(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function Ve(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = qe(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function He() {
  return (
    (He = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    He.apply(null, arguments)
  );
}
function Ue(e, t) {
  ((e.prototype = Object.create(t.prototype)),
    (e.prototype.constructor = e),
    We(e, t));
}
function We(e, t) {
  return (
    (We = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e);
        }),
    We(e, t)
  );
}
function Ge(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ke(e) {
  var t = Ge(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function qe(e, t) {
  if (e) {
    if (typeof e == `string`) return Re(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? Re(e, t)
          : void 0
    );
  }
}
var Je = Symbol(`mobx-stored-annotations`);
function Ye(e) {
  function t(t, n) {
    if (Qe(n)) return e.decorate_20223_(t, n);
    Xe(t, n, e);
  }
  return Object.assign(t, e);
}
function Xe(e, t, n) {
  (Pe(e, Je) || we(e, Je, He({}, e[Je])), ft(n) || (e[Je][t] = n));
}
function Ze(e) {
  return (Pe(e, Je) || we(e, Je, He({}, e[Je])), e[Je]);
}
function Qe(e) {
  return typeof e == `object` && typeof e.kind == `string`;
}
var A = Symbol(`mobx administration`),
  $e = (function () {
    function e(e) {
      (e === void 0 && (e = `Atom`),
        (this.name_ = void 0),
        (this.flags_ = 0),
        (this.observers_ = new Set()),
        (this.lastAccessedBy_ = 0),
        (this.lowestObserverState_ = j.NOT_TRACKING_),
        (this.onBOL = void 0),
        (this.onBUOL = void 0),
        (this.name_ = e));
    }
    var t = e.prototype;
    return (
      (t.onBO = function () {
        this.onBOL &&
          this.onBOL.forEach(function (e) {
            return e();
          });
      }),
      (t.onBUO = function () {
        this.onBUOL &&
          this.onBUOL.forEach(function (e) {
            return e();
          });
      }),
      (t.reportObserved = function () {
        return Gn(this);
      }),
      (t.reportChanged = function () {
        (Un(), Kn(this), Wn());
      }),
      (t.toString = function () {
        return this.name_;
      }),
      Be(e, [
        {
          key: `isBeingObserved`,
          get: function () {
            return Ie(this.flags_, e.isBeingObservedMask_);
          },
          set: function (t) {
            this.flags_ = Le(this.flags_, e.isBeingObservedMask_, t);
          },
        },
        {
          key: `isPendingUnobservation`,
          get: function () {
            return Ie(this.flags_, e.isPendingUnobservationMask_);
          },
          set: function (t) {
            this.flags_ = Le(this.flags_, e.isPendingUnobservationMask_, t);
          },
        },
        {
          key: `diffValue`,
          get: function () {
            return +!!Ie(this.flags_, e.diffValueMask_);
          },
          set: function (t) {
            this.flags_ = Le(this.flags_, e.diffValueMask_, t === 1);
          },
        },
      ])
    );
  })();
(($e.isBeingObservedMask_ = 1),
  ($e.isPendingUnobservationMask_ = 2),
  ($e.diffValueMask_ = 4));
var et = Ee(`Atom`, $e);
function tt(e, t, n) {
  (t === void 0 && (t = ve), n === void 0 && (n = ve));
  var r = new $e(e);
  return (t !== ve && Sr(r, t), n !== ve && Cr(r, n), r);
}
function nt(e, t) {
  return e === t;
}
function rt(e, t) {
  return Ui(e, t);
}
function it(e, t) {
  return Ui(e, t, 1);
}
function at(e, t) {
  return Object.is
    ? Object.is(e, t)
    : e === t
      ? e !== 0 || 1 / e == 1 / t
      : e !== e && t !== t;
}
var ot = { identity: nt, structural: rt, default: at, shallow: it };
function st(e, t, n) {
  return Vr(e)
    ? e
    : Array.isArray(e)
      ? nn.array(e, { name: n })
      : Se(e)
        ? nn.object(e, void 0, { name: n })
        : De(e)
          ? nn.map(e, { name: n })
          : ke(e)
            ? nn.set(e, { name: n })
            : typeof e == `function` && !gr(e) && !zr(e)
              ? Ce(e)
                ? Lr(e)
                : hr(n, e)
              : e;
}
function ct(e, t, n) {
  if (e == null || Oi(e) || ui(e) || hi(e) || bi(e)) return e;
  if (Array.isArray(e)) return nn.array(e, { name: n, deep: !1 });
  if (Se(e)) return nn.object(e, void 0, { name: n, deep: !1 });
  if (De(e)) return nn.map(e, { name: n, deep: !1 });
  if (ke(e)) return nn.set(e, { name: n, deep: !1 });
}
function lt(e) {
  return e;
}
function ut(e, t) {
  return Ui(e, t) ? t : e;
}
var dt = `override`;
function ft(e) {
  return e.annotationType_ === dt;
}
function pt(e, t) {
  return {
    annotationType_: e,
    options_: t,
    make_: mt,
    extend_: ht,
    decorate_20223_: gt,
  };
}
function mt(e, t, n, r) {
  var i;
  return (i = this.options_) != null && i.bound
    ? this.extend_(e, t, n, !1) === null
      ? 0
      : 1
    : r === e.target_
      ? this.extend_(e, t, n, !1) === null
        ? 0
        : 2
      : gr(n.value)
        ? 1
        : (O(r, t, vt(e, this, t, n, !1)), 2);
}
function ht(e, t, n, r) {
  var i = vt(e, this, t, n);
  return e.defineProperty_(t, i, r);
}
function gt(e, t) {
  var n = t.kind,
    r = t.name,
    i = t.addInitializer,
    a = this,
    o = function (e) {
      return pn(
        a.options_?.name ?? r.toString(),
        e,
        a.options_?.autoAction ?? !1,
      );
    };
  if (n == `field`)
    return function (e) {
      var t,
        n = e;
      return (
        gr(n) || (n = o(n)),
        (t = a.options_) != null &&
          t.bound &&
          ((n = n.bind(this)), (n.isMobxAction = !0)),
        n
      );
    };
  if (n == `method`) {
    var s;
    return (
      gr(e) || (e = o(e)),
      (s = this.options_) != null &&
        s.bound &&
        i(function () {
          var e = this,
            t = e[r].bind(e);
          ((t.isMobxAction = !0), (e[r] = t));
        }),
      e
    );
  }
  D(
    `Cannot apply '` +
      a.annotationType_ +
      `' to '` +
      String(r) +
      `' (kind: ` +
      n +
      `):` +
      (`
'` +
        a.annotationType_ +
        `' can only be used on properties with a function value.`),
  );
}
function _t(e, t, n, r) {
  (t.annotationType_, r.value);
}
function vt(e, t, n, r, i) {
  var a, o;
  (i === void 0 && (i = M.safeDescriptors), _t(e, t, n, r));
  var s = r.value;
  return (
    (a = t.options_) != null && a.bound && (s = s.bind(e.proxy_ ?? e.target_)),
    {
      value: pn(
        t.options_?.name ?? n.toString(),
        s,
        t.options_?.autoAction ?? !1,
        (o = t.options_) != null && o.bound ? (e.proxy_ ?? e.target_) : void 0,
      ),
      configurable: !i || e.isPlainObject_,
      enumerable: !1,
      writable: !i,
    }
  );
}
function yt(e, t) {
  return {
    annotationType_: e,
    options_: t,
    make_: bt,
    extend_: xt,
    decorate_20223_: St,
  };
}
function bt(e, t, n, r) {
  var i;
  return r === e.target_
    ? this.extend_(e, t, n, !1) === null
      ? 0
      : 2
    : (i = this.options_) != null &&
        i.bound &&
        (!Pe(e.target_, t) || !zr(e.target_[t])) &&
        this.extend_(e, t, n, !1) === null
      ? 0
      : zr(n.value)
        ? 1
        : (O(r, t, wt(e, this, t, n, !1, !1)), 2);
}
function xt(e, t, n, r) {
  var i = wt(e, this, t, n, this.options_?.bound);
  return e.defineProperty_(t, i, r);
}
function St(e, t) {
  var n,
    r = t.name,
    i = t.addInitializer;
  return (
    zr(e) || (e = Lr(e)),
    (n = this.options_) != null &&
      n.bound &&
      i(function () {
        var e = this,
          t = e[r].bind(e);
        ((t.isMobXFlow = !0), (e[r] = t));
      }),
    e
  );
}
function Ct(e, t, n, r) {
  (t.annotationType_, r.value);
}
function wt(e, t, n, r, i, a) {
  (a === void 0 && (a = M.safeDescriptors), Ct(e, t, n, r));
  var o = r.value;
  return (
    zr(o) || (o = Lr(o)),
    i && ((o = o.bind(e.proxy_ ?? e.target_)), (o.isMobXFlow = !0)),
    {
      value: o,
      configurable: !a || e.isPlainObject_,
      enumerable: !1,
      writable: !a,
    }
  );
}
function Tt(e, t) {
  return {
    annotationType_: e,
    options_: t,
    make_: Et,
    extend_: Dt,
    decorate_20223_: Ot,
  };
}
function Et(e, t, n) {
  return this.extend_(e, t, n, !1) === null ? 0 : 1;
}
function Dt(e, t, n, r) {
  return (
    kt(e, this, t, n),
    e.defineComputedProperty_(
      t,
      He({}, this.options_, { get: n.get, set: n.set }),
      r,
    )
  );
}
function Ot(e, t) {
  var n = this,
    r = t.name,
    i = t.addInitializer;
  return (
    i(function () {
      var t = Ti(this)[A],
        i = He({}, n.options_, { get: e, context: this });
      ((i.name ||= `ObservableObject.` + r.toString()),
        t.values_.set(r, new xn(i)));
    }),
    function () {
      return this[A].getObservablePropValue_(r);
    }
  );
}
function kt(e, t, n, r) {
  (t.annotationType_, r.get);
}
function At(e, t) {
  return {
    annotationType_: e,
    options_: t,
    make_: jt,
    extend_: Mt,
    decorate_20223_: Nt,
  };
}
function jt(e, t, n) {
  return this.extend_(e, t, n, !1) === null ? 0 : 1;
}
function Mt(e, t, n, r) {
  return (
    Pt(e, this, t, n),
    e.defineObservableProperty_(t, n.value, this.options_?.enhancer ?? st, r)
  );
}
function Nt(e, t) {
  var n = this,
    r = t.kind,
    i = t.name,
    a = new WeakSet();
  function o(e, t) {
    var r = Ti(e)[A],
      o = new bn(
        t,
        n.options_?.enhancer ?? st,
        `ObservableObject.` + i.toString(),
        !1,
      );
    (r.values_.set(i, o), a.add(e));
  }
  if (r == `accessor`)
    return {
      get: function () {
        return (
          a.has(this) || o(this, e.get.call(this)),
          this[A].getObservablePropValue_(i)
        );
      },
      set: function (e) {
        return (
          a.has(this) || o(this, e), this[A].setObservablePropValue_(i, e)
        );
      },
      init: function (e) {
        return (a.has(this) || o(this, e), e);
      },
    };
}
function Pt(e, t, n, r) {
  t.annotationType_;
}
var Ft = `true`,
  It = Lt();
function Lt(e) {
  return {
    annotationType_: Ft,
    options_: e,
    make_: Rt,
    extend_: zt,
    decorate_20223_: Bt,
  };
}
function Rt(e, t, n, r) {
  var i;
  if (n.get) return cn.make_(e, t, n, r);
  if (n.set) {
    var a = gr(n.set) ? n.set : pn(t.toString(), n.set);
    return r === e.target_
      ? e.defineProperty_(t, {
          configurable: !M.safeDescriptors || e.isPlainObject_,
          set: a,
        }) === null
        ? 0
        : 2
      : (O(r, t, { configurable: !0, set: a }), 2);
  }
  if (r !== e.target_ && typeof n.value == `function`) {
    var o;
    if (Ce(n.value)) {
      var s;
      return ((s = this.options_) != null && s.autoBind ? Lr.bound : Lr).make_(
        e,
        t,
        n,
        r,
      );
    }
    return ((o = this.options_) != null && o.autoBind ? hr.bound : hr).make_(
      e,
      t,
      n,
      r,
    );
  }
  var c = this.options_?.deep === !1 ? nn.ref : nn;
  return (
    typeof n.value == `function` &&
      (i = this.options_) != null &&
      i.autoBind &&
      (n.value = n.value.bind(e.proxy_ ?? e.target_)),
    c.make_(e, t, n, r)
  );
}
function zt(e, t, n, r) {
  var i;
  return n.get
    ? cn.extend_(e, t, n, r)
    : n.set
      ? e.defineProperty_(
          t,
          {
            configurable: !M.safeDescriptors || e.isPlainObject_,
            set: pn(t.toString(), n.set),
          },
          r,
        )
      : (typeof n.value == `function` &&
          (i = this.options_) != null &&
          i.autoBind &&
          (n.value = n.value.bind(e.proxy_ ?? e.target_)),
        (this.options_?.deep === !1 ? nn.ref : nn).extend_(e, t, n, r));
}
function Bt(e, t) {
  D(`'` + this.annotationType_ + `' cannot be used as a decorator`);
}
var Vt = `observable`,
  Ht = `observable.ref`,
  Ut = `observable.shallow`,
  Wt = `observable.struct`,
  Gt = { deep: !0, name: void 0, defaultDecorator: void 0, proxy: !0 };
Object.freeze(Gt);
function Kt(e) {
  return e || Gt;
}
var qt = At(Vt),
  Jt = At(Ht, { enhancer: lt }),
  Yt = At(Ut, { enhancer: ct }),
  Xt = At(Wt, { enhancer: ut }),
  Zt = Ye(qt);
function Qt(e) {
  return e.deep === !0 ? st : e.deep === !1 ? lt : en(e.defaultDecorator);
}
function $t(e) {
  return e ? (e.defaultDecorator ?? Lt(e)) : void 0;
}
function en(e) {
  return e ? (e.options_?.enhancer ?? st) : st;
}
function tn(e, t, n) {
  if (Qe(t)) return qt.decorate_20223_(e, t);
  if (be(t)) Xe(e, t, qt);
  else
    return Vr(e)
      ? e
      : Se(e)
        ? nn.object(e, t, n)
        : Array.isArray(e)
          ? nn.array(e, t)
          : De(e)
            ? nn.map(e, t)
            : ke(e)
              ? nn.set(e, t)
              : typeof e == `object` && e
                ? e
                : nn.box(e, t);
}
ue(tn, Zt);
var nn = ue(tn, {
    box: function (e, t) {
      var n = Kt(t);
      return new bn(e, Qt(n), n.name, !0, n.equals);
    },
    array: function (e, t) {
      var n = Kt(t);
      return (M.useProxies === !1 || n.proxy === !1 ? Li : ii)(
        e,
        Qt(n),
        n.name,
      );
    },
    map: function (e, t) {
      var n = Kt(t);
      return new mi(e, Qt(n), n.name);
    },
    set: function (e, t) {
      var n = Kt(t);
      return new yi(e, Qt(n), n.name);
    },
    object: function (e, t, n) {
      return Vi(function () {
        return kr(
          M.useProxies === !1 || n?.proxy === !1 ? Ti({}, n) : Gr({}, n),
          e,
          t,
        );
      });
    },
    ref: Ye(Jt),
    shallow: Ye(Yt),
    deep: Zt,
    struct: Ye(Xt),
  }),
  rn = `computed`,
  an = `computed.struct`,
  on = Tt(rn),
  sn = Tt(an, { equals: ot.structural }),
  cn = function (e, t) {
    if (Qe(t)) return on.decorate_20223_(e, t);
    if (be(t)) return Xe(e, t, on);
    if (Se(e)) return Ye(Tt(rn, e));
    var n = Se(t) ? t : {};
    return ((n.get = e), (n.name ||= e.name || ``), new xn(n));
  };
(Object.assign(cn, on), (cn.struct = Ye(sn)));
var ln = 0,
  un = 1,
  dn = de(function () {}, `name`)?.configurable ?? !1,
  fn = { value: `action`, configurable: !0, writable: !1, enumerable: !1 };
function pn(e, t, n, r) {
  n === void 0 && (n = !1);
  function i() {
    return mn(e, n, t, r || this, arguments);
  }
  return (
    (i.isMobxAction = !0),
    (i.toString = function () {
      return t.toString();
    }),
    dn && ((fn.value = e), O(i, `name`, fn)),
    i
  );
}
function mn(e, t, n, r, i) {
  var a = hn(e, t, r, i);
  try {
    return n.apply(r, i);
  } catch (e) {
    throw ((a.error_ = e), e);
  } finally {
    gn(a);
  }
}
function hn(e, t, n, r) {
  var i = !1,
    a = 0,
    o = M.trackingDerivation,
    s = !t || !o;
  Un();
  var c = M.allowStateChanges;
  s && (jn(), (c = vn(!0)));
  var l = Nn(!0),
    u = {
      runAsAction_: s,
      prevDerivation_: o,
      prevAllowStateChanges_: c,
      prevAllowStateReads_: l,
      notifySpy_: i,
      startTime_: a,
      actionId_: un++,
      parentActionId_: ln,
    };
  return ((ln = u.actionId_), u);
}
function gn(e) {
  (ln !== e.actionId_ && D(30),
    (ln = e.parentActionId_),
    e.error_ !== void 0 && (M.suppressReactionErrors = !0),
    yn(e.prevAllowStateChanges_),
    Pn(e.prevAllowStateReads_),
    Wn(),
    e.runAsAction_ && Mn(e.prevDerivation_),
    (M.suppressReactionErrors = !1));
}
function _n(e, t) {
  var n = vn(e);
  try {
    return t();
  } finally {
    yn(n);
  }
}
function vn(e) {
  var t = M.allowStateChanges;
  return ((M.allowStateChanges = e), t);
}
function yn(e) {
  M.allowStateChanges = e;
}
var bn = (function (e) {
    function t(t, n, r, i, a) {
      var o;
      return (
        r === void 0 && (r = `ObservableValue`),
        i === void 0 && (i = !0),
        a === void 0 && (a = ot.default),
        (o = e.call(this, r) || this),
        (o.enhancer = void 0),
        (o.name_ = void 0),
        (o.equals = void 0),
        (o.hasUnreportedChange_ = !1),
        (o.interceptors_ = void 0),
        (o.changeListeners_ = void 0),
        (o.value_ = void 0),
        (o.dehancer = void 0),
        (o.enhancer = n),
        (o.name_ = r),
        (o.equals = a),
        (o.value_ = n(t, void 0, r)),
        o
      );
    }
    Ue(t, e);
    var n = t.prototype;
    return (
      (n.dehanceValue = function (e) {
        return this.dehancer === void 0 ? e : this.dehancer(e);
      }),
      (n.set = function (e) {
        (this.value_,
          (e = this.prepareNewValue_(e)),
          e !== M.UNCHANGED && this.setNewValue_(e));
      }),
      (n.prepareNewValue_ = function (e) {
        if (Kr(this)) {
          var t = Jr(this, { object: this, type: ei, newValue: e });
          if (!t) return M.UNCHANGED;
          e = t.newValue;
        }
        return (
          (e = this.enhancer(e, this.value_, this.name_)),
          this.equals(this.value_, e) ? M.UNCHANGED : e
        );
      }),
      (n.setNewValue_ = function (e) {
        var t = this.value_;
        ((this.value_ = e),
          this.reportChanged(),
          Yr(this) &&
            Zr(this, { type: ei, object: this, newValue: e, oldValue: t }));
      }),
      (n.get = function () {
        return (this.reportObserved(), this.dehanceValue(this.value_));
      }),
      (n.intercept_ = function (e) {
        return qr(this, e);
      }),
      (n.observe_ = function (e, t) {
        return (
          t &&
            e({
              observableKind: `value`,
              debugObjectName: this.name_,
              object: this,
              type: ei,
              newValue: this.value_,
              oldValue: void 0,
            }),
          Xr(this, e)
        );
      }),
      (n.raw = function () {
        return this.value_;
      }),
      (n.toJSON = function () {
        return this.get();
      }),
      (n.toString = function () {
        return this.name_ + `[` + this.value_ + `]`;
      }),
      (n.valueOf = function () {
        return Ne(this.get());
      }),
      (n[Symbol.toPrimitive] = function () {
        return this.valueOf();
      }),
      t
    );
  })($e),
  xn = (function () {
    function e(e) {
      ((this.dependenciesState_ = j.NOT_TRACKING_),
        (this.observing_ = []),
        (this.newObserving_ = null),
        (this.observers_ = new Set()),
        (this.runId_ = 0),
        (this.lastAccessedBy_ = 0),
        (this.lowestObserverState_ = j.UP_TO_DATE_),
        (this.unboundDepsCount_ = 0),
        (this.value_ = new wn(null)),
        (this.name_ = void 0),
        (this.triggeredBy_ = void 0),
        (this.flags_ = 0),
        (this.derivation = void 0),
        (this.setter_ = void 0),
        (this.isTracing_ = Cn.NONE),
        (this.scope_ = void 0),
        (this.equals_ = void 0),
        (this.requiresReaction_ = void 0),
        (this.keepAlive_ = void 0),
        (this.onBOL = void 0),
        (this.onBUOL = void 0),
        e.get || D(31),
        (this.derivation = e.get),
        (this.name_ = e.name || `ComputedValue`),
        e.set && (this.setter_ = pn(`ComputedValue-setter`, e.set)),
        (this.equals_ =
          e.equals ||
          (e.compareStructural || e.struct ? ot.structural : ot.default)),
        (this.scope_ = e.context),
        (this.requiresReaction_ = e.requiresReaction),
        (this.keepAlive_ = !!e.keepAlive));
    }
    var t = e.prototype;
    return (
      (t.onBecomeStale_ = function () {
        Jn(this);
      }),
      (t.onBO = function () {
        this.onBOL &&
          this.onBOL.forEach(function (e) {
            return e();
          });
      }),
      (t.onBUO = function () {
        this.onBUOL &&
          this.onBUOL.forEach(function (e) {
            return e();
          });
      }),
      (t.get = function () {
        if (
          (this.isComputing && D(32, this.name_, this.derivation),
          M.inBatch === 0 && this.observers_.size === 0 && !this.keepAlive_)
        )
          En(this) &&
            (this.warnAboutUntrackedRead_(),
            Un(),
            (this.value_ = this.computeValue_(!1)),
            Wn());
        else if ((Gn(this), En(this))) {
          var e = M.trackingContext;
          (this.keepAlive_ && !e && (M.trackingContext = this),
            this.trackAndCompute() && qn(this),
            (M.trackingContext = e));
        }
        var t = this.value_;
        if (Tn(t)) throw t.cause;
        return t;
      }),
      (t.set = function (e) {
        if (this.setter_) {
          (this.isRunningSetter && D(33, this.name_),
            (this.isRunningSetter = !0));
          try {
            this.setter_.call(this.scope_, e);
          } finally {
            this.isRunningSetter = !1;
          }
        } else D(34, this.name_);
      }),
      (t.trackAndCompute = function () {
        var e = this.value_,
          t = this.dependenciesState_ === j.NOT_TRACKING_,
          n = this.computeValue_(!0),
          r = t || Tn(e) || Tn(n) || !this.equals_(e, n);
        return (r && (this.value_ = n), r);
      }),
      (t.computeValue_ = function (e) {
        this.isComputing = !0;
        var t = vn(!1),
          n;
        if (e) n = Dn(this, this.derivation, this.scope_);
        else if (M.disableErrorBoundaries === !0)
          n = this.derivation.call(this.scope_);
        else
          try {
            n = this.derivation.call(this.scope_);
          } catch (e) {
            n = new wn(e);
          }
        return (yn(t), (this.isComputing = !1), n);
      }),
      (t.suspend_ = function () {
        this.keepAlive_ || (kn(this), (this.value_ = void 0));
      }),
      (t.observe_ = function (e, t) {
        var n = this,
          r = !0,
          i = void 0;
        return _r(function () {
          var a = n.get();
          if (!r || t) {
            var o = jn();
            (e({
              observableKind: `computed`,
              debugObjectName: n.name_,
              type: ei,
              object: n,
              newValue: a,
              oldValue: i,
            }),
              Mn(o));
          }
          ((r = !1), (i = a));
        });
      }),
      (t.warnAboutUntrackedRead_ = function () {}),
      (t.toString = function () {
        return this.name_ + `[` + this.derivation.toString() + `]`;
      }),
      (t.valueOf = function () {
        return Ne(this.get());
      }),
      (t[Symbol.toPrimitive] = function () {
        return this.valueOf();
      }),
      Be(e, [
        {
          key: `isComputing`,
          get: function () {
            return Ie(this.flags_, e.isComputingMask_);
          },
          set: function (t) {
            this.flags_ = Le(this.flags_, e.isComputingMask_, t);
          },
        },
        {
          key: `isRunningSetter`,
          get: function () {
            return Ie(this.flags_, e.isRunningSetterMask_);
          },
          set: function (t) {
            this.flags_ = Le(this.flags_, e.isRunningSetterMask_, t);
          },
        },
        {
          key: `isBeingObserved`,
          get: function () {
            return Ie(this.flags_, e.isBeingObservedMask_);
          },
          set: function (t) {
            this.flags_ = Le(this.flags_, e.isBeingObservedMask_, t);
          },
        },
        {
          key: `isPendingUnobservation`,
          get: function () {
            return Ie(this.flags_, e.isPendingUnobservationMask_);
          },
          set: function (t) {
            this.flags_ = Le(this.flags_, e.isPendingUnobservationMask_, t);
          },
        },
        {
          key: `diffValue`,
          get: function () {
            return +!!Ie(this.flags_, e.diffValueMask_);
          },
          set: function (t) {
            this.flags_ = Le(this.flags_, e.diffValueMask_, t === 1);
          },
        },
      ])
    );
  })();
((xn.isComputingMask_ = 1),
  (xn.isRunningSetterMask_ = 2),
  (xn.isBeingObservedMask_ = 4),
  (xn.isPendingUnobservationMask_ = 8),
  (xn.diffValueMask_ = 16));
var Sn = Ee(`ComputedValue`, xn),
  j;
(function (e) {
  ((e[(e.NOT_TRACKING_ = -1)] = `NOT_TRACKING_`),
    (e[(e.UP_TO_DATE_ = 0)] = `UP_TO_DATE_`),
    (e[(e.POSSIBLY_STALE_ = 1)] = `POSSIBLY_STALE_`),
    (e[(e.STALE_ = 2)] = `STALE_`));
})((j ||= {}));
var Cn;
(function (e) {
  ((e[(e.NONE = 0)] = `NONE`),
    (e[(e.LOG = 1)] = `LOG`),
    (e[(e.BREAK = 2)] = `BREAK`));
})((Cn ||= {}));
var wn = function (e) {
  ((this.cause = void 0), (this.cause = e));
};
function Tn(e) {
  return e instanceof wn;
}
function En(e) {
  switch (e.dependenciesState_) {
    case j.UP_TO_DATE_:
      return !1;
    case j.NOT_TRACKING_:
    case j.STALE_:
      return !0;
    case j.POSSIBLY_STALE_:
      for (
        var t = Nn(!0), n = jn(), r = e.observing_, i = r.length, a = 0;
        a < i;
        a++
      ) {
        var o = r[a];
        if (Sn(o)) {
          if (M.disableErrorBoundaries) o.get();
          else
            try {
              o.get();
            } catch {
              return (Mn(n), Pn(t), !0);
            }
          if (e.dependenciesState_ === j.STALE_) return (Mn(n), Pn(t), !0);
        }
      }
      return (Fn(e), Mn(n), Pn(t), !1);
  }
}
function Dn(e, t, n) {
  var r = Nn(!0);
  (Fn(e),
    (e.newObserving_ = Array(e.runId_ === 0 ? 100 : e.observing_.length)),
    (e.unboundDepsCount_ = 0),
    (e.runId_ = ++M.runId));
  var i = M.trackingDerivation;
  ((M.trackingDerivation = e), M.inBatch++);
  var a;
  if (M.disableErrorBoundaries === !0) a = t.call(n);
  else
    try {
      a = t.call(n);
    } catch (e) {
      a = new wn(e);
    }
  return (M.inBatch--, (M.trackingDerivation = i), On(e), Pn(r), a);
}
function On(e) {
  for (
    var t = e.observing_,
      n = (e.observing_ = e.newObserving_),
      r = j.UP_TO_DATE_,
      i = 0,
      a = e.unboundDepsCount_,
      o = 0;
    o < a;
    o++
  ) {
    var s = n[o];
    (s.diffValue === 0 && ((s.diffValue = 1), i !== o && (n[i] = s), i++),
      s.dependenciesState_ > r && (r = s.dependenciesState_));
  }
  for (n.length = i, e.newObserving_ = null, a = t.length; a--;) {
    var c = t[a];
    (c.diffValue === 0 && Vn(c, e), (c.diffValue = 0));
  }
  for (; i--;) {
    var l = n[i];
    l.diffValue === 1 && ((l.diffValue = 0), Bn(l, e));
  }
  r !== j.UP_TO_DATE_ && ((e.dependenciesState_ = r), e.onBecomeStale_());
}
function kn(e) {
  var t = e.observing_;
  e.observing_ = [];
  for (var n = t.length; n--;) Vn(t[n], e);
  e.dependenciesState_ = j.NOT_TRACKING_;
}
function An(e) {
  var t = jn();
  try {
    return e();
  } finally {
    Mn(t);
  }
}
function jn() {
  var e = M.trackingDerivation;
  return ((M.trackingDerivation = null), e);
}
function Mn(e) {
  M.trackingDerivation = e;
}
function Nn(e) {
  var t = M.allowStateReads;
  return ((M.allowStateReads = e), t);
}
function Pn(e) {
  M.allowStateReads = e;
}
function Fn(e) {
  if (e.dependenciesState_ !== j.UP_TO_DATE_) {
    e.dependenciesState_ = j.UP_TO_DATE_;
    for (var t = e.observing_, n = t.length; n--;)
      t[n].lowestObserverState_ = j.UP_TO_DATE_;
  }
}
var In = function () {
    ((this.version = 6),
      (this.UNCHANGED = {}),
      (this.trackingDerivation = null),
      (this.trackingContext = null),
      (this.runId = 0),
      (this.mobxGuid = 0),
      (this.inBatch = 0),
      (this.pendingUnobservations = []),
      (this.pendingReactions = []),
      (this.isRunningReactions = !1),
      (this.allowStateChanges = !1),
      (this.allowStateReads = !0),
      (this.enforceActions = !0),
      (this.spyListeners = []),
      (this.globalReactionErrorHandlers = []),
      (this.computedRequiresReaction = !1),
      (this.reactionRequiresObservable = !1),
      (this.observableRequiresReaction = !1),
      (this.disableErrorBoundaries = !1),
      (this.suppressReactionErrors = !1),
      (this.useProxies = !0),
      (this.verifyProxies = !1),
      (this.safeDescriptors = !0));
  },
  Ln = !0,
  Rn = !1,
  M = (function () {
    var e = le();
    return (
      e.__mobxInstanceCount > 0 && !e.__mobxGlobals && (Ln = !1),
      e.__mobxGlobals &&
        e.__mobxGlobals.version !== new In().version &&
        (Ln = !1),
      Ln
        ? e.__mobxGlobals
          ? ((e.__mobxInstanceCount += 1),
            e.__mobxGlobals.UNCHANGED || (e.__mobxGlobals.UNCHANGED = {}),
            e.__mobxGlobals)
          : ((e.__mobxInstanceCount = 1), (e.__mobxGlobals = new In()))
        : (setTimeout(function () {
            Rn || D(35);
          }, 1),
          new In())
    );
  })();
function zn() {
  if (
    ((M.pendingReactions.length || M.inBatch || M.isRunningReactions) && D(36),
    (Rn = !0),
    Ln)
  ) {
    var e = le();
    (--e.__mobxInstanceCount === 0 && (e.__mobxGlobals = void 0),
      (M = new In()));
  }
}
function Bn(e, t) {
  (e.observers_.add(t),
    e.lowestObserverState_ > t.dependenciesState_ &&
      (e.lowestObserverState_ = t.dependenciesState_));
}
function Vn(e, t) {
  (e.observers_.delete(t), e.observers_.size === 0 && Hn(e));
}
function Hn(e) {
  e.isPendingUnobservation === !1 &&
    ((e.isPendingUnobservation = !0), M.pendingUnobservations.push(e));
}
function Un() {
  M.inBatch++;
}
function Wn() {
  if (--M.inBatch === 0) {
    Qn();
    for (var e = M.pendingUnobservations, t = 0; t < e.length; t++) {
      var n = e[t];
      ((n.isPendingUnobservation = !1),
        n.observers_.size === 0 &&
          (n.isBeingObserved && ((n.isBeingObserved = !1), n.onBUO()),
          n instanceof xn && n.suspend_()));
    }
    M.pendingUnobservations = [];
  }
}
function Gn(e) {
  var t = M.trackingDerivation;
  return t === null
    ? (e.observers_.size === 0 && M.inBatch > 0 && Hn(e), !1)
    : (t.runId_ !== e.lastAccessedBy_ &&
        ((e.lastAccessedBy_ = t.runId_),
        (t.newObserving_[t.unboundDepsCount_++] = e),
        !e.isBeingObserved &&
          M.trackingContext &&
          ((e.isBeingObserved = !0), e.onBO())),
      e.isBeingObserved);
}
function Kn(e) {
  e.lowestObserverState_ !== j.STALE_ &&
    ((e.lowestObserverState_ = j.STALE_),
    e.observers_.forEach(function (e) {
      (e.dependenciesState_ === j.UP_TO_DATE_ && e.onBecomeStale_(),
        (e.dependenciesState_ = j.STALE_));
    }));
}
function qn(e) {
  e.lowestObserverState_ !== j.STALE_ &&
    ((e.lowestObserverState_ = j.STALE_),
    e.observers_.forEach(function (t) {
      t.dependenciesState_ === j.POSSIBLY_STALE_
        ? (t.dependenciesState_ = j.STALE_)
        : t.dependenciesState_ === j.UP_TO_DATE_ &&
          (e.lowestObserverState_ = j.UP_TO_DATE_);
    }));
}
function Jn(e) {
  e.lowestObserverState_ === j.UP_TO_DATE_ &&
    ((e.lowestObserverState_ = j.POSSIBLY_STALE_),
    e.observers_.forEach(function (e) {
      e.dependenciesState_ === j.UP_TO_DATE_ &&
        ((e.dependenciesState_ = j.POSSIBLY_STALE_), e.onBecomeStale_());
    }));
}
var Yn = (function () {
  function e(e, t, n, r) {
    (e === void 0 && (e = `Reaction`),
      (this.name_ = void 0),
      (this.onInvalidate_ = void 0),
      (this.errorHandler_ = void 0),
      (this.requiresObservable_ = void 0),
      (this.observing_ = []),
      (this.newObserving_ = []),
      (this.dependenciesState_ = j.NOT_TRACKING_),
      (this.runId_ = 0),
      (this.unboundDepsCount_ = 0),
      (this.flags_ = 0),
      (this.isTracing_ = Cn.NONE),
      (this.name_ = e),
      (this.onInvalidate_ = t),
      (this.errorHandler_ = n),
      (this.requiresObservable_ = r));
  }
  var t = e.prototype;
  return (
    (t.onBecomeStale_ = function () {
      this.schedule_();
    }),
    (t.schedule_ = function () {
      this.isScheduled ||
        ((this.isScheduled = !0), M.pendingReactions.push(this), Qn());
    }),
    (t.runReaction_ = function () {
      if (!this.isDisposed) {
        (Un(), (this.isScheduled = !1));
        var e = M.trackingContext;
        if (((M.trackingContext = this), En(this))) {
          this.isTrackPending = !0;
          try {
            this.onInvalidate_();
          } catch (e) {
            this.reportExceptionInDerivation_(e);
          }
        }
        ((M.trackingContext = e), Wn());
      }
    }),
    (t.track = function (e) {
      if (!this.isDisposed) {
        (Un(), (this.isRunning = !0));
        var t = M.trackingContext;
        M.trackingContext = this;
        var n = Dn(this, e, void 0);
        ((M.trackingContext = t),
          (this.isRunning = !1),
          (this.isTrackPending = !1),
          this.isDisposed && kn(this),
          Tn(n) && this.reportExceptionInDerivation_(n.cause),
          Wn());
      }
    }),
    (t.reportExceptionInDerivation_ = function (e) {
      var t = this;
      if (this.errorHandler_) this.errorHandler_(e, this);
      else {
        if (M.disableErrorBoundaries) throw e;
        var n = `[mobx] uncaught error in '` + this + `'`;
        (M.suppressReactionErrors || console.error(n, e),
          M.globalReactionErrorHandlers.forEach(function (n) {
            return n(e, t);
          }));
      }
    }),
    (t.dispose = function () {
      this.isDisposed ||
        ((this.isDisposed = !0), this.isRunning || (Un(), kn(this), Wn()));
    }),
    (t.getDisposer_ = function (e) {
      var t = this,
        n = function n() {
          (t.dispose(),
            e == null ||
              e.removeEventListener == null ||
              e.removeEventListener(`abort`, n));
        };
      return (
        e == null ||
          e.addEventListener == null ||
          e.addEventListener(`abort`, n),
        (n[A] = this),
        `dispose` in Symbol &&
          typeof Symbol.dispose == `symbol` &&
          (n[Symbol.dispose] = n),
        n
      );
    }),
    (t.toString = function () {
      return `Reaction[` + this.name_ + `]`;
    }),
    (t.trace = function (e) {
      e === void 0 && (e = !1);
    }),
    Be(e, [
      {
        key: `isDisposed`,
        get: function () {
          return Ie(this.flags_, e.isDisposedMask_);
        },
        set: function (t) {
          this.flags_ = Le(this.flags_, e.isDisposedMask_, t);
        },
      },
      {
        key: `isScheduled`,
        get: function () {
          return Ie(this.flags_, e.isScheduledMask_);
        },
        set: function (t) {
          this.flags_ = Le(this.flags_, e.isScheduledMask_, t);
        },
      },
      {
        key: `isTrackPending`,
        get: function () {
          return Ie(this.flags_, e.isTrackPendingMask_);
        },
        set: function (t) {
          this.flags_ = Le(this.flags_, e.isTrackPendingMask_, t);
        },
      },
      {
        key: `isRunning`,
        get: function () {
          return Ie(this.flags_, e.isRunningMask_);
        },
        set: function (t) {
          this.flags_ = Le(this.flags_, e.isRunningMask_, t);
        },
      },
      {
        key: `diffValue`,
        get: function () {
          return +!!Ie(this.flags_, e.diffValueMask_);
        },
        set: function (t) {
          this.flags_ = Le(this.flags_, e.diffValueMask_, t === 1);
        },
      },
    ])
  );
})();
((Yn.isDisposedMask_ = 1),
  (Yn.isScheduledMask_ = 2),
  (Yn.isTrackPendingMask_ = 4),
  (Yn.isRunningMask_ = 8),
  (Yn.diffValueMask_ = 16));
var Xn = 100,
  Zn = function (e) {
    return e();
  };
function Qn() {
  M.inBatch > 0 || M.isRunningReactions || Zn($n);
}
function $n() {
  M.isRunningReactions = !0;
  for (var e = M.pendingReactions, t = 0; e.length > 0;) {
    ++t === Xn &&
      (console.error(`[mobx] cycle in reaction: ` + e[0]), e.splice(0));
    for (var n = e.splice(0), r = 0, i = n.length; r < i; r++)
      n[r].runReaction_();
  }
  M.isRunningReactions = !1;
}
var er = Ee(`Reaction`, Yn);
function tr(e) {
  var t = Zn;
  Zn = function (n) {
    return e(function () {
      return t(n);
    });
  };
}
function nr() {
  return !1;
}
function rr(e) {
  return (
    console.warn(`[mobx.spy] Is a no-op in production builds`), function () {}
  );
}
var ir = `action`,
  ar = `action.bound`,
  or = `autoAction`,
  sr = `autoAction.bound`,
  cr = `<unnamed action>`,
  lr = pt(ir),
  ur = pt(ar, { bound: !0 }),
  dr = pt(or, { autoAction: !0 }),
  fr = pt(sr, { autoAction: !0, bound: !0 });
function pr(e) {
  return function (t, n) {
    if (ye(t)) return pn(t.name || cr, t, e);
    if (ye(n)) return pn(t, n, e);
    if (Qe(n)) return (e ? dr : lr).decorate_20223_(t, n);
    if (be(n)) return Xe(t, n, e ? dr : lr);
    if (be(t)) return Ye(pt(e ? or : ir, { name: t, autoAction: e }));
  };
}
var mr = pr(!1);
Object.assign(mr, lr);
var hr = pr(!0);
(Object.assign(hr, dr), (mr.bound = Ye(ur)), (hr.bound = Ye(fr)));
function gr(e) {
  return ye(e) && e.isMobxAction === !0;
}
function _r(e, t) {
  var n;
  t === void 0 && (t = pe);
  var r = t?.name ?? `Autorun`,
    i = !t.scheduler && !t.delay,
    a;
  if (i)
    a = new Yn(
      r,
      function () {
        this.track(c);
      },
      t.onError,
      t.requiresObservable,
    );
  else {
    var o = yr(t),
      s = !1;
    a = new Yn(
      r,
      function () {
        s ||
          ((s = !0),
          o(function () {
            ((s = !1), a.isDisposed || a.track(c));
          }));
      },
      t.onError,
      t.requiresObservable,
    );
  }
  function c() {
    e(a);
  }
  return (
    ((n = t) != null && (n = n.signal) != null && n.aborted) || a.schedule_(),
    a.getDisposer_(t?.signal)
  );
}
var vr = function (e) {
  return e();
};
function yr(e) {
  return e.scheduler
    ? e.scheduler
    : e.delay
      ? function (t) {
          return setTimeout(t, e.delay);
        }
      : vr;
}
var br = `onBO`,
  xr = `onBUO`;
function Sr(e, t, n) {
  return wr(br, e, t, n);
}
function Cr(e, t, n) {
  return wr(xr, e, t, n);
}
function wr(e, t, n, r) {
  var i = typeof r == `function` ? Ri(t, n) : Ri(t),
    a = ye(r) ? r : n,
    o = e + `L`;
  return (
    i[o] ? i[o].add(a) : (i[o] = new Set([a])),
    function () {
      var e = i[o];
      e && (e.delete(a), e.size === 0 && delete i[o]);
    }
  );
}
var Tr = `never`,
  Er = `always`,
  Dr = `observed`;
function Or(e) {
  e.isolateGlobalState === !0 && zn();
  var t = e.useProxies,
    n = e.enforceActions;
  if (
    (t !== void 0 &&
      (M.useProxies = t === Er || (t !== Tr && typeof Proxy < `u`)),
    t === `ifavailable` && (M.verifyProxies = !0),
    n !== void 0)
  ) {
    var r = n === Er ? Er : n === Dr;
    ((M.enforceActions = r), (M.allowStateChanges = r !== !0 && r !== Er));
  }
  ([
    `computedRequiresReaction`,
    `reactionRequiresObservable`,
    `observableRequiresReaction`,
    `disableErrorBoundaries`,
    `safeDescriptors`,
  ].forEach(function (t) {
    t in e && (M[t] = !!e[t]);
  }),
    (M.allowStateReads = !M.observableRequiresReaction),
    e.reactionScheduler && tr(e.reactionScheduler));
}
function kr(e, t, n, r) {
  var i = Fe(t);
  return (
    Vi(function () {
      var t = Ti(e, r)[A];
      Me(i).forEach(function (e) {
        t.extend_(e, i[e], n && e in n ? n[e] : !0);
      });
    }),
    e
  );
}
function Ar(e, t) {
  return jr(Ri(e, t));
}
function jr(e) {
  var t = { name: e.name_ };
  return (
    e.observing_ &&
      e.observing_.length > 0 &&
      (t.dependencies = Mr(e.observing_).map(jr)),
    t
  );
}
function Mr(e) {
  return Array.from(new Set(e));
}
var Nr = 0;
function Pr() {
  this.message = `FLOW_CANCELLED`;
}
Pr.prototype = Object.create(Error.prototype);
var Fr = yt(`flow`),
  Ir = yt(`flow.bound`, { bound: !0 }),
  Lr = Object.assign(function (e, t) {
    if (Qe(t)) return Fr.decorate_20223_(e, t);
    if (be(t)) return Xe(e, t, Fr);
    var n = e,
      r = n.name || `<unnamed flow>`,
      i = function () {
        var e = this,
          t = arguments,
          i = ++Nr,
          a = mr(r + ` - runid: ` + i + ` - init`, n).apply(e, t),
          o,
          s = void 0,
          c = new Promise(function (e, t) {
            var n = 0;
            o = t;
            function c(e) {
              s = void 0;
              var o;
              try {
                o = mr(r + ` - runid: ` + i + ` - yield ` + n++, a.next).call(
                  a,
                  e,
                );
              } catch (e) {
                return t(e);
              }
              u(o);
            }
            function l(e) {
              s = void 0;
              var o;
              try {
                o = mr(r + ` - runid: ` + i + ` - yield ` + n++, a.throw).call(
                  a,
                  e,
                );
              } catch (e) {
                return t(e);
              }
              u(o);
            }
            function u(n) {
              if (ye(n?.then)) n.then(u, t);
              else
                return n.done
                  ? e(n.value)
                  : ((s = Promise.resolve(n.value)), s.then(c, l));
            }
            c(void 0);
          });
        return (
          (c.cancel = mr(r + ` - runid: ` + i + ` - cancel`, function () {
            try {
              s && Rr(s);
              var e = a.return(void 0),
                t = Promise.resolve(e.value);
              (t.then(ve, ve), Rr(t), o(new Pr()));
            } catch (e) {
              o(e);
            }
          })),
          c
        );
      };
    return ((i.isMobXFlow = !0), i);
  }, Fr);
Lr.bound = Ye(Ir);
function Rr(e) {
  ye(e.cancel) && e.cancel();
}
function zr(e) {
  return e?.isMobXFlow === !0;
}
function Br(e, t) {
  return e
    ? t === void 0
      ? Oi(e) || !!e[A] || et(e) || er(e) || Sn(e)
      : Oi(e)
        ? e[A].values_.has(t)
        : !1
    : !1;
}
function Vr(e) {
  return Br(e);
}
function Hr(e, t) {
  (t === void 0 && (t = void 0), Un());
  try {
    return e.apply(t);
  } finally {
    Wn();
  }
}
function Ur(e) {
  return e[A];
}
var Wr = {
  has: function (e, t) {
    return Ur(e).has_(t);
  },
  get: function (e, t) {
    return Ur(e).get_(t);
  },
  set: function (e, t, n) {
    return be(t) ? (Ur(e).set_(t, n, !0) ?? !0) : !1;
  },
  deleteProperty: function (e, t) {
    return be(t) ? (Ur(e).delete_(t, !0) ?? !0) : !1;
  },
  defineProperty: function (e, t, n) {
    return Ur(e).defineProperty_(t, n) ?? !0;
  },
  ownKeys: function (e) {
    return Ur(e).ownKeys_();
  },
  preventExtensions: function (e) {
    D(13);
  },
};
function Gr(e, t) {
  var n;
  return (
    ge(), (e = Ti(e, t)), (n = e[A]).proxy_ ?? (n.proxy_ = new Proxy(e, Wr))
  );
}
function Kr(e) {
  return e.interceptors_ !== void 0 && e.interceptors_.length > 0;
}
function qr(e, t) {
  var n = (e.interceptors_ ||= []);
  return (
    n.push(t),
    _e(function () {
      var e = n.indexOf(t);
      e !== -1 && n.splice(e, 1);
    })
  );
}
function Jr(e, t) {
  var n = jn();
  try {
    for (
      var r = [].concat(e.interceptors_ || []), i = 0, a = r.length;
      i < a && ((t = r[i](t)), t && !t.type && D(14), t);
      i++
    );
    return t;
  } finally {
    Mn(n);
  }
}
function Yr(e) {
  return e.changeListeners_ !== void 0 && e.changeListeners_.length > 0;
}
function Xr(e, t) {
  var n = (e.changeListeners_ ||= []);
  return (
    n.push(t),
    _e(function () {
      var e = n.indexOf(t);
      e !== -1 && n.splice(e, 1);
    })
  );
}
function Zr(e, t) {
  var n = jn(),
    r = e.changeListeners_;
  if (r) {
    r = r.slice();
    for (var i = 0, a = r.length; i < a; i++) r[i](t);
    Mn(n);
  }
}
function Qr(e, t, n) {
  return (
    Vi(function () {
      var r = Ti(e, n)[A];
      ((t ??= Ze(e)),
        Me(t).forEach(function (e) {
          return r.make_(e, t[e]);
        }));
    }),
    e
  );
}
var $r = `splice`,
  ei = `update`,
  ti = 1e4,
  ni = {
    get: function (e, t) {
      var n = e[A];
      return t === A
        ? n
        : t === `length`
          ? n.getArrayLength_()
          : typeof t == `string` && !isNaN(t)
            ? n.get_(parseInt(t))
            : Pe(ai, t)
              ? ai[t]
              : e[t];
    },
    set: function (e, t, n) {
      var r = e[A];
      return (
        t === `length` && r.setArrayLength_(n),
        typeof t == `symbol` || isNaN(t) ? (e[t] = n) : r.set_(parseInt(t), n),
        !0
      );
    },
    preventExtensions: function () {
      D(15);
    },
  },
  ri = (function () {
    function e(e, t, n, r) {
      (e === void 0 && (e = `ObservableArray`),
        (this.owned_ = void 0),
        (this.legacyMode_ = void 0),
        (this.atom_ = void 0),
        (this.values_ = []),
        (this.interceptors_ = void 0),
        (this.changeListeners_ = void 0),
        (this.enhancer_ = void 0),
        (this.dehancer = void 0),
        (this.proxy_ = void 0),
        (this.lastKnownLength_ = 0),
        (this.owned_ = n),
        (this.legacyMode_ = r),
        (this.atom_ = new $e(e)),
        (this.enhancer_ = function (e, n) {
          return t(e, n, `ObservableArray[..]`);
        }));
    }
    var t = e.prototype;
    return (
      (t.dehanceValue_ = function (e) {
        return this.dehancer === void 0 ? e : this.dehancer(e);
      }),
      (t.dehanceValues_ = function (e) {
        return this.dehancer !== void 0 && e.length > 0
          ? e.map(this.dehancer)
          : e;
      }),
      (t.intercept_ = function (e) {
        return qr(this, e);
      }),
      (t.observe_ = function (e, t) {
        return (
          t === void 0 && (t = !1),
          t &&
            e({
              observableKind: `array`,
              object: this.proxy_,
              debugObjectName: this.atom_.name_,
              type: `splice`,
              index: 0,
              added: this.values_.slice(),
              addedCount: this.values_.length,
              removed: [],
              removedCount: 0,
            }),
          Xr(this, e)
        );
      }),
      (t.getArrayLength_ = function () {
        return (this.atom_.reportObserved(), this.values_.length);
      }),
      (t.setArrayLength_ = function (e) {
        (typeof e != `number` || isNaN(e) || e < 0) && D(`Out of range: ` + e);
        var t = this.values_.length;
        if (e !== t) {
          if (e > t) {
            for (var n = Array(e - t), r = 0; r < e - t; r++) n[r] = void 0;
            this.spliceWithArray_(t, 0, n);
          } else this.spliceWithArray_(e, t - e);
        }
      }),
      (t.updateArrayLength_ = function (e, t) {
        (e !== this.lastKnownLength_ && D(16),
          (this.lastKnownLength_ += t),
          this.legacyMode_ && t > 0 && F(e + t + 1));
      }),
      (t.spliceWithArray_ = function (e, t, n) {
        var r = this;
        this.atom_;
        var i = this.values_.length;
        if (
          (e === void 0
            ? (e = 0)
            : e > i
              ? (e = i)
              : e < 0 && (e = Math.max(0, i + e)),
          (t =
            arguments.length === 1
              ? i - e
              : t == null
                ? 0
                : Math.max(0, Math.min(t, i - e))),
          n === void 0 && (n = fe),
          Kr(this))
        ) {
          var a = Jr(this, {
            object: this.proxy_,
            type: $r,
            index: e,
            removedCount: t,
            added: n,
          });
          if (!a) return fe;
          ((t = a.removedCount), (n = a.added));
        }
        if (
          ((n =
            n.length === 0
              ? n
              : n.map(function (e) {
                  return r.enhancer_(e, void 0);
                })),
          this.legacyMode_)
        ) {
          var o = n.length - t;
          this.updateArrayLength_(i, o);
        }
        var s = this.spliceItemsIntoValues_(e, t, n);
        return (
          (t !== 0 || n.length !== 0) && this.notifyArraySplice_(e, n, s),
          this.dehanceValues_(s)
        );
      }),
      (t.spliceItemsIntoValues_ = function (e, t, n) {
        if (n.length < ti) {
          var r;
          return (r = this.values_).splice.apply(r, [e, t].concat(n));
        }
        var i = this.values_.slice(e, e + t),
          a = this.values_.slice(e + t);
        this.values_.length += n.length - t;
        for (var o = 0; o < n.length; o++) this.values_[e + o] = n[o];
        for (var s = 0; s < a.length; s++)
          this.values_[e + n.length + s] = a[s];
        return i;
      }),
      (t.notifyArrayChildUpdate_ = function (e, t, n) {
        var r = !this.owned_ && nr(),
          i = Yr(this),
          a =
            i || r
              ? {
                  observableKind: `array`,
                  object: this.proxy_,
                  type: ei,
                  debugObjectName: this.atom_.name_,
                  index: e,
                  newValue: t,
                  oldValue: n,
                }
              : null;
        (this.atom_.reportChanged(), i && Zr(this, a));
      }),
      (t.notifyArraySplice_ = function (e, t, n) {
        var r = !this.owned_ && nr(),
          i = Yr(this),
          a =
            i || r
              ? {
                  observableKind: `array`,
                  object: this.proxy_,
                  debugObjectName: this.atom_.name_,
                  type: $r,
                  index: e,
                  removed: n,
                  added: t,
                  removedCount: n.length,
                  addedCount: t.length,
                }
              : null;
        (this.atom_.reportChanged(), i && Zr(this, a));
      }),
      (t.get_ = function (e) {
        if (this.legacyMode_ && e >= this.values_.length)
          console.warn(`[mobx] Out of bounds read: ` + e);
        else
          return (
            this.atom_.reportObserved(), this.dehanceValue_(this.values_[e])
          );
      }),
      (t.set_ = function (e, t) {
        var n = this.values_;
        if (
          (this.legacyMode_ && e > n.length && D(17, e, n.length), e < n.length)
        ) {
          this.atom_;
          var r = n[e];
          if (Kr(this)) {
            var i = Jr(this, {
              type: ei,
              object: this.proxy_,
              index: e,
              newValue: t,
            });
            if (!i) return;
            t = i.newValue;
          }
          ((t = this.enhancer_(t, r)),
            t !== r && ((n[e] = t), this.notifyArrayChildUpdate_(e, t, r)));
        } else {
          for (var a = Array(e + 1 - n.length), o = 0; o < a.length - 1; o++)
            a[o] = void 0;
          ((a[a.length - 1] = t), this.spliceWithArray_(n.length, 0, a));
        }
      }),
      e
    );
  })();
function ii(e, t, n, r) {
  return (
    n === void 0 && (n = `ObservableArray`),
    r === void 0 && (r = !1),
    ge(),
    Vi(function () {
      var i = new ri(n, t, r, !1);
      Te(i.values_, A, i);
      var a = new Proxy(i.values_, ni);
      return ((i.proxy_ = a), e && e.length && i.spliceWithArray_(0, 0, e), a);
    })
  );
}
var ai = {
  clear: function () {
    return this.splice(0);
  },
  replace: function (e) {
    var t = this[A];
    return t.spliceWithArray_(0, t.values_.length, e);
  },
  toJSON: function () {
    return this.slice();
  },
  splice: function (e, t) {
    var n = [...arguments].slice(2),
      r = this[A];
    switch (arguments.length) {
      case 0:
        return [];
      case 1:
        return r.spliceWithArray_(e);
      case 2:
        return r.spliceWithArray_(e, t);
    }
    return r.spliceWithArray_(e, t, n);
  },
  spliceWithArray: function (e, t, n) {
    return this[A].spliceWithArray_(e, t, n);
  },
  push: function () {
    var e = this[A],
      t = [...arguments];
    return (e.spliceWithArray_(e.values_.length, 0, t), e.values_.length);
  },
  pop: function () {
    return this.splice(Math.max(this[A].values_.length - 1, 0), 1)[0];
  },
  shift: function () {
    return this.splice(0, 1)[0];
  },
  unshift: function () {
    var e = this[A],
      t = [...arguments];
    return (e.spliceWithArray_(0, 0, t), e.values_.length);
  },
  reverse: function () {
    return (
      M.trackingDerivation && D(37, `reverse`),
      this.replace(this.slice().reverse()),
      this
    );
  },
  sort: function () {
    M.trackingDerivation && D(37, `sort`);
    var e = this.slice();
    return (e.sort.apply(e, arguments), this.replace(e), this);
  },
  remove: function (e) {
    var t = this[A],
      n = t.dehanceValues_(t.values_).indexOf(e);
    return n > -1 && (this.splice(n, 1), !0);
  },
};
(N(`at`, oi),
  N(`concat`, oi),
  N(`flat`, oi),
  N(`includes`, oi),
  N(`indexOf`, oi),
  N(`join`, oi),
  N(`lastIndexOf`, oi),
  N(`slice`, oi),
  N(`toString`, oi),
  N(`toLocaleString`, oi),
  N(`toSorted`, oi),
  N(`toSpliced`, oi),
  N(`with`, oi),
  N(`every`, si),
  N(`filter`, si),
  N(`find`, si),
  N(`findIndex`, si),
  N(`findLast`, si),
  N(`findLastIndex`, si),
  N(`flatMap`, si),
  N(`forEach`, si),
  N(`map`, si),
  N(`some`, si),
  N(`toReversed`, si),
  N(`reduce`, ci),
  N(`reduceRight`, ci));
function N(e, t) {
  typeof Array.prototype[e] == `function` && (ai[e] = t(e));
}
function oi(e) {
  return function () {
    var t = this[A];
    t.atom_.reportObserved();
    var n = t.dehanceValues_(t.values_);
    return n[e].apply(n, arguments);
  };
}
function si(e) {
  return function (t, n) {
    var r = this,
      i = this[A];
    return (
      i.atom_.reportObserved(),
      i.dehanceValues_(i.values_)[e](function (e, i) {
        return t.call(n, e, i, r);
      })
    );
  };
}
function ci(e) {
  return function () {
    var t = this,
      n = this[A];
    n.atom_.reportObserved();
    var r = n.dehanceValues_(n.values_),
      i = arguments[0];
    return (
      (arguments[0] = function (e, n, r) {
        return i(e, n, r, t);
      }),
      r[e].apply(r, arguments)
    );
  };
}
var li = Ee(`ObservableArrayAdministration`, ri);
function ui(e) {
  return xe(e) && li(e[A]);
}
var di = {},
  fi = `add`,
  pi = `delete`,
  mi = (function () {
    function e(e, t, n) {
      var r = this;
      (t === void 0 && (t = st),
        n === void 0 && (n = `ObservableMap`),
        (this.enhancer_ = void 0),
        (this.name_ = void 0),
        (this[A] = di),
        (this.data_ = void 0),
        (this.hasMap_ = void 0),
        (this.keysAtom_ = void 0),
        (this.interceptors_ = void 0),
        (this.changeListeners_ = void 0),
        (this.dehancer = void 0),
        (this.enhancer_ = t),
        (this.name_ = n),
        ye(Map) || D(18),
        Vi(function () {
          ((r.keysAtom_ = tt(`ObservableMap.keys()`)),
            (r.data_ = new Map()),
            (r.hasMap_ = new Map()),
            e && r.merge(e));
        }));
    }
    var t = e.prototype;
    return (
      (t.has_ = function (e) {
        return this.data_.has(e);
      }),
      (t.has = function (e) {
        var t = this;
        if (!M.trackingDerivation) return this.has_(e);
        var n = this.hasMap_.get(e);
        if (!n) {
          var r = (n = new bn(this.has_(e), lt, `ObservableMap.key?`, !1));
          (this.hasMap_.set(e, r),
            Cr(r, function () {
              return t.hasMap_.delete(e);
            }));
        }
        return n.get();
      }),
      (t.set = function (e, t) {
        var n = this.has_(e);
        if (Kr(this)) {
          var r = Jr(this, {
            type: n ? ei : fi,
            object: this,
            newValue: t,
            name: e,
          });
          if (!r) return this;
          t = r.newValue;
        }
        return (n ? this.updateValue_(e, t) : this.addValue_(e, t), this);
      }),
      (t.delete = function (e) {
        var t = this;
        if (
          (this.keysAtom_,
          Kr(this) && !Jr(this, { type: pi, object: this, name: e }))
        )
          return !1;
        if (this.has_(e)) {
          var n = nr(),
            r = Yr(this),
            i =
              r || n
                ? {
                    observableKind: `map`,
                    debugObjectName: this.name_,
                    type: pi,
                    object: this,
                    oldValue: this.data_.get(e).value_,
                    name: e,
                  }
                : null;
          return (
            Hr(function () {
              var n;
              (t.keysAtom_.reportChanged(),
                (n = t.hasMap_.get(e)) == null || n.setNewValue_(!1),
                t.data_.get(e).setNewValue_(void 0),
                t.data_.delete(e));
            }),
            r && Zr(this, i),
            !0
          );
        }
        return !1;
      }),
      (t.updateValue_ = function (e, t) {
        var n = this.data_.get(e);
        if (((t = n.prepareNewValue_(t)), t !== M.UNCHANGED)) {
          var r = nr(),
            i = Yr(this),
            a =
              i || r
                ? {
                    observableKind: `map`,
                    debugObjectName: this.name_,
                    type: ei,
                    object: this,
                    oldValue: n.value_,
                    name: e,
                    newValue: t,
                  }
                : null;
          (n.setNewValue_(t), i && Zr(this, a));
        }
      }),
      (t.addValue_ = function (e, t) {
        var n = this;
        (this.keysAtom_,
          Hr(function () {
            var r,
              i = new bn(t, n.enhancer_, `ObservableMap.key`, !1);
            (n.data_.set(e, i),
              (t = i.value_),
              (r = n.hasMap_.get(e)) == null || r.setNewValue_(!0),
              n.keysAtom_.reportChanged());
          }));
        var r = nr(),
          i = Yr(this),
          a =
            i || r
              ? {
                  observableKind: `map`,
                  debugObjectName: this.name_,
                  type: fi,
                  object: this,
                  name: e,
                  newValue: t,
                }
              : null;
        i && Zr(this, a);
      }),
      (t.get = function (e) {
        return this.has(e)
          ? this.dehanceValue_(this.data_.get(e).get())
          : this.dehanceValue_(void 0);
      }),
      (t.dehanceValue_ = function (e) {
        return this.dehancer === void 0 ? e : this.dehancer(e);
      }),
      (t.keys = function () {
        return (this.keysAtom_.reportObserved(), this.data_.keys());
      }),
      (t.values = function () {
        var e = this,
          t = this.keys();
        return gi({
          next: function () {
            var n = t.next(),
              r = n.done,
              i = n.value;
            return { done: r, value: r ? void 0 : e.get(i) };
          },
        });
      }),
      (t.entries = function () {
        var e = this,
          t = this.keys();
        return gi({
          next: function () {
            var n = t.next(),
              r = n.done,
              i = n.value;
            return { done: r, value: r ? void 0 : [i, e.get(i)] };
          },
        });
      }),
      (t[Symbol.iterator] = function () {
        return this.entries();
      }),
      (t.forEach = function (e, t) {
        for (var n = Ve(this), r; !(r = n()).done;) {
          var i = r.value,
            a = i[0],
            o = i[1];
          e.call(t, o, a, this);
        }
      }),
      (t.merge = function (e) {
        var t = this;
        return (
          hi(e) && (e = new Map(e)),
          Hr(function () {
            Se(e)
              ? je(e).forEach(function (n) {
                  return t.set(n, e[n]);
                })
              : Array.isArray(e)
                ? e.forEach(function (e) {
                    var n = e[0],
                      r = e[1];
                    return t.set(n, r);
                  })
                : De(e)
                  ? (Oe(e) || D(19, e),
                    e.forEach(function (e, n) {
                      return t.set(n, e);
                    }))
                  : e != null && D(20, e);
          }),
          this
        );
      }),
      (t.clear = function () {
        var e = this;
        Hr(function () {
          An(function () {
            for (var t = Ve(e.keys()), n; !(n = t()).done;) {
              var r = n.value;
              e.delete(r);
            }
          });
        });
      }),
      (t.replace = function (e) {
        var t = this;
        return (
          Hr(function () {
            for (
              var n = _i(e), r = new Map(), i = !1, a = Ve(t.data_.keys()), o;
              !(o = a()).done;
            ) {
              var s = o.value;
              if (!n.has(s)) {
                if (t.delete(s)) i = !0;
                else {
                  var c = t.data_.get(s);
                  r.set(s, c);
                }
              }
            }
            for (var l = Ve(n.entries()), u; !(u = l()).done;) {
              var d = u.value,
                f = d[0],
                p = d[1],
                m = t.data_.has(f);
              if ((t.set(f, p), t.data_.has(f))) {
                var h = t.data_.get(f);
                (r.set(f, h), m || (i = !0));
              }
            }
            if (!i) {
              if (t.data_.size !== r.size) t.keysAtom_.reportChanged();
              else
                for (
                  var g = t.data_.keys(),
                    _ = r.keys(),
                    v = g.next(),
                    y = _.next();
                  !v.done;
                ) {
                  if (v.value !== y.value) {
                    t.keysAtom_.reportChanged();
                    break;
                  }
                  ((v = g.next()), (y = _.next()));
                }
            }
            t.data_ = r;
          }),
          this
        );
      }),
      (t.toString = function () {
        return `[object ObservableMap]`;
      }),
      (t.toJSON = function () {
        return Array.from(this);
      }),
      (t.observe_ = function (e, t) {
        return Xr(this, e);
      }),
      (t.intercept_ = function (e) {
        return qr(this, e);
      }),
      Be(e, [
        {
          key: `size`,
          get: function () {
            return (this.keysAtom_.reportObserved(), this.data_.size);
          },
        },
        {
          key: Symbol.toStringTag,
          get: function () {
            return `Map`;
          },
        },
      ])
    );
  })(),
  hi = Ee(`ObservableMap`, mi);
function gi(e) {
  return ((e[Symbol.toStringTag] = `MapIterator`), qi(e));
}
function _i(e) {
  if (De(e) || hi(e)) return e;
  if (Array.isArray(e)) return new Map(e);
  if (Se(e)) {
    var t = new Map();
    for (var n in e) t.set(n, e[n]);
    return t;
  }
  return D(21, e);
}
var vi = {},
  yi = (function () {
    function e(e, t, n) {
      var r = this;
      (t === void 0 && (t = st),
        n === void 0 && (n = `ObservableSet`),
        (this.name_ = void 0),
        (this[A] = vi),
        (this.data_ = new Set()),
        (this.atom_ = void 0),
        (this.changeListeners_ = void 0),
        (this.interceptors_ = void 0),
        (this.dehancer = void 0),
        (this.enhancer_ = void 0),
        (this.name_ = n),
        ye(Set) || D(22),
        (this.enhancer_ = function (e, r) {
          return t(e, r, n);
        }),
        Vi(function () {
          ((r.atom_ = tt(r.name_)), e && r.replace(e));
        }));
    }
    var t = e.prototype;
    return (
      (t.dehanceValue_ = function (e) {
        return this.dehancer === void 0 ? e : this.dehancer(e);
      }),
      (t.clear = function () {
        var e = this;
        Hr(function () {
          An(function () {
            for (var t = Ve(e.data_.values()), n; !(n = t()).done;) {
              var r = n.value;
              e.delete(r);
            }
          });
        });
      }),
      (t.forEach = function (e, t) {
        for (var n = Ve(this), r; !(r = n()).done;) {
          var i = r.value;
          e.call(t, i, i, this);
        }
      }),
      (t.add = function (e) {
        var t = this;
        if ((this.atom_, Kr(this))) {
          var n = Jr(this, { type: fi, object: this, newValue: e });
          if (!n) return this;
          e = n.newValue;
        }
        if (!this.has(e)) {
          Hr(function () {
            (t.data_.add(t.enhancer_(e, void 0)), t.atom_.reportChanged());
          });
          var r = Yr(this),
            i = r
              ? {
                  observableKind: `set`,
                  debugObjectName: this.name_,
                  type: fi,
                  object: this,
                  newValue: e,
                }
              : null;
          r && Zr(this, i);
        }
        return this;
      }),
      (t.delete = function (e) {
        var t = this;
        if (Kr(this) && !Jr(this, { type: pi, object: this, oldValue: e }))
          return !1;
        if (this.has(e)) {
          var n = Yr(this),
            r = n
              ? {
                  observableKind: `set`,
                  debugObjectName: this.name_,
                  type: pi,
                  object: this,
                  oldValue: e,
                }
              : null;
          return (
            Hr(function () {
              (t.atom_.reportChanged(), t.data_.delete(e));
            }),
            n && Zr(this, r),
            !0
          );
        }
        return !1;
      }),
      (t.has = function (e) {
        return (
          this.atom_.reportObserved(), this.data_.has(this.dehanceValue_(e))
        );
      }),
      (t.entries = function () {
        var e = this.values();
        return xi({
          next: function () {
            var t = e.next(),
              n = t.value,
              r = t.done;
            return r ? { value: void 0, done: r } : { value: [n, n], done: r };
          },
        });
      }),
      (t.keys = function () {
        return this.values();
      }),
      (t.values = function () {
        this.atom_.reportObserved();
        var e = this,
          t = this.data_.values();
        return xi({
          next: function () {
            var n = t.next(),
              r = n.value,
              i = n.done;
            return i
              ? { value: void 0, done: i }
              : { value: e.dehanceValue_(r), done: i };
          },
        });
      }),
      (t.intersection = function (e) {
        return ke(e) && !bi(e)
          ? e.intersection(this)
          : new Set(this).intersection(e);
      }),
      (t.union = function (e) {
        return ke(e) && !bi(e) ? e.union(this) : new Set(this).union(e);
      }),
      (t.difference = function (e) {
        return new Set(this).difference(e);
      }),
      (t.symmetricDifference = function (e) {
        return ke(e) && !bi(e)
          ? e.symmetricDifference(this)
          : new Set(this).symmetricDifference(e);
      }),
      (t.isSubsetOf = function (e) {
        return new Set(this).isSubsetOf(e);
      }),
      (t.isSupersetOf = function (e) {
        return new Set(this).isSupersetOf(e);
      }),
      (t.isDisjointFrom = function (e) {
        return ke(e) && !bi(e)
          ? e.isDisjointFrom(this)
          : new Set(this).isDisjointFrom(e);
      }),
      (t.replace = function (e) {
        var t = this;
        return (
          bi(e) && (e = new Set(e)),
          Hr(function () {
            Array.isArray(e) || ke(e)
              ? (t.clear(),
                e.forEach(function (e) {
                  return t.add(e);
                }))
              : e != null && D(`Cannot initialize set from ` + e);
          }),
          this
        );
      }),
      (t.observe_ = function (e, t) {
        return Xr(this, e);
      }),
      (t.intercept_ = function (e) {
        return qr(this, e);
      }),
      (t.toJSON = function () {
        return Array.from(this);
      }),
      (t.toString = function () {
        return `[object ObservableSet]`;
      }),
      (t[Symbol.iterator] = function () {
        return this.values();
      }),
      Be(e, [
        {
          key: `size`,
          get: function () {
            return (this.atom_.reportObserved(), this.data_.size);
          },
        },
        {
          key: Symbol.toStringTag,
          get: function () {
            return `Set`;
          },
        },
      ])
    );
  })(),
  bi = Ee(`ObservableSet`, yi);
function xi(e) {
  return ((e[Symbol.toStringTag] = `SetIterator`), qi(e));
}
var Si = Object.create(null),
  Ci = `remove`,
  wi = (function () {
    function e(e, t, n, r) {
      (t === void 0 && (t = new Map()),
        r === void 0 && (r = It),
        (this.target_ = void 0),
        (this.values_ = void 0),
        (this.name_ = void 0),
        (this.defaultAnnotation_ = void 0),
        (this.keysAtom_ = void 0),
        (this.changeListeners_ = void 0),
        (this.interceptors_ = void 0),
        (this.proxy_ = void 0),
        (this.isPlainObject_ = void 0),
        (this.appliedAnnotations_ = void 0),
        (this.pendingKeys_ = void 0),
        (this.target_ = e),
        (this.values_ = t),
        (this.name_ = n),
        (this.defaultAnnotation_ = r),
        (this.keysAtom_ = new $e(`ObservableObject.keys`)),
        (this.isPlainObject_ = Se(this.target_)));
    }
    var t = e.prototype;
    return (
      (t.getObservablePropValue_ = function (e) {
        return this.values_.get(e).get();
      }),
      (t.setObservablePropValue_ = function (e, t) {
        var n = this.values_.get(e);
        if (n instanceof xn) return (n.set(t), !0);
        if (Kr(this)) {
          var r = Jr(this, {
            type: ei,
            object: this.proxy_ || this.target_,
            name: e,
            newValue: t,
          });
          if (!r) return null;
          t = r.newValue;
        }
        if (((t = n.prepareNewValue_(t)), t !== M.UNCHANGED)) {
          var i = Yr(this),
            a = i
              ? {
                  type: ei,
                  observableKind: `object`,
                  debugObjectName: this.name_,
                  object: this.proxy_ || this.target_,
                  oldValue: n.value_,
                  name: e,
                  newValue: t,
                }
              : null;
          (n.setNewValue_(t), i && Zr(this, a));
        }
        return !0;
      }),
      (t.get_ = function (e) {
        return (
          M.trackingDerivation && !Pe(this.target_, e) && this.has_(e),
          this.target_[e]
        );
      }),
      (t.set_ = function (e, t, n) {
        return (
          n === void 0 && (n = !1),
          Pe(this.target_, e)
            ? this.values_.has(e)
              ? this.setObservablePropValue_(e, t)
              : n
                ? Reflect.set(this.target_, e, t)
                : ((this.target_[e] = t), !0)
            : this.extend_(
                e,
                { value: t, enumerable: !0, writable: !0, configurable: !0 },
                this.defaultAnnotation_,
                n,
              )
        );
      }),
      (t.has_ = function (e) {
        if (!M.trackingDerivation) return e in this.target_;
        this.pendingKeys_ ||= new Map();
        var t = this.pendingKeys_.get(e);
        return (
          t ||
            ((t = new bn(e in this.target_, lt, `ObservableObject.key?`, !1)),
            this.pendingKeys_.set(e, t)),
          t.get()
        );
      }),
      (t.make_ = function (e, t) {
        if ((t === !0 && (t = this.defaultAnnotation_), t !== !1)) {
          if (!(e in this.target_)) {
            var n;
            if ((n = this.target_[Je]) != null && n[e]) return;
            D(1, t.annotationType_, this.name_ + `.` + e.toString());
          }
          for (var r = this.target_; r && r !== k;) {
            var i = de(r, e);
            if (i) {
              var a = t.make_(this, e, i, r);
              if (a === 0) return;
              if (a === 1) break;
            }
            r = Object.getPrototypeOf(r);
          }
          ki(this, t, e);
        }
      }),
      (t.extend_ = function (e, t, n, r) {
        if (
          (r === void 0 && (r = !1),
          n === !0 && (n = this.defaultAnnotation_),
          n === !1)
        )
          return this.defineProperty_(e, t, r);
        var i = n.extend_(this, e, t, r);
        return (i && ki(this, n, e), i);
      }),
      (t.defineProperty_ = function (e, t, n) {
        (n === void 0 && (n = !1), this.keysAtom_);
        try {
          Un();
          var r = this.delete_(e);
          if (!r) return r;
          if (Kr(this)) {
            var i = Jr(this, {
              object: this.proxy_ || this.target_,
              name: e,
              type: fi,
              newValue: t.value,
            });
            if (!i) return null;
            var a = i.newValue;
            t.value !== a && (t = He({}, t, { value: a }));
          }
          if (n) {
            if (!Reflect.defineProperty(this.target_, e, t)) return !1;
          } else O(this.target_, e, t);
          this.notifyPropertyAddition_(e, t.value);
        } finally {
          Wn();
        }
        return !0;
      }),
      (t.defineObservableProperty_ = function (e, t, n, r) {
        (r === void 0 && (r = !1), this.keysAtom_);
        try {
          Un();
          var i = this.delete_(e);
          if (!i) return i;
          if (Kr(this)) {
            var a = Jr(this, {
              object: this.proxy_ || this.target_,
              name: e,
              type: fi,
              newValue: t,
            });
            if (!a) return null;
            t = a.newValue;
          }
          var o = Di(e),
            s = {
              configurable: !M.safeDescriptors || this.isPlainObject_,
              enumerable: !0,
              get: o.get,
              set: o.set,
            };
          if (r) {
            if (!Reflect.defineProperty(this.target_, e, s)) return !1;
          } else O(this.target_, e, s);
          var c = new bn(t, n, `ObservableObject.key`, !1);
          (this.values_.set(e, c), this.notifyPropertyAddition_(e, c.value_));
        } finally {
          Wn();
        }
        return !0;
      }),
      (t.defineComputedProperty_ = function (e, t, n) {
        (n === void 0 && (n = !1), this.keysAtom_);
        try {
          Un();
          var r = this.delete_(e);
          if (!r) return r;
          if (
            Kr(this) &&
            !Jr(this, {
              object: this.proxy_ || this.target_,
              name: e,
              type: fi,
              newValue: void 0,
            })
          )
            return null;
          ((t.name ||= `ObservableObject.key`),
            (t.context = this.proxy_ || this.target_));
          var i = Di(e),
            a = {
              configurable: !M.safeDescriptors || this.isPlainObject_,
              enumerable: !1,
              get: i.get,
              set: i.set,
            };
          if (n) {
            if (!Reflect.defineProperty(this.target_, e, a)) return !1;
          } else O(this.target_, e, a);
          (this.values_.set(e, new xn(t)),
            this.notifyPropertyAddition_(e, void 0));
        } finally {
          Wn();
        }
        return !0;
      }),
      (t.delete_ = function (e, t) {
        if ((t === void 0 && (t = !1), this.keysAtom_, !Pe(this.target_, e)))
          return !0;
        if (
          Kr(this) &&
          !Jr(this, { object: this.proxy_ || this.target_, name: e, type: Ci })
        )
          return null;
        try {
          var n;
          Un();
          var r = Yr(this),
            i = this.values_.get(e),
            a = void 0;
          if ((!i && r && (a = de(this.target_, e)?.value), t)) {
            if (!Reflect.deleteProperty(this.target_, e)) return !1;
          } else delete this.target_[e];
          if (
            (i &&
              (this.values_.delete(e),
              i instanceof bn && (a = i.value_),
              Kn(i)),
            this.keysAtom_.reportChanged(),
            (n = this.pendingKeys_) == null ||
              (n = n.get(e)) == null ||
              n.set(e in this.target_),
            r)
          ) {
            var o = {
              type: Ci,
              observableKind: `object`,
              object: this.proxy_ || this.target_,
              debugObjectName: this.name_,
              oldValue: a,
              name: e,
            };
            r && Zr(this, o);
          }
        } finally {
          Wn();
        }
        return !0;
      }),
      (t.observe_ = function (e, t) {
        return Xr(this, e);
      }),
      (t.intercept_ = function (e) {
        return qr(this, e);
      }),
      (t.notifyPropertyAddition_ = function (e, t) {
        var n,
          r = Yr(this);
        if (r) {
          var i = r
            ? {
                type: fi,
                observableKind: `object`,
                debugObjectName: this.name_,
                object: this.proxy_ || this.target_,
                name: e,
                newValue: t,
              }
            : null;
          r && Zr(this, i);
        }
        ((n = this.pendingKeys_) == null || (n = n.get(e)) == null || n.set(!0),
          this.keysAtom_.reportChanged());
      }),
      (t.ownKeys_ = function () {
        return (this.keysAtom_.reportObserved(), Me(this.target_));
      }),
      (t.keys_ = function () {
        return (this.keysAtom_.reportObserved(), Object.keys(this.target_));
      }),
      e
    );
  })();
function Ti(e, t) {
  if (Pe(e, A)) return e;
  var n = t?.name ?? `ObservableObject`;
  return (we(e, A, new wi(e, new Map(), String(n), $t(t))), e);
}
var Ei = Ee(`ObservableObjectAdministration`, wi);
function Di(e) {
  return (
    Si[e] ||
    (Si[e] = {
      get: function () {
        return this[A].getObservablePropValue_(e);
      },
      set: function (t) {
        return this[A].setObservablePropValue_(e, t);
      },
    })
  );
}
function Oi(e) {
  return xe(e) ? Ei(e[A]) : !1;
}
function ki(e, t, n) {
  var r;
  (r = e.target_[Je]) == null || delete r[n];
}
var Ai = Ii(0),
  ji = (function () {
    var e = !1,
      t = {};
    return (
      Object.defineProperty(t, "0", {
        set: function () {
          e = !0;
        },
      }),
      (Object.create(t)[0] = 1),
      e === !1
    );
  })(),
  Mi = 0,
  Ni = function () {};
function Pi(e, t) {
  Object.setPrototypeOf
    ? Object.setPrototypeOf(e.prototype, t)
    : e.prototype.__proto__ === void 0
      ? (e.prototype = t)
      : (e.prototype.__proto__ = t);
}
Pi(Ni, Array.prototype);
var Fi = (function (e) {
  function t(t, n, r, i) {
    var a;
    return (
      r === void 0 && (r = `ObservableArray`),
      i === void 0 && (i = !1),
      (a = e.call(this) || this),
      Vi(function () {
        var e = new ri(r, n, i, !0);
        ((e.proxy_ = a),
          Te(a, A, e),
          t && t.length && a.spliceWithArray(0, 0, t),
          ji && Object.defineProperty(a, "0", Ai));
      }),
      a
    );
  }
  Ue(t, e);
  var n = t.prototype;
  return (
    (n.concat = function () {
      this[A].atom_.reportObserved();
      var e = [...arguments];
      return Array.prototype.concat.apply(
        this.slice(),
        e.map(function (e) {
          return ui(e) ? e.slice() : e;
        }),
      );
    }),
    (n[Symbol.iterator] = function () {
      var e = this,
        t = 0;
      return qi({
        next: function () {
          return t < e.length
            ? { value: e[t++], done: !1 }
            : { done: !0, value: void 0 };
        },
      });
    }),
    Be(t, [
      {
        key: `length`,
        get: function () {
          return this[A].getArrayLength_();
        },
        set: function (e) {
          this[A].setArrayLength_(e);
        },
      },
      {
        key: Symbol.toStringTag,
        get: function () {
          return `Array`;
        },
      },
    ])
  );
})(Ni);
Object.entries(ai).forEach(function (e) {
  var t = e[0],
    n = e[1];
  t !== `concat` && we(Fi.prototype, t, n);
});
function Ii(e) {
  return {
    enumerable: !1,
    configurable: !0,
    get: function () {
      return this[A].get_(e);
    },
    set: function (t) {
      this[A].set_(e, t);
    },
  };
}
function P(e) {
  O(Fi.prototype, `` + e, Ii(e));
}
function F(e) {
  if (e > Mi) {
    for (var t = Mi; t < e + 100; t++) P(t);
    Mi = e;
  }
}
F(1e3);
function Li(e, t, n) {
  return new Fi(e, t, n);
}
function Ri(e, t) {
  if (typeof e == `object` && e) {
    if (ui(e)) return (t !== void 0 && D(23), e[A].atom_);
    if (bi(e)) return e.atom_;
    if (hi(e)) {
      if (t === void 0) return e.keysAtom_;
      var n = e.data_.get(t) || e.hasMap_.get(t);
      return (n || D(25, t, Bi(e)), n);
    }
    if (Oi(e)) {
      if (!t) return D(26);
      var r = e[A].values_.get(t);
      return (r || D(27, t, Bi(e)), r);
    }
    if (et(e) || Sn(e) || er(e)) return e;
  } else if (ye(e) && er(e[A])) return e[A];
  D(28);
}
function zi(e, t) {
  if ((e || D(29), t !== void 0)) return zi(Ri(e, t));
  if (et(e) || Sn(e) || er(e) || hi(e) || bi(e)) return e;
  if (e[A]) return e[A];
  D(24, e);
}
function Bi(e, t) {
  var n;
  if (t !== void 0) n = Ri(e, t);
  else if (gr(e)) return e.name;
  else n = Oi(e) || hi(e) || bi(e) ? zi(e) : Ri(e);
  return n.name_;
}
function Vi(e) {
  var t = jn(),
    n = vn(!0);
  Un();
  try {
    return e();
  } finally {
    (Wn(), yn(n), Mn(t));
  }
}
var Hi = k.toString;
function Ui(e, t, n) {
  return (n === void 0 && (n = -1), Wi(e, t, n));
}
function Wi(e, t, n, r, i) {
  if (e === t) return e !== 0 || 1 / e == 1 / t;
  if (e == null || t == null) return !1;
  if (e !== e) return t !== t;
  var a = typeof e;
  if (a !== `function` && a !== `object` && typeof t != `object`) return !1;
  var o = Hi.call(e);
  if (o !== Hi.call(t)) return !1;
  switch (o) {
    case `[object RegExp]`:
    case `[object String]`:
      return `` + e == `` + t;
    case `[object Number]`:
      return +e == +e ? (+e == 0 ? 1 / e == 1 / t : +e == +t) : +t != +t;
    case `[object Date]`:
    case `[object Boolean]`:
      return +e == +t;
    case `[object Symbol]`:
      return (
        typeof Symbol < `u` && Symbol.valueOf.call(e) === Symbol.valueOf.call(t)
      );
    case `[object Map]`:
    case `[object Set]`:
      n >= 0 && n++;
  }
  ((e = Gi(e)), (t = Gi(t)));
  var s = o === `[object Array]`;
  if (!s) {
    if (typeof e != `object` || typeof t != `object`) return !1;
    var c = e.constructor,
      l = t.constructor;
    if (
      c !== l &&
      !(ye(c) && c instanceof c && ye(l) && l instanceof l) &&
      `constructor` in e &&
      `constructor` in t
    )
      return !1;
  }
  if (n === 0) return !1;
  (n < 0 && (n = -1), (r ||= []), (i ||= []));
  for (var u = r.length; u--;) if (r[u] === e) return i[u] === t;
  if ((r.push(e), i.push(t), s)) {
    if (((u = e.length), u !== t.length)) return !1;
    for (; u--;) if (!Wi(e[u], t[u], n - 1, r, i)) return !1;
  } else {
    var d = Object.keys(e),
      f = d.length;
    if (Object.keys(t).length !== f) return !1;
    for (var p = 0; p < f; p++) {
      var m = d[p];
      if (!(Pe(t, m) && Wi(e[m], t[m], n - 1, r, i))) return !1;
    }
  }
  return (r.pop(), i.pop(), !0);
}
function Gi(e) {
  return ui(e)
    ? e.slice()
    : De(e) || hi(e) || ke(e) || bi(e)
      ? Array.from(e.entries())
      : e;
}
var Ki = le().Iterator?.prototype || {};
function qi(e) {
  return ((e[Symbol.iterator] = Ji), Object.assign(Object.create(Ki), e));
}
function Ji() {
  return this;
}
([`Symbol`, `Map`, `Set`].forEach(function (e) {
  le()[e] === void 0 &&
    D(`MobX requires global '` + e + `' to be available or polyfilled`);
}),
  typeof __MOBX_DEVTOOLS_GLOBAL_HOOK__ == `object` &&
    __MOBX_DEVTOOLS_GLOBAL_HOOK__.injectMobx({
      spy: rr,
      extras: { getDebugName: Bi },
      $mobx: A,
    }));
var I = a(e());
if (!I.useState)
  throw Error(`mobx-react-lite requires React with Hooks support`);
if (!Qr)
  throw Error(
    `mobx-react-lite@3 requires mobx at least version 6 to be available`,
  );
var Yi = v((t) => {
    var n = e();
    function r(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function i() {}
    var a = {
        d: {
          f: i,
          r: function () {
            throw Error(r(522));
          },
          D: i,
          C: i,
          L: i,
          m: i,
          X: i,
          S: i,
          M: i,
        },
        p: 0,
        findDOMNode: null,
      },
      o = Symbol.for(`react.portal`);
    function s(e, t, n) {
      var r =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: o,
        key: r == null ? null : `` + r,
        children: e,
        containerInfo: t,
        implementation: n,
      };
    }
    var c = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function l(e, t) {
      if (e === `font`) return ``;
      if (typeof t == `string`) return t === `use-credentials` ? t : ``;
    }
    ((t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a),
      (t.createPortal = function (e, t) {
        var n =
          2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
          throw Error(r(299));
        return s(e, t, null, n);
      }),
      (t.flushSync = function (e) {
        var t = c.T,
          n = a.p;
        try {
          if (((c.T = null), (a.p = 2), e)) return e();
        } finally {
          ((c.T = t), (a.p = n), a.d.f());
        }
      }),
      (t.preconnect = function (e, t) {
        typeof e == `string` &&
          (t
            ? ((t = t.crossOrigin),
              (t =
                typeof t == `string`
                  ? t === `use-credentials`
                    ? t
                    : ``
                  : void 0))
            : (t = null),
          a.d.C(e, t));
      }),
      (t.prefetchDNS = function (e) {
        typeof e == `string` && a.d.D(e);
      }),
      (t.preinit = function (e, t) {
        if (typeof e == `string` && t && typeof t.as == `string`) {
          var n = t.as,
            r = l(n, t.crossOrigin),
            i = typeof t.integrity == `string` ? t.integrity : void 0,
            o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
          n === `style`
            ? a.d.S(
                e,
                typeof t.precedence == `string` ? t.precedence : void 0,
                { crossOrigin: r, integrity: i, fetchPriority: o },
              )
            : n === `script` &&
              a.d.X(e, {
                crossOrigin: r,
                integrity: i,
                fetchPriority: o,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
        }
      }),
      (t.preinitModule = function (e, t) {
        if (typeof e == `string`) {
          if (typeof t == `object` && t) {
            if (t.as == null || t.as === `script`) {
              var n = l(t.as, t.crossOrigin);
              a.d.M(e, {
                crossOrigin: n,
                integrity:
                  typeof t.integrity == `string` ? t.integrity : void 0,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
            }
          } else t ?? a.d.M(e);
        }
      }),
      (t.preload = function (e, t) {
        if (
          typeof e == `string` &&
          typeof t == `object` &&
          t &&
          typeof t.as == `string`
        ) {
          var n = t.as,
            r = l(n, t.crossOrigin);
          a.d.L(e, n, {
            crossOrigin: r,
            integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            nonce: typeof t.nonce == `string` ? t.nonce : void 0,
            type: typeof t.type == `string` ? t.type : void 0,
            fetchPriority:
              typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            referrerPolicy:
              typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
            imageSrcSet:
              typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
            imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
            media: typeof t.media == `string` ? t.media : void 0,
          });
        }
      }),
      (t.preloadModule = function (e, t) {
        if (typeof e == `string`) {
          if (t) {
            var n = l(t.as, t.crossOrigin);
            a.d.m(e, {
              as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
              crossOrigin: n,
              integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            });
          } else a.d.m(e);
        }
      }),
      (t.requestFormReset = function (e) {
        a.d.r(e);
      }),
      (t.unstable_batchedUpdates = function (e, t) {
        return e(t);
      }),
      (t.useFormState = function (e, t, n) {
        return c.H.useFormState(e, t, n);
      }),
      (t.useFormStatus = function () {
        return c.H.useHostTransitionStatus();
      }),
      (t.version = `19.2.9`));
  }),
  Xi = v((e, t) => {
    function n() {
      if (
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = Yi()));
  }),
  Zi = a(Xi());
function Qi(e) {
  e();
}
function $i(e) {
  ((e ||= Qi), Or({ reactionScheduler: e }));
}
function ea(e) {
  return Ar(e);
}
var ta = !1;
function na() {
  return ta;
}
var ra = 1e4,
  ia = 1e4,
  aa = (function () {
    function e(e) {
      var t = this;
      (Object.defineProperty(this, "finalize", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: e,
      }),
        Object.defineProperty(this, "registrations", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: new Map(),
        }),
        Object.defineProperty(this, "sweepTimeout", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "sweep", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: function (e) {
            (e === void 0 && (e = ra),
              clearTimeout(t.sweepTimeout),
              (t.sweepTimeout = void 0));
            var n = Date.now();
            (t.registrations.forEach(function (r, i) {
              n - r.registeredAt >= e &&
                (t.finalize(r.value), t.registrations.delete(i));
            }),
              t.registrations.size > 0 && t.scheduleSweep());
          },
        }),
        Object.defineProperty(this, "finalizeAllImmediately", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: function () {
            t.sweep(0);
          },
        }));
    }
    return (
      Object.defineProperty(e.prototype, "register", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e, t, n) {
          (this.registrations.set(n, { value: t, registeredAt: Date.now() }),
            this.scheduleSweep());
        },
      }),
      Object.defineProperty(e.prototype, "unregister", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e) {
          this.registrations.delete(e);
        },
      }),
      Object.defineProperty(e.prototype, "scheduleSweep", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          this.sweepTimeout === void 0 &&
            (this.sweepTimeout = setTimeout(this.sweep, ia));
        },
      }),
      e
    );
  })(),
  oa = new (typeof FinalizationRegistry < `u` ? FinalizationRegistry : aa)(
    function (e) {
      var t;
      ((t = e.reaction) == null || t.dispose(), (e.reaction = null));
    },
  ),
  sa = v((t) => {
    var n = e();
    function r(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var i = typeof Object.is == `function` ? Object.is : r,
      a = n.useState,
      o = n.useEffect,
      s = n.useLayoutEffect,
      c = n.useDebugValue;
    function l(e, t) {
      var n = t(),
        r = a({ inst: { value: n, getSnapshot: t } }),
        i = r[0].inst,
        l = r[1];
      return (
        s(
          function () {
            ((i.value = n), (i.getSnapshot = t), u(i) && l({ inst: i }));
          },
          [e, n, t],
        ),
        o(
          function () {
            return (
              u(i) && l({ inst: i }),
              e(function () {
                u(i) && l({ inst: i });
              })
            );
          },
          [e],
        ),
        c(n),
        n
      );
    }
    function u(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !i(e, n);
      } catch {
        return !0;
      }
    }
    function d(e, t) {
      return t();
    }
    var f =
      typeof window > `u` ||
      window.document === void 0 ||
      window.document.createElement === void 0
        ? d
        : l;
    t.useSyncExternalStore =
      n.useSyncExternalStore === void 0 ? f : n.useSyncExternalStore;
  }),
  ca = v((e, t) => {
    t.exports = sa();
  })(),
  la = function () {};
function ua(e) {
  e.reaction = new Yn(`observer${e.name}`, function () {
    var t;
    ((e.stateVersion = Symbol()), (t = e.onStoreChange) == null || t.call(e));
  });
}
function da(e, t) {
  if ((t === void 0 && (t = `observed`), na())) return e();
  var n = I.useRef(null);
  if (!n.current) {
    var r = {
      reaction: null,
      onStoreChange: null,
      stateVersion: Symbol(),
      name: t,
      subscribe: function (e) {
        return (
          oa.unregister(r),
          (r.onStoreChange = e),
          r.reaction || (ua(r), (r.stateVersion = Symbol())),
          function () {
            var e;
            ((r.onStoreChange = null),
              (e = r.reaction) == null || e.dispose(),
              (r.reaction = null));
          }
        );
      },
      getSnapshot: function () {
        return r.stateVersion;
      },
    };
    n.current = r;
  }
  var i = n.current;
  (i.reaction || (ua(i), oa.register(n, i, i)),
    I.useDebugValue(i.reaction, ea),
    (0, ca.useSyncExternalStore)(i.subscribe, i.getSnapshot, la));
  var a, o;
  if (
    (i.reaction.track(function () {
      try {
        a = e();
      } catch (e) {
        o = e;
      }
    }),
    o)
  )
    throw o;
  return a;
}
var fa = typeof Symbol == `function` && Symbol.for,
  pa = fa
    ? Symbol.for(`react.forward_ref`)
    : typeof I.forwardRef == `function` &&
      (0, I.forwardRef)(function (e) {
        return null;
      }).$$typeof,
  ma = fa
    ? Symbol.for(`react.memo`)
    : typeof I.memo == `function` &&
      (0, I.memo)(function (e) {
        return null;
      }).$$typeof;
function ha(e, t) {
  if (ma && e.$$typeof === ma)
    throw Error(
      "[mobx-react-lite] You are trying to use `observer` on a function component wrapped in either another `observer` or `React.memo`. The observer already applies 'React.memo' for you.",
    );
  if (na()) return e;
  var n = t?.forwardRef ?? !1,
    r = e,
    i = e.displayName || e.name;
  if (
    pa &&
    e.$$typeof === pa &&
    ((n = !0), (r = e.render), typeof r != `function`)
  )
    throw Error(
      "[mobx-react-lite] `render` property of ForwardRef was not a function",
    );
  var a = function (e, t) {
    return da(function () {
      return r(e, t);
    }, i);
  };
  return (
    (a.displayName = e.displayName),
    Object.defineProperty(a, "name", {
      value: e.name,
      writable: !0,
      configurable: !0,
    }),
    e.contextTypes && (a.contextTypes = e.contextTypes),
    n && (a = (0, I.forwardRef)(a)),
    (a = (0, I.memo)(a)),
    _a(e, a),
    a
  );
}
var ga = { $$typeof: !0, render: !0, compare: !0, type: !0, displayName: !0 };
function _a(e, t) {
  Object.keys(e).forEach(function (n) {
    ga[n] || Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(e, n));
  });
}
($i(Zi.unstable_batchedUpdates), oa.finalizeAllImmediately);
function va(e, t) {
  if (ya(e, t)) return !0;
  if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (var i = 0; i < n.length; i++)
    if (!Object.hasOwnProperty.call(t, n[i]) || !ya(e[n[i]], t[n[i]]))
      return !1;
  return !0;
}
function ya(e, t) {
  return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
var ba = Symbol(`patchMixins`),
  xa = Symbol(`patchedDefinition`);
function Sa(e, t) {
  var n = (e[ba] = e[ba] || {}),
    r = (n[t] = n[t] || {});
  return ((r.locks = r.locks || 0), (r.methods = r.methods || []), r);
}
function Ca(e, t) {
  var n = this,
    r = [...arguments].slice(2);
  t.locks++;
  try {
    var i;
    return (e != null && (i = e.apply(this, r)), i);
  } finally {
    (t.locks--,
      t.locks === 0 &&
        t.methods.forEach(function (e) {
          e.apply(n, r);
        }));
  }
}
function wa(e, t) {
  return function () {
    var n = [...arguments];
    Ca.call.apply(Ca, [this, e, t].concat(n));
  };
}
function Ta(e, t, n) {
  var r = Sa(e, t);
  r.methods.indexOf(n) < 0 && r.methods.push(n);
  var i = Object.getOwnPropertyDescriptor(e, t);
  if (!(i && i[xa])) {
    var a = e[t],
      o = Ea(e, t, i ? i.enumerable : void 0, r, a);
    Object.defineProperty(e, t, o);
  }
}
function Ea(e, t, n, r, i) {
  var a,
    o = wa(i, r);
  return (
    (a = {}),
    (a[xa] = !0),
    (a.get = function () {
      return o;
    }),
    (a.set = function (i) {
      if (this === e) o = wa(i, r);
      else {
        var a = Ea(this, t, n, r, i);
        Object.defineProperty(this, t, a);
      }
    }),
    (a.configurable = !0),
    (a.enumerable = n),
    a
  );
}
var Da = Symbol(`ObserverAdministration`),
  Oa = Symbol(`isMobXReactObserver`);
function ka(e) {
  return (
    e[Da] ??
    (e[Da] = {
      reaction: null,
      mounted: !1,
      reactionInvalidatedBeforeMount: !1,
      forceUpdate: null,
      name: ja(e.constructor),
      state: void 0,
      props: void 0,
      context: void 0,
    })
  );
}
function Aa(e) {
  var t = e.prototype;
  if (e[Oa]) {
    var n = ja(e);
    throw Error(
      `The provided component class (` +
        n +
        `) has already been declared as an observer component.`,
    );
  }
  if (((e[Oa] = !0), t.componentWillReact))
    throw Error(
      `The componentWillReact life-cycle event is no longer supported`,
    );
  if (e.__proto__ !== I.PureComponent) {
    if (!t.shouldComponentUpdate) t.shouldComponentUpdate = Pa;
    else if (t.shouldComponentUpdate !== Pa)
      throw Error(
        `It is not allowed to use shouldComponentUpdate in observer based components.`,
      );
  }
  var r = t.render;
  if (typeof r != `function`) {
    var i = ja(e);
    throw Error(
      `[mobx-react] class component (` +
        i +
        ") is missing `render` method.\n`observer` requires `render` being a function defined on prototype.\n`render = () => {}` or `render = function() {}` is not supported.",
    );
  }
  t.render = function () {
    return (
      Object.defineProperty(this, "render", {
        configurable: !1,
        writable: !1,
        value: na() ? r : Ma.call(this, r),
      }),
      this.render()
    );
  };
  var a = t.componentDidMount;
  return (
    (t.componentDidMount = function () {
      var e = this,
        t = ka(this);
      return (
        (t.mounted = !0),
        oa.unregister(this),
        (t.forceUpdate = function () {
          return e.forceUpdate();
        }),
        (!t.reaction || t.reactionInvalidatedBeforeMount) && t.forceUpdate(),
        a?.apply(this, arguments)
      );
    }),
    Ta(t, `componentWillUnmount`, function () {
      var e;
      if (!na()) {
        var t = ka(this);
        ((e = t.reaction) == null || e.dispose(),
          (t.reaction = null),
          (t.forceUpdate = null),
          (t.mounted = !1),
          (t.reactionInvalidatedBeforeMount = !1));
      }
    }),
    e
  );
}
function ja(e) {
  return e.displayName || e.name || `<component>`;
}
function Ma(e) {
  var t = e.bind(this),
    n = ka(this);
  function r() {
    n.reaction ||
      ((n.reaction = Na(n)), n.mounted || oa.register(this, n, this));
    var e = void 0,
      r = void 0;
    if (
      (n.reaction.track(function () {
        try {
          r = _n(!1, t);
        } catch (t) {
          e = t;
        }
      }),
      e)
    )
      throw e;
    return r;
  }
  return r;
}
function Na(e) {
  return new Yn(e.name + `.render()`, function () {
    if (!e.mounted) e.reactionInvalidatedBeforeMount = !0;
    else
      try {
        e.forceUpdate == null || e.forceUpdate();
      } catch {
        var t;
        ((t = e.reaction) == null || t.dispose(), (e.reaction = null));
      }
  });
}
function Pa(e, t) {
  return (
    na() &&
      console.warn(
        `[mobx-react] It seems that a re-rendering of a React component is triggered while in static (server-side) mode. Please make sure components are rendered only once server-side.`,
      ),
    this.state !== t || !va(this.props, e)
  );
}
function Fa(e, t) {
  if (t && t.kind !== `class`)
    throw Error(`The @observer decorator can be used on classes only`);
  return (
    e.isMobxInjector === !0 &&
      console.warn(
        "Mobx observer: You are trying to use `observer` on a component that already has `inject`. Please apply `observer` before applying `inject`",
      ),
    Object.prototype.isPrototypeOf.call(I.Component, e) ||
    Object.prototype.isPrototypeOf.call(I.PureComponent, e)
      ? Aa(e)
      : ha(e)
  );
}
if ((`19.2.9`.split(`.`)[0], !I.Component))
  throw Error(`mobx-react requires React to be available`);
if (!nn) throw Error(`mobx-react requires mobx to be available`);
function Ia(e, t) {
  return (
    (Ia = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e);
        }),
    Ia(e, t)
  );
}
function La(e, t) {
  ((e.prototype = Object.create(t.prototype)),
    (e.prototype.constructor = e),
    Ia(e, t));
}
var Ra = v((e, t) => {
    t.exports = `SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`;
  }),
  za = v((e, t) => {
    var n = Ra();
    function r() {}
    function i() {}
    ((i.resetWarningCache = r),
      (t.exports = function () {
        function e(e, t, r, i, a, o) {
          if (o !== n) {
            var s = Error(
              "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types",
            );
            throw ((s.name = `Invariant Violation`), s);
          }
        }
        e.isRequired = e;
        function t() {
          return e;
        }
        var a = {
          array: e,
          bigint: e,
          bool: e,
          func: e,
          number: e,
          object: e,
          string: e,
          symbol: e,
          any: e,
          arrayOf: t,
          element: e,
          elementType: e,
          instanceOf: t,
          node: e,
          objectOf: t,
          oneOf: t,
          oneOfType: t,
          shape: t,
          exact: t,
          checkPropTypes: i,
          resetWarningCache: r,
        };
        return ((a.PropTypes = a), a);
      }));
  }),
  Ba = a(
    v((e, t) => {
      t.exports = za()();
    })(),
  );
function Va() {
  return (
    (Va = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Va.apply(null, arguments)
  );
}
function Ha(e) {
  return e.charAt(0) === `/`;
}
function Ua(e, t) {
  for (var n = t, r = n + 1, i = e.length; r < i; n += 1, r += 1) e[n] = e[r];
  e.pop();
}
function Wa(e, t) {
  t === void 0 && (t = ``);
  var n = (e && e.split(`/`)) || [],
    r = (t && t.split(`/`)) || [],
    i = e && Ha(e),
    a = t && Ha(t),
    o = i || a;
  if (
    (e && Ha(e) ? (r = n) : n.length && (r.pop(), (r = r.concat(n))), !r.length)
  )
    return `/`;
  var s;
  if (r.length) {
    var c = r[r.length - 1];
    s = c === `.` || c === `..` || c === ``;
  } else s = !1;
  for (var l = 0, u = r.length; u >= 0; u--) {
    var d = r[u];
    d === `.` ? Ua(r, u) : d === `..` ? (Ua(r, u), l++) : l && (Ua(r, u), l--);
  }
  if (!o) for (; l--;) r.unshift(`..`);
  !o || r[0] === `` || (r[0] && Ha(r[0])) || r.unshift(``);
  var f = r.join(`/`);
  return (s && f.substr(-1) !== `/` && (f += `/`), f);
}
function Ga(e) {
  return e.valueOf ? e.valueOf() : Object.prototype.valueOf.call(e);
}
function Ka(e, t) {
  if (e === t) return !0;
  if (e == null || t == null) return !1;
  if (Array.isArray(e))
    return (
      Array.isArray(t) &&
      e.length === t.length &&
      e.every(function (e, n) {
        return Ka(e, t[n]);
      })
    );
  if (typeof e == `object` || typeof t == `object`) {
    var n = Ga(e),
      r = Ga(t);
    return n !== e || r !== t
      ? Ka(n, r)
      : Object.keys(Object.assign({}, e, t)).every(function (n) {
          return Ka(e[n], t[n]);
        });
  }
  return !1;
}
var qa = `Invariant failed`;
function Ja(e, t) {
  if (!e) throw Error(qa);
}
function Ya(e) {
  return e.charAt(0) === `/` ? e : `/` + e;
}
function Xa(e, t) {
  return (
    e.toLowerCase().indexOf(t.toLowerCase()) === 0 &&
    `/?#`.indexOf(e.charAt(t.length)) !== -1
  );
}
function Za(e, t) {
  return Xa(e, t) ? e.substr(t.length) : e;
}
function Qa(e) {
  return e.charAt(e.length - 1) === `/` ? e.slice(0, -1) : e;
}
function $a(e) {
  var t = e || `/`,
    n = ``,
    r = ``,
    i = t.indexOf(`#`);
  i !== -1 && ((r = t.substr(i)), (t = t.substr(0, i)));
  var a = t.indexOf(`?`);
  return (
    a !== -1 && ((n = t.substr(a)), (t = t.substr(0, a))),
    { pathname: t, search: n === `?` ? `` : n, hash: r === `#` ? `` : r }
  );
}
function eo(e) {
  var t = e.pathname,
    n = e.search,
    r = e.hash,
    i = t || `/`;
  return (
    n && n !== `?` && (i += n.charAt(0) === `?` ? n : `?` + n),
    r && r !== `#` && (i += r.charAt(0) === `#` ? r : `#` + r),
    i
  );
}
function to(e, t, n, r) {
  var i;
  typeof e == `string`
    ? ((i = $a(e)), (i.state = t))
    : ((i = Va({}, e)),
      i.pathname === void 0 && (i.pathname = ``),
      i.search
        ? i.search.charAt(0) !== `?` && (i.search = `?` + i.search)
        : (i.search = ``),
      i.hash
        ? i.hash.charAt(0) !== `#` && (i.hash = `#` + i.hash)
        : (i.hash = ``),
      t !== void 0 && i.state === void 0 && (i.state = t));
  try {
    i.pathname = decodeURI(i.pathname);
  } catch (e) {
    throw e instanceof URIError
      ? URIError(
          `Pathname "` +
            i.pathname +
            `" could not be decoded. This is likely caused by an invalid percent-encoding.`,
        )
      : e;
  }
  return (
    n && (i.key = n),
    r
      ? i.pathname
        ? i.pathname.charAt(0) !== `/` &&
          (i.pathname = Wa(i.pathname, r.pathname))
        : (i.pathname = r.pathname)
      : i.pathname || (i.pathname = `/`),
    i
  );
}
function no(e, t) {
  return (
    e.pathname === t.pathname &&
    e.search === t.search &&
    e.hash === t.hash &&
    e.key === t.key &&
    Ka(e.state, t.state)
  );
}
function ro() {
  var e = null;
  function t(t) {
    return (
      (e = t),
      function () {
        e === t && (e = null);
      }
    );
  }
  function n(t, n, r, i) {
    if (e != null) {
      var a = typeof e == `function` ? e(t, n) : e;
      typeof a == `string`
        ? typeof r == `function`
          ? r(a, i)
          : i(!0)
        : i(a !== !1);
    } else i(!0);
  }
  var r = [];
  function i(e) {
    var t = !0;
    function n() {
      t && e.apply(void 0, arguments);
    }
    return (
      r.push(n),
      function () {
        ((t = !1),
          (r = r.filter(function (e) {
            return e !== n;
          })));
      }
    );
  }
  function a() {
    var e = [...arguments];
    r.forEach(function (t) {
      return t.apply(void 0, e);
    });
  }
  return {
    setPrompt: t,
    confirmTransitionTo: n,
    appendListener: i,
    notifyListeners: a,
  };
}
var io = !!(
  typeof window < `u` &&
  window.document &&
  window.document.createElement
);
function ao(e, t) {
  t(window.confirm(e));
}
function oo() {
  var e = window.navigator.userAgent;
  return (e.indexOf(`Android 2.`) !== -1 || e.indexOf(`Android 4.0`) !== -1) &&
    e.indexOf(`Mobile Safari`) !== -1 &&
    e.indexOf(`Chrome`) === -1 &&
    e.indexOf(`Windows Phone`) === -1
    ? !1
    : window.history && `pushState` in window.history;
}
function so() {
  return window.navigator.userAgent.indexOf(`Trident`) === -1;
}
function co(e) {
  return e.state === void 0 && navigator.userAgent.indexOf(`CriOS`) === -1;
}
var lo = `popstate`,
  uo = `hashchange`;
function fo() {
  try {
    return window.history.state || {};
  } catch {
    return {};
  }
}
function po(e) {
  (e === void 0 && (e = {}), !io && Ja(!1));
  var t = window.history,
    n = oo(),
    r = !so(),
    i = e,
    a = i.forceRefresh,
    o = a !== void 0 && a,
    s = i.getUserConfirmation,
    c = s === void 0 ? ao : s,
    l = i.keyLength,
    u = l === void 0 ? 6 : l,
    d = e.basename ? Qa(Ya(e.basename)) : ``;
  function f(e) {
    var t = e || {},
      n = t.key,
      r = t.state,
      i = window.location,
      a = i.pathname,
      o = i.search,
      s = i.hash,
      c = a + o + s;
    return (d && (c = Za(c, d)), to(c, r, n));
  }
  function p() {
    return Math.random().toString(36).substr(2, u);
  }
  var m = ro();
  function h(e) {
    (Va(E, e), (E.length = t.length), m.notifyListeners(E.location, E.action));
  }
  function g(e) {
    co(e) || y(f(e.state));
  }
  function _() {
    y(f(fo()));
  }
  var v = !1;
  function y(e) {
    if (v) ((v = !1), h());
    else {
      var t = `POP`;
      m.confirmTransitionTo(e, t, c, function (n) {
        n ? h({ action: t, location: e }) : b(e);
      });
    }
  }
  function b(e) {
    var t = E.location,
      n = S.indexOf(t.key);
    n === -1 && (n = 0);
    var r = S.indexOf(e.key);
    r === -1 && (r = 0);
    var i = n - r;
    i && ((v = !0), w(i));
  }
  var x = f(fo()),
    S = [x.key];
  function ee(e) {
    return d + eo(e);
  }
  function te(e, r) {
    var i = `PUSH`,
      a = to(e, r, p(), E.location);
    m.confirmTransitionTo(a, i, c, function (e) {
      if (e) {
        var r = ee(a),
          s = a.key,
          c = a.state;
        if (n) {
          if ((t.pushState({ key: s, state: c }, null, r), o))
            window.location.href = r;
          else {
            var l = S.indexOf(E.location.key),
              u = S.slice(0, l + 1);
            (u.push(a.key), (S = u), h({ action: i, location: a }));
          }
        } else window.location.href = r;
      }
    });
  }
  function C(e, r) {
    var i = `REPLACE`,
      a = to(e, r, p(), E.location);
    m.confirmTransitionTo(a, i, c, function (e) {
      if (e) {
        var r = ee(a),
          s = a.key,
          c = a.state;
        if (n) {
          if ((t.replaceState({ key: s, state: c }, null, r), o))
            window.location.replace(r);
          else {
            var l = S.indexOf(E.location.key);
            (l !== -1 && (S[l] = a.key), h({ action: i, location: a }));
          }
        } else window.location.replace(r);
      }
    });
  }
  function w(e) {
    t.go(e);
  }
  function T() {
    w(-1);
  }
  function ne() {
    w(1);
  }
  var re = 0;
  function ie(e) {
    ((re += e),
      re === 1 && e === 1
        ? (window.addEventListener(lo, g), r && window.addEventListener(uo, _))
        : re === 0 &&
          (window.removeEventListener(lo, g),
          r && window.removeEventListener(uo, _)));
  }
  var ae = !1;
  function oe(e) {
    e === void 0 && (e = !1);
    var t = m.setPrompt(e);
    return (
      (ae ||= (ie(1), !0)),
      function () {
        return (ae && ((ae = !1), ie(-1)), t());
      }
    );
  }
  function se(e) {
    var t = m.appendListener(e);
    return (
      ie(1),
      function () {
        (ie(-1), t());
      }
    );
  }
  var E = {
    length: t.length,
    action: `POP`,
    location: x,
    createHref: ee,
    push: te,
    replace: C,
    go: w,
    goBack: T,
    goForward: ne,
    block: oe,
    listen: se,
  };
  return E;
}
var mo = v((e, t) => {
    t.exports =
      Array.isArray ||
      function (e) {
        return Object.prototype.toString.call(e) == `[object Array]`;
      };
  }),
  ho = v((e, t) => {
    var n = mo();
    ((t.exports = v),
      (t.exports.parse = i),
      (t.exports.compile = o),
      (t.exports.tokensToFunction = l),
      (t.exports.tokensToRegExp = _));
    var r = RegExp(
      `(\\\\.)|([\\/.])?(?:(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?|(\\*))`,
      `g`,
    );
    function i(e, t) {
      for (
        var n = [], i = 0, o = 0, s = ``, c = (t && t.delimiter) || `/`, l;
        (l = r.exec(e)) != null;
      ) {
        var u = l[0],
          f = l[1],
          p = l.index;
        if (((s += e.slice(o, p)), (o = p + u.length), f)) s += f[1];
        else {
          var m = e[o],
            h = l[2],
            g = l[3],
            _ = l[4],
            v = l[5],
            y = l[6],
            b = l[7];
          s &&= (n.push(s), ``);
          var x = h != null && m != null && m !== h,
            S = y === `+` || y === `*`,
            ee = y === `?` || y === `*`,
            te = h || c,
            C = _ || v,
            w =
              h || (typeof n[n.length - 1] == `string` ? n[n.length - 1] : ``);
          n.push({
            name: g || i++,
            prefix: h || ``,
            delimiter: te,
            optional: ee,
            repeat: S,
            partial: x,
            asterisk: !!b,
            pattern: C ? d(C) : b ? `.*` : a(te, w),
          });
        }
      }
      return (o < e.length && (s += e.substr(o)), s && n.push(s), n);
    }
    function a(e, t) {
      return !t || t.indexOf(e) > -1
        ? `[^` + u(e) + `]+?`
        : u(t) + `|(?:(?!` + u(t) + `)[^` + u(e) + `])+?`;
    }
    function o(e, t) {
      return l(i(e, t), t);
    }
    function s(e) {
      return encodeURI(e).replace(/[\/?#]/g, function (e) {
        return `%` + e.charCodeAt(0).toString(16).toUpperCase();
      });
    }
    function c(e) {
      return encodeURI(e).replace(/[?#]/g, function (e) {
        return `%` + e.charCodeAt(0).toString(16).toUpperCase();
      });
    }
    function l(e, t) {
      for (var r = Array(e.length), i = 0; i < e.length; i++)
        typeof e[i] == `object` &&
          (r[i] = RegExp(`^(?:` + e[i].pattern + `)$`, p(t)));
      return function (t, i) {
        for (
          var a = ``,
            o = t || {},
            l = (i || {}).pretty ? s : encodeURIComponent,
            u = 0;
          u < e.length;
          u++
        ) {
          var d = e[u];
          if (typeof d == `string`) a += d;
          else {
            var f = o[d.name],
              p;
            if (f == null) {
              if (d.optional) {
                d.partial && (a += d.prefix);
                continue;
              }
              throw TypeError(`Expected "` + d.name + `" to be defined`);
            }
            if (n(f)) {
              if (!d.repeat)
                throw TypeError(
                  `Expected "` +
                    d.name +
                    '" to not repeat, but received `' +
                    JSON.stringify(f) +
                    "`",
                );
              if (f.length === 0) {
                if (d.optional) continue;
                throw TypeError(`Expected "` + d.name + `" to not be empty`);
              }
              for (var m = 0; m < f.length; m++) {
                if (((p = l(f[m])), !r[u].test(p)))
                  throw TypeError(
                    `Expected all "` +
                      d.name +
                      `" to match "` +
                      d.pattern +
                      '", but received `' +
                      JSON.stringify(p) +
                      "`",
                  );
                a += (m === 0 ? d.prefix : d.delimiter) + p;
              }
            } else {
              if (((p = d.asterisk ? c(f) : l(f)), !r[u].test(p)))
                throw TypeError(
                  `Expected "` +
                    d.name +
                    `" to match "` +
                    d.pattern +
                    `", but received "` +
                    p +
                    `"`,
                );
              a += d.prefix + p;
            }
          }
        }
        return a;
      };
    }
    function u(e) {
      return e.replace(/([.+*?=^!:${}()[\]|\/\\])/g, `\\$1`);
    }
    function d(e) {
      return e.replace(/([=!:$\/()])/g, `\\$1`);
    }
    function f(e, t) {
      return ((e.keys = t), e);
    }
    function p(e) {
      return e && e.sensitive ? `` : `i`;
    }
    function m(e, t) {
      var n = e.source.match(/\((?!\?)/g);
      if (n)
        for (var r = 0; r < n.length; r++)
          t.push({
            name: r,
            prefix: null,
            delimiter: null,
            optional: !1,
            repeat: !1,
            partial: !1,
            asterisk: !1,
            pattern: null,
          });
      return f(e, t);
    }
    function h(e, t, n) {
      for (var r = [], i = 0; i < e.length; i++) r.push(v(e[i], t, n).source);
      return f(RegExp(`(?:` + r.join(`|`) + `)`, p(n)), t);
    }
    function g(e, t, n) {
      return _(i(e, n), t, n);
    }
    function _(e, t, r) {
      (n(t) || ((r = t || r), (t = [])), (r ||= {}));
      for (
        var i = r.strict, a = r.end !== !1, o = ``, s = 0;
        s < e.length;
        s++
      ) {
        var c = e[s];
        if (typeof c == `string`) o += u(c);
        else {
          var l = u(c.prefix),
            d = `(?:` + c.pattern + `)`;
          (t.push(c),
            c.repeat && (d += `(?:` + l + d + `)*`),
            (d = c.optional
              ? c.partial
                ? l + `(` + d + `)?`
                : `(?:` + l + `(` + d + `))?`
              : l + `(` + d + `)`),
            (o += d));
        }
      }
      var m = u(r.delimiter || `/`),
        h = o.slice(-m.length) === m;
      return (
        i || (o = (h ? o.slice(0, -m.length) : o) + `(?:` + m + `(?=$))?`),
        (o += a ? `$` : i && h ? `` : `(?=` + m + `|$)`),
        f(RegExp(`^` + o, p(r)), t)
      );
    }
    function v(e, t, r) {
      return (
        n(t) || ((r = t || r), (t = [])),
        (r ||= {}),
        e instanceof RegExp ? m(e, t) : n(e) ? h(e, t, r) : g(e, t, r)
      );
    }
  }),
  L = v((e) => {
    typeof Symbol == `function` && Symbol.for;
  }),
  R = v((e, t) => {
    t.exports = L();
  }),
  go = a(ho());
R();
function _o(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var vo = v((e) => {
    var t = typeof Symbol == `function` && Symbol.for,
      n = t ? Symbol.for(`react.element`) : 60103,
      r = t ? Symbol.for(`react.portal`) : 60106,
      i = t ? Symbol.for(`react.fragment`) : 60107,
      a = t ? Symbol.for(`react.strict_mode`) : 60108,
      o = t ? Symbol.for(`react.profiler`) : 60114,
      s = t ? Symbol.for(`react.provider`) : 60109,
      c = t ? Symbol.for(`react.context`) : 60110,
      l = t ? Symbol.for(`react.async_mode`) : 60111,
      u = t ? Symbol.for(`react.concurrent_mode`) : 60111,
      d = t ? Symbol.for(`react.forward_ref`) : 60112,
      f = t ? Symbol.for(`react.suspense`) : 60113,
      p = t ? Symbol.for(`react.suspense_list`) : 60120,
      m = t ? Symbol.for(`react.memo`) : 60115,
      h = t ? Symbol.for(`react.lazy`) : 60116,
      g = t ? Symbol.for(`react.block`) : 60121,
      _ = t ? Symbol.for(`react.fundamental`) : 60117,
      v = t ? Symbol.for(`react.responder`) : 60118,
      y = t ? Symbol.for(`react.scope`) : 60119;
    function b(e) {
      if (typeof e == `object` && e) {
        var t = e.$$typeof;
        switch (t) {
          case n:
            switch (((e = e.type), e)) {
              case l:
              case u:
              case i:
              case o:
              case a:
              case f:
                return e;
              default:
                switch (((e &&= e.$$typeof), e)) {
                  case c:
                  case d:
                  case h:
                  case m:
                  case s:
                    return e;
                  default:
                    return t;
                }
            }
          case r:
            return t;
        }
      }
    }
    function x(e) {
      return b(e) === u;
    }
    ((e.AsyncMode = l),
      (e.ConcurrentMode = u),
      (e.ContextConsumer = c),
      (e.ContextProvider = s),
      (e.Element = n),
      (e.ForwardRef = d),
      (e.Fragment = i),
      (e.Lazy = h),
      (e.Memo = m),
      (e.Portal = r),
      (e.Profiler = o),
      (e.StrictMode = a),
      (e.Suspense = f),
      (e.isAsyncMode = function (e) {
        return x(e) || b(e) === l;
      }),
      (e.isConcurrentMode = x),
      (e.isContextConsumer = function (e) {
        return b(e) === c;
      }),
      (e.isContextProvider = function (e) {
        return b(e) === s;
      }),
      (e.isElement = function (e) {
        return typeof e == `object` && !!e && e.$$typeof === n;
      }),
      (e.isForwardRef = function (e) {
        return b(e) === d;
      }),
      (e.isFragment = function (e) {
        return b(e) === i;
      }),
      (e.isLazy = function (e) {
        return b(e) === h;
      }),
      (e.isMemo = function (e) {
        return b(e) === m;
      }),
      (e.isPortal = function (e) {
        return b(e) === r;
      }),
      (e.isProfiler = function (e) {
        return b(e) === o;
      }),
      (e.isStrictMode = function (e) {
        return b(e) === a;
      }),
      (e.isSuspense = function (e) {
        return b(e) === f;
      }),
      (e.isValidElementType = function (e) {
        return (
          typeof e == `string` ||
          typeof e == `function` ||
          e === i ||
          e === u ||
          e === o ||
          e === a ||
          e === f ||
          e === p ||
          (typeof e == `object` &&
            !!e &&
            (e.$$typeof === h ||
              e.$$typeof === m ||
              e.$$typeof === s ||
              e.$$typeof === c ||
              e.$$typeof === d ||
              e.$$typeof === _ ||
              e.$$typeof === v ||
              e.$$typeof === y ||
              e.$$typeof === g))
        );
      }),
      (e.typeOf = b));
  }),
  yo = v((e, t) => {
    t.exports = vo();
  });
v((e, t) => {
  var n = yo(),
    r = {
      childContextTypes: !0,
      contextType: !0,
      contextTypes: !0,
      defaultProps: !0,
      displayName: !0,
      getDefaultProps: !0,
      getDerivedStateFromError: !0,
      getDerivedStateFromProps: !0,
      mixins: !0,
      propTypes: !0,
      type: !0,
    },
    i = {
      name: !0,
      length: !0,
      prototype: !0,
      caller: !0,
      callee: !0,
      arguments: !0,
      arity: !0,
    },
    a = {
      $$typeof: !0,
      render: !0,
      defaultProps: !0,
      displayName: !0,
      propTypes: !0,
    },
    o = {
      $$typeof: !0,
      compare: !0,
      defaultProps: !0,
      displayName: !0,
      propTypes: !0,
      type: !0,
    },
    s = {};
  ((s[n.ForwardRef] = a), (s[n.Memo] = o));
  function c(e) {
    return n.isMemo(e) ? o : s[e.$$typeof] || r;
  }
  var l = Object.defineProperty,
    u = Object.getOwnPropertyNames,
    d = Object.getOwnPropertySymbols,
    f = Object.getOwnPropertyDescriptor,
    p = Object.getPrototypeOf,
    m = Object.prototype;
  function h(e, t, n) {
    if (typeof t != `string`) {
      if (m) {
        var r = p(t);
        r && r !== m && h(e, r, n);
      }
      var a = u(t);
      d && (a = a.concat(d(t)));
      for (var o = c(e), s = c(t), g = 0; g < a.length; ++g) {
        var _ = a[g];
        if (!i[_] && !(n && n[_]) && !(s && s[_]) && !(o && o[_])) {
          var v = f(t, _);
          try {
            l(e, _, v);
          } catch {}
        }
      }
    }
    return e;
  }
  t.exports = h;
})();
var bo = 1073741823,
  xo =
    typeof globalThis < `u`
      ? globalThis
      : typeof window < `u`
        ? window
        : typeof global < `u`
          ? global
          : {};
function So() {
  var e = `__global_unique_id__`;
  return (xo[e] = (xo[e] || 0) + 1);
}
function Co(e, t) {
  return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
function wo(e) {
  var t = [];
  return {
    on: function (e) {
      t.push(e);
    },
    off: function (e) {
      t = t.filter(function (t) {
        return t !== e;
      });
    },
    get: function () {
      return e;
    },
    set: function (n, r) {
      ((e = n),
        t.forEach(function (t) {
          return t(e, r);
        }));
    },
  };
}
function To(e) {
  return Array.isArray(e) ? e[0] : e;
}
function Eo(e, t) {
  var n,
    r,
    i = `__create-react-context-` + So() + `__`,
    a = (function (e) {
      La(n, e);
      function n() {
        var t,
          n = [...arguments];
        return (
          (t = e.call.apply(e, [this].concat(n)) || this),
          (t.emitter = wo(t.props.value)),
          t
        );
      }
      var r = n.prototype;
      return (
        (r.getChildContext = function () {
          var e = {};
          return ((e[i] = this.emitter), e);
        }),
        (r.componentWillReceiveProps = function (e) {
          if (this.props.value !== e.value) {
            var n = this.props.value,
              r = e.value,
              i;
            Co(n, r)
              ? (i = 0)
              : ((i = typeof t == `function` ? t(n, r) : bo),
                (i |= 0),
                i !== 0 && this.emitter.set(e.value, i));
          }
        }),
        (r.render = function () {
          return this.props.children;
        }),
        n
      );
    })(I.Component);
  a.childContextTypes = ((n = {}), (n[i] = Ba.default.object.isRequired), n);
  var o = (function (t) {
    La(n, t);
    function n() {
      var e,
        n = [...arguments];
      return (
        (e = t.call.apply(t, [this].concat(n)) || this),
        (e.observedBits = void 0),
        (e.state = { value: e.getValue() }),
        (e.onUpdate = function (t, n) {
          (e.observedBits | 0) & n && e.setState({ value: e.getValue() });
        }),
        e
      );
    }
    var r = n.prototype;
    return (
      (r.componentWillReceiveProps = function (e) {
        var t = e.observedBits;
        this.observedBits = t ?? bo;
      }),
      (r.componentDidMount = function () {
        this.context[i] && this.context[i].on(this.onUpdate);
        var e = this.props.observedBits;
        this.observedBits = e ?? bo;
      }),
      (r.componentWillUnmount = function () {
        this.context[i] && this.context[i].off(this.onUpdate);
      }),
      (r.getValue = function () {
        return this.context[i] ? this.context[i].get() : e;
      }),
      (r.render = function () {
        return To(this.props.children)(this.state.value);
      }),
      n
    );
  })(I.Component);
  return (
    (o.contextTypes = ((r = {}), (r[i] = Ba.default.object), r)),
    { Provider: a, Consumer: o }
  );
}
var Do = I.createContext || Eo,
  Oo = function (e) {
    var t = Do();
    return ((t.displayName = e), t);
  },
  ko = Oo(`Router-History`),
  Ao = Oo(`Router`),
  jo = (function (e) {
    (La(t, e),
      (t.computeRootMatch = function (e) {
        return { path: `/`, url: `/`, params: {}, isExact: e === `/` };
      }));
    function t(t) {
      var n = e.call(this, t) || this;
      return (
        (n.state = { location: t.history.location }),
        (n._isMounted = !1),
        (n._pendingLocation = null),
        t.staticContext ||
          (n.unlisten = t.history.listen(function (e) {
            n._pendingLocation = e;
          })),
        n
      );
    }
    var n = t.prototype;
    return (
      (n.componentDidMount = function () {
        var e = this;
        ((this._isMounted = !0),
          this.unlisten && this.unlisten(),
          this.props.staticContext ||
            (this.unlisten = this.props.history.listen(function (t) {
              e._isMounted && e.setState({ location: t });
            })),
          this._pendingLocation &&
            this.setState({ location: this._pendingLocation }));
      }),
      (n.componentWillUnmount = function () {
        this.unlisten &&
          (this.unlisten(),
          (this._isMounted = !1),
          (this._pendingLocation = null));
      }),
      (n.render = function () {
        return I.createElement(
          Ao.Provider,
          {
            value: {
              history: this.props.history,
              location: this.state.location,
              match: t.computeRootMatch(this.state.location.pathname),
              staticContext: this.props.staticContext,
            },
          },
          I.createElement(ko.Provider, {
            children: this.props.children || null,
            value: this.props.history,
          }),
        );
      }),
      t
    );
  })(I.Component);
I.Component;
var Mo = (function (e) {
    La(t, e);
    function t() {
      return e.apply(this, arguments) || this;
    }
    var n = t.prototype;
    return (
      (n.componentDidMount = function () {
        this.props.onMount && this.props.onMount.call(this, this);
      }),
      (n.componentDidUpdate = function (e) {
        this.props.onUpdate && this.props.onUpdate.call(this, this, e);
      }),
      (n.componentWillUnmount = function () {
        this.props.onUnmount && this.props.onUnmount.call(this, this);
      }),
      (n.render = function () {
        return null;
      }),
      t
    );
  })(I.Component),
  No = {},
  Po = 1e4,
  Fo = 0;
function Io(e) {
  if (No[e]) return No[e];
  var t = go.default.compile(e);
  return (Fo < Po && ((No[e] = t), Fo++), t);
}
function Lo(e, t) {
  return (
    e === void 0 && (e = `/`),
    t === void 0 && (t = {}),
    e === `/` ? e : Io(e)(t, { pretty: !0 })
  );
}
function Ro(e) {
  var t = e.computedMatch,
    n = e.to,
    r = e.push,
    i = r !== void 0 && r;
  return I.createElement(Ao.Consumer, null, function (e) {
    !e && Ja(!1);
    var r = e.history,
      a = e.staticContext,
      o = i ? r.push : r.replace,
      s = to(
        t
          ? typeof n == `string`
            ? Lo(n, t.params)
            : Va({}, n, { pathname: Lo(n.pathname, t.params) })
          : n,
      );
    return a
      ? (o(s), null)
      : I.createElement(Mo, {
          onMount: function () {
            o(s);
          },
          onUpdate: function (e, t) {
            var n = to(t.to);
            no(n, Va({}, s, { key: n.key })) || o(s);
          },
          to: n,
        });
  });
}
var zo = {},
  Bo = 1e4,
  Vo = 0;
function Ho(e, t) {
  var n = `` + t.end + t.strict + t.sensitive,
    r = zo[n] || (zo[n] = {});
  if (r[e]) return r[e];
  var i = [],
    a = { regexp: (0, go.default)(e, i, t), keys: i };
  return (Vo < Bo && ((r[e] = a), Vo++), a);
}
function Uo(e, t) {
  (t === void 0 && (t = {}),
    (typeof t == `string` || Array.isArray(t)) && (t = { path: t }));
  var n = t,
    r = n.path,
    i = n.exact,
    a = i !== void 0 && i,
    o = n.strict,
    s = o !== void 0 && o,
    c = n.sensitive,
    l = c !== void 0 && c;
  return [].concat(r).reduce(function (t, n) {
    if (!n && n !== ``) return null;
    if (t) return t;
    var r = Ho(n, { end: a, strict: s, sensitive: l }),
      i = r.regexp,
      o = r.keys,
      c = i.exec(e);
    if (!c) return null;
    var u = c[0],
      d = c.slice(1),
      f = e === u;
    return a && !f
      ? null
      : {
          path: n,
          url: n === `/` && u === `` ? `/` : u,
          isExact: f,
          params: o.reduce(function (e, t, n) {
            return ((e[t.name] = d[n]), e);
          }, {}),
        };
  }, null);
}
function Wo(e) {
  return I.Children.count(e) === 0;
}
var Go = (function (e) {
  La(t, e);
  function t() {
    return e.apply(this, arguments) || this;
  }
  var n = t.prototype;
  return (
    (n.render = function () {
      var e = this;
      return I.createElement(Ao.Consumer, null, function (t) {
        !t && Ja(!1);
        var n = e.props.location || t.location,
          r = e.props.computedMatch
            ? e.props.computedMatch
            : e.props.path
              ? Uo(n.pathname, e.props)
              : t.match,
          i = Va({}, t, { location: n, match: r }),
          a = e.props,
          o = a.children,
          s = a.component,
          c = a.render;
        return (
          Array.isArray(o) && Wo(o) && (o = null),
          I.createElement(
            Ao.Provider,
            { value: i },
            i.match
              ? o
                ? typeof o == `function`
                  ? o(i)
                  : o
                : s
                  ? I.createElement(s, i)
                  : c
                    ? c(i)
                    : null
              : typeof o == `function`
                ? o(i)
                : null,
          )
        );
      });
    }),
    t
  );
})(I.Component);
I.Component;
var Ko = (function (e) {
  La(t, e);
  function t() {
    return e.apply(this, arguments) || this;
  }
  var n = t.prototype;
  return (
    (n.render = function () {
      var e = this;
      return I.createElement(Ao.Consumer, null, function (t) {
        !t && Ja(!1);
        var n = e.props.location || t.location,
          r,
          i;
        return (
          I.Children.forEach(e.props.children, function (e) {
            if (i == null && I.isValidElement(e)) {
              r = e;
              var a = e.props.path || e.props.from;
              i = a ? Uo(n.pathname, Va({}, e.props, { path: a })) : t.match;
            }
          }),
          i ? I.cloneElement(r, { location: n, computedMatch: i }) : null
        );
      });
    }),
    t
  );
})(I.Component);
I.useContext;
var qo = (function (e) {
  La(t, e);
  function t() {
    var t,
      n = [...arguments];
    return (
      (t = e.call.apply(e, [this].concat(n)) || this),
      (t.history = po(t.props)),
      t
    );
  }
  var n = t.prototype;
  return (
    (n.render = function () {
      return I.createElement(jo, {
        history: this.history,
        children: this.props.children,
      });
    }),
    t
  );
})(I.Component);
I.Component;
var Jo = function (e, t) {
    return typeof e == `function` ? e(t) : e;
  },
  Yo = function (e, t) {
    return typeof e == `string` ? to(e, null, null, t) : e;
  },
  Xo = function (e) {
    return e;
  },
  Zo = I.forwardRef;
Zo === void 0 && (Zo = Xo);
function Qo(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
var $o = Zo(function (e, t) {
    var n = e.innerRef,
      r = e.navigate,
      i = e.onClick,
      a = _o(e, [`innerRef`, `navigate`, `onClick`]),
      o = a.target,
      s = Va({}, a, {
        onClick: function (e) {
          try {
            i && i(e);
          } catch (t) {
            throw (e.preventDefault(), t);
          }
          e.defaultPrevented ||
            e.button !== 0 ||
            (o && o !== `_self`) ||
            Qo(e) ||
            (e.preventDefault(), r());
        },
      });
    return ((s.ref = Xo === Zo ? n : t || n), I.createElement(`a`, s));
  }),
  es = Zo(function (e, t) {
    var n = e.component,
      r = n === void 0 ? $o : n,
      i = e.replace,
      a = e.to,
      o = e.innerRef,
      s = _o(e, [`component`, `replace`, `to`, `innerRef`]);
    return I.createElement(Ao.Consumer, null, function (e) {
      !e && Ja(!1);
      var n = e.history,
        c = Yo(Jo(a, e.location), e.location),
        l = c ? n.createHref(c) : ``,
        u = Va({}, s, {
          href: l,
          navigate: function () {
            var t = Jo(a, e.location),
              r = eo(e.location) === eo(Yo(t));
            (i || r ? n.replace : n.push)(t);
          },
        });
      return (
        Xo === Zo ? (u.innerRef = o) : (u.ref = t || o), I.createElement(r, u)
      );
    });
  }),
  ts = function (e) {
    return e;
  },
  ns = I.forwardRef;
ns === void 0 && (ns = ts);
function rs() {
  return [...arguments]
    .filter(function (e) {
      return e;
    })
    .join(` `);
}
ns(function (e, t) {
  var n = e[`aria-current`],
    r = n === void 0 ? `page` : n,
    i = e.activeClassName,
    a = i === void 0 ? `active` : i,
    o = e.activeStyle,
    s = e.className,
    c = e.exact,
    l = e.isActive,
    u = e.location,
    d = e.sensitive,
    f = e.strict,
    p = e.style,
    m = e.to,
    h = e.innerRef,
    g = _o(e, [
      `aria-current`,
      `activeClassName`,
      `activeStyle`,
      `className`,
      `exact`,
      `isActive`,
      `location`,
      `sensitive`,
      `strict`,
      `style`,
      `to`,
      `innerRef`,
    ]);
  return I.createElement(Ao.Consumer, null, function (e) {
    !e && Ja(!1);
    var n = u || e.location,
      i = Yo(Jo(m, n), n),
      _ = i.pathname,
      v = _ && _.replace(/([.+*?=^!:${}()[\]|/\\])/g, `\\$1`),
      y = v
        ? Uo(n.pathname, { path: v, exact: c, sensitive: d, strict: f })
        : null,
      b = !!(l ? l(y, n) : y),
      x = typeof s == `function` ? s(b) : s,
      S = typeof p == `function` ? p(b) : p;
    b && ((x = rs(x, a)), (S = Va({}, S, o)));
    var ee = Va(
      { "aria-current": (b && r) || null, className: x, style: S, to: i },
      g,
    );
    return (
      ts === ns ? (ee.innerRef = h) : (ee.ref = t || h), I.createElement(es, ee)
    );
  });
});
function is(e, t) {
  e != null &&
    (typeof e == `function` ? e(t) : `current` in e && (e.current = t));
}
function as(...e) {
  return I.useCallback((t) => {
    for (let n of e) is(n, t);
  }, e);
}
function os(e, t) {
  let n = I.useRef(void 0);
  return I.useCallback((t) => {
    (n.current && n.current(), (n.current = e(t)));
  }, t);
}
function ss(e, t) {
  let n = I.useRef(!1);
  (I.useLayoutEffect(
    () => () => {
      n.current && is(e, void 0);
    },
    [e],
  ),
    I.useLayoutEffect(() => {
      (t || n.current) && (is(e, t), (n.current = !!t));
    }, [e, t]));
}
function cs(e, t) {
  let n = t.lastIndexOf(`.`);
  if (n == -1) return !1;
  let r = t.substring(0, n),
    i = t.substring(n + 1),
    a = ls(e, r);
  return a !== null && typeof a[i] == `function`;
}
function ls(e, t) {
  let n = (e) => e && typeof e == `object`,
    r = e?.SteamClient;
  for (let e of t.split(`.`)) {
    if (!n(r) || !(e in r)) return null;
    r = r[e];
  }
  return n(r) ? r : null;
}
function us(e) {
  return e != null && e.focus !== void 0;
}
function ds(e, t) {
  let n = t;
  for (; n;) {
    if (
      (n.parentNode?.nodeType == Node.DOCUMENT_FRAGMENT_NODE &&
        (n = n.parentNode.host),
      n == e)
    )
      return !0;
    n = n.parentElement;
  }
  return !1;
}
function fs(e, t) {
  let n = 0,
    r = 0;
  return (
    t.right < e.left
      ? (n = e.left - t.right)
      : t.left > e.right && (n = t.left - e.right),
    t.bottom < e.top
      ? (r = e.top - t.bottom)
      : t.top > e.bottom && (r = t.top - e.bottom),
    Math.sqrt(n * n + r * r)
  );
}
function ps(e, t) {
  return {
    top: e.screenTop + t.top,
    bottom: e.screenTop + t.bottom,
    left: e.screenLeft + t.left,
    right: e.screenLeft + t.right,
  };
}
function ms(e) {
  let t;
  return (
    e && us(e.currentTarget) && (t = e.currentTarget.ownerDocument.defaultView),
    t
  );
}
function hs() {
  return gs(document);
}
function gs(e) {
  let t = {};
  return (
    e.querySelectorAll(`link[rel="stylesheet"]`).forEach((e) => {
      t[e.href] = e;
    }),
    t
  );
}
function _s(e, t) {
  vs(e.document, t, !0);
}
function vs(e, t, n) {
  let r = Object.assign({}, t),
    i = e.getElementsByTagName(`head`)[0],
    a = i.getElementsByTagName(`link`),
    o = a.length;
  for (let e = 0; e < o; ++e) {
    let t = a[e];
    r[t.href] ? delete r[t.href] : n && t.parentNode?.removeChild(t);
  }
  let s = [];
  for (let t in r) {
    let n = r[t],
      i = e.createElement(`link`);
    for (let e = 0; e < n.attributes.length; e++) {
      let t = n.attributes.item(e);
      i.setAttribute(t.name, t.value);
    }
    s.push(i);
  }
  return (i.prepend(...s), s);
}
function ys(e, t, n, r) {
  I.useEffect(() => {
    if (e && n)
      return (
        e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)
      );
  }, [e, t, n]);
}
function bs(e, t, n, r) {
  return ys(
    e,
    `message`,
    I.useCallback(
      function (r) {
        r.data === t && n(e, r);
      },
      [e, t, n],
    ),
    r,
  );
}
function xs() {
  let [, e] = I.useState(0);
  return I.useCallback(() => e((e) => e + 1), []);
}
function Ss(e, t) {
  I.useLayoutEffect(() => {
    if (!t || !e) return;
    let n = e.Register(t);
    return () => n.Unregister();
  }, [e, t]);
}
function Cs(e) {
  return ws;
}
function ws() {}
function Ts(e) {
  return I.useSyncExternalStore(
    e ? e.SyncStore : Cs,
    e ? e.GetValue : ws,
    e ? e.GetValue : ws,
  );
}
function Es(e, t) {
  let [n, r] = I.useState(e);
  return (
    I.useEffect(() => {
      if (e) r(!0);
      else {
        let e = window.setTimeout(() => r(!1), t);
        return () => window.clearTimeout(e);
      }
    }, [e, t]),
    n
  );
}
function Ds(e, t) {
  return Es(e, t) || e;
}
var Os = a(
    v((e, t) => {
      (function () {
        var e = {}.hasOwnProperty;
        function n() {
          for (var e = ``, t = 0; t < arguments.length; t++) {
            var n = arguments[t];
            n && (e = i(e, r(n)));
          }
          return e;
        }
        function r(t) {
          if (typeof t == `string` || typeof t == `number`) return t;
          if (typeof t != `object`) return ``;
          if (Array.isArray(t)) return n.apply(null, t);
          if (
            t.toString !== Object.prototype.toString &&
            !t.toString.toString().includes(`[native code]`)
          )
            return t.toString();
          var r = ``;
          for (var a in t) e.call(t, a) && t[a] && (r = i(r, a));
          return r;
        }
        function i(e, t) {
          return t ? (e ? e + ` ` + t : e + t) : e;
        }
        t !== void 0 && t.exports
          ? ((n.default = n), (t.exports = n))
          : typeof define == `function` &&
              typeof define.amd == `object` &&
              define.amd
            ? define(`classnames`, [], function () {
                return n;
              })
            : (window.classNames = n);
      })();
    })(),
    1,
  ),
  ks = (function (e) {
    return (
      (e[(e.LaunchGame = 0)] = `LaunchGame`),
      (e[(e.FriendMessage = 1)] = `FriendMessage`),
      (e[(e.ChatMention = 2)] = `ChatMention`),
      (e[(e.ChatMessage = 3)] = `ChatMessage`),
      (e[(e.ToastMessage = 4)] = `ToastMessage`),
      (e[(e.ToastAchievement = 5)] = `ToastAchievement`),
      (e[(e.ToastMisc = 6)] = `ToastMisc`),
      (e[(e.ToastMiscShort = 7)] = `ToastMiscShort`),
      (e[(e.FriendOnline = 8)] = `FriendOnline`),
      (e[(e.FriendInGame = 9)] = `FriendInGame`),
      (e[(e.VolSound = 10)] = `VolSound`),
      (e[(e.ShowModal = 11)] = `ShowModal`),
      (e[(e.HideModal = 12)] = `HideModal`),
      (e[(e.IntoGameDetail = 13)] = `IntoGameDetail`),
      (e[(e.OutOfGameDetail = 14)] = `OutOfGameDetail`),
      (e[(e.PagedNavigation = 15)] = `PagedNavigation`),
      (e[(e.ToggleOn = 16)] = `ToggleOn`),
      (e[(e.ToggleOff = 17)] = `ToggleOff`),
      (e[(e.SliderUp = 18)] = `SliderUp`),
      (e[(e.SliderDown = 19)] = `SliderDown`),
      (e[(e.ChangeTabs = 20)] = `ChangeTabs`),
      (e[(e.DefaultOk = 21)] = `DefaultOk`),
      (e[(e.OpenSideMenu = 22)] = `OpenSideMenu`),
      (e[(e.CloseSideMenu = 23)] = `CloseSideMenu`),
      (e[(e.BasicNav = 24)] = `BasicNav`),
      (e[(e.FailedNav = 25)] = `FailedNav`),
      (e[(e.Typing = 26)] = `Typing`),
      (e[(e.TimerExpired = 27)] = `TimerExpired`),
      (e[(e.Screenshot = 28)] = `Screenshot`),
      e
    );
  })({}),
  As = new (class {
    m_fnCallbackOnPlaySound = new T();
    m_fnCallbackOnSuppressSound = new T();
    RegisterCallbackOnPlaySound(e) {
      return this.m_fnCallbackOnPlaySound.Register(e);
    }
    PlayNavSound(e, t) {
      this.m_fnCallbackOnPlaySound.Dispatch(e, t);
    }
    RegisterCallbackOnSuppressNavImminentSound(e) {
      return this.m_fnCallbackOnSuppressSound.Register(e);
    }
    SuppressImminentNavSound() {
      this.m_fnCallbackOnSuppressSound.Dispatch();
    }
  })(),
  js = class {
    m_sName;
    m_fnIdGenerator = void 0;
    constructor(e, t) {
      ((this.m_sName = e),
        (this.m_fnIdGenerator = t),
        Ms.Get().RegisterLogName(e));
    }
    Debug(...e) {
      this.Log(0, ...e);
    }
    Info(...e) {
      this.Log(1, ...e);
    }
    Warning(...e) {
      this.Log(2, ...e);
    }
    Error(...e) {
      this.Log(3, ...e);
    }
    Assert(e, ...t) {
      e || this.Log(3, `Assertion failed:`, ...t);
    }
    IsDebugEnabled() {
      return Ms.Get().IsDebugLogEnabled(this.m_sName);
    }
    Log(e, ...t) {
      let n = Ms.Get().IsDebugLogEnabled(this.m_sName);
      if (e == 0 && !n) return;
      let r = this.m_sName,
        i = this.m_fnIdGenerator?.() ?? null;
      i != null && (r += ` (` + i + `)`);
      let a = Ms.Get().IncludeBacktraceInLog,
        o = Ms.Get().AllowCSSInLogStyling;
      Is(e, n, a, o, r, this.m_sName, ...t);
    }
  };
(S([c], js.prototype, `Debug`, null),
  S([c], js.prototype, `Info`, null),
  S([c], js.prototype, `Warning`, null),
  S([c], js.prototype, `Error`, null),
  S([c], js.prototype, `Assert`, null));
var Ms = class e {
  static k_EnabledLogNames_StorageKey = `EnabledWebLogs`;
  static k_IncludeBacktraceInLog_StorageKey = `IncludeBacktraceInLog`;
  static k_AllowCSSInLogColors_StorageKey = `AllowCSSInLogColors`;
  m_setKnownDebugLogs = new Set();
  m_setEnabledDebugLogs = new Set();
  m_bIncludeBacktraceInLog = !1;
  m_bAllowCSSInLogStyling = !0;
  m_SettingsChangedCallback = new T();
  m_bLoading = !0;
  constructor() {
    this.LoadSettings();
  }
  LogAsLogManager(...e) {
    Is(
      1,
      !0,
      this.IncludeBacktraceInLog,
      this.AllowCSSInLogStyling,
      `LogManager`,
      `LogManager`,
      ...e,
    );
  }
  async LoadSettings() {
    let t = (e, t) => {
      try {
        let n = localStorage.getItem(e);
        return n ? JSON.parse(n) : t;
      } catch {
        return t;
      }
    };
    ((this.m_bIncludeBacktraceInLog = !!t(
      e.k_IncludeBacktraceInLog_StorageKey,
      !1,
    )),
      (this.m_bAllowCSSInLogStyling = !!t(
        e.k_AllowCSSInLogColors_StorageKey,
        !0,
      )));
    let n = t(e.k_EnabledLogNames_StorageKey, void 0);
    if (Array.isArray(n)) {
      this.m_setEnabledDebugLogs = new Set(n);
      for (let e of n) this.m_setKnownDebugLogs.add(e);
      this.LogAsLogManager(
        `Loaded debug enabled log names. Will print log messages for:`,
        Array.from(this.m_setEnabledDebugLogs),
      );
    }
    ((this.m_bLoading = !1), this.m_SettingsChangedCallback.Dispatch());
  }
  async SaveSettings() {
    (localStorage.setItem(
      e.k_EnabledLogNames_StorageKey,
      JSON.stringify(Array.from(this.m_setEnabledDebugLogs)),
    ),
      localStorage.setItem(
        e.k_IncludeBacktraceInLog_StorageKey,
        JSON.stringify(this.m_bIncludeBacktraceInLog),
      ),
      localStorage.setItem(
        e.k_AllowCSSInLogColors_StorageKey,
        JSON.stringify(this.m_bAllowCSSInLogStyling),
      ),
      this.LogAsLogManager(
        `Saved enabled debug log names. Will print log messages for:`,
        Array.from(this.m_setEnabledDebugLogs),
      ));
  }
  PrintEnabledLogs(...e) {
    (e &&
      e.length > 0 &&
      console.warn(
        `Use DebugLogEnable( '${e.join(`', '`)}' ) to enable a log. This function tells you what's enabled.`,
      ),
      this.LogAsLogManager(
        `Will print log messages for:`,
        Array.from(this.m_setEnabledDebugLogs),
      ));
  }
  static Get() {
    return (
      globalThis.g_LogManager ?? (globalThis.g_LogManager = new e()),
      globalThis.g_LogManager
    );
  }
  get Loading() {
    return this.m_bLoading;
  }
  get LogNames() {
    return this.m_setKnownDebugLogs.values();
  }
  RegisterLogName(e) {
    this.m_setKnownDebugLogs.add(e);
  }
  IsLogName(e) {
    return this.m_setKnownDebugLogs.has(e);
  }
  IsDebugLogEnabled(e) {
    return this.m_setEnabledDebugLogs.has(e);
  }
  async ToggleDebugLogEnabled(e) {
    this.SetDebugLogEnabled(e, !this.IsDebugLogEnabled(e));
  }
  async SetDebugLogEnabled(e, t) {
    this.IsLogName(e)
      ? (t
          ? this.m_setEnabledDebugLogs.add(e)
          : this.m_setEnabledDebugLogs.delete(e),
        this.m_SettingsChangedCallback.Dispatch(),
        await this.SaveSettings())
      : console.warn(
          `No log named "${e}", available logs:`,
          this.GetLogNames(),
        );
  }
  async SetDebugLogsEnabled(e, ...t) {
    t.forEach((t) => this.SetDebugLogEnabled(t, e));
  }
  async SetAllDebugLogsEnabled(e) {
    ((this.m_setEnabledDebugLogs = e
      ? new Set(this.m_setKnownDebugLogs)
      : new Set()),
      this.m_SettingsChangedCallback.Dispatch(),
      await this.SaveSettings());
  }
  RegisterForSettingsChanges(e) {
    return this.m_SettingsChangedCallback.Register(e);
  }
  get IncludeBacktraceInLog() {
    return this.m_bIncludeBacktraceInLog;
  }
  async SetIncludeBacktraceInLog(e) {
    ((this.m_bIncludeBacktraceInLog = e),
      this.m_SettingsChangedCallback.Dispatch(),
      await this.SaveSettings());
  }
  get AllowCSSInLogStyling() {
    return this.m_bAllowCSSInLogStyling;
  }
  async SetAllowCSSInLogStyling(e) {
    ((this.m_bAllowCSSInLogStyling = e),
      this.m_SettingsChangedCallback.Dispatch(),
      await this.SaveSettings());
  }
  GetLogNames() {
    return Array.from(this.LogNames).sort();
  }
};
function Ns(e) {
  let t = 0;
  for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
  return [(t | 0) & 255, (t >> 8) & 255, (t >> 16) & 255];
}
function Ps(e) {
  return (e[0] * 299 + e[1] * 587 + e[2] * 114) / 1e3 >= 128;
}
function Fs(e) {
  switch (e) {
    case 0:
      return String.fromCodePoint(128027);
    case 1:
      return String.fromCodePoint(8505);
    case 2:
      return String.fromCodePoint(9888);
    case 3:
      return String.fromCodePoint(128165);
  }
}
function Is(e, t, n, r, i, a, ...o) {
  let s = i;
  n && (s = Fs(e) + ` ` + s);
  let c;
  if (r && t) {
    let e = Ns(a).map((e, t) =>
        Math.round(
          Math.max(0, Math.min(255, ((e / 255 - 0.5) * 0.8 + 0.15) * 255)),
        ),
      ),
      t = Ps(e),
      n = o.length >= 1 && typeof o[0] == `string` && o[0].includes(`%c`),
      r = n && o.shift();
    c = [
      `%c${s}%c:${n ? ` %c` + r : ``}`,
      `color: ${t ? `black` : `white`}; background: rgb(${e.join(`,`)}); padding: 0 1ch; border-radius: 3px;`,
      `color: transparent; margin-right: -1ch`,
      ...(n ? [``] : []),
      ...o,
    ];
  } else c = [`${s}:`, ...o];
  if (n)
    (console.groupCollapsed(...c),
      console.trace(`Callstack`),
      console.groupEnd());
  else
    switch (e) {
      case 0:
      case 1:
        console.log(...c);
        break;
      case 2:
        console.warn(...c);
        break;
      case 3:
        console.clogerror ? console.clogerror(3, ...c) : console.error(...c);
    }
}
((window.DebugLogEnable = (...e) => Ms.Get().SetDebugLogsEnabled(!0, ...e)),
  (window.DebugLogDisable = (...e) => Ms.Get().SetDebugLogsEnabled(!1, ...e)),
  (window.DebugLogEnableAll = () => Ms.Get().SetAllDebugLogsEnabled(!0)),
  (window.DebugLogDisableAll = () => Ms.Get().SetAllDebugLogsEnabled(!1)),
  (window.DebugLogEnableBacktrace = () =>
    Ms.Get().SetIncludeBacktraceInLog(!0)),
  (window.DebugLogDisableBacktrace = () =>
    Ms.Get().SetIncludeBacktraceInLog(!1)),
  (window.DebugLogNames = () => Ms.Get().GetLogNames()),
  (window.DebugLogEnabled = (...e) => Ms.Get().PrintEnabledLogs(...e)),
  (window.EnableSteamConsole = (e = !0) =>
    Ms.Get().SetDebugLogEnabled(`SteamClient`, e)));
var z = (function (e) {
  return (
    (e[(e.INVALID = 0)] = `INVALID`),
    (e[(e.OK = 1)] = `OK`),
    (e[(e.CANCEL = 2)] = `CANCEL`),
    (e[(e.SECONDARY = 3)] = `SECONDARY`),
    (e[(e.OPTIONS = 4)] = `OPTIONS`),
    (e[(e.BUMPER_LEFT = 5)] = `BUMPER_LEFT`),
    (e[(e.BUMPER_RIGHT = 6)] = `BUMPER_RIGHT`),
    (e[(e.TRIGGER_LEFT = 7)] = `TRIGGER_LEFT`),
    (e[(e.TRIGGER_RIGHT = 8)] = `TRIGGER_RIGHT`),
    (e[(e.DIR_UP = 9)] = `DIR_UP`),
    (e[(e.DIR_DOWN = 10)] = `DIR_DOWN`),
    (e[(e.DIR_LEFT = 11)] = `DIR_LEFT`),
    (e[(e.DIR_RIGHT = 12)] = `DIR_RIGHT`),
    (e[(e.SELECT = 13)] = `SELECT`),
    (e[(e.START = 14)] = `START`),
    (e[(e.LSTICK_CLICK = 15)] = `LSTICK_CLICK`),
    (e[(e.RSTICK_CLICK = 16)] = `RSTICK_CLICK`),
    (e[(e.LSTICK_TOUCH = 17)] = `LSTICK_TOUCH`),
    (e[(e.RSTICK_TOUCH = 18)] = `RSTICK_TOUCH`),
    (e[(e.LPAD_TOUCH = 19)] = `LPAD_TOUCH`),
    (e[(e.LPAD_CLICK = 20)] = `LPAD_CLICK`),
    (e[(e.RPAD_TOUCH = 21)] = `RPAD_TOUCH`),
    (e[(e.RPAD_CLICK = 22)] = `RPAD_CLICK`),
    (e[(e.REAR_LEFT_UPPER = 23)] = `REAR_LEFT_UPPER`),
    (e[(e.REAR_LEFT_LOWER = 24)] = `REAR_LEFT_LOWER`),
    (e[(e.REAR_RIGHT_UPPER = 25)] = `REAR_RIGHT_UPPER`),
    (e[(e.REAR_RIGHT_LOWER = 26)] = `REAR_RIGHT_LOWER`),
    (e[(e.STEAM_GUIDE = 27)] = `STEAM_GUIDE`),
    (e[(e.STEAM_QUICK_MENU = 28)] = `STEAM_QUICK_MENU`),
    (e[(e.DUMMY_INPUT = 29)] = `DUMMY_INPUT`),
    e
  );
})({});
function Ls(e) {
  return typeof e == `object` && !!e && `value` in e;
}
function Rs(e, t) {
  return Ls(e) && Ls(t)
    ? e.value === t.value &&
        !!e.bShowOnLeft == !!t.bShowOnLeft &&
        !!e.bShowOnFloatingVRFooter == !!t.bShowOnFloatingVRFooter
    : e === t;
}
var zs = (function (e) {
  return (
    (e[(e.GAMEPAD = 0)] = `GAMEPAD`),
    (e[(e.KEYBOARD = 1)] = `KEYBOARD`),
    (e[(e.APPLICATION = 2)] = `APPLICATION`),
    (e[(e.BROWSER = 3)] = `BROWSER`),
    (e[(e.AUTOFOCUS = 4)] = `AUTOFOCUS`),
    e
  );
})({});
(z.OK, z.CANCEL, z.SECONDARY, z.OPTIONS, z.START);
function Bs(e, t, n) {
  return (e.addEventListener(t, n), () => Vs(e, t, n));
}
function Vs(e, t, n) {
  e.removeEventListener(t, n);
}
function Hs(e, t) {
  return Bs(e, `vgp_onbuttondown`, t);
}
function Us(e, t) {
  return Bs(e, `vgp_onbuttonup`, t);
}
function Ws(e, t) {
  return Bs(e, `vgp_onok`, $s(t));
}
function Gs(e, t) {
  return Bs(e, `vgp_oncancel`, $s(t));
}
function Ks(e, t) {
  return Bs(e, `vgp_onsecondaryaction`, $s(t));
}
function qs(e, t) {
  return Bs(e, `vgp_onoptions`, $s(t));
}
function Js(e, t) {
  return Bs(e, `vgp_onmenu`, $s(t));
}
function Ys(e, t) {
  return Bs(e, `vgp_ondirection`, $s(t));
}
function Xs(e, t) {
  return Bs(e, `vgp_onfocus`, t);
}
function Zs(e, t) {
  return Bs(e, `vgp_onblur`, t);
}
function Qs(e, t) {
  return Bs(e, `vgp_requestfocus`, $s(t));
}
function $s(e) {
  return (t) => {
    e(t) !== !1 && (t.stopPropagation(), t.preventDefault());
  };
}
function ec(e) {
  let {
      onOKActionDescription: t,
      onCancelActionDescription: n,
      onSecondaryActionDescription: r,
      onOptionsActionDescription: i,
      onMenuActionDescription: a,
      actionDescriptionMap: o,
    } = e,
    s = { ...o };
  return (
    t !== void 0 && (s[z.OK] = t),
    n !== void 0 && (s[z.CANCEL] = n),
    r !== void 0 && (s[z.SECONDARY] = r),
    i !== void 0 && (s[z.OPTIONS] = i),
    a !== void 0 && (s[z.START] = a),
    s
  );
}
var B = p(),
  tc = new js(`GamepadEvents`).Debug;
function nc(e, t, n) {
  (n === void 0 &&
    (n = [
      e.onButtonDown,
      e.onButtonUp,
      e.onOKButton,
      e.onCancelButton,
      e.onSecondaryButton,
      e.onOptionsButton,
      e.onMenuButton,
      e.onGamepadDirection,
      e.onGamepadFocus,
      e.onGamepadBlur,
    ]),
    I.useEffect(() => {
      let n = t.current,
        r = [];
      return (
        n &&
          (e.onButtonDown && r.push(Hs(n, e.onButtonDown)),
          e.onButtonUp && r.push(Us(n, e.onButtonUp)),
          e.onOKButton && r.push(Ws(n, e.onOKButton)),
          e.onCancelButton && r.push(Gs(n, e.onCancelButton)),
          e.onSecondaryButton && r.push(Ks(n, e.onSecondaryButton)),
          e.onOptionsButton && r.push(qs(n, e.onOptionsButton)),
          e.onMenuButton && r.push(Js(n, e.onMenuButton)),
          e.onGamepadDirection && r.push(Ys(n, e.onGamepadDirection)),
          e.onGamepadFocus && r.push(Xs(n, e.onGamepadFocus)),
          e.onGamepadBlur && r.push(Zs(n, e.onGamepadBlur))),
        () => r.forEach((e) => e())
      );
    }, n));
}
function rc(e) {
  return (e.stopPropagation(), !1);
}
function ic(e, t, n) {
  let { onButtonDown: r, ...i } = e,
    a = I.useCallback(
      (e) => {
        (r && r(e),
          tc(
            `Gamepad Event fired:`,
            e.detail.button,
            `, handled:`,
            r != null,
            `, propagation stopped:`,
            e.cancelBubble,
          ),
          !e.cancelBubble && n.OnRootButtonDown(e));
      },
      [r, n],
    );
  (nc(i, t),
    nc(
      {
        onButtonDown: a,
        onButtonUp: rc,
        onOKButton: rc,
        onCancelButton: rc,
        onSecondaryButton: rc,
        onOptionsButton: rc,
        onMenuButton: rc,
        onGamepadDirection: rc,
        onGamepadFocus: rc,
        onGamepadBlur: rc,
      },
      t,
      [a],
    ));
}
var ac = new js(`FocusHistory`),
  oc = ac.Debug,
  sc = class e {
    m_root;
    constructor(e) {
      this.m_root = e;
    }
    static SerializeNavState(t, n = !0, r = !0) {
      return {
        root: e.SerializeNavNode(t, n, r),
        bHadFocus: t.BFocusWithin() && t.Tree.BIsActiveWithinContext(),
      };
    }
    static SerializeNavNode(t, n = !0, r = !0) {
      let i,
        [a, o] = t.GetChildren();
      a.length &&
        o != -1 &&
        n &&
        (i = a.map((t, n) => e.SerializeNavNode(t, n == o || r, r)));
      let s = { rgChildren: i };
      return (
        t.NavKey && (s.sNavKey = t.NavKey), o != -1 && (s.iActiveChild = o), s
      );
    }
    static RestoreSerializedNavState(t, n, r = 0) {
      let { root: i, bHadFocus: a } = n;
      t.Tree.Controller.RestoreHistoryTransaction(() => {
        (e.RestoreSerializedNavNode(t, i),
          (r == 1 || (r == 0 && a)) && t.BTakeFocus(zs.APPLICATION));
      });
    }
    static RestoreSerializedNavNode(t, r, i = 0) {
      let { sNavKey: a, iActiveChild: o = -1, rgChildren: s } = r;
      (a && n(a == t.NavKey, `navkey mismatch`), t.SetActiveChild(o));
      let c = ac.IsDebugEnabled() ? `[${t.Tree.id}]${fc(i)}` : ``;
      if (s && s.length) {
        let [n] = t.GetChildren();
        if (o != -1 && ac.IsDebugEnabled()) {
          let e = s.length != n.length;
          oc(
            `${c}Restoring node ${t.NavKey} which had active child ${o} of ${s.length}${e ? `- now ${n.length} children.` : ``}`,
          );
        }
        let r = new Map();
        n.forEach((e) => {
          e.NavKey && r.set(e.NavKey, e);
        });
        for (let t of s) {
          if (!t.sNavKey) continue;
          let n = r.get(t.sNavKey);
          n && e.RestoreSerializedNavNode(n, t, i + 1);
        }
        if (o != -1 && s[o]?.sNavKey) {
          let e = r.get(s[o].sNavKey);
          (oc(
            `${c}Restoring node ${t.NavKey}, child with focus: ${s[o].sNavKey} ${e === void 0 ? `MISSING!!` : ``}`,
          ),
            e && t.SetActiveChild(n.indexOf(e)));
        }
        let a = 0,
          l = 0;
        for (; a < n.length && l < s.length;) {
          for (; a < n.length && n[a].NavKey;) a++;
          for (; l < s.length && s[l].sNavKey;) l++;
          if (a >= n.length || l >= s.length) break;
          (e.RestoreSerializedNavNode(n[a], s[l], i + 1), a++, l++);
        }
      }
    }
  };
function cc(e) {
  return sc.SerializeNavState(e, !0, !1);
}
function lc(e, t, n = 0) {
  return sc.RestoreSerializedNavState(e, t, n);
}
var uc = class extends sc {
    m_rgHistory = [];
    PushState() {
      this.m_rgHistory.push(sc.SerializeNavState(this.m_root));
    }
    PopState(e = 0) {
      this.m_rgHistory.length &&
        sc.RestoreSerializedNavState(this.m_root, this.m_rgHistory.pop(), e);
    }
  },
  dc = class extends sc {
    m_mapHistory = new Map();
    SaveState(e) {
      this.m_mapHistory.set(e, sc.SerializeNavState(this.m_root));
    }
    RestoreState(e, t = 0) {
      let n = this.m_mapHistory.get(e);
      return n
        ? (console.log(`Restoring history for state ${e}`),
          sc.RestoreSerializedNavState(this.m_root, n, t),
          !0)
        : !1;
    }
  };
function fc(e) {
  if (e == 0) return ``;
  let t = ``;
  for (let n = 0; n < e; n++) t += `*`;
  return ((t += ` `), t);
}
function pc(e) {
  return e != null && e.focus !== void 0;
}
function mc(e, t) {
  let n = 0,
    r = 0;
  return (
    t.right < e.left
      ? (n = e.left - t.right)
      : t.left > e.right && (n = t.left - e.right),
    t.bottom < e.top
      ? (r = e.top - t.bottom)
      : t.top > e.bottom && (r = t.top - e.bottom),
    Math.sqrt(n * n + r * r)
  );
}
function hc(e) {
  let t;
  return (e && (t = e.ownerDocument.defaultView), t);
}
function gc(e, t) {
  let n = e?.parentElement;
  for (; n;) {
    if (pc(n)) {
      let e = window.getComputedStyle(n);
      if (
        e.position == `fixed` ||
        e.position == `sticky` ||
        ((!t || t == `x`) &&
          (e.overflowX == `scroll` || e.overflowX == `auto`)) ||
        ((!t || t == `y`) && (e.overflowY == `scroll` || e.overflowY == `auto`))
      )
        break;
    }
    n = n.parentElement;
  }
  return pc(n) ? n : null;
}
function _c(e, t) {
  if (!(`ownerDocument` in e)) return !0;
  let n = e.ownerDocument.defaultView.getComputedStyle(e),
    r = t === `x` ? n.overflowX : n.overflowY;
  return r === `auto` || r === `scroll`;
}
var vc = { x: `y`, y: `x` };
function yc(e, t, n) {
  return e == null || t == null
    ? e === t
    : typeof e != `object` ||
        typeof t != `object` ||
        Object.keys(e).length !== Object.keys(t).length
      ? !1
      : ((n ??= (e, t) => e === t),
        Object.keys(e).every((r) => t.hasOwnProperty(r) && n(e[r], t[r])));
}
function bc(e, t, n) {
  let r = [],
    [i, a] = e.GetChildren(),
    o = e.GetActiveChild(),
    s,
    c = o ? o.Element?.getBoundingClientRect() : null;
  if (o) {
    let e = Cc(o, t, n);
    if (
      e &&
      !e.offScreen &&
      ((s = xc(o, e, e.overlap, n)), s && !s.visibility.offScreen)
    )
      return s;
    e && r.push({ child: o, visibility: e });
  }
  let l = n || c;
  for (let e = 0; e < i.length; e++) {
    let n = i[e];
    if (n == o) continue;
    let a = Cc(n, t, l ?? void 0);
    a && r.push({ child: n, visibility: a });
  }
  r.sort(Sc);
  let u;
  for (let e of r) {
    let { child: n, visibility: r } = e;
    if (
      r.offScreen &&
      u &&
      (!u.visibility.offScreen ||
        (r.distance && r.distance > u.visibility.distance))
    )
      break;
    let i = n == o ? s : xc(n, r, r.overlap || t, l ?? void 0);
    i && (!u || Sc(i, u) < 0) && (u = i);
  }
  return u;
}
function xc(e, t, n, r) {
  switch (e.GetFocusable()) {
    case `none`:
      return;
    case `children`:
      return bc(e, t.overlap || n, r);
    case `self`:
      return { child: e, visibility: t };
  }
}
function Sc(e, t) {
  let n = e.visibility,
    r = t.visibility;
  return n.offScreen
    ? r.offScreen
      ? n.distance - r.distance
      : 1
    : r.offScreen
      ? -1
      : n.distance - r.distance;
}
function Cc(e, t, n) {
  let r = e.Element?.getBoundingClientRect(),
    i = e.GetFocusable(),
    a;
  if (i == `none` || !r || !t) return null;
  if (i == `self`) {
    if (
      r.top < t.top ||
      r.right > t.right ||
      r.bottom > t.bottom ||
      r.left < t.left
    ) {
      let e = r.top + r.height / 2,
        n = r.left + r.width / 2;
      if (e < t.top) return { offScreen: `top`, distance: t.top - e };
      if (n > t.right) return { offScreen: `right`, distance: n - t.right };
      if (e > t.bottom) return { offScreen: `bottom`, distance: e - t.bottom };
      if (n < t.left) return { offScreen: `left`, distance: t.left - n };
    }
    n && (a = fs(r, n));
  } else if (i == `children`) {
    let n = e.Element;
    if (!n) return null;
    if (n.scrollHeight > r.height || n.scrollWidth > r.width) {
      let e = n.ownerDocument.defaultView.getComputedStyle(n);
      if (e.overflowX == `visible` || e.overflowY == `visible`)
        return { overlap: t };
    }
    if (r.bottom < t.top)
      return { offScreen: `top`, distance: t.top - r.bottom };
    if (r.left > t.right)
      return { offScreen: `right`, distance: r.left - t.right };
    if (r.top > t.bottom)
      return { offScreen: `bottom`, distance: r.top - t.bottom };
    if (r.right < t.left)
      return { offScreen: `left`, distance: t.left - r.right };
  }
  return {
    overlap: {
      top: Math.max(r.top, t.top),
      right: Math.min(r.right, t.right),
      bottom: Math.min(r.bottom, t.bottom),
      left: Math.max(r.left, t.left),
    },
    distance: a,
  };
}
var wc = class {
    m_options;
    m_msStart;
    m_msEnd;
    m_bActive = !1;
    m_fnBoundAnimationFunc = void 0;
    m_window;
    constructor(e, t) {
      ((this.m_window = e), (this.m_options = { timing: `sine`, ...t }));
    }
    Start() {
      ((this.m_msStart = performance.now()),
        (this.m_msEnd = this.m_msStart + this.m_options.msDuration));
      let e;
      switch (this.m_options.timing) {
        case `linear`:
          e = function (e) {
            return e;
          };
          break;
        case `cubic-in-out`:
          e = function (e) {
            return e < 0.5
              ? 4 * e * e * e
              : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1;
          };
          break;
        default:
          e = function (e) {
            return 0.5 - Math.cos(e * Math.PI) / 2;
          };
      }
      ((this.m_bActive = !0),
        (this.m_fnBoundAnimationFunc = this.OnInterval.bind(this, e)),
        this.m_window.requestAnimationFrame(this.m_fnBoundAnimationFunc));
    }
    BIsActive() {
      return this.m_bActive;
    }
    End() {
      if (this.m_bActive) {
        try {
          this.Update(1);
        } catch {}
        (this.ClearInterval(), this.FireOnComplete());
      }
    }
    FireOnComplete() {
      this.m_options.onComplete && this.m_options.onComplete();
    }
    Cancel() {
      this.m_bActive = !1;
    }
    OnInterval(e) {
      if (!this.m_bActive) return;
      let t = performance.now() - this.m_msStart;
      if (t >= this.m_options.msDuration) {
        this.End();
        return;
      }
      let n = t / this.m_options.msDuration;
      try {
        this.Update(e(n));
      } catch {}
      this.m_window.requestAnimationFrame(this.m_fnBoundAnimationFunc);
    }
    ClearInterval() {
      this.m_bActive = !1;
    }
  },
  Tc = class extends wc {
    m_fnCallback;
    constructor(e, t, n) {
      (super(e, t), (this.m_fnCallback = n));
    }
    Update(e) {
      this.m_fnCallback(e);
    }
  },
  Ec = class extends wc {
    m_object;
    m_propTargets;
    m_props = {};
    constructor(e, t, n) {
      (super(`ownerDocument` in e ? hc(e) : e, n),
        (this.m_object = e),
        (this.m_propTargets = t));
    }
    Start() {
      this.m_props = {};
      for (let e in this.m_propTargets) {
        let t = parseFloat(this.m_object[e]) || 0,
          n = this.m_propTargets[e];
        t != n && (this.m_props[e] = { start: t, end: n });
      }
      super.Start();
    }
    Update(e) {
      for (let t in this.m_props) {
        let n = this.m_props[t],
          r = n.start + (n.end - n.start) * e;
        this.m_object[t] = r;
      }
    }
  },
  Dc = new js(`ScrollSnap`).Debug,
  Oc,
  kc = 500;
function Ac(e, t, n, r, i) {
  let a = e.Element;
  if (!a) return;
  let o = [{ node: e, eScrollType: e.m_Properties?.scrollIntoViewType }];
  for (let t = e.Parent; t; t = t.Parent) {
    let e = t.m_Properties?.scrollIntoViewWhenChildFocused,
      n = t.m_Properties?.scrollIntoViewType;
    if (e) {
      let r = { node: t, eScrollType: n };
      e === `force` ? (o = [r]) : o.push(r);
    }
    if (n !== void 0)
      for (let e = o.length - 1; e >= 0 && o[e].eScrollType === void 0; e--)
        o[e].eScrollType = n;
  }
  for (; o.length;) {
    let { node: r, eScrollType: s } = o.pop(),
      c = o.length == 0;
    if (
      (s === void 0 && (s = Yc.Standard),
      r?.m_Properties?.fnScrollIntoViewHandler &&
        r.m_Properties.fnScrollIntoViewHandler(e, t, r) !== !1)
    )
      continue;
    let l = r.m_element,
      u = s == Yc.NoTransform || s == Yc.NoTransformSparseContent || !c;
    if (!t && n !== zs.GAMEPAD)
      (Dc(`No previous element for scrolling, will jump`),
        u
          ? Vc(a, l, `auto`)
          : (Dc(`Scrolling Into View ('auto' via browser scrollIntoView):`, l),
            l?.scrollIntoView({
              behavior: `auto`,
              block: `nearest`,
              inline: `nearest`,
            })));
    else {
      let t = u ? Pc(l) : l.getBoundingClientRect(),
        n = l.ownerDocument.defaultView.innerHeight,
        r = i ? 40 : Math.max(n * 0.4, 40),
        o = !1,
        s = Oc && performance.now() - Oc < kc;
      (s || t.bottom < -r || t.top > n + r) &&
        ((o = !0),
        s ||
          Dc(
            `Disabling smooth scrolling, ${t.bottom} < ${-r}, ${t.top} > ${n} + ${r} `,
          ));
      let c = o ? `auto` : `smooth`;
      (o && (Oc = performance.now()),
        e.Tree.Controller.BIsRestoringHistory() && (c = `auto`),
        u
          ? Vc(a, l, c)
          : (Dc(`Scrolling Into View ('${c}' via browser scrollIntoView):`, l),
            l.scrollIntoView({ behavior: c, block: `nearest` })));
    }
  }
  jc(e, r);
}
function jc(e, t) {
  let n = ol(t);
  if (!n) return;
  let r = null;
  for (let t = e; t; t = t.GetNavParentCrossingTrees())
    t.m_Properties?.scrollRegionToStartOrEnd && (r = t);
  if (r)
    for (
      let i = e;
      i &&
      !(
        i.BHasFocusableChildInDirection(t, !0) ||
        (i != e &&
          i.Element &&
          i.m_Properties?.scrollRegionToStartOrEnd &&
          Mc(i.Element, t, n, i == i.Tree.Root, e.Element),
        i.HasMovementHandler(t)) ||
        i == r
      );
      i = i.GetNavParentCrossingTrees()
    );
}
function Mc(e, t, n, r, i) {
  let a = e,
    o = a.ownerDocument;
  if (
    ((r || a == o.body) && o.defaultView && !_c(a, n) && (a = o.defaultView),
    !_c(a, n))
  )
    return;
  let s = Wc(a);
  if (n == `y`) {
    let e = t == z.DIR_DOWN ? s.MaxScrollTop() : 0;
    if (t == z.DIR_UP && i && Nc(a, i)) return;
    s.scrollTo({ top: e, behavior: `smooth` });
  } else {
    let e = t == z.DIR_RIGHT ? s.MaxScrollLeft() : 0;
    s.scrollTo({ left: e, behavior: `smooth` });
  }
}
function Nc(e, t) {
  let n = `ownerDocument` in e ? e : null;
  for (let e = t; e && e != n; e = e.parentElement) {
    let t = e.ownerDocument.defaultView?.getComputedStyle(e).position;
    if (t == `fixed` || t == `sticky`) return !1;
  }
  let r, i, a;
  `ownerDocument` in e
    ? ((r = e.getBoundingClientRect().top + e.clientTop),
      (i = e.clientHeight),
      (a = e.scrollTop))
    : ((r = 0), (i = e.innerHeight), (a = e.scrollY));
  let o = t.getBoundingClientRect();
  return o.height > i ? !1 : o.bottom - r + a > i + 1;
}
function Pc(e) {
  if (!e) return { left: 0, top: 0, right: 0, bottom: 0 };
  if (!(`ownerDocument` in e))
    return { left: 0, right: e.innerWidth, top: 0, bottom: e.innerHeight };
  let t = 0,
    n = 0,
    r = e;
  for (; r;) {
    if (`ownerDocument` in r) {
      let e = window.getComputedStyle(r);
      if (e.position === `fixed` || e.position === `sticky`) break;
    }
    ((t += r.offsetTop), (n += r.offsetLeft), (r = r.offsetParent));
  }
  for (r = e?.parentElement; r;) {
    let { scrollTop: e, scrollLeft: i } = Gc(r);
    if (((t -= e), (n -= i), `ownerDocument` in r)) {
      let e = window.getComputedStyle(r);
      if (e.position === `fixed` || e.position === `sticky`) break;
    }
    r = r.parentElement;
  }
  return {
    left: n,
    top: t,
    right: n + e.offsetWidth,
    bottom: t + e.offsetHeight,
  };
}
function Fc(e, t) {
  return t == `x`
    ? [e.left, e.right, e.right - e.left]
    : [e.top, e.bottom, e.bottom - e.top];
}
function Ic(e, t, n, r) {
  let [i, a, o] = Fc(e, r),
    [s, c, l] = Fc(t, r),
    [u, d] = Fc(n, r);
  if (i < s && a > c) return 0;
  let f = i - u,
    p = a + d,
    m = o > l;
  return (f < s && !m) || (p > c && m)
    ? f - s
    : (f < s && m) || (p > c && !m)
      ? p - c
      : 0;
}
function Lc(e) {
  return e == `auto`
    ? 0
    : e.endsWith(`px`)
      ? parseInt(e)
      : (console.log(`Unsupported length`, e), 0);
}
function Rc(e) {
  let t;
  return (
    (t =
      `ownerDocument` in e
        ? e.ownerDocument.defaultView.getComputedStyle(e)
        : e.document.defaultView.getComputedStyle(
            window.document.documentElement,
          )),
    {
      left: Lc(t.scrollPaddingLeft),
      right: Lc(t.scrollPaddingRight),
      top: Lc(t.scrollPaddingTop),
      bottom: Lc(t.scrollPaddingBottom),
    }
  );
}
function zc(e) {
  if (!(`ownerDocument` in e)) return { left: 0, right: 0, top: 0, bottom: 0 };
  let t = e.ownerDocument.defaultView.getComputedStyle(e);
  return {
    left: Lc(t.scrollMarginLeft),
    right: Lc(t.scrollMarginRight),
    top: Lc(t.scrollMarginTop),
    bottom: Lc(t.scrollMarginBottom),
  };
}
function V(e, t) {
  let n = Rc(e);
  return {
    left: Math.max(0, t.left + n.left),
    right: Math.max(0, t.right - n.right),
    top: Math.max(0, t.top + n.top),
    bottom: Math.max(0, t.bottom - n.bottom),
  };
}
function Bc(e) {
  return e > -1 && e < 1;
}
function Vc(e, t, n, r, i) {
  (Dc(
    `----------------------------------------------------------------------------------`,
  ),
    Dc(`Scrolling Into View (NoTransform):`, t));
  let a = [],
    o = t,
    s = Pc(t),
    c = i ?? Number.MAX_VALUE;
  for (; o;) {
    let e = gc(o);
    e ||= hc(o);
    let t = zc(o),
      n = Pc(e),
      l = V(e, n),
      u = Wc(e),
      d = { element: e, left: 0, top: 0 };
    if (
      (Dc(
        `Checking scroll div`,
        e,
        `scroll y:${u.scrollTop} of ${u.MaxScrollTop()}, x:${u.scrollLeft} of ${u.MaxScrollLeft()}, adjusted =>`,
        l,
        `target => `,
        s,
      ),
      (!r || r == `y`) &&
        _c(e, `y`) &&
        ((d.top = Ic(s, l, t, `y`)),
        (d.top = se(d.top, -u.scrollTop, u.MaxScrollTop() - u.scrollTop)),
        i &&
          ((d.top = Math.min(c, Math.abs(d.top)) * (d.top < 0 ? -1 : 1)),
          (c -= Math.abs(d.top))),
        Dc(`- checked y: ${d.top}`)),
      (!r || r == `x`) &&
        _c(e, `x`) &&
        ((d.left = Ic(s, l, t, `x`)),
        (d.left = se(d.left, -u.scrollLeft, u.MaxScrollLeft() - u.scrollLeft)),
        i &&
          ((d.left = Math.min(c, Math.abs(d.left)) * (d.left < 0 ? -1 : 1)),
          (c -= Math.abs(d.left))),
        Dc(`- checked x: ${d.left}`)),
      a.push(d),
      (i && !c) || !(`ownerDocument` in e))
    )
      break;
    let f = window.getComputedStyle(e);
    if (f.position === `fixed` || f.position === `sticky`) break;
    ((o = e),
      (s = {
        top: s.top - d.top,
        right: s.right - d.left,
        bottom: s.bottom - d.top,
        left: s.left - d.left,
      }));
  }
  let l = !1;
  for (let e of a) {
    if (Bc(e.left) && Bc(e.top)) continue;
    let t = Wc(e.element),
      r = t.scrollTop + e.top,
      i = t.scrollLeft + e.left;
    ((i = se(i, 0, t.MaxScrollLeft())),
      (r = se(r, 0, t.MaxScrollTop())),
      !(Bc(t.scrollLeft - i) && Bc(t.scrollTop - r)) &&
        (t.scrollTo({ left: i, top: r, behavior: n }),
        (l ||= (Dc(`Scrolling:`), !0)),
        Dc(`- ${e.top},${e.left} => ${r}, ${i}, behavior: ${n}`, e.element)));
  }
}
var Hc = class {
  m_element;
  m_fnOriginalScrollTo;
  m_window;
  m_scrollTopTarget = void 0;
  m_scrollLeftTarget = void 0;
  m_animation = void 0;
  constructor(e) {
    `ownerDocument` in e
      ? ((this.m_element = e),
        (this.m_fnOriginalScrollTo = e.scrollTo),
        (this.m_element.scrollTo = (e, t) => {
          typeof e == `number`
            ? this.scrollTo({ left: e, top: t })
            : this.scrollTo(e);
        }))
      : ((this.m_window = e), (this.m_element = e.document.documentElement));
  }
  ResetScrollState() {
    ((this.m_scrollTopTarget = void 0),
      (this.m_scrollLeftTarget = void 0),
      this.m_window || (this.m_element.style.scrollSnapType = ``));
  }
  scrollTo(e) {
    if (e?.behavior != `smooth`)
      ((this.m_animation &&= (this.m_animation.Cancel(), void 0)),
        this.m_window
          ? this.m_window.scrollTo(e)
          : this.m_fnOriginalScrollTo?.apply(this.m_element, [e]),
        this.ResetScrollState());
    else {
      let t = e.left ?? this.scrollLeft,
        n = e.top ?? this.scrollTop,
        r = `sine`;
      if (
        (this.m_animation && (this.m_animation.Cancel(), (r = `linear`)),
        Math.max(
          Math.abs(this.currentScrollTop - n),
          Math.abs(this.currentScrollLeft - t),
        ) > 0)
      ) {
        let e = {
          msDuration: 200,
          timing: r,
          onComplete: this.ResetScrollState,
        };
        if (this.m_window) {
          let r = this.currentScrollLeft,
            i = this.currentScrollTop;
          this.m_animation = new Tc(this.m_window, e, (e) => {
            this.m_window?.scrollTo({
              left: r + (t - r) * e,
              top: i + (n - i) * e,
              behavior: `auto`,
            });
          });
        } else
          ((this.m_element.style.scrollSnapType = `initial`),
            (this.m_animation = new Ec(
              this.m_element,
              { scrollTop: n, scrollLeft: t },
              e,
            )));
        ((this.m_scrollLeftTarget = t),
          (this.m_scrollTopTarget = n),
          this.m_animation.Start());
      }
    }
  }
  get clientWidth() {
    return this.m_window
      ? this.m_window.innerWidth
      : this.m_element.clientWidth;
  }
  get clientHeight() {
    return this.m_window
      ? this.m_window.innerHeight
      : this.m_element.clientHeight;
  }
  get currentScrollLeft() {
    return this.m_window ? this.m_window.scrollX : this.m_element.scrollLeft;
  }
  get currentScrollTop() {
    return this.m_window ? this.m_window.scrollY : this.m_element.scrollTop;
  }
  get scrollLeft() {
    return this.m_scrollLeftTarget ?? this.currentScrollLeft;
  }
  get scrollTop() {
    return this.m_scrollTopTarget ?? this.currentScrollTop;
  }
  get scrollWidth() {
    return this.m_element.scrollWidth;
  }
  get scrollHeight() {
    return this.m_element.scrollHeight;
  }
  MaxScrollTop() {
    return this.scrollHeight - this.clientHeight;
  }
  MaxScrollLeft() {
    return this.scrollWidth - this.clientWidth;
  }
};
S([c], Hc.prototype, `ResetScrollState`, null);
var Uc = new WeakMap();
function Wc(e) {
  let t = Uc.get(e);
  return (t || ((t = new Hc(e)), Uc.set(e, t)), t);
}
function Gc(e) {
  let t = Uc.get(e);
  return t
    ? { scrollLeft: t.scrollLeft, scrollTop: t.scrollTop }
    : { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop };
}
var Kc = new js(`FocusNavigationMovement`),
  qc = Kc.Debug,
  H = (function (e) {
    return (
      (e[(e.NONE = 0)] = `NONE`),
      (e[(e.COLUMN = 1)] = `COLUMN`),
      (e[(e.ROW = 2)] = `ROW`),
      (e[(e.COLUMN_REVERSE = 3)] = `COLUMN_REVERSE`),
      (e[(e.ROW_REVERSE = 4)] = `ROW_REVERSE`),
      (e[(e.GRID = 5)] = `GRID`),
      (e[(e.GEOMETRIC = 6)] = `GEOMETRIC`),
      e
    );
  })({}),
  Jc = (function (e) {
    return (
      (e[(e.FIRST = 0)] = `FIRST`),
      (e[(e.LAST = 1)] = `LAST`),
      (e[(e.MAINTAIN_X = 2)] = `MAINTAIN_X`),
      (e[(e.MAINTAIN_Y = 3)] = `MAINTAIN_Y`),
      (e[(e.PREFERRED_CHILD = 4)] = `PREFERRED_CHILD`),
      e
    );
  })({}),
  Yc = (function (e) {
    return (
      (e[(e.Standard = 0)] = `Standard`),
      (e[(e.NoTransform = 1)] = `NoTransform`),
      (e[(e.NoTransformSparseContent = 2)] = `NoTransformSparseContent`),
      e
    );
  })({}),
  Xc = (function (e) {
    return (
      (e[(e.INVALID = 0)] = `INVALID`),
      (e[(e.FORWARD = 1)] = `FORWARD`),
      (e[(e.BACKWARD = 2)] = `BACKWARD`),
      e
    );
  })({}),
  Zc = class e {
    m_Tree;
    m_Parent;
    m_rgChildren = [];
    m_ActiveChild;
    m_iLastActiveChildIndex = -1;
    m_Properties;
    m_element;
    m_FocusRing;
    m_bChildrenSorted = !1;
    m_bAutoFocusChild = !1;
    m_bMounted = !1;
    m_nDepth;
    m_Focused = m(!1);
    m_FocusWithin = m(!1);
    m_ActionDescriptionsChangedCallbackList = new T();
    m_FocusableIfEmptyAncestor = null;
    m_rgNavigationHandlers = [];
    m_rgFocusHandlers = [];
    constructor(e, t, n) {
      ((this.m_Tree = e),
        (this.m_Parent = t),
        (this.m_FocusRing = n),
        (this.m_nDepth = t ? t.m_nDepth + 1 : 0));
    }
    CreateHandle() {
      return new Qc(this);
    }
    get Tree() {
      return this.m_Tree;
    }
    get NavKey() {
      if (this.m_Properties?.navKey) return this.m_Properties.navKey;
    }
    get Element() {
      return this.m_element;
    }
    get Parent() {
      return this.m_Parent;
    }
    GetNavParentCrossingTrees() {
      return this.m_Parent
        ? this.m_Parent
        : this.m_Tree.GetParentEmbeddedNavTree() && this.Element
          ? (this.Element.__nav_wrapper ?? null)
          : null;
    }
    GetWrappedTree() {
      return null;
    }
    SetProperties(e) {
      let t = !yc(
          this.m_Properties?.actionDescriptionMap,
          e?.actionDescriptionMap,
          Rs,
        ),
        n = this.m_Properties?.focusableIfEmpty,
        r = this.m_Properties?.noFocusRing;
      ((this.m_Properties = e || {}),
        t && this.m_ActionDescriptionsChangedCallbackList.Dispatch(),
        this.m_Properties.focusableIfEmpty && !n
          ? this.PropagateFocusableIfEmptyAncestorToDescendants(this)
          : !this.m_Properties.focusableIfEmpty &&
            n &&
            this.PropagateFocusableIfEmptyAncestorToDescendants(
              this.m_FocusableIfEmptyAncestor,
            ),
        this.m_Properties.noFocusRing && !r && this.BHasFocus()
          ? this.m_FocusRing?.OnBlur(zs.APPLICATION, this, this)
          : !this.m_Properties.noFocusRing &&
            r &&
            this.BHasFocus() &&
            this.m_FocusRing?.OnFocus(zs.APPLICATION, this, this),
        this.m_element && this.RegisterDOMEvents());
    }
    BWantsAutoFocus() {
      return this.m_Properties?.autoFocus || this.m_bAutoFocusChild;
    }
    BWantsPreferredFocus() {
      return this.m_Properties?.preferredFocus;
    }
    BWantsFocusRing() {
      return (
        !this.m_Properties?.noFocusRing ||
        this.m_Tree.Controller.GetShowDebugFocusRing().Value
      );
    }
    GetBoundingRect() {
      return this.m_element?.getBoundingClientRect();
    }
    GetElementForFocusRingMeasure() {
      let e = this.m_element;
      return this.m_Properties?.focusRingSizeElementID
        ? (e?.ownerDocument?.getElementById(
            this.m_Properties.focusRingSizeElementID,
          ) ?? e)
        : e;
    }
    GetBoundingRectForFocusRing() {
      return this.GetElementForFocusRingMeasure()?.getBoundingClientRect();
    }
    GetBorderRadiusForFocusRing() {
      if (!this.m_Properties?.focusRingHasBorderRadius) return;
      let e = this.GetElementForFocusRingMeasure();
      if (!e) return;
      let t = e.ownerDocument?.defaultView?.getComputedStyle(e);
      if (t)
        return {
          borderTopLeftRadius: t.borderTopLeftRadius,
          borderTopRightRadius: t.borderTopRightRadius,
          borderBottomRightRadius: t.borderBottomRightRadius,
          borderBottomLeftRadius: t.borderBottomLeftRadius,
        };
    }
    SetHasFocus(e) {
      this.m_Focused.Set(e);
    }
    SetFocusWithin(e) {
      this.m_FocusWithin.Set(e) &&
        this.m_Properties?.onFocusWithin &&
        this.m_Properties.onFocusWithin(e);
    }
    get SubscribableHasFocus() {
      return this.m_Focused;
    }
    BHasFocus() {
      return this.m_Focused.Value;
    }
    get SubscribableFocusWithin() {
      return this.m_FocusWithin;
    }
    BFocusWithin() {
      return this.m_FocusWithin.Value;
    }
    ForceMeasureFocusRing() {
      this.m_FocusRing?.OnForceMeasureFocusRing();
    }
    get ActionDescriptionChangedCallbackList() {
      return this.m_ActionDescriptionsChangedCallbackList;
    }
    GetActiveActionDescriptions() {
      return this.BuildConsolidatedActionDescriptionMap({});
    }
    BuildConsolidatedActionDescriptionMap(e) {
      let t = this.m_Properties?.actionDescriptionMap;
      if (t)
        for (let n in t) {
          let r = n;
          e[r] === void 0 && (e[r] = t[r]);
        }
      return this.m_Parent
        ? this.m_Parent.BuildConsolidatedActionDescriptionMap(e)
        : this.m_Tree.GetParentEmbeddedNavTree()
          ? this.m_Tree
              .GetParentEmbeddedNavTree()
              .Root.BuildConsolidatedActionDescriptionMap(e)
          : e;
    }
    AddChild(e) {
      (this.m_rgChildren.push(e),
        (this.m_bChildrenSorted = !1),
        this.m_element && this.RegisterDOMEvents(),
        this.m_Properties?.focusableIfEmpty
          ? e.SetFocusableIfEmptyAncestor(this)
          : this.m_FocusableIfEmptyAncestor &&
            e.SetFocusableIfEmptyAncestor(this.m_FocusableIfEmptyAncestor),
        this.m_bMounted &&
          e.BFocusWithin() &&
          (n(
            (!this.m_ActiveChild || this.m_ActiveChild == e) &&
              this.BFocusWithin(),
            `Invalid focus state in AddChild`,
          ),
          this.SetActiveChild(this.m_rgChildren.length - 1)));
    }
    OnMount(e) {
      ((this.m_element = e),
        this.m_Parent
          ? this.m_Parent.AddChild(this)
          : n(this == this.m_Tree.Root, `Only root should have no parent`),
        (this.m_bMounted = !0),
        this.RegisterDOMEvents());
      let t =
          this.m_FocusableIfEmptyAncestor &&
          this.m_FocusableIfEmptyAncestor.BHasFocus(),
        r = this.m_Properties?.autoFocus || t;
      if (this.BWantsAutoFocus() || r) {
        let e = -1;
        (this.m_rgChildren.length &&
          (this.EnsureChildrenSorted(),
          (e = this.m_rgChildren.findIndex((e) => e.BWantsAutoFocus()))),
          (this.m_Properties?.autoFocus || r || e !== -1) &&
            (this.SetActiveChild(e),
            !this.m_Parent || this.m_Parent.m_element
              ? t
                ? this.m_Tree.DeferredFocus.BHasQueuedFocusNode() ||
                  this.m_Tree.DeferredFocus.RequestFocus(
                    this.m_FocusableIfEmptyAncestor,
                    { bFocusDescendant: !0 },
                  )
                : this.Tree.DeferredFocus.RequestFocus(this)
              : (this.m_Parent.m_bAutoFocusChild = !0)));
      } else if (this.m_rgChildren.length) {
        let e = this.m_rgChildren.findIndex((e) => e.BFocusWithin());
        e != -1 &&
          (this.SetActiveChild(e),
          n(
            this.BFocusWithin(),
            `Child has focus, we should be m_bFocusWithin`,
          ));
      }
    }
    DEV_SetDebugPropsOnElement() {}
    OnUnmount() {
      (this.m_Properties?.focusableIfEmpty &&
        this.PropagateFocusableIfEmptyAncestorToDescendants(
          this.m_FocusableIfEmptyAncestor,
        ),
        (this.m_bMounted = !1));
      let e = this.Tree.DeferredFocus.BIsQueuedFocusNode(this);
      ((this.BHasFocus() || e) &&
        (qc(
          `The focused node is unmounting, ${this.m_FocusableIfEmptyAncestor ? `will transfer to retain focus ancestor` : `will blur`}.`,
        ),
        e && this.Tree.DeferredFocus.RequestFocus(null),
        this.m_FocusableIfEmptyAncestor
          ? this.m_FocusableIfEmptyAncestor.OnFocusedDecendantRemoved(this)
          : this.BHasFocus() &&
            this.m_Tree.TransferFocus(zs.APPLICATION, null)),
        this.UnregisterDOMEvents(),
        this.m_Parent
          ? this.m_Parent.RemoveChild(this)
          : n(this == this.m_Tree.Root, `Only root should have no parent`));
    }
    RegisterDOMEvents() {
      (!this.m_rgNavigationHandlers.length &&
        this.m_element &&
        (this.m_rgChildren.length >= 2 ||
          this.m_Properties?.layout != 0 ||
          this.m_Properties.onMoveUp ||
          this.m_Properties.onMoveRight ||
          this.m_Properties.onMoveDown ||
          this.m_Properties.onMoveLeft) &&
        this.m_rgNavigationHandlers.push(
          Ys(this.m_element, this.OnNavigationEvent),
        ),
        (this.m_Properties?.focusable ||
          this.m_Properties?.focusableIfEmpty ||
          this.m_rgChildren.length == 0) &&
          (this.m_rgFocusHandlers.length ||
            (this.m_element?.addEventListener(`focus`, this.OnDOMFocus),
            this.m_element?.addEventListener(`blur`, this.OnDOMBlur),
            this.m_rgFocusHandlers.push(() => {
              (this.m_element?.removeEventListener(`focus`, this.OnDOMFocus),
                this.m_element?.removeEventListener(`blur`, this.OnDOMBlur));
            }))));
    }
    RemoveChild(e) {
      let t = this.m_rgChildren.indexOf(e);
      (n(t !== -1, `Child was not found to remove`),
        t !== -1 &&
          (this.m_ActiveChild == e && (this.m_ActiveChild = void 0),
          this.m_rgChildren.splice(t, 1)));
    }
    UnregisterDOMEvents() {
      (this.m_rgNavigationHandlers.forEach((e) => e()),
        (this.m_rgNavigationHandlers = []),
        this.m_rgFocusHandlers.forEach((e) => e()),
        (this.m_rgFocusHandlers = []));
    }
    GetActiveDescendant() {
      let e = this.GetActiveChild();
      return e ? e.GetActiveDescendant() : this;
    }
    IsValidChildIndex(e) {
      return e >= 0 && e < this.m_rgChildren.length;
    }
    GetActiveChild() {
      return this.m_ActiveChild
        ? this.m_ActiveChild
        : (this.EnsureChildrenSorted(),
          this.IsValidChildIndex(this.m_iLastActiveChildIndex)
            ? this.m_rgChildren[this.m_iLastActiveChildIndex]
            : null);
    }
    GetActiveChildIndex() {
      if (this.m_ActiveChild) {
        if (
          this.IsValidChildIndex(this.m_iLastActiveChildIndex) &&
          this.m_rgChildren[this.m_iLastActiveChildIndex] == this.m_ActiveChild
        )
          return this.m_iLastActiveChildIndex;
        this.m_iLastActiveChildIndex = this.m_rgChildren.indexOf(
          this.m_ActiveChild,
        );
      }
      return this.m_iLastActiveChildIndex;
    }
    EnsureChildrenSorted(e = !1) {
      (!this.m_bChildrenSorted || e) &&
        (this.m_rgChildren.sort((e, t) => {
          let n = e.m_element,
            r = t.m_element;
          if (!n || !n.isConnected) return !r || !r.isConnected ? 0 : 1;
          if (!r || !r.isConnected) return -1;
          let i = n.compareDocumentPosition(r);
          return i & Node.DOCUMENT_POSITION_PRECEDING
            ? 1
            : i & Node.DOCUMENT_POSITION_FOLLOWING
              ? -1
              : 0;
        }),
        this.m_ActiveChild &&
          (this.m_iLastActiveChildIndex = this.m_rgChildren.indexOf(
            this.m_ActiveChild,
          )),
        (this.m_bChildrenSorted = !0));
    }
    GetLastFocusElement() {
      let e = this.GetActiveChild();
      return e ? e.GetLastFocusElement() : this.m_element;
    }
    OnDOMFocus(e) {
      if (!this.BHasFocus()) {
        if (this.GetFocusable() == `children`) {
          let e = this.FindFocusableDescendant();
          if (e && e !== this) {
            (qc(
              `Browser gave node focus but we are marked focusableIfEmpty, transfering focus to descendant.`,
              this.m_element,
              e.m_element,
            ),
              this.m_Tree.TransferFocus(zs.BROWSER, e));
            return;
          }
        }
        this.m_Tree.TransferFocus(zs.BROWSER, this);
      }
    }
    OnDOMBlur(e) {
      this.BHasFocus() &&
        this.m_element?.ownerDocument.hasFocus() &&
        this.m_Tree.TransferFocus(zs.BROWSER, null);
    }
    UpdateParentActiveChild() {
      this.m_Parent &&
        (this.m_Parent.SetActiveChild(this),
        this.m_Parent.UpdateParentActiveChild());
    }
    GetFocusable() {
      let {
        focusable: e,
        focusableIfEmpty: t,
        childFocusDisabled: n,
        fnCanTakeFocus: r,
      } = this.m_Properties;
      return !this.m_bMounted || (r && !r(this))
        ? `none`
        : e || (t && (n || this.m_rgChildren.length == 0))
          ? `self`
          : !n && this.m_rgChildren.length
            ? `children`
            : `none`;
    }
    BTakeFocus(e, t) {
      let n = this.FindFocusableNode(t);
      return this.InternalFocusDescendant(n, e, t);
    }
    FindFocusableNode(e, t) {
      switch (this.GetFocusable()) {
        case `none`:
          return null;
        case `self`:
          return this;
        case `children`:
          return this.FindFocusableDescendant(e, t);
      }
    }
    BChildTakeFocus(e, t) {
      let n = this.FindFocusableDescendant(t);
      return this.InternalFocusDescendant(n, e, t);
    }
    BFocusFirstChild(e) {
      let t = this.FindNextFocusableChildInDirection(-1, 1, z.INVALID);
      return this.InternalFocusDescendant(t, e);
    }
    BFocusLastChild(e) {
      let t = this.FindNextFocusableChildInDirection(
        this.m_rgChildren.length,
        2,
        z.INVALID,
      );
      return this.InternalFocusDescendant(t, e);
    }
    FindFocusableDescendant(e, t) {
      let n = ol(e),
        { focusableIfEmpty: r, childFocusDisabled: i } =
          this.m_Properties ?? {};
      if (i) return null;
      if (this.m_rgChildren.length) {
        this.EnsureChildrenSorted();
        let { navEntryPreferPosition: i, resetNavOnEntry: a } =
            this.m_Properties ?? {},
          o = this.GetActiveChildIndex();
        a && e !== void 0 && (o = -1);
        let s = this.GetLayout();
        this.IsValidChildIndex(o) ||
          (o =
            o >= this.m_rgChildren.length || s == 4 || s == 3 || i == 1
              ? this.m_rgChildren.length - 1
              : 0);
        let c, l;
        if (
          (i == 2 ? (l = `x`) : i == 3 ? (l = `y`) : s == 6 && n && (l = vc[n]),
          (l || t) && n)
        ) {
          let r = this.m_Tree.GetLastFocusedNode();
          if (t || (r && l == vc[n])) {
            let a =
              t ||
              this.AdjustRectForLastMovementOnTangentAxis(
                r.GetBoundingRect(),
                n,
              );
            (qc(
              `Taking focus while preserving ${i && Jc[i]} preserved: ${l} movement: ${n}, node:`,
              a,
            ),
              (c = this.FindClosestFocusableNodeToRect(e, a)));
          } else if (l != vc[n]) {
            let t = this.ComputeRelativeDirection(e, 5),
              n = t == 2 ? this.m_rgChildren.length : -1;
            c = this.FindNextFocusableChildInDirection(n, t, e);
          }
        } else if (i == 4) {
          let t = this.m_rgChildren;
          for (; t.length;) {
            let n = [];
            for (let r of t) {
              if (
                ((c = r.BWantsPreferredFocus()
                  ? r.FindFocusableNode(e)
                  : void 0),
                c)
              )
                return c;
              n.push(...r.m_rgChildren);
            }
            t = n;
          }
        } else
          i == 1 && (c = this.FindNextFocusableChildInDirection(o + 1, 2, e));
        return (
          (c ||= this.FindNextFocusableChildInDirection(o - 1, 1, e)),
          (c ||= this.FindNextFocusableChildInDirection(o, 2, e)),
          c || (r ? this : null)
        );
      }
      return null;
    }
    BVisibleChildTakeFocus(e) {
      let t = this.Element?.ownerDocument?.defaultView ?? window,
        n = { top: 0, left: 0, right: t.innerWidth, bottom: t.innerHeight },
        r = bc(this, n);
      return (
        qc(
          `Focusing visible child, best child match is ${r?.child?.Element?.className} - ${JSON.stringify(r?.visibility)}`,
        ),
        r ? r.child.BTakeFocus(e) : !1
      );
    }
    GetLayout() {
      return this.m_Properties?.layout
        ? this.m_Properties.layout
        : this.m_rgChildren.length < 2
          ? 0
          : al(this.m_element);
    }
    OnNavigationEvent(e) {
      let t = e.detail.button;
      if (this.BTryInternalNavigation(t, e.detail.is_repeat ?? !1)) return !0;
      let {
          onMoveUp: n,
          onMoveRight: r,
          onMoveDown: i,
          onMoveLeft: a,
        } = this.m_Properties ?? {},
        o = !1;
      switch (t) {
        case z.DIR_UP:
          n && (o = n(e.detail, this));
          break;
        case z.DIR_RIGHT:
          r && (o = r(e.detail, this));
          break;
        case z.DIR_DOWN:
          i && (o = i(e.detail, this));
          break;
        case z.DIR_LEFT:
          a && (o = a(e.detail, this));
      }
      return o;
    }
    InternalFocusDescendant(e, t, n) {
      return e ? (this.m_Tree.TransferFocus(t, e, n, !1), !0) : !1;
    }
    BHasFocusableChildInDirection(e, t) {
      let n = this.FindNextFocusableChild(e);
      if (t && n) {
        let e = n.GetWrappedTree();
        if (e && e.GetExcludeFromScrollRegionSearch()) return !1;
        for (let e = n; e && e != this; e = e.m_Parent)
          if (e.m_Properties?.excludeFromScrollRegionSearch) return !1;
      }
      return !!n;
    }
    HasMovementHandler(e) {
      switch (e) {
        case z.DIR_UP:
          return !!this.m_Properties?.onMoveUp;
        case z.DIR_DOWN:
          return !!this.m_Properties?.onMoveDown;
        case z.DIR_LEFT:
          return !!this.m_Properties?.onMoveLeft;
        case z.DIR_RIGHT:
          return !!this.m_Properties?.onMoveRight;
      }
      return !1;
    }
    FindNextFocusableChild(e) {
      let t = this.GetLayout(),
        n = this.ComputeRelativeDirection(e, t);
      if (n == 0 || (this.m_Properties?.focusable && this.BHasFocus()))
        return null;
      if ((this.EnsureChildrenSorted(!0), t == 5))
        return this.FindNextFocusableChildInGrid(
          this.GetActiveChildIndex(),
          n,
          e,
        );
      if (t == 6) return this.FindNextFocusableChildGeometric(n, e);
      let r = this.GetActiveChildIndex();
      return (
        this.IsValidChildIndex(r) ||
          (r = n == 1 ? -1 : this.m_rgChildren.length),
        this.FindNextFocusableChildInDirection(r, n, e)
      );
    }
    BTryInternalNavigation(e, t) {
      qc(
        `Handling navigation event ${z[e]} - ${H[this.GetLayout()]}`,
        this.m_element,
      );
      let n = this.FindNextFocusableChild(e);
      if (!n) return !1;
      let r = ol(e),
        i = this.ComputeRelativeDirection(e, this.GetLayout());
      if (this.GetScrollIntoViewType() == 2 || n.GetScrollIntoViewType() == 2) {
        let e = n.Element?.ownerDocument.defaultView;
        if (e) {
          let a = (r == `y` ? e.innerHeight : e.innerWidth) / (t ? 4.5 : 3.33),
            o = Pc(n.Element),
            s = !1;
          if (
            (r == `y`
              ? i == 1
                ? (s = o.top > e.innerHeight && o.bottom > e.innerHeight + a)
                : i == 2 && (s = o.bottom < 0 && o.top < -a)
              : r == `x` &&
                (i == 1
                  ? (s = o.left > e.innerWidth && o.right > e.innerWidth + a)
                  : i == 2 && (s = o.right < 0 && o.left < -a)),
            s)
          )
            return (
              qc(`Element too far away, scrolling ${a} on ${r} axis `),
              Vc(n.Element, n.Element, `smooth`, r, a),
              !0
            );
        }
      }
      return (this.m_Tree.TransferFocus(zs.GAMEPAD, n, e), !0);
    }
    GetScrollIntoViewType() {
      return this.m_Properties?.scrollIntoViewType !== void 0 &&
        this.m_Properties?.scrollIntoViewType !== null
        ? this.m_Properties.scrollIntoViewType
        : this.m_Parent
          ? this.m_Parent.GetScrollIntoViewType()
          : 0;
    }
    GetRelativeDirection(e) {
      return this.ComputeRelativeDirection(e, this.GetLayout());
    }
    ComputeRelativeDirection(e, t) {
      let n = t == 4 || t == 3;
      switch (t) {
        case 2:
        case 4:
          switch (e) {
            case z.DIR_LEFT:
              return n ? 1 : 2;
            case z.DIR_RIGHT:
              return n ? 2 : 1;
            default:
              return 0;
          }
        case 1:
        case 3:
          switch (e) {
            case z.DIR_UP:
              return n ? 1 : 2;
            case z.DIR_DOWN:
              return n ? 2 : 1;
            default:
              return 0;
          }
        case 5:
        case 6:
          switch (e) {
            case z.DIR_LEFT:
            case z.DIR_UP:
              return n ? 1 : 2;
            case z.DIR_RIGHT:
            case z.DIR_DOWN:
              return n ? 2 : 1;
            default:
              return 0;
          }
        default:
          return 0;
      }
    }
    AdvanceIndex(e, t) {
      return e + (t == 1 ? 1 : -1);
    }
    FindNextFocusableChildInDirection(e, t, n) {
      let r = t == 1 ? 1 : -1;
      for (let t = e + r; t >= 0 && t < this.m_rgChildren.length; t += r) {
        let e = this.m_rgChildren[t].FindFocusableNode(n);
        if (e) return e;
      }
      return null;
    }
    ScanChildren(e, t, n) {
      let r = t == 1 ? 1 : -1;
      for (let t = e; t >= 0 && t < this.m_rgChildren.length; t += r)
        if (n(this.m_rgChildren[t], t)) return t;
      return -1;
    }
    FindNextFocusableChildInGrid(e, t, r) {
      let i = r == z.DIR_UP || r == z.DIR_DOWN,
        a = this.GetLastFocusElement();
      if (!a || a == this.m_element)
        return (
          n(
            !1,
            `No active child for grid navigation`,
            this.m_iLastActiveChildIndex,
            this.m_rgChildren.length,
            a,
          ),
          this.FindFocusableDescendant(r)
        );
      let o = this.GetActiveDescendant().GetBoundingRect();
      if (
        ((r == z.DIR_UP || r == z.DIR_DOWN) &&
          (o = this.AdjustRectForLastMovementOnTangentAxis(o, `y`)),
        i)
      ) {
        let n = e;
        for (; n != -1;) {
          let e = this.ScanChildren(
            this.AdvanceIndex(n, t),
            t,
            (e) => !$c(`y`, o, e.GetBoundingRect()),
          );
          if (e != -1) {
            let n = this.m_rgChildren[e].GetBoundingRect(),
              i = this.FindClosestChildInNextAxiallyAlignedSet(
                `x`,
                t,
                r,
                o,
                e,
                n,
              );
            if (i) return i;
          }
          n = e;
        }
      } else {
        let n = t == 1 ? 1 : -1;
        for (
          let i = this.AdvanceIndex(e, t);
          i >= 0 && i < this.m_rgChildren.length;
          i += n
        ) {
          let e = this.m_rgChildren[i];
          if (!$c(`y`, o, e.GetBoundingRect())) return null;
          let t = e.FindFocusableNode(r);
          if (t) return t;
        }
      }
      return null;
    }
    FindNextFocusableChildGeometric(e, t) {
      let r = this.GetLastFocusElement();
      if (!r || r == this.m_element)
        return (
          n(
            !1,
            `No active child for geometric navigation`,
            this.m_iLastActiveChildIndex,
            this.m_rgChildren.length,
            r,
          ),
          this.FindFocusableDescendant(t)
        );
      let i = ol(t);
      if (!i) return null;
      let a = this.AdjustRectForLastMovementOnTangentAxis(
        this.GetActiveDescendant().GetBoundingRect(),
        i,
      );
      return this.FindClosetChildInDirection(i, a, e, t);
    }
    AdjustRectForLastMovementOnTangentAxis(e, t) {
      let n = this.m_Tree.GetLastFocusedMovementRect(vc[t]);
      return n
        ? t == `x`
          ? { left: e.left, right: e.right, top: n.top, bottom: n.bottom }
          : { left: n.left, right: n.right, top: e.top, bottom: e.bottom }
        : e;
    }
    FindClosestFocusableNodeToRect(e, t) {
      let n = ol(e),
        r = n && vc[n],
        i = [];
      for (let e of this.m_rgChildren) {
        let n = e.GetBoundingRect();
        if (n) {
          let a = mc(t, n),
            o = r ? el(r, t, n) : 0;
          i.push({ child: e, overlap: o, dist: a });
        }
      }
      i.sort((e, t) =>
        e.dist == t.dist ? t.overlap - e.overlap : e.dist - t.dist,
      );
      for (let { child: n } of i) {
        let r = n.FindFocusableNode(e, t);
        if (r) return r;
      }
      return null;
    }
    FindClosetChildInDirection(e, t, n, r) {
      qc(
        `Find child closest to rect, rect is at left ${t.left} top ${t.top} right ${t.right} bottom ${t.bottom}`,
      );
      let i = tl(e, t),
        a = [];
      for (let r of this.m_rgChildren) {
        let o = r.GetBoundingRect();
        if (o) {
          let s = tl(e, o),
            c;
          ((c = n == 1 ? s.min - i.max : i.min - s.max),
            c >= 0 && a.push({ child: r, overlap: el(vc[e], t, o), dist: c }));
        }
      }
      if (
        (a.sort((e, t) => {
          if (e.overlap) {
            if (!t.overlap) return -1;
          } else if (t.overlap) return 1;
          return e.dist - t.dist || t.overlap - e.overlap;
        }),
        Kc.IsDebugEnabled())
      ) {
        let e = a
          .slice(0, 3)
          .map(
            ({ dist: e, overlap: t, child: n }) =>
              `[ node: ${n.m_element?.className} dist: ${e} overlap: ${t} ]`,
          );
        qc(`Found nodes on axis, top 3 (of ${a.length}: ${e.join(`, `)}`);
      }
      for (let { child: e } of a) {
        let n = e.FindFocusableNode(r, t);
        if (n) return n;
      }
      return null;
    }
    FindClosestChildInNextAxiallyAlignedSet(e, t, n, r, i, a) {
      (!i || i < 0) && (i = 0);
      let o = [];
      if (!r) return null;
      let s = rl(r);
      (this.ScanChildren(i, t, (t) => {
        let n = t.GetBoundingRect();
        return n
          ? a && !$c(vc[e], a, n)
            ? !0
            : (o.push({ child: t, overlap: el(e, r, n), dist: nl(e, s, n) }),
              !1)
          : !1;
      }),
        t == 2 && o.reverse(),
        o.sort((e, t) => {
          let n = t.overlap - e.overlap;
          return n == 0 ? e.dist - t.dist : n;
        }));
      for (let { child: e } of o) {
        let t = e.FindFocusableNode(n, r);
        if (t) return t;
      }
      return null;
    }
    GetChildren() {
      return (
        this.EnsureChildrenSorted(),
        [this.m_rgChildren, this.m_iLastActiveChildIndex]
      );
    }
    SetActiveChild(t) {
      t instanceof e
        ? (this.EnsureChildrenSorted(),
          (this.m_ActiveChild = t),
          (this.m_iLastActiveChildIndex = this.m_rgChildren.indexOf(t)))
        : (this.IsValidChildIndex(t) &&
            (this.m_ActiveChild = this.m_rgChildren[t]),
          (this.m_iLastActiveChildIndex = t));
    }
    GetDepth() {
      return this.m_nDepth;
    }
    SetFocusableIfEmptyAncestor(e) {
      ((this.m_FocusableIfEmptyAncestor = e),
        this.m_Properties?.focusableIfEmpty ||
          this.PropagateFocusableIfEmptyAncestorToDescendants(e));
    }
    PropagateFocusableIfEmptyAncestorToDescendants(e) {
      for (let t = 0; t < this.m_rgChildren.length; t++)
        this.m_rgChildren[t].SetFocusableIfEmptyAncestor(e);
    }
    OnFocusedDecendantRemoved(e) {
      this.m_Tree.DeferredFocus.RequestFocus(this, { bFocusDescendant: !0 });
    }
    SetDOMFocusAndScroll(e, t, r, i) {
      (this.UpdateParentActiveChild(),
        this.m_Tree.OnChildActivated(e),
        this.m_Tree.BIsActiveFocus()
          ? (n(
              !this.m_Tree.BUseVirtualFocus(),
              `Virtual focus tree should not have browser focus`,
            ),
            this.m_element?.focus({ preventScroll: !0 }))
          : this.m_Tree.BUseVirtualFocus() ||
            qc(
              `Didn't move focus to element as tree ${this.m_Tree.id} is not active focus tree`,
            ),
        this.m_Tree.BIsActive() && Ac(this, t, e, r, i));
    }
  };
(S([c], Zc.prototype, `OnDOMFocus`, null),
  S([c], Zc.prototype, `OnDOMBlur`, null),
  S([c], Zc.prototype, `OnNavigationEvent`, null));
var Qc = class {
  m_node;
  m_History;
  m_StateHistory;
  constructor(e) {
    this.m_node = e;
  }
  TakeFocus(e) {
    return this.m_node.BTakeFocus(e ? zs.GAMEPAD : zs.APPLICATION, e);
  }
  ParentTakeFocus(e) {
    this.m_node.Parent?.BTakeFocus(e ? zs.GAMEPAD : zs.APPLICATION, e);
  }
  ChildTakeFocus(e) {
    return this.m_node.BChildTakeFocus(e ? zs.GAMEPAD : zs.APPLICATION, e);
  }
  FocusVisibleChild(e) {
    return this.m_node.BVisibleChildTakeFocus(e);
  }
  BHasFocus() {
    return this.m_node.BHasFocus();
  }
  BFocusWithin() {
    return this.m_node.BFocusWithin();
  }
  get NavKey() {
    return this.m_node.NavKey;
  }
  PushState() {
    ((this.m_History ||= new uc(this.m_node)), this.m_History.PushState());
  }
  PopState(e = 0) {
    this.m_History && this.m_History.PopState(e);
  }
  SaveState(e) {
    ((this.m_StateHistory ||= new dc(this.m_node)),
      this.m_StateHistory.SaveState(e));
  }
  RestoreState(e, t = 0) {
    return this.m_StateHistory ? this.m_StateHistory.RestoreState(e, t) : !1;
  }
  GetFocusSnapshot() {
    return cc(this.m_node);
  }
  RestoreFocusSnapshot(e, t = 0) {
    return lc(this.m_node, e, t);
  }
  NavTree() {
    return this.m_node.Tree;
  }
  Node() {
    return this.m_node;
  }
};
function $c(e, t, r, i = 0.001) {
  return e == `x`
    ? t.right > r.left + i && t.left + i < r.right
    : e == `y`
      ? t.bottom > r.top + i && t.top + i < r.bottom
      : (n(!1, `Invalid axis ${e}`), !1);
}
function el(e, t, r) {
  let i;
  return (
    e == `x`
      ? (i = Math.min(t.right, r.right) - Math.max(t.left, r.left))
      : e == `y`
        ? (i = Math.min(t.bottom, r.bottom) - Math.max(t.top, r.top))
        : (n(!1, `Invalid axis ${e}`), (i = 0)),
    i < 0 ? 0 : i
  );
}
function tl(e, t) {
  return e == `x`
    ? { min: t.left, max: t.right }
    : { min: t.top, max: t.bottom };
}
function nl(e, t, n) {
  let r = t[e],
    i = tl(e, n);
  return r < i.min ? i.min - r : r > i.max ? r - i.max : 0;
}
function rl(e) {
  return { x: e.left, y: e.top };
}
var il = {
  OnBlur: () => {},
  OnFocus: () => {},
  OnFocusChange: () => {},
  OnForceMeasureFocusRing: () => {},
};
function al(e) {
  if (!e) return H.NONE;
  let t = e.ownerDocument.defaultView,
    n = t.getComputedStyle(e);
  if (n.display == `flex`)
    switch (n.flexDirection) {
      case `row`:
        return n.flexWrap == `wrap` ? H.GRID : H.ROW;
      case `row-reverse`:
        return H.ROW_REVERSE;
      case `column`:
        return H.COLUMN;
      case `column-reverse`:
        return H.COLUMN_REVERSE;
    }
  else if (n.display == `grid`)
    return n.gridTemplateAreas === `none` ? H.GRID : H.GEOMETRIC;
  else if (e.childElementCount > 0) {
    let r = t.getComputedStyle(e.firstElementChild),
      i = r.float;
    if (
      (i === `inline-start`
        ? ((i = `left`), n.direction === `rtl` && (i = `right`))
        : i === `inline-end` &&
          ((i = `right`), n.direction === `rtl` && (i = `left`)),
      i === `left`)
    )
      return H.ROW;
    if (i === `right`) return H.ROW_REVERSE;
    if (r.display === `inline` || r.display === `inline-block`) return H.GRID;
  }
  return H.COLUMN;
}
function ol(e) {
  switch (e) {
    case z.DIR_UP:
    case z.DIR_DOWN:
      return `y`;
    case z.DIR_LEFT:
    case z.DIR_RIGHT:
      return `x`;
    default:
      return;
  }
}
function sl(e) {
  if (!e) return H.NONE;
  switch (e) {
    case `column`:
      return H.COLUMN;
    case `column-reverse`:
      return H.COLUMN_REVERSE;
    case `row`:
      return H.ROW;
    case `row-reverse`:
      return H.ROW_REVERSE;
    case `grid`:
      return H.GRID;
    case `geometric`:
      return H.GEOMETRIC;
    default:
      return (o(e, `Unhandled flow-children: ${e}`), H.NONE);
  }
}
function cl(e) {
  return {
    ShowVirtualKeyboard: () => {},
    ShowModalKeyboard: () => {},
    SetAsCurrentVirtualKeyboardTarget: () => {},
    HideVirtualKeyboard: () => {},
    DelayHideVirtualKeyboard: () => {},
    BIsActive: () => !1,
    BIsElementValidForInput: () => !1,
  };
}
var ll = I.createContext(cl);
function ul(e, t) {
  let { onTextEntered: n, ...r } = e,
    i = I.useRef(null),
    a = I.useRef({});
  Object.assign(a.current, {
    ...r,
    BIsElementValidForInput: () =>
      i.current && document.activeElement == i.current,
  });
  let o = dl(a.current),
    s = I.useCallback(
      (e) => {
        (document.hasFocus() || document.activeElement != i.current) &&
          (e.currentTarget == i.current
            ? e.detail.focusedNode?.Element != i.current &&
              (o.BIsActive() || o.bInVR) &&
              o.DelayHideVirtualKeyboard()
            : console.warn(
                `keyboard got blur event, but it's not the active element`,
              ));
      },
      [o],
    ),
    c = I.useCallback((e) => !o.bInVR && e.pointerType === `mouse`, [o]),
    l = I.useCallback(
      (e) => {
        c(e) || o.ShowVirtualKeyboard();
      },
      [o, c],
    ),
    u = os(
      (e) => {
        i.current = e;
        let t = [];
        return (
          e &&
            (e.addEventListener(`focus`, o.SetAsCurrentVirtualKeyboardTarget),
            t.push(() =>
              e.removeEventListener(
                `focus`,
                o.SetAsCurrentVirtualKeyboardTarget,
              ),
            ),
            e.addEventListener(`click`, l),
            t.push(() => e.removeEventListener(`click`, l)),
            t.push(Ws(e, o.ShowVirtualKeyboard)),
            t.push(Zs(e, s))),
          () => t.forEach((e) => e())
        );
      },
      [s, l, o],
    );
  return (
    I.useLayoutEffect(
      () => (
        is(t, {
          TakeFocusAndShowKeyboard: (e) => {
            let t = i.current;
            t &&
              (document.activeElement != t && t.focus(),
              !(e && c(e)) && o.ShowVirtualKeyboard());
          },
          HideVirtualKeyboard: () => {
            o.HideVirtualKeyboard();
          },
        }),
        () => is(t, null)
      ),
      [o, t, c],
    ),
    u
  );
}
function dl(e) {
  let t = I.useRef(void 0),
    n = I.useContext(ll);
  return ((t.current ||= n(e || {})), t.current);
}
function fl(e) {
  let {
    onEnterKeyPress: t,
    strEnterKeyLabel: n,
    onKeyboardNavOut: r,
    onKeyboardShow: i,
    onKeyboardFullyVisible: a,
    onTextEntered: o,
    BIsElementValidForInput: s,
    ...c
  } = e;
  return {
    virtualKeyboardProps: {
      onEnterKeyPress: t,
      strEnterKeyLabel: n,
      onKeyboardNavOut: r,
      onKeyboardShow: i,
      onKeyboardFullyVisible: a,
      onTextEntered: o,
      BIsElementValidForInput: s,
    },
    props: c,
  };
}
var pl = I.createContext(void 0);
function ml() {
  return I.useContext(pl);
}
var hl = I.createContext({ focusNavWindow: null, bSupportsFocus: !0 });
function gl() {
  return I.useContext(hl)?.focusNavWindow;
}
function _l(e = !0) {
  return I.useContext(hl)?.bSupportsFocus ?? e;
}
I.forwardRef(function (e, t) {
  let {
      navID: n,
      onActivated: r,
      onDeactivated: i,
      navTreeRef: a,
      enabled: o,
      modal: s,
      virtualFocus: c,
      historyMode: l,
      parentEmbeddedNavTree: u,
      onGlobalButtonDown: d,
      disableFocusClasses: f,
      disabledRoot: p,
      excludeTreeFromScrollRegionSearch: m,
      "flow-children": h,
      ...g
    } = e,
    { elemProps: _, navOptions: v, gamepadEvents: y } = kl(g);
  return ml()
    ? (0, B.jsx)(vl, {
        navID: n,
        onActivated: r,
        onDeactivated: i,
        navTreeRef: a,
        enabled: o,
        modal: s,
        virtualFocus: c,
        historyMode: l,
        parentEmbeddedNavTree: u,
        onGlobalButtonDown: d,
        disableFocusClasses: f,
        disabledRoot: p,
        excludeTreeFromScrollRegionSearch: m,
        "flow-children": h,
        ...v,
        ...y,
        children: (0, B.jsx)(`div`, { ..._, ref: t }),
      })
    : (0, B.jsx)(`div`, { ..._, ref: t });
});
function vl(e) {
  let {
      navID: t,
      onActivated: n,
      onDeactivated: r,
      navTreeRef: i,
      enabled: a = !0,
      modal: o = !1,
      virtualFocus: s = !1,
      historyMode: c,
      children: l,
      parentEmbeddedNavTree: u,
      onGlobalButtonDown: d,
      disableFocusClasses: f = !1,
      disabledRoot: p = !1,
      excludeTreeFromScrollRegionSearch: m = !1,
      "flow-children": h,
      ...g
    } = e,
    { elemProps: _, navOptions: v, gamepadEvents: y } = kl(g),
    { refDiv: b, tree: x } = yl({
      navID: t,
      parentEmbeddedNavTree: u,
      disabledRoot: p,
      enabled: a,
      onGlobalButtonDown: d,
      navTreeRef: i,
      virtualFocus: s,
      modal: o,
      historyMode: c,
      excludeTreeFromScrollRegionSearch: m,
    });
  (Ss(x.OnActivateCallbacks, n),
    Ss(x.OnDeactivateCallbacks, r),
    ic(y, b, x),
    I.useLayoutEffect(() => {
      let e = sl(h);
      x.Root.SetProperties({ ...v, layout: e });
    }));
  let S = as(b, l.props.ref);
  return (0, B.jsx)(xl, {
    tree: p ? null : x,
    disableFocusClasses: f || p,
    children: (0, B.jsx)(Cl.Provider, {
      value: p ? null : x.Root,
      children: I.cloneElement(l, { id: t, "data-react-nav-root": t, ref: S }),
    }),
  });
}
function yl(e) {
  let {
      navID: t,
      parentEmbeddedNavTree: n,
      disabledRoot: r,
      excludeTreeFromScrollRegionSearch: i,
      enabled: a,
      navTreeRef: o,
      onGlobalButtonDown: s,
      ...c
    } = e,
    l = ml(),
    u = gl() || l.GetDefaultContext(),
    d = I.useContext(Cl),
    [f] = I.useState(() =>
      l.NewGamepadNavigationTree(u, t, n ?? d?.Tree, {
        ...c,
        bIsEmbeddedInLegacyTree: !!n,
      }),
    ),
    p = I.useRef(null);
  return (
    f.SetOnGlobalButtonDown(s),
    I.useEffect(() => f.RegisterNavigationItem(f.Root, p.current), [f, p]),
    I.useEffect(() => {
      f.SetIsEnabled(a);
    }, [f, a]),
    I.useEffect(() => {
      f.SetExcludeFromScrollRegionSearch(i);
    }, [f, i]),
    I.useEffect(() => {
      if (!r)
        return l.RegisterGamepadNavigationTree(
          f,
          p.current.ownerDocument.defaultView,
        );
    }, [l, f, r]),
    I.useEffect(() => (is(o, f), () => is(o, null)), [o, f]),
    { refDiv: p, tree: f }
  );
}
var bl = I.createContext({
  bActiveTree: !1,
  bActiveTreeWithinWindow: !1,
  bDisableFocusClasses: !1,
  bIsMounted: !1,
});
function xl(e) {
  let { tree: t, disableFocusClasses: n = !1, children: r } = e,
    [i, a] = I.useState(t?.BIsActive() || !1),
    [o, s] = I.useState(t?.BIsActiveWithinWindow() || !1),
    c = Ts(t?.SubscribableIsMounted) ?? !1;
  I.useEffect(() => {
    if (!t) {
      (a(!1), s(!1));
      return;
    }
    (a(t.BIsActive()), s(t.BIsActiveWithinWindow()));
    let e = t.OnActiveStateChangedCallbacks.Register(() => {
        (a(t.BIsActive()), s(t.BIsActiveWithinWindow()));
      }),
      n = t.OnActiveWithinWindowChangedCallbacks.Register(() =>
        s(t.BIsActiveWithinWindow()),
      );
    return () => {
      (e.Unregister(), n.Unregister());
    };
  }, [t]);
  let l = I.useMemo(
    () => ({
      bActiveTree: i,
      bActiveTreeWithinWindow: o,
      bDisableFocusClasses: n,
      bIsMounted: c,
    }),
    [i, n, o, c],
  );
  return (0, B.jsx)(bl.Provider, { value: l, children: r });
}
function Sl() {
  return I.useContext(bl);
}
var Cl = I.createContext(null),
  wl = I.createContext(il);
function Tl(e, t) {
  let n = I.useRef(null);
  return (
    e &&
      (!n.current || n.current.m_Parent != e) &&
      (n.current = e.Tree.CreateNode(e, t)),
    n.current
  );
}
function El(e) {
  let { navRef: t, ...n } = e,
    r = I.useRef(null),
    i = (0, I.useContext)(Cl),
    a = Tl(i, (0, I.useContext)(wl));
  return (
    I.useLayoutEffect(() => {
      a && a.SetProperties(n);
    }),
    I.useLayoutEffect(() => {
      if (!i) return;
      let e = i.Tree.RegisterNavigationItem(a, r.current);
      return () => {
        e();
      };
    }, [i, a, r]),
    I.useLayoutEffect(() => {
      if (a && t) return (is(t, a.CreateHandle()), () => is(t, null));
    }, [a, t]),
    { ref: r, node: a }
  );
}
function Dl(e) {
  let t = I.useRef(null),
    n = I.useRef(null);
  return (
    I.useEffect(
      () => () => {
        n.current?.();
      },
      [],
    ),
    I.useCallback(
      (r) => {
        t.current !== r &&
          ((t.current = r),
          n.current?.(),
          (n.current = null),
          r &&
            (n.current = Qs(r, (t) =>
              !e || e.GetFocusable() == `none`
                ? !1
                : e.BTakeFocus(void 0, t.detail.button),
            )));
      },
      [e],
    )
  );
}
function Ol(e) {
  let {
      onButtonDown: t,
      onButtonUp: n,
      onOKButton: r,
      onCancelButton: i,
      onSecondaryButton: a,
      onOptionsButton: o,
      onGamepadDirection: s,
      onGamepadFocus: c,
      onGamepadBlur: l,
      onMenuButton: u,
      onOKActionDescription: d,
      onCancelActionDescription: f,
      onSecondaryActionDescription: p,
      onOptionsActionDescription: m,
      onMenuActionDescription: h,
      actionDescriptionMap: g,
      ..._
    } = e,
    v = {};
  return (
    t !== void 0 && (v.onButtonDown = t),
    n !== void 0 && (v.onButtonUp = n),
    r !== void 0 && (v.onOKButton = r),
    i !== void 0 && (v.onCancelButton = i),
    a !== void 0 && (v.onSecondaryButton = a),
    o !== void 0 && (v.onOptionsButton = o),
    u !== void 0 && (v.onMenuButton = u),
    s !== void 0 && (v.onGamepadDirection = s),
    c !== void 0 && (v.onGamepadFocus = c),
    l !== void 0 && (v.onGamepadBlur = l),
    {
      gamepadEvents: v,
      actionDescriptions: ec({
        onOKActionDescription: d,
        onCancelActionDescription: f,
        onSecondaryActionDescription: p,
        onOptionsActionDescription: m,
        onMenuActionDescription: h,
        actionDescriptionMap: g,
      }),
      props: _,
    }
  );
}
function kl(e) {
  let {
      autoFocus: t,
      preferredFocus: n,
      disableNavSounds: r,
      fnCanTakeFocus: i,
      childFocusDisabled: a,
      focusableIfEmpty: o,
      onFocusWithin: s,
      navKey: c,
      noFocusRing: l,
      focusRingSizeElementID: u,
      focusRingHasBorderRadius: d,
      focusable: f,
      navRef: p,
      actionDescriptionMap: m,
      onMoveUp: h,
      onMoveRight: g,
      onMoveDown: _,
      onMoveLeft: v,
      navEntryPreferPosition: y,
      scrollIntoViewWhenChildFocused: b,
      fnScrollIntoViewHandler: x,
      scrollIntoViewType: S,
      resetNavOnEntry: ee,
      scrollRegionToStartOrEnd: te,
      excludeFromScrollRegionSearch: C,
      ...w
    } = e,
    { gamepadEvents: T, actionDescriptions: ne, props: re } = Ol(w);
  return {
    elemProps: re,
    navOptions: {
      autoFocus: t,
      preferredFocus: n,
      disableNavSounds: r,
      fnCanTakeFocus: i,
      childFocusDisabled: a,
      focusableIfEmpty: o,
      onFocusWithin: s,
      navKey: c,
      noFocusRing: l,
      focusRingSizeElementID: u,
      focusRingHasBorderRadius: d,
      focusable: f,
      navRef: p,
      onMoveUp: h,
      onMoveRight: g,
      onMoveDown: _,
      onMoveLeft: v,
      navEntryPreferPosition: y,
      scrollIntoViewWhenChildFocused: b,
      fnScrollIntoViewHandler: x,
      scrollIntoViewType: S,
      resetNavOnEntry: ee,
      scrollRegionToStartOrEnd: te,
      excludeFromScrollRegionSearch: C,
      actionDescriptionMap: { ...m, ...ne },
    },
    gamepadEvents: T,
  };
}
function Al(e) {
  return function (t) {
    let {
        focusClassName: n,
        focusWithinClassName: r,
        bFocusableByDefault: i,
        className: a,
        divRef: o,
        node: s,
        tabIndex: c,
        children: l,
        ...u
      } = t,
      d = _l(),
      f = Ts(s.SubscribableHasFocus) && d,
      p = Ts(s.SubscribableFocusWithin) && d,
      {
        bActiveTree: m,
        bActiveTreeWithinWindow: h,
        bDisableFocusClasses: g,
        bIsMounted: _,
      } = Sl(),
      v = m && !g,
      y = _ && !h && (c !== void 0 || i);
    return I.createElement(
      e,
      {
        ...u,
        className: (0, Os.default)(a, f && v && n, p && v && r),
        tabIndex: y ? -1 : c,
        ref: o,
      },
      l,
    );
  };
}
var jl = Al(`div`);
function Ml(e) {
  return (
    As.PlayNavSound(ks.DefaultOk),
    us(e.currentTarget) && e.currentTarget.click(),
    !0
  );
}
var Nl = I.createContext(void 0);
Nl.Provider;
function Pl(e, t, n, r, i) {
  let {
      elemProps: { focusClassName: a, children: o, "flow-children": s, ...c },
      navOptions: l,
      gamepadEvents: u,
    } = kl(n),
    {
      bFocusableByDefault: d = !0,
      bActivateByDefault: f = !1,
      bDOMElementFocusByDefault: p = d,
    } = i || {};
  l.focusable === void 0 && !c.disabled && d && (l.focusable = !0);
  let { ref: m, node: h } = El({ layout: sl(s), ...l });
  (u.onOKButton ||
    (((`onClick` in c && c.onClick) || (f && (f === !0 || f(c)))) &&
      (u.onOKButton = Ml)),
    l.focusable && !p
      ? (c.tabIndex = c.tabIndex || 0)
      : !l.focusable && p && (c.tabIndex = c.tabIndex ?? -1),
    nc(u, m));
  let g = as(r, m, Dl(h)),
    _ = (0, I.useContext)(Nl)?.Component,
    v = { ...c };
  return (
    `onClick` in c && (v.role ??= `button`),
    h
      ? ((v = {
          ...v,
          divRef: g,
          node: h,
          focusClassName: (0, Os.default)(a, `gpfocus`),
          focusWithinClassName: `gpfocuswithin`,
          bFocusableByDefault: p,
          className: (0, Os.default)(c.className, `Focusable`),
        }),
        (0, B.jsx)(Cl.Provider, {
          value: h,
          children: _
            ? I.createElement(_, { ...v, Component: t }, o)
            : I.createElement(t, v, o),
        }))
      : I.createElement(
          e,
          {
            ...v,
            ref: r,
            className: (0, Os.default)(c.className, `Focusable`),
          },
          o,
        )
  );
}
function Fl(e, t) {
  let n = Al(e);
  return I.forwardRef(function (r, i) {
    return Pl(e, n, r, i, t);
  });
}
function Il(e) {
  let t = Al(e);
  return I.forwardRef(function (n, r) {
    let {
        virtualKeyboardProps: i,
        props: { refKeyboardHandle: a, ...o },
      } = fl(n),
      s = as(r, ul(i, a));
    return Pl(e, t, o, s);
  });
}
function Ll() {
  return I.createRef();
}
(Fl(`div`, { bDOMElementFocusByDefault: !1 }),
  Fl(`button`, { bActivateByDefault: (e) => e.type === `submit` }));
var Rl = Fl(`a`, { bActivateByDefault: !0, bDOMElementFocusByDefault: !1 }),
  zl = I.forwardRef(function (e, t) {
    let { href: n = `#`, ...r } = e;
    return (0, B.jsx)(Rl, { ref: t, href: n, ...r });
  });
(Il(`input`),
  Il(`textarea`),
  Fl(`img`, { bDOMElementFocusByDefault: !1 }),
  Fl(`label`, { bActivateByDefault: !0, bDOMElementFocusByDefault: !1 }),
  Fl(`section`, { bFocusableByDefault: !1 }),
  Fl(`form`, { bFocusableByDefault: !1 }),
  Fl(`summary`, { bActivateByDefault: !0 }),
  Fl(`details`, { bFocusableByDefault: !1 }));
var Bl = I.createContext({ Component: jl });
function U(e) {
  let {
      "flow-children": t,
      onActivate: n,
      onCancel: r,
      focusClassName: i,
      focusWithinClassName: a,
      ...o
    } = e,
    { elemProps: s, navOptions: c, gamepadEvents: l } = kl(o),
    u = {},
    d = sl(t);
  (d != H.NONE && (u.layout = d),
    n && ((s.onClick = s.onClick || n), (l.onOKButton = l.onOKButton || n)),
    l.onOKButton &&
      c.focusable === void 0 &&
      c.focusableIfEmpty === void 0 &&
      (c.focusable = !0),
    r && (l.onCancelButton = l.onCancelButton || r));
  let { ref: f, node: p } = El({ ...u, ...c }),
    m = _l();
  ((s.className = (0, Os.default)(s.className, `Panel`, m && `Focusable`)),
    nc(l, f));
  let h = Dl(p),
    g = as(f, e.ref, h);
  ((!c.focusable && !c.focusableIfEmpty) ||
    (p && p.Tree.BUseVirtualFocus()) ||
    (s.tabIndex = s.tabIndex || 0),
    c.focusable && (n || l.onOKButton) && (s.role ??= `button`));
  let _ = (0, I.useContext)(Bl).Component;
  return (0, B.jsx)(Cl.Provider, {
    value: p,
    children: p
      ? (0, B.jsx)(_, {
          ...s,
          divRef: g,
          node: p,
          focusClassName: (0, Os.default)(i, `gpfocus`),
          focusWithinClassName: (0, Os.default)(a, `gpfocuswithin`),
        })
      : (0, B.jsx)(`div`, { ...s, ref: g }),
  });
}
var W = Object.seal({ onMoveUp: G, onMoveDown: G });
Object.seal({ onMoveRight: G, onMoveLeft: G });
function G(e, t) {
  if (e.is_repeat) return !1;
  let n = t.GetRelativeDirection(e.button);
  return n == Xc.FORWARD
    ? t.BFocusFirstChild(zs.GAMEPAD)
    : n == Xc.BACKWARD && t.BFocusLastChild(zs.GAMEPAD);
}
var K = i({
    Arrow: () => eu,
    ContextMenuHRSeparator: () => nu,
    ContextMenuMouseOverlay: () => Vl,
    ContextMenuPopup: () => Wl,
    ContextMenuPosition: () => Hl,
    ContextMenuSeparator: () => Yl,
    ForceDesktop: () => ru,
    IconContainer: () => tu,
    Label: () => $l,
    MenuSectionHeader: () => Jl,
    NoSeparation: () => Xl,
    PopoutSubMenu: () => iu,
    PopoutSubMenuItems: () => au,
    SubMenu: () => Ql,
    UpperCase: () => Zl,
    active: () => ql,
    contextMenu: () => Ul,
    contextMenuContents: () => Gl,
    contextMenuItem: () => Kl,
    default: () => ou,
    "duration-app-launch": () => q,
  }),
  q = `800ms`,
  Vl = `Xf-QoOsf32Q-`,
  Hl = `vBujnFG7jC4-`,
  Ul = `JFSzUCtMXFw-`,
  Wl = `_75X6HzwBhoc-`,
  Gl = `n2n5yuvfD-s-`,
  Kl = `_76JQCA2LSJ0-`,
  ql = `_1Zkw8Hwe0PE-`,
  Jl = `pju3qtKRy-U-`,
  Yl = `_1PjdoSdI-Ds-`,
  Xl = `_0xElNZgUUhM-`,
  Zl = `AsZnstpsNY8-`,
  Ql = `_14S4-KzfcFY-`,
  $l = `zYoYvSs-1ps-`,
  eu = `NAZVjigYLJU-`,
  tu = `SCDLP7pPJQ0-`,
  nu = `TeCmREWVgIQ-`,
  ru = `avkhmtPZHyI-`,
  iu = `T4z8CIJ1QME-`,
  au = `zBdMjSvgJP0-`,
  ou = {
    "duration-app-launch": `800ms`,
    ContextMenuMouseOverlay: Vl,
    ContextMenuPosition: Hl,
    contextMenu: Ul,
    ContextMenuPopup: Wl,
    contextMenuContents: Gl,
    contextMenuItem: Kl,
    active: ql,
    MenuSectionHeader: Jl,
    ContextMenuSeparator: Yl,
    NoSeparation: Xl,
    UpperCase: Zl,
    SubMenu: Ql,
    Label: $l,
    Arrow: eu,
    IconContainer: tu,
    ContextMenuHRSeparator: nu,
    ForceDesktop: ru,
    PopoutSubMenu: iu,
    PopoutSubMenuItems: au,
  },
  su = I.forwardRef((e, t) => {
    let { className: n, contextMenuStyles: r, disabled: i, ...a } = e;
    return (0, B.jsx)(`div`, {
      ...a,
      ref: t,
      className: C(
        n,
        (r || K).contextMenuItem,
        `contextMenuItem`,
        i && `disabled`,
      ),
    });
  });
su.displayName = `MenuItem`;
function cu(e) {
  return (0, B.jsx)(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    className: `SVGIcon_Button SVGIcon_DownArrowContextMenu`,
    "data-name": `Layer 1`,
    viewBox: `0 0 128 128`,
    x: `0px`,
    y: `0px`,
    ...e,
    children: (0, B.jsx)(`polygon`, {
      points: `50 59.49 13.21 22.89 4.74 31.39 50 76.41 95.26 31.39 86.79 22.89 50 59.49`,
    }),
  });
}
function lu(e) {
  let { color: t = `#FFFFFF`, ...n } = e;
  return (0, B.jsxs)(`svg`, {
    version: `1.1`,
    id: `Layer_2`,
    xmlns: `http://www.w3.org/2000/svg`,
    className: C(`SVGIcon_Button`, `SVGIcon_X_Line`, e.className),
    x: `0px`,
    y: `0px`,
    width: `256px`,
    height: `256px`,
    viewBox: `0 0 256 256`,
    ...n,
    children: [
      (0, B.jsx)(`line`, {
        fill: `none`,
        stroke: t,
        strokeWidth: `45`,
        strokeMiterlimit: `10`,
        x1: `212`,
        y1: `212`,
        x2: `44`,
        y2: `44`,
      }),
      (0, B.jsx)(`line`, {
        fill: `none`,
        stroke: t,
        strokeWidth: `45`,
        strokeMiterlimit: `10`,
        x1: `44`,
        y1: `212`,
        x2: `212`,
        y2: `44`,
      }),
    ],
  });
}
function uu() {
  return (0, B.jsxs)(`svg`, {
    version: `1.1`,
    id: `base`,
    xmlns: `http://www.w3.org/2000/svg`,
    className: `SVGIcon_Button SVGIcon_Maximize`,
    x: `0px`,
    y: `0px`,
    width: `256px`,
    height: `256px`,
    viewBox: `0 0 256 256`,
    children: [
      (0, B.jsx)(`rect`, {
        x: `24`,
        y: `42.167`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `18`,
        strokeMiterlimit: `10`,
        width: `208`,
        height: `171.667`,
      }),
      (0, B.jsx)(`line`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `42`,
        strokeMiterlimit: `10`,
        x1: `24`,
        y1: `54.01`,
        x2: `232`,
        y2: `54.01`,
      }),
    ],
  });
}
function du() {
  return (0, B.jsx)(`svg`, {
    version: `1.1`,
    id: `base`,
    xmlns: `http://www.w3.org/2000/svg`,
    className: `SVGIcon_Button SVGIcon_Minimize`,
    x: `0px`,
    y: `0px`,
    width: `256px`,
    height: `256px`,
    viewBox: `0 0 256 256`,
    children: (0, B.jsx)(`line`, {
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `18`,
      strokeMiterlimit: `10`,
      x1: `24`,
      y1: `209.01`,
      x2: `232`,
      y2: `209.01`,
    }),
  });
}
function fu() {
  return (0, B.jsxs)(`svg`, {
    version: `1.1`,
    id: `Layer_2`,
    xmlns: `http://www.w3.org/2000/svg`,
    className: `SVGIcon_Button SVGIcon_Restore`,
    x: `0px`,
    y: `0px`,
    width: `256px`,
    height: `256px`,
    viewBox: `0 0 256 256`,
    children: [
      (0, B.jsx)(`polyline`, {
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `12`,
        strokeMiterlimit: `10`,
        points: `83,90.861 83,42.167 232,42.167 232,165.14 173,165.14 `,
      }),
      (0, B.jsx)(`rect`, {
        x: `24`,
        y: `90.861`,
        fill: `none`,
        stroke: `currentColor`,
        strokeWidth: `18`,
        strokeMiterlimit: `10`,
        width: `149`,
        height: `122.973`,
      }),
    ],
  });
}
function pu(e, t, n, r = ``, i) {
  let a = e
      .map(
        (e) => `<path ${e.evenOdd ? `fill-rule="evenodd" ` : ``}d="${e.d}"/>`,
      )
      .join(``),
    o = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${n}">${r}<g fill="white"${i ? ` mask="url(#${i})"` : ``}>${a}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(o)}")`;
}
pu(
  [
    {
      d: `M25.4278 43.2456V44.1845H4.21729V43.2456H25.4278ZM23.8378 40.4288H5.8073V42.3066H23.8378V40.4288ZM17.4343 38.3771H20.7699L24.612 29.7202H21.3489L17.4343 31.9455L17.4363 38.377L17.4343 38.3771Z`,
      evenOdd: !0,
    },
    {
      d: `M12.2118 38.3771H8.87618L5.03307 29.7202H9.07046L12.2118 31.9455V38.3771Z`,
    },
    {
      d: `M19.0231 4.20573H25.1627V10.3453L29.3684 14.6842L25.1627 19.0231V25.1627H19.0231L14.6842 29.3684L10.3453 25.1627H4.20573V19.0231L0 14.6842L4.20573 10.3453V4.20573H10.3453L14.6842 0L19.0231 4.20573ZM17.0933 8.87034C15.9436 8.39411 14.6777 8.26919 13.4571 8.51184C12.2363 8.75467 11.1148 9.35458 10.2347 10.2347C9.35458 11.1148 8.75467 12.2363 8.51184 13.4571C8.26919 14.6777 8.39411 15.9436 8.87034 17.0933C9.34661 18.2427 10.1529 19.225 11.1873 19.9163C12.2222 20.6078 13.4395 20.9774 14.6842 20.9774C15.5112 20.9793 16.331 20.8178 17.0954 20.5022C17.8595 20.1866 18.5532 19.7224 19.1378 19.1378C19.7224 18.5532 20.1866 17.8595 20.5022 17.0954C20.8178 16.331 20.9793 15.5112 20.9774 14.6842C20.9774 13.4395 20.6078 12.2222 19.9163 11.1873C19.225 10.1529 18.2427 9.34661 17.0933 8.87034Z`,
      evenOdd: !0,
    },
  ],
  30,
  45,
);
function mu(e, t = !0) {
  return function (n, r, i) {
    let a = i.value;
    i.value = function (...n) {
      let i = this[r + `_DebounceProperties`];
      (i === void 0 &&
        (i = this[r + `_DebounceProperties`] = { hTimer: void 0, nPending: 0 }),
        i.hTimer === void 0
          ? (t ? a.apply(this, n) : (i.nPending += 1),
            (i.hTimer = window.setInterval(() => {
              i.nPending > 0
                ? (a.apply(this, n), (i.nPending = 0))
                : (window.clearInterval(i.hTimer), (i.hTimer = void 0));
            }, e)))
          : (i.nPending += 1));
    };
  };
}
function hu(e, t, n) {
  return Zi.createPortal(
    I.createElement(I.Suspense, { fallback: null }, e),
    t,
    n,
  );
}
var gu = I.createContext(null),
  _u = class extends I.Component {
    static contextType = gu;
    m_navRef = Ll();
    get instance() {
      return this.context.instance;
    }
    componentDidMount() {
      (this.instance.SetLabel(this.props.label),
        this.m_navRef.current?.TakeFocus(),
        is(this.props.refInstance, this.instance));
    }
    componentDidUpdate(e) {
      e.label !== this.props.label &&
        this.context &&
        this.instance.SetLabel(this.props.label);
    }
    HideIfSubmenu() {
      return this.instance.BIsSubMenu() ? (this.instance.HideSelf(), !0) : !1;
    }
    HideMenu() {
      return (
        this.instance.BIsSubMenu()
          ? this.instance.HideSelf()
          : this.instance.Hide(),
        !0
      );
    }
    render() {
      let {
          children: e,
          className: t,
          label: n,
          onCancel: r,
          cancelText: i,
          refInstance: a,
          bForceDesktopPresentation: o,
          footer: s,
          role: c = `menu`,
          labelId: l,
          style: d = {},
          refScrollable: f,
          ...p
        } = this.props,
        m = this.context.styles ?? K,
        h = i ?? u(`#Button_Cancel`);
      if (this.context.presentation == 1 && !o) {
        let i = () => {
          (r && r(), this.instance.Hide());
        };
        return (
          (d.overflowY = this.instance.BIsSubMenuVisible() ? `hidden` : void 0),
          (0, B.jsxs)(U, {
            ...p,
            className: C(
              m.contextMenuContents,
              { [m.hasSubMenu]: this.instance.BIsSubMenuVisible() },
              t,
            ),
            "flow-children": `column`,
            onMoveLeft: this.HideIfSubmenu,
            onCancel: this.instance.BIsSubMenu() ? this.HideMenu : i,
            style: d,
            navEntryPreferPosition: Jc.PREFERRED_CHILD,
            navRef: this.m_navRef,
            ref: f,
            role: c,
            "aria-labelledby": n ? l : void 0,
            ...W,
            children: [
              e,
              n &&
                (0, B.jsx)(`div`, {
                  id: l,
                  style: { display: `none` },
                  children: n,
                }),
              !this.instance.BIsSubMenu() &&
                (0, B.jsxs)(B.Fragment, {
                  children: [
                    (0, B.jsx)(bu, {}),
                    (0, B.jsx)(yu, {
                      className: m.Cancel,
                      onSelected: i,
                      children: h,
                    }),
                    s,
                  ],
                }),
              this.instance.BIsSubMenuVisible() &&
                (0, B.jsx)(`div`, {
                  className: m.contextMenuFade,
                  onClick: () => this.instance.HideSubMenu(),
                }),
            ],
          })
        );
      }
      return (0, B.jsx)(`div`, {
        ref: f,
        style: d,
        ...p,
        className: C(
          {
            [m.contextMenuContents]: !0,
            [m.hasSubMenu]: this.instance.BIsSubMenuVisible(),
            [m.ForceDesktop]: o,
          },
          t,
        ),
        children: e,
      });
    }
  };
(S([c], _u.prototype, `HideIfSubmenu`, null),
  S([c], _u.prototype, `HideMenu`, null),
  (_u = S([Fa], _u)));
function vu(e) {
  let t = I.useId();
  return (0, B.jsx)(_u, { labelId: t, ...e });
}
var yu = class extends I.PureComponent {
  static contextType = gu;
  m_ref = I.createRef();
  m_refDiv = I.createRef();
  get element() {
    return this.m_refDiv.current;
  }
  get instance() {
    return this.context.instance;
  }
  OnClick(e) {
    this.props.disabled
      ? this.context.callbacks?.onDisabledItemSelected &&
        this.context.callbacks.onDisabledItemSelected()
      : (this.props.onClick && this.props.onClick(e),
        !this.props.bInteractableItem &&
          (this.props.onSelected && this.props.onSelected(e),
          this.context && this.instance.ForceHide()));
  }
  OnOKButton(e) {
    this.m_refDiv.current?.click();
  }
  OnMouseEnter(e) {
    this.context.presentation == 0 && this.instance.HideSubMenu();
  }
  Focus() {
    this.m_ref.current
      ? this.m_ref.current.TakeFocus()
      : this.m_refDiv.current && this.m_refDiv.current.focus();
  }
  render() {
    let {
        onSelected: e,
        bInteractableItem: t,
        onMoveRight: n,
        ...r
      } = this.props,
      i = this.context?.styles ?? K;
    return this.context.presentation == 1
      ? (0, B.jsx)(U, {
          noFocusRing: !0,
          preferredFocus: this.props.selected,
          ref: this.m_refDiv,
          navRef: this.m_ref,
          onMouseEnter: this.OnMouseEnter,
          ...r,
          className: C(
            this.props.className,
            i.contextMenuItem,
            `contextMenuItem`,
            this.props.disabled && `disabled`,
            this.props.selected && i.Selected,
            this.props.tone == `positive` && i.Positive,
            this.props.tone == `emphasis` && i.Emphasis,
            this.props.tone == `destructive` && i.Destructive,
          ),
          focusClassName: i.Focused,
          onClick: this.props.disabled ? void 0 : this.OnClick,
          focusable: !this.props.disabled,
          onOKButton: this.OnOKButton,
          onMoveRight: n,
          unselectable: this.props.unselectable,
          role: r.role ?? `menuitem`,
          "aria-selected": this.props.selected,
          children: this.props.children,
        })
      : (0, B.jsx)(su, {
          ref: this.m_refDiv,
          onMouseEnter: this.OnMouseEnter,
          ...r,
          onClick: this.OnClick,
          unselectable: this.props.unselectable,
          className: this.props.className,
          role: r.role ?? `menuitem`,
          "aria-selected": this.props.selected,
          children: this.props.children,
        });
  }
};
(S([c], yu.prototype, `OnClick`, null),
  S([c], yu.prototype, `OnOKButton`, null),
  S([c], yu.prototype, `OnMouseEnter`, null),
  S([c], yu.prototype, `Focus`, null),
  I.PureComponent,
  I.PureComponent);
function bu(e) {
  let t = I.useContext(gu).styles ?? K;
  return (0, B.jsx)(`div`, {
    className: t.ContextMenuSeparator,
    role: `separator`,
  });
}
var xu = class extends I.PureComponent {
  static contextType = gu;
  m_refItem = I.createRef();
  constructor(e) {
    (super(e), (this.state = { bActive: !1 }));
  }
  get instance() {
    return this.context.instance;
  }
  OnSubMenuMouseEnter() {
    this.instance.CancelHideSubMenuTimer();
  }
  OnSubMenuHidden() {
    (this.setState({ bActive: !1 }),
      this.props.bInGamepadUI &&
        this.context.presentation == 1 &&
        this.m_refItem.current &&
        this.m_refItem.current.Focus());
  }
  ShowSubMenu(e) {
    let t = e || this.m_refItem.current.element,
      n = this.instance.ShowSubMenu(t, this.RenderSubMenu);
    return n
      ? (this.setState({ bActive: !0 }),
        n.SetOnHideCallback(this.OnSubMenuHidden),
        !0)
      : !1;
  }
  RenderSubMenu() {
    return (0, B.jsx)(vu, {
      onMouseEnter: this.OnSubMenuMouseEnter,
      label: this.props.label,
      children: this.props.children,
    });
  }
  OnMouseEnter(e) {
    this.context.presentation == 0 && this.ShowSubMenu(e.currentTarget);
  }
  OnClick(e) {
    (this.OnMouseEnter(e),
      this.props.onClick && this.props.onClick(e),
      this.props.bInGamepadUI &&
        this.context.presentation == 1 &&
        this.ShowSubMenu(e.currentTarget));
  }
  render() {
    let {
        label: e,
        selectedWithin: t,
        children: n,
        className: r,
        bInGamepadUI: i,
        ...a
      } = this.props,
      o = this.context.styles ?? K;
    return (0, B.jsxs)(yu, {
      ...a,
      ref: this.m_refItem,
      onClick: this.OnClick,
      selected: t && !this.state.bActive,
      className: C(r, o.SubMenu, this.state.bActive && o.active),
      onMouseEnter: this.OnMouseEnter,
      bInteractableItem: !0,
      onMoveRight: () => this.ShowSubMenu(),
      children: [
        (0, B.jsx)(`div`, { className: o.Label, children: e }),
        (0, B.jsx)(`div`, { className: o.Arrow, children: (0, B.jsx)(cu, {}) }),
      ],
    });
  }
};
(S([c], xu.prototype, `OnSubMenuMouseEnter`, null),
  S([c], xu.prototype, `OnSubMenuHidden`, null),
  S([c], xu.prototype, `ShowSubMenu`, null),
  S([c], xu.prototype, `RenderSubMenu`, null),
  S([c], xu.prototype, `OnMouseEnter`, null),
  S([c], xu.prototype, `OnClick`, null));
var Su = class extends I.Component {
  m_elMenu = void 0;
  m_cReenteranceGuard = 1;
  m_mutationObserver;
  constructor(e) {
    (super(e),
      (this.state = {
        ready: !1,
        menuLeft: void 0,
        menuTop: void 0,
        menuRight: void 0,
        menuBottom: void 0,
        menuWidth: void 0,
        menuHeight: void 0,
        menuMinWidth: void 0,
      }),
      (this.m_mutationObserver = new MutationObserver(this.OnMenuMutation)));
  }
  get parentWin() {
    return (
      this.props.element?.ownerDocument.defaultView || this.props.parentWin
    );
  }
  BindMenuElement(e) {
    (this.props.instance.SetElement(e),
      this.m_elMenu &&
        (this.m_mutationObserver.disconnect(),
        (!this.props.popup || this.props.options.bScreenCoordinates) &&
          this.m_elMenu.ownerDocument.defaultView?.removeEventListener(
            `resize`,
            this.OnWindowResize,
          )),
      e &&
        (this.m_mutationObserver.observe(e, { childList: !0, subtree: !0 }),
        (!this.props.popup || this.props.options.bScreenCoordinates) &&
          e.ownerDocument.defaultView?.addEventListener(
            `resize`,
            this.OnWindowResize,
          )),
      (this.m_elMenu = e || void 0),
      s.IN_CLIENT && this.props.popup && this.m_elMenu
        ? this.m_elMenu.ownerDocument.fonts.ready.then(() => {
            this.PositionMenu();
          })
        : this.PositionMenu(),
      this.state.ready ||
        (this.props.instance.SetTakeFocus(this.TakeFocus.bind(this)),
        this.setState({ ready: !0 }, () => {
          this.props.options?.bSkipFocusWhenReady || this.TakeFocus();
        })));
  }
  OnMenuMutation(e, t) {
    this.PositionMenu();
  }
  OnWindowResize() {
    this.PositionMenu();
  }
  OnBlur(e) {
    if (
      !(e.relatedTarget && ds(e.currentTarget, e.relatedTarget)) &&
      !(
        e.relatedTarget &&
        this.props.instance.BIsElementInMenuHierarchy(e.relatedTarget)
      ) &&
      !this.props.instance.BIsSubMenuVisible() &&
      this.state.ready &&
      this.props.instance.visible
    ) {
      let e = Du() ? 150 : 0;
      this.props.instance.OnCancel(e);
    }
  }
  OnKeyDown(e) {
    e.keyCode == 27 &&
      this.state.ready &&
      (this.props.instance.Hide(), e.preventDefault(), e.stopPropagation());
  }
  componentDidUpdate() {
    this.m_cReenteranceGuard-- > 0
      ? this.PositionMenu()
      : (this.m_cReenteranceGuard = 2);
  }
  TakeFocus() {
    if (
      this.m_elMenu &&
      this.state.ready &&
      this.props.instance.visible &&
      (this.props.popup ||
        !ds(this.m_elMenu, this.m_elMenu.ownerDocument.activeElement))
    ) {
      let e = this.m_elMenu.querySelector(`.ContextMenuAutoFocus`);
      e && e.focus ? e.focus() : this.m_elMenu.focus();
    }
  }
  PositionMenu(e = !1) {
    let t = this.props.options,
      n = this.m_elMenu,
      r = this.props.element;
    if (!n) return;
    let i = this.props.popup != null,
      a = this.parentWin;
    if (!a || (r && a.getComputedStyle(r).display === `none`)) return;
    let o = this.props.clientX,
      s = this.props.clientY,
      c = 0,
      l = 0,
      u = a.innerWidth,
      d = a.innerHeight,
      f = r?.getBoundingClientRect();
    if (i) {
      if (
        (!t.bScreenCoordinates &&
          o !== void 0 &&
          s !== void 0 &&
          ((o += a.screenLeft), (s += a.screenTop)),
        (f &&= ps(a, f)),
        t.targetMonitor)
      )
        ((c = t.targetMonitor.nScreenLeft),
          (l = t.targetMonitor.nScreenTop),
          (u = t.targetMonitor.nScreenWidth),
          (d = t.targetMonitor.nScreenHeight));
      else {
        let e = a.screen,
          t = 0,
          n = 0;
        (e.availLeft && (t = e.availLeft),
          e.availTop && (n = e.availTop),
          (c = t),
          (l = n),
          (u = e.availWidth),
          (d = e.availHeight));
      }
    }
    (t.bOverlapHorizontal || t.bOverlapVertical) && (o = s = void 0);
    let p = n.getBoundingClientRect(),
      m = {
        menuLeft: void 0,
        menuRight: void 0,
        menuTop: void 0,
        menuBottom: void 0,
        menuWidth: void 0,
        menuHeight: void 0,
        menuMinWidth: void 0,
      },
      h = o ?? f.left,
      g = o ?? f.right,
      _ = p.width;
    (t.bMatchWidth && ((_ = g - h), (m.menuWidth = _)),
      t.bGrowToElementWidth && (m.menuMinWidth = Math.max(_, g - h)));
    let v = (t.bOverlapHorizontal ? g : h) - c - _,
      y = v > 0,
      b = c + u - (t.bOverlapHorizontal ? h : g) - _,
      x = b > 0,
      S = t.bPreferPopLeft;
    r?.matches(`:dir(rtl)`) && (S = !S);
    let ee = (S || !x) && y;
    (!y &&
      !x &&
      ((ee = y > x),
      t.bFitToWindow && ((_ += (ee ? v : b) - 8), (m.menuWidth = _))),
      ee
        ? (m.menuRight = u - (t.bOverlapHorizontal ? g : h))
        : (m.menuLeft = t.bOverlapHorizontal ? h : g));
    let te = s ?? f.top,
      C = s ?? f.bottom,
      w = n.scrollHeight;
    t.bMatchHeight && ((w = C - te), (m.menuHeight = w));
    let T = (t.bOverlapVertical ? C : te) - l - w,
      ne = T > 0,
      re = l + d - (t.bOverlapVertical ? te : C) - w,
      ie = re > 0,
      ae = (t.bPreferPopTop || !ie) && ne && !t.bDisablePopTop;
    if (!ne && !ie) {
      let e =
        t.bShiftToFitWindow === void 0
          ? !!t.bFitToWindow && !t.bOverlapHorizontal
          : t.bShiftToFitWindow;
      ((ae = T > re && !t.bDisablePopTop),
        e && (ae ? (m.menuTop = 4) : (m.menuBottom = 4)),
        t.bFitToWindow &&
          (e ? (w = Math.min(w, d - 8)) : (w += ae ? T : re),
          (m.menuHeight = w - 8)));
    }
    (m.menuBottom === void 0 &&
      m.menuTop === void 0 &&
      (ae
        ? (m.menuBottom = d - (t.bOverlapVertical ? C : te))
        : (m.menuTop = t.bOverlapVertical ? te : C)),
      i
        ? ((m.menuHeight ||= p.height),
          (m.menuWidth ||= p.width),
          m.menuBottom &&
            !m.menuTop &&
            ((m.menuTop = d - m.menuBottom - m.menuHeight),
            (m.menuBottom = void 0)),
          m.menuRight &&
            !m.menuLeft &&
            ((m.menuLeft = u - m.menuRight - m.menuWidth),
            (m.menuRight = void 0)))
        : a.getComputedStyle(n).position != `fixed` &&
          (m.menuLeft && (m.menuLeft += a.scrollX),
          m.menuTop && (m.menuTop += a.scrollY),
          m.menuBottom &&
            (m.menuBottom +=
              a.document.body.clientHeight - a.scrollY - a.innerHeight),
          m.menuRight &&
            (m.menuRight +=
              a.document.body.clientWidth - a.scrollX - a.innerWidth)),
      (e ||
        m.menuLeft !== this.state.menuLeft ||
        m.menuRight !== this.state.menuRight ||
        m.menuTop !== this.state.menuTop ||
        m.menuBottom !== this.state.menuBottom ||
        m.menuWidth !== this.state.menuWidth ||
        m.menuHeight !== this.state.menuHeight) &&
        this.setState(m));
  }
  PositionPopupWindow() {
    if (
      this.state.menuLeft === void 0 ||
      this.state.menuTop === void 0 ||
      this.state.menuWidth === void 0 ||
      this.state.menuHeight === void 0
    )
      return;
    let e = this.props.popup?.window,
      t = this.props.options;
    if (t.bScreenCoordinates) {
      let n =
        t.targetMonitor?.flScaleToTargetMonitor ??
        this.parentWin?.devicePixelRatio;
      (e?.SteamClient.Window.MoveTo(
        this.state.menuLeft,
        this.state.menuTop,
        n ?? !0,
      ),
        e?.SteamClient.Window.ResizeTo(
          this.state.menuWidth,
          this.state.menuHeight,
          n ?? !0,
        ));
    } else
      this.parentWin?.SteamClient.Window.GetWindowRestoreDetails().then((t) => {
        let n = this.state.menuLeft - this.parentWin.screenX,
          r = this.state.menuTop - this.parentWin.screenY;
        try {
          e?.SteamClient.Window.PositionWindowRelative(
            t,
            n,
            r,
            this.state.menuWidth,
            this.state.menuHeight,
          );
        } catch (e) {
          console.error(e);
        }
      });
  }
  render() {
    let e = { visibility: this.state.ready ? `visible` : `hidden` };
    (this.props.options.flElementZoom &&
      this.props.options.flElementZoom > 0 &&
      (e.zoom = this.props.options.flElementZoom),
      this.props.popup
        ? (this.PositionPopupWindow(),
          this.state.menuMinWidth !== void 0 &&
            (e.minWidth = Math.floor(this.state.menuMinWidth)))
        : (this.state.menuTop === void 0
            ? this.state.menuBottom !== void 0 &&
              (e.bottom = this.state.menuBottom)
            : (e.top = this.state.menuTop),
          this.state.menuLeft === void 0
            ? this.state.menuRight !== void 0 &&
              (e.right = this.state.menuRight)
            : (e.left = this.state.menuLeft),
          this.state.menuHeight !== void 0 &&
            (e.height = this.state.menuHeight),
          this.state.menuWidth !== void 0 && (e.width = this.state.menuWidth),
          this.state.menuMinWidth !== void 0 &&
            (e.minWidth = this.state.menuMinWidth)));
    let t = this.props.options.strClassName || `JFSzUCtMXFw-`;
    return (
      (this.props.options.bCreateHidden ||
        (this.props.instance.visible && this.state.ready)) &&
        (t += ` visible`),
      this.props.instance.visible && this.state.ready && (t += ` ready`),
      (t += ` ` + Hl),
      this.props.options.bStandalone && (t += ` undefined`),
      (0, B.jsx)(`div`, {
        className: t,
        ref: this.BindMenuElement,
        style: e,
        onBlur: this.OnBlur,
        onKeyDown: this.OnKeyDown,
        tabIndex: 0,
        children: this.props.children,
      })
    );
  }
};
(S([c], Su.prototype, `BindMenuElement`, null),
  S([c, mu(100)], Su.prototype, `OnMenuMutation`, null),
  S([c], Su.prototype, `OnWindowResize`, null),
  S([c], Su.prototype, `OnBlur`, null),
  S([c], Su.prototype, `OnKeyDown`, null),
  (Su = S([Fa], Su)));
function Cu(e) {
  return (0, B.jsx)(`div`, { className: Vl });
}
function wu(e, t) {
  let n = t.createEvent(`HTMLEvents`);
  (n.initEvent(`change`, !0, !1), e.dispatchEvent(n));
}
function Tu(e) {
  let t = [],
    n = ms(e),
    r = n.getSelection(),
    i = r && r.rangeCount > 0 && r.toString().length > 0,
    a = e.target,
    o = !1,
    c = e.clientX,
    l = e.clientY;
  if (
    (a &&
      `tagName` in a &&
      (a.tagName == `INPUT` || a.tagName == `TEXTAREA`) &&
      (o = !0),
    s.IN_CLIENT && o && cs(n, `Browser.GetSpellingSuggestions`))
  ) {
    let [e, ...r] = n.SteamClient.Browser.GetSpellingSuggestions(),
      i = a;
    (i &&
      r.forEach((e, r) => {
        t.push(
          (0, B.jsx)(
            yu,
            {
              onSelected: () => {
                (i.setRangeText(e),
                  wu(i, n.document),
                  i.setSelectionRange(i.selectionEnd, i.selectionEnd),
                  a.focus());
              },
              className: Xl,
              children: e,
            },
            `spelling_${r}_${e}`,
          ),
        );
      }),
      e &&
        cs(n, `Browser.AddWordToDictionary`) &&
        ((e = e.trim()),
        t.push(
          (0, B.jsx)(
            yu,
            {
              onSelected: () => n.SteamClient.Browser.AddWordToDictionary(e),
              children: u(
                `#ContextMenu_AddToDictionary`,
                e.length < 30 ? e : e.substring(0, 30) + `...`,
              ),
            },
            `addtodictionary_${e}`,
          ),
        )));
  }
  if (
    ((n.document.queryCommandEnabled(`cut`) || (i && o)) &&
      t.push(
        (0, B.jsx)(
          yu,
          {
            onSelected: () => {
              n.document.execCommand(`cut`);
            },
            children: u(`#ContextMenu_Cut`),
          },
          `cut`,
        ),
      ),
    (n.document.queryCommandEnabled(`copy`) || i) &&
      t.push(
        (0, B.jsx)(
          yu,
          {
            onSelected: () => {
              n.document.execCommand(`copy`);
            },
            className: Xl,
            children: u(`#ContextMenu_Copy`),
          },
          `copy`,
        ),
      ),
    s.IN_CLIENT &&
      o &&
      cs(n, `Browser.Paste`) &&
      t.push(
        (0, B.jsx)(
          yu,
          {
            onSelected: () => {
              (a.focus(), n.SteamClient.Browser.Paste());
            },
            className: Xl,
            children: u(`#ContextMenu_Paste`),
          },
          `paste`,
        ),
      ),
    s.IN_CLIENT && d()?.DEV_MODE)
  ) {
    let e = [];
    (cs(n, `Browser.OpenDevTools`) &&
      e.push(
        (0, B.jsx)(
          yu,
          {
            onSelected: () => {
              (a.focus(), n.SteamClient.Browser.OpenDevTools());
            },
            children: `Open Dev Tools`,
          },
          `opendevtools`,
        ),
      ),
      cs(n, `Browser.InspectElement`) &&
        e.push(
          (0, B.jsx)(
            yu,
            {
              onSelected: () => {
                (a.focus(), n.SteamClient.Browser.InspectElement(c, l));
              },
              className: Xl,
              children: `Inspect Element`,
            },
            `inspectelement`,
          ),
        ),
      e.length > 0 &&
        (t.push((0, B.jsx)(bu, {}, `devtools-separator`)), t.push(...e)));
  }
  if (t.length)
    Nu((0, B.jsx)(vu, { children: t }), e, { bRootContextMenu: !0 });
  else {
    if (e.shiftKey) return;
    (e.preventDefault(), e.stopPropagation());
  }
}
var Eu = `EnableContextMenuBlurDelay3`;
function Du() {
  return (window.localStorage && window.localStorage.getItem(Eu)) === `true`;
}
var Ou = class e {
  static s_nNextKeyValue = 1;
  m_nKey = null;
  m_ContextMenuManager;
  m_bVisible = !1;
  m_fnTakeFocus;
  m_element;
  m_rctElement;
  m_rctLabel = void 0;
  m_popupContextMenu;
  m_timerHideMenu = 0;
  m_options;
  m_position;
  m_submenu;
  m_parentInstance;
  m_elSubmenuItem = null;
  m_timerHideSubMenu = 0;
  m_fnOnHideCallback;
  constructor(e, t) {
    (Qr(this), (this.m_ContextMenuManager = e), (this.m_rctElement = t));
  }
  get Manager() {
    return this.m_ContextMenuManager;
  }
  get key() {
    return (
      this.m_nKey ?? ((this.m_nKey = e.s_nNextKeyValue), e.s_nNextKeyValue++),
      this.m_nKey
    );
  }
  SetElement(e) {
    this.m_element = e;
  }
  SetPopup(e) {
    this.m_popupContextMenu = e;
  }
  get ReactElement() {
    return this.m_rctElement;
  }
  get label() {
    return this.m_rctLabel;
  }
  get submenu() {
    return this.m_submenu;
  }
  get visible() {
    return this.m_bVisible;
  }
  get options() {
    return this.m_options;
  }
  get position() {
    return this.m_position;
  }
  SetOnHideCallback(e) {
    this.m_fnOnHideCallback = e;
  }
  Show() {
    (this.CancelHideMenuTimer(),
      (this.m_bVisible = !0),
      this.m_ContextMenuManager.ShowMenu(this));
  }
  OnCancel(e = 0) {
    (this.options?.onCancel && this.options.onCancel(), this.Hide(e));
  }
  Hide(e = 0) {
    e > 0
      ? (this.m_timerHideMenu = window.setTimeout(() => {
          ((this.m_timerHideMenu = 0), this.InternalHide());
        }, e))
      : this.InternalHide();
  }
  CancelHideMenuTimer() {
    this.m_timerHideMenu > 0 &&
      (clearTimeout(this.m_timerHideMenu), (this.m_timerHideMenu = 0));
  }
  SetPosition(e, t, n) {
    ((this.m_options = { ...this.m_options, ...n }),
      (this.m_position.clientX = e),
      (this.m_position.clientY = t),
      (this.m_position.options = this.m_options));
  }
  ForceHide() {
    this.InternalHide();
  }
  HideIfNotInFocus() {
    !this.BHasFocus() && !this.BIsFocusInChildHierarchy() && this.Hide();
  }
  InternalHide() {
    (this.CancelHideMenuTimer(),
      this.m_bVisible &&
        ((this.m_bVisible = !1),
        this.InternalHideSubMenu(),
        this.m_fnOnHideCallback && this.m_fnOnHideCallback(),
        this.m_ContextMenuManager.HideMenu(this)));
  }
  SetTakeFocus(e) {
    this.m_fnTakeFocus = e;
  }
  ShowSubMenu(e, t) {
    return this.m_elSubmenuItem == e
      ? (this.CancelHideSubMenuTimer(), this.m_submenu?.TakeFocus(), null)
      : (this.InternalHideSubMenu(),
        (this.m_elSubmenuItem = e),
        (this.m_submenu = new Au(this, t(), e, this.m_options.bForcePopup)),
        this.m_submenu.Show(),
        this.m_submenu);
  }
  CancelHideSubMenuTimer() {
    this.m_timerHideSubMenu > 0 &&
      (clearTimeout(this.m_timerHideSubMenu), (this.m_timerHideSubMenu = 0));
  }
  HideSubMenu() {
    this.m_submenu
      ? this.m_timerHideSubMenu > 0 ||
        (this.m_timerHideSubMenu = window.setTimeout(() => {
          (this.InternalHideSubMenu(), (this.m_timerHideSubMenu = 0));
        }, 150))
      : this.CancelHideSubMenuTimer();
  }
  OnSubMenuDismissed(e) {
    this.m_submenu == e && this.InternalHideSubMenu();
  }
  HideSelf() {
    this.m_parentInstance
      ? this.m_parentInstance.OnSubMenuDismissed(this)
      : this.InternalHide();
  }
  InternalHideSubMenu() {
    (this.CancelHideSubMenuTimer(),
      (this.m_submenu &&=
        (this.m_submenu.m_element &&
          this.BIsFocusInChildHierarchy() &&
          this.TakeFocus(y.k_EWindowBringToFrontAndForceOS),
        (this.m_elSubmenuItem = null),
        this.m_submenu.InternalHide(),
        void 0)));
  }
  TakeFocus(e = y.k_EWindowBringToFrontAndForceOS) {
    (this.m_popupContextMenu && this.m_popupContextMenu.Focus(e),
      this.m_fnTakeFocus && this.m_fnTakeFocus());
  }
  BInternalElementInParentHierarchy(e) {
    return (
      this.m_parentInstance != null &&
      (this.m_parentInstance.BIsChildElement(e) ||
        this.m_parentInstance.BInternalElementInParentHierarchy(e))
    );
  }
  BInternalElementInChildHierarchy(e) {
    return (
      this.m_submenu != null &&
      (this.m_submenu.BIsChildElement(e) ||
        this.m_submenu.BInternalElementInChildHierarchy(e))
    );
  }
  BIsChildElement(e) {
    return this.m_element
      ? ds(this.m_element, e)
      : ds(this.m_popupContextMenu?.root_element, e);
  }
  BHasFocus() {
    return this.m_popupContextMenu
      ? this.m_popupContextMenu.focused
      : ds(this.m_element, this.m_element?.ownerDocument.activeElement);
  }
  BIsFocusInChildHierarchy() {
    return (
      this.m_submenu != null &&
      (this.m_submenu.BHasFocus() || this.m_submenu.BIsFocusInChildHierarchy())
    );
  }
  BIsElementInMenuHierarchy(e) {
    return (
      this.BInternalElementInParentHierarchy(e) ||
      this.BInternalElementInChildHierarchy(e)
    );
  }
  BIsSubMenuVisible() {
    return !!this.m_submenu;
  }
  SetLabel(e) {
    this.m_rctLabel = e;
  }
};
(S([nn], Ou.prototype, `m_bVisible`, void 0),
  S([nn.ref], Ou.prototype, `m_rctLabel`, void 0));
var ku = class extends Ou {
    constructor(e, t, n, r, i, a) {
      (super(e, t),
        (this.m_options = a || {}),
        (this.m_position = {
          element: n,
          clientX: r,
          clientY: i,
          instance: this,
          options: this.m_options,
          fnOnMenuItemSelected: () => {
            this.Hide();
          },
        }));
    }
    Show() {
      super.Show();
    }
    Hide(e = 0) {
      super.Hide(e);
    }
    ForceHide() {
      super.ForceHide();
    }
    BIsSubMenu() {
      return !1;
    }
  },
  Au = class extends Ou {
    constructor(e, t, n, r) {
      (super(e.Manager, t),
        (this.m_parentInstance = e),
        (this.m_options = {
          bOverlapVertical: !0,
          strClassName: e.options.strClassName,
          bFitToWindow: e.options.bFitToWindow,
          bShiftToFitWindow: e.options.bShiftToFitWindow,
          bForcePopup: r,
        }),
        (this.m_position = {
          element: n,
          clientX: void 0,
          clientY: void 0,
          instance: this,
          options: this.m_options,
          fnOnMenuItemSelected: () => {
            this.Hide();
          },
          bSubmenu: !0,
        }));
    }
    Hide() {
      this.m_popupContextMenu
        ? window.setTimeout(() => {
            this.m_parentInstance?.HideIfNotInFocus();
          }, 10)
        : this.m_parentInstance?.Hide();
    }
    ForceHide() {
      this.m_parentInstance?.ForceHide();
    }
    BIsSubMenu() {
      return !0;
    }
  },
  ju = class {
    m_callbacksMenusChanged = new T();
    m_ActiveMenu;
    m_rgActiveSubmenus = [];
    m_setHiddenMenus = new Set();
    constructor() {}
    CreateContextMenuInstance(e, t, n, r, i) {
      let a = new ku(this, e, t, n, r, i);
      return (
        i?.bCreateHidden &&
          (this.m_setHiddenMenus.add(a),
          this.m_callbacksMenusChanged.Dispatch()),
        a
      );
    }
    get OnMenusChanged() {
      return this.m_callbacksMenusChanged;
    }
    HideActiveMenu() {
      (this.m_ActiveMenu?.options.bRetainOnHide
        ? this.m_setHiddenMenus.add(this.m_ActiveMenu)
        : this.m_rgActiveSubmenus.length && (this.m_rgActiveSubmenus = []),
        (this.m_ActiveMenu = void 0));
    }
    get ActiveMenu() {
      return this.m_ActiveMenu;
    }
    GetVisibleMenus() {
      return this.m_ActiveMenu
        ? [this.m_ActiveMenu, ...this.m_rgActiveSubmenus]
        : [];
    }
    GetHiddenMenus() {
      return Array.from(this.m_setHiddenMenus);
    }
    GetAllMenus() {
      let e;
      return (
        (e = this.m_ActiveMenu
          ? [
              this.m_ActiveMenu,
              ...this.m_rgActiveSubmenus,
              ...Array.from(this.m_setHiddenMenus),
            ]
          : [...this.m_rgActiveSubmenus, ...Array.from(this.m_setHiddenMenus)]),
        e.sort((e, t) => e.key - t.key)
      );
    }
    BShouldRenderMouseOverlay() {
      return (
        this.m_ActiveMenu && !this.m_ActiveMenu.options.bDisableMouseOverlay
      );
    }
    ShowMenu(e) {
      if (e.BIsSubMenu()) this.m_rgActiveSubmenus.push(e);
      else {
        if (e == this.m_ActiveMenu) return;
        (this.m_ActiveMenu &&
          (this.m_ActiveMenu.options.bRetainOnHide &&
            this.m_setHiddenMenus.add(this.m_ActiveMenu),
          this.m_ActiveMenu.Hide()),
          (this.m_ActiveMenu = e),
          this.m_setHiddenMenus.delete(e));
      }
      this.m_callbacksMenusChanged.Dispatch();
    }
    HideMenu(e) {
      e.BIsSubMenu()
        ? r(this.m_rgActiveSubmenus, e) &&
          this.m_callbacksMenusChanged.Dispatch()
        : (n(e == this.m_ActiveMenu, `Call to hide inactive menu`),
          e == this.m_ActiveMenu &&
            (this.HideActiveMenu(), this.m_callbacksMenusChanged.Dispatch()));
    }
    ReleaseHiddenMenu(e) {
      this.m_setHiddenMenus.delete(e);
    }
  },
  Mu = new (class {
    m_mapManagers = new WeakMap();
    GetContextMenuManagerFromWindow(e) {
      let t = e?.ownerDocument?.defaultView || window;
      return this.GetContextMenuManager(t);
    }
    GetContextMenuManager(e) {
      let t = this.m_mapManagers.get(e);
      if (!t) {
        let n = e;
        for (; !t && n.opener;)
          ((n = n.opener), (t = this.m_mapManagers.get(n)));
      }
      return (t || ((t = new ju()), this.m_mapManagers.set(e, t)), t);
    }
    SetMenuManager(e, t) {
      (n(
        this.m_mapManagers.get(e) === void 0 || !t || e == window,
        `Stomping CContextMenuManager for ${e.document.title}!`,
      ),
        this.m_mapManagers.set(e, t));
    }
    RegisterChildWindow(e, t) {
      return (
        this.m_mapManagers.set(t, this.GetContextMenuManager(e)),
        () => this.m_mapManagers.delete(t)
      );
    }
  })();
function Nu(e, t, n) {
  let r,
    i,
    a,
    o = t;
  if (o?.preventDefault && o?.stopPropagation) {
    if (o.shiftKey || (o.altKey && !n?.bRootContextMenu)) return null;
    (o.preventDefault(),
      o.stopPropagation(),
      (a = o.currentTarget),
      (r = o.clientX),
      (i = o.clientY));
  } else a = t;
  let s = Mu.GetContextMenuManagerFromWindow(a).CreateContextMenuInstance(
    e,
    a,
    r,
    i,
    n,
  );
  return (s.Show(), n?.bCreateHidden && s.Hide(), s);
}
var Pu = (0, I.createContext)({ ownerWindow: window }),
  Fu = () => (0, I.useContext)(Pu);
function Iu(e) {
  let { ownerWindow: t, children: n } = e,
    r = (0, I.useMemo)(() => ({ ownerWindow: t }), [t]);
  return (0, I.createElement)(Pu.Provider, { value: r }, n);
}
var Lu = { m_unPID: 0, m_nBrowserID: -1 },
  Ru = [],
  zu = 1e3,
  Bu = class {
    m_fnRender;
    m_rgLoadingLinks = [];
    m_doc;
    constructor(e, t, n) {
      if (((this.m_doc = e), (this.m_rgLoadingLinks = []), n))
        for (let e = 0; e < n.length; e++) this.AddLink(n[e], !0);
      else if (e) {
        let t = e.getElementsByTagName(`link`);
        for (let e = 0; e < t.length; e++) {
          let n = t[e];
          this.AddLink(n, !1);
        }
      }
    }
    AddLink(e, t) {
      if (t) {
        let t = !1;
        try {
          (e.sheet && e.sheet.cssRules && e.sheet.cssRules.length != 0) ||
            (t = !0);
        } catch {}
        t &&
          (e.addEventListener(`load`, this.OnLinkLoad),
          this.m_rgLoadingLinks.push(e));
      } else
        (e.addEventListener(`load`, this.OnLinkLoad),
          this.m_rgLoadingLinks.push(e));
    }
    SetTarget(e) {
      ((this.m_fnRender = e),
        this.m_rgLoadingLinks.length == 0 && this.RenderWhenFontsReady());
    }
    RenderWhenFontsReady() {
      let e = this.m_doc?.fonts,
        t = e ? Ru.filter((t) => !e.check(t)) : [];
      if (t.length == 0) {
        this.Render();
        return;
      }
      let n = window.setTimeout(this.Render, zu);
      Promise.all(t.map((t) => e.load(t)))
        .catch((e) =>
          console.warn(`CRenderWhenLinksReady: font load failed`, e),
        )
        .then(() => {
          (window.clearTimeout(n), this.Render());
        });
    }
    Render() {
      (this.m_fnRender?.(), (this.m_fnRender = void 0));
    }
    OnLinkLoad(e) {
      (e.currentTarget.removeEventListener(`load`, this.OnLinkLoad),
        r(this.m_rgLoadingLinks, e.currentTarget),
        this.m_rgLoadingLinks.length == 0 && this.RenderWhenFontsReady());
    }
  };
(S([c], Bu.prototype, `Render`, null),
  S([c], Bu.prototype, `OnLinkLoad`, null));
var Vu = (function (e) {
    return (
      (e[(e.None = 0)] = `None`),
      (e[(e.Minimized = 1)] = `Minimized`),
      (e[(e.Hidden = 2)] = `Hidden`),
      (e[(e.TooltipHint = 4)] = `TooltipHint`),
      (e[(e.NoTaskbarIcon = 8)] = `NoTaskbarIcon`),
      (e[(e.Resizable = 16)] = `Resizable`),
      (e[(e.NoScalePosition = 32)] = `NoScalePosition`),
      (e[(e.NoScaleSize = 64)] = `NoScaleSize`),
      (e[(e.Maximized = 128)] = `Maximized`),
      (e[(e.Composited = 256)] = `Composited`),
      (e[(e.NotFocusable = 512)] = `NotFocusable`),
      (e[(e.FullScreen = 1024)] = `FullScreen`),
      (e[(e.Fullscreen_Exclusive = 2048)] = `Fullscreen_Exclusive`),
      (e[(e.ApplyBrowserScaleToDimensions = 4096)] =
        `ApplyBrowserScaleToDimensions`),
      (e[(e.AlwaysOnTop = 8192)] = `AlwaysOnTop`),
      (e[(e.NoWindowShadow = 16384)] = `NoWindowShadow`),
      (e[(e.NoMinimize = 32768)] = `NoMinimize`),
      (e[(e.PopUpMenuHint = 65536)] = `PopUpMenuHint`),
      (e[(e.IgnoreSavedSize = 131072)] = `IgnoreSavedSize`),
      (e[(e.NoRoundedCorners = 262144)] = `NoRoundedCorners`),
      (e[(e.ForceRoundedCorners = 524288)] = `ForceRoundedCorners`),
      (e[(e.OverrideRedirect = 1048576)] = `OverrideRedirect`),
      (e[(e.IgnoreSteamDisplayScale = 2097152)] = `IgnoreSteamDisplayScale`),
      (e[(e.TransparentParentWindow = 4194304)] = `TransparentParentWindow`),
      (e[(e.DisableDPIScale = 8388608)] = `DisableDPIScale`),
      (e[(e.ForceBrowserVisible = 16777216)] = `ForceBrowserVisible`),
      (e[(e.NoWindowTransitions = 33554432)] = `NoWindowTransitions`),
      (e[(e.StartBelowSplash = 67108864)] = `StartBelowSplash`),
      (e[(e.SharedTexture = 134217728)] = `SharedTexture`),
      e
    );
  })({}),
  Hu = (function (e) {
    return (
      (e[(e.Overlay = 0)] = `Overlay`),
      (e[(e.Notification = 1)] = `Notification`),
      (e[(e.Tooltip = 2)] = `Tooltip`),
      (e[(e.PopupContextMenu = 3)] = `PopupContextMenu`),
      (e[(e.StandaloneContextMenu = 4)] = `StandaloneContextMenu`),
      e
    );
  })({});
function Uu() {
  return re() ? 256 : 0;
}
function Wu(e) {
  let t = 0;
  switch (e) {
    case 0:
      return ((t |= 8192), (t |= 8), (t |= 512), (t |= 4194304), t);
    case 1:
      return (
        (t |= Wu(0)),
        (t |= 16384),
        (t |= 262144),
        (t |= 1048576),
        (t |= 16777216),
        t
      );
    case 2:
      return (
        (t |= Wu(0)), (t |= 262144), (t |= 16384), (t |= 4), (t |= Uu()), t
      );
    case 3:
      return (
        (t |= 8),
        (t |= 262144),
        (t |= 16384),
        (t |= 65536),
        (t |= 4194304),
        (t |= Uu()),
        t
      );
    case 4:
      return (
        (t = 8),
        (t |= 262144),
        (t |= 16384),
        (t |= 1048576),
        (t |= 4194304),
        (t |= Uu()),
        t
      );
  }
}
function Gu() {
  let { ownerWindow: e } = Fu();
  return qu.GetPopupForWindow(e)?.browser_info || Lu;
}
var Ku = class {
  m_strName;
  m_strTitle;
  m_rgParams;
  m_popup;
  m_element;
  m_renderWhenReady;
  m_bCreateHidden;
  m_bCreated = !1;
  m_onCreateRender = null;
  m_bFocused = !1;
  constructor(e, t) {
    (Qr(this),
      n(
        e,
        `Name is required.  This is an internal name, different from title.`,
      ),
      (this.m_strName = e));
    let { title: r, eCreationFlags: i, ...a } = t;
    ((this.m_rgParams = { ...a, eCreationFlags: i ?? 0 }),
      this.m_rgParams.target_browser &&
        (this.m_strName += `_uid` + this.m_rgParams.target_browser.m_unPID),
      (this.m_bCreateHidden = !!(this.m_rgParams.eCreationFlags & 2)),
      (this.m_strTitle = r));
  }
  UpdateParamsBeforeShow(e) {
    return e;
  }
  OnDrop(e) {
    (console.log(`Ignoring drop onto toplevel window`, e),
      e.preventDefault(),
      e.stopPropagation());
  }
  OnDragOver(e) {
    (e.preventDefault(),
      (e.dataTransfer.dropEffect = `none`),
      e.stopPropagation());
  }
  OnMessage(e) {
    (e.data === `window_moved` && this.OnMove(),
      e.data === `window_resized` && this.OnResize(),
      e.data === `popup-created` && this.OnCreateInternal());
  }
  Show(e = y.k_EWindowBringToFrontAndForceOS) {
    let t;
    ((t =
      typeof e == `boolean`
        ? e
          ? y.k_EWindowBringToFrontAndForceOS
          : y.k_EWindowBringToFrontInvalid
        : e),
      window.SteamClient && (this.m_rgParams.eCreationFlags |= 2),
      this.m_rgParams.eCreationFlags & 512 &&
        (t = y.k_EWindowBringToFrontInvalid),
      this.BIsValid() &&
        (this.BIsClosed()
          ? ((this.m_popup = void 0), (this.m_element = void 0))
          : t != y.k_EWindowBringToFrontInvalid && this.Focus(t)));
    let n = qu.GetExistingPopup(this.m_strName);
    if (n && !this.m_rgParams.replace_existing_popup) return;
    this.m_rgParams = this.UpdateParamsBeforeShow(this.m_rgParams);
    let r, i, a;
    (n
      ? ((i = n.m_element),
        (r = n.m_popup),
        (a = n.m_renderWhenReady),
        qu.RemoveTrackedPopup(n),
        n.ReleasePopup(),
        r?.removeEventListener(`beforeunload`, n.OnBeforeUnloadEvent),
        r?.removeEventListener(`unload`, n.OnUnload),
        r?.removeEventListener(`resize`, n.OnResizeEvent),
        r?.removeEventListener(`focus`, this.OnFocusInternal),
        r?.removeEventListener(`blur`, this.OnBlurInternal),
        r?.removeEventListener(`drop`, n.OnDrop),
        r?.removeEventListener(`dragover`, n.OnDragOver),
        r?.removeEventListener(`message`, this.OnMessage))
      : (({ popup: r, element: i } = J.CreatePopup(this.m_strName, {
          ...this.m_rgParams,
          title: this.m_strTitle,
        })),
        (a = new Bu(r?.document, i))),
      r &&
        i &&
        ((r.document.title = this.m_strTitle),
        r.addEventListener(`beforeunload`, this.OnBeforeUnloadEvent),
        r.addEventListener(`unload`, this.OnUnload),
        r.addEventListener(`resize`, this.OnResizeEvent),
        r.addEventListener(`focus`, this.OnFocusInternal),
        r.addEventListener(`blur`, this.OnBlurInternal),
        r.addEventListener(`drop`, this.OnDrop),
        r.addEventListener(`dragover`, this.OnDragOver),
        r.addEventListener(`message`, this.OnMessage),
        s.LANGUAGE &&
          (r.document.documentElement.setAttribute(`lang`, ee() ?? ``),
          b(s.LANGUAGE) &&
            r.document.documentElement.setAttribute(`dir`, `rtl`)),
        (this.m_popup = r),
        (this.m_element = i),
        (this.m_renderWhenReady = a),
        this.m_renderWhenReady?.SetTarget(() => {
          this.m_popup &&
            this.m_element &&
            this.RenderInternal(this.m_popup, this.m_element, t);
        })),
      qu.AddTrackedPopup(this),
      n &&
        (this.OnCreateInternal(),
        t != y.k_EWindowBringToFrontInvalid && this.Focus(t)));
  }
  RemoveEventListeners() {
    (this.window?.removeEventListener(`beforeunload`, this.OnBeforeUnloadEvent),
      this.window?.removeEventListener(`unload`, this.OnUnload),
      this.window?.removeEventListener(`resize`, this.OnResizeEvent),
      this.window?.removeEventListener(`focus`, this.OnFocusInternal),
      this.window?.removeEventListener(`blur`, this.OnBlurInternal),
      this.window?.removeEventListener(`drop`, this.OnDrop),
      this.window?.removeEventListener(`dragover`, this.OnDragOver),
      this.window?.removeEventListener(`message`, this.OnMessage));
  }
  RenderInternal(e, t, n) {
    this.m_bCreated
      ? (this.browser_info &&
          oe(this.browser_info.m_eBrowserType) &&
          (t.ownerDocument.body.className += ` VR`),
        this.Render(e, t),
        this.OnLoad(),
        e?.SteamClient &&
          !this.m_bCreateHidden &&
          (n == y.k_EWindowBringToFrontInvalid
            ? e.SteamClient.Window.ShowWindow()
            : e.SteamClient.Window.BringToFront(n)))
      : (this.m_onCreateRender = () => this.RenderInternal(e, t, n));
  }
  OnCreateInternal() {
    this.m_bCreated ||
      ((this.m_bCreated = !0),
      this.OnCreate(),
      (this.m_onCreateRender &&= (this.m_onCreateRender(), null)));
  }
  OnCreate() {}
  OnResizeEvent() {
    this.OnResize();
  }
  OnBeforeUnloadEvent() {
    this.OnBeforeUnload();
  }
  OnUnload(e) {
    (this.RemoveEventListeners(),
      qu.RemoveTrackedPopup(this),
      this.OnClose(),
      (this.m_popup = void 0));
  }
  get browser_info() {
    return this.m_rgParams.target_browser;
  }
  get window() {
    return this.m_popup;
  }
  get root_element() {
    return this.m_element;
  }
  get title() {
    return this.m_strTitle;
  }
  set title(e) {
    ((this.m_strTitle = e),
      this.m_popup && (this.m_popup.document.title = this.m_strTitle));
  }
  get params() {
    return this.m_rgParams;
  }
  Focus(e = y.k_EWindowBringToFrontAndForceOS) {
    this.m_popup &&
      e != y.k_EWindowBringToFrontInvalid &&
      (cs(this.m_popup, `Window.BringToFront`)
        ? this.m_popup.SteamClient.Window.BringToFront(e)
        : this.m_popup.focus());
  }
  Close() {
    this.m_popup &&
      (cs(this.m_popup, `Window.Close`)
        ? this.m_popup.SteamClient.Window.Close()
        : this.m_popup.close());
  }
  GetName() {
    return this.m_strName;
  }
  BIsValid() {
    return !!this.m_popup;
  }
  BIsClosed() {
    return !this.m_popup || this.m_popup.closed;
  }
  BIsVisible() {
    return !(
      !this.m_popup ||
      this.m_popup.closed ||
      this.m_popup.document.visibilityState != `visible`
    );
  }
  BIsFocused() {
    return this.BIsVisible() && !!this.m_popup?.document.hasFocus();
  }
  OnFocusInternal() {
    (this.m_popup && this.m_popup.document.body.classList.add(`WindowFocus`),
      (this.m_bFocused = !0),
      this.OnFocus());
  }
  OnBlurInternal() {
    (this.m_popup && this.m_popup.document.body.classList.remove(`WindowFocus`),
      (this.m_bFocused = !1),
      this.OnBlur());
  }
  get focused() {
    return this.m_bFocused;
  }
  GetWindowRestoreDetails() {
    return cs(this.m_popup, `Window.GetWindowRestoreDetails`) &&
      !this.m_popup.closed
      ? this.m_popup.SteamClient.Window.GetWindowRestoreDetails()
      : Promise.resolve(``);
  }
  IsMinimized() {
    return cs(this.m_popup, `Window.IsWindowMinimized`) && !this.m_popup.closed
      ? this.m_popup.SteamClient.Window.IsWindowMinimized()
      : Promise.resolve(!1);
  }
  IsMaximized() {
    return cs(this.m_popup, `Window.IsWindowMaximized`) && !this.m_popup.closed
      ? this.m_popup.SteamClient.Window.IsWindowMaximized()
      : Promise.resolve(!1);
  }
  ReleasePopup() {
    (this.OnClose(), (this.m_popup = null));
  }
  OnMove() {}
  OnResize() {
    this.IsMaximized().then((e) => {
      e
        ? this.m_popup?.document.body.classList.add(`Maximized`)
        : this.m_popup?.document.body.classList.remove(`Maximized`);
    });
  }
  OnBeforeUnload() {}
  OnFocus() {}
  OnBlur() {}
  m_rgChildBrowserViews = [];
  get childBrowserViews() {
    return this.m_rgChildBrowserViews;
  }
  RegisterChildBrowserView(e) {
    return (
      this.m_rgChildBrowserViews.push(e),
      {
        Unregister: () =>
          (this.m_rgChildBrowserViews = this.m_rgChildBrowserViews.filter(
            (t) => t != e,
          )),
      }
    );
  }
};
(S([nn], Ku.prototype, `m_bFocused`, void 0),
  S([c], Ku.prototype, `OnMessage`, null),
  S([c], Ku.prototype, `RenderInternal`, null),
  S([c], Ku.prototype, `OnCreateInternal`, null),
  S([c], Ku.prototype, `OnResizeEvent`, null),
  S([c], Ku.prototype, `OnBeforeUnloadEvent`, null),
  S([c], Ku.prototype, `OnUnload`, null),
  S([c], Ku.prototype, `OnFocusInternal`, null),
  S([c], Ku.prototype, `OnBlurInternal`, null),
  S(
    [c],
    class extends Ku {
      m_strSavedDimensionsKey;
      m_strInitialSavedDimensionsKey;
      m_strInitialRestoreDetails;
      m_bExpires;
      constructor(e, t, n, r) {
        (super(e, n), this.SetSavedDimensionsKey(t), (this.m_bExpires = r));
      }
      BIsInOverlay() {
        return (
          this.browser_info &&
          this.browser_info.m_unPID != 0 &&
          this.browser_info.m_nBrowserID != -1
        );
      }
      SetSavedDimensionsKey(e) {
        this.m_strSavedDimensionsKey = e;
      }
      UpdateParamsBeforeShow(e) {
        return (
          this.m_strSavedDimensionsKey &&
          !e.bIgnoreSavedDimensions &&
          !e.strRestoreDetails
            ? ((this.m_strInitialSavedDimensionsKey =
                this.GetSavedDimensionsKey()),
              (e.strRestoreDetails = qu.GetRestoreDetails(
                this.m_strInitialSavedDimensionsKey,
              )))
            : e.strRestoreDetails &&
              ((this.m_strInitialSavedDimensionsKey =
                this.GetSavedDimensionsKey()),
              qu.SetRestoreDetails(
                this.m_strInitialSavedDimensionsKey,
                e.strRestoreDetails,
                this.m_bExpires,
              )),
          e
        );
      }
      OnLoad() {
        this.GetWindowRestoreDetails().then((e) => {
          ((this.m_strInitialRestoreDetails = e), this.OnResizeComplete(e));
        });
      }
      OnMove() {
        (super.OnMove(), this.QueryAndStoreWindowPosition());
      }
      OnResize() {
        (super.OnResize(), this.QueryAndStoreWindowPosition());
      }
      OnResizeComplete(e) {}
      QueryAndStoreWindowPosition() {
        if (this.m_strInitialRestoreDetails) {
          let e = this.GetSavedDimensionsKey();
          this.m_popup?.setTimeout(() => {
            this.GetWindowRestoreDetails().then((t) => {
              let n =
                this.m_rgParams.strRestoreDetails == t &&
                e == this.m_strInitialSavedDimensionsKey;
              this.m_popup &&
                this.m_strSavedDimensionsKey &&
                t &&
                !n &&
                (qu.SetRestoreDetails(e, t, this.m_bExpires),
                (this.m_rgParams.strRestoreDetails = t),
                (this.m_strInitialSavedDimensionsKey = e),
                this.OnResizeComplete(t));
            });
          }, 30);
        }
      }
      OnBeforeUnload() {
        (this.QueryAndStoreWindowPosition(), super.OnBeforeUnload());
      }
      OnClose() {}
      SaveWindowPosition(e) {
        (qu.SetRestoreDetails(this.GetSavedDimensionsKey(), e, !1),
          (this.m_rgParams.strRestoreDetails = e));
      }
    }.prototype,
    `QueryAndStoreWindowPosition`,
    null,
  ));
var J = class {
  m_bShuttingDown = !1;
  m_mapPopups = nn.map([], { deep: !1 });
  m_rgShutdownCallbacks = [];
  m_rgPopupCreatedCallbacks = new T();
  m_rgPopupDestroyedCallbacks = new T();
  m_unCurrentAccountID = 0;
  m_mapRestoreDetails = new Map();
  m_bSaveRequired = !1;
  m_DynamicCSSObserver;
  constructor() {
    if (`addEventListener` in window) {
      window.addEventListener(`beforeunload`, (e) => {
        this.m_bShuttingDown = !0;
        for (let e of this.m_rgShutdownCallbacks) e();
        let t = [];
        this.m_mapPopups.forEach((e) => {
          e.BIsValid() && !e.BIsClosed() && t.push(e);
        });
        for (let e of t)
          (cs(e.window, `Browser.SetShouldExitSteamOnBrowserClosed`) &&
            e.window.SteamClient.Browser.SetShouldExitSteamOnBrowserClosed(!1),
            cs(e.window, `Window.SetHideOnClose`) &&
              e.window.SteamClient.Window.SetHideOnClose(!1),
            e.Close());
        (this.m_bSaveRequired && this.SaveSavedDimensionStore(),
          this.m_mapPopups.clear());
      });
      let e = document.querySelector(`head`);
      (n(e, `Couldn't find head element`),
        e &&
          ((this.m_DynamicCSSObserver = new MutationObserver(() => {
            let e = hs();
            this.m_mapPopups.forEach((t) => {
              vs(t.window.document, e, !1);
            });
          })),
          this.m_DynamicCSSObserver.observe(e, { childList: !0 })));
    }
  }
  BAnyPopupHasFocus() {
    for (let e of this.m_mapPopups.values()) if (e.focused) return !0;
    return !1;
  }
  BAnyMenuHasFocus() {
    for (let e of this.m_mapPopups.values())
      if (e.focused && (e.params.eCreationFlags ?? 0) & 8) return !0;
    return !1;
  }
  SetCurrentLoggedInAccountID(e) {
    this.m_unCurrentAccountID != e &&
      ((this.m_unCurrentAccountID = e),
      e ? this.LoadSavedDimensionStore() : this.ClearSavedDimensionStore());
  }
  AddShutdownCallback(e) {
    this.m_rgShutdownCallbacks.push(e);
  }
  AddPopupCreatedCallback(e) {
    return this.m_rgPopupCreatedCallbacks.Register(e);
  }
  AddPopupDestroyedCallback(e) {
    return this.m_rgPopupDestroyedCallbacks.Register(e);
  }
  AddTrackedPopup(e) {
    (this.m_mapPopups.set(e.GetName(), e),
      e.BIsValid() && this.m_rgPopupCreatedCallbacks.Dispatch(e));
  }
  RemoveTrackedPopup(e) {
    (this.m_rgPopupDestroyedCallbacks.Dispatch(e),
      this.m_mapPopups.delete(e.GetName()));
  }
  GetExistingPopup(e) {
    return this.m_mapPopups.get(e);
  }
  GetPopups() {
    return this.m_mapPopups.values();
  }
  GetPopupForWindow(e) {
    for (let t of this.m_mapPopups.values()) if (t.window === e) return t;
  }
  GetPopupForVROverlayKey(e) {
    if (e)
      return Array.from(this.m_mapPopups.values()).find(
        (t) => t.params.strVROverlayKey == e,
      );
  }
  ClosePopupsOwnedByBrowser(e) {
    this.m_mapPopups.forEach((t) => {
      t.browser_info &&
        t.browser_info.m_nBrowserID == e.m_nBrowserID &&
        t.browser_info.m_unPID == e.m_unPID &&
        t.Close();
    });
  }
  static CreatePopup(e, t) {
    let n = t.dimensions || {},
      r = n.width || 300,
      i = n.height || 300,
      a = t.title,
      o = `width=` + r + `,height=` + i;
    (n.left !== void 0 && (o += `,left=` + n.left),
      n.top !== void 0 && (o += `,top=` + n.top),
      (o += `,resizeable,status=0,toolbar=0,menubar=0,location=0`));
    let s = `about:blank`,
      c = [];
    (c.push(`createflags=` + t.eCreationFlags),
      t.minWidth && c.push(`minwidth=` + t.minWidth),
      t.minHeight && c.push(`minheight=` + t.minHeight),
      t.maxWidth && t.maxWidth != 1 / 0 && c.push(`maxwidth=` + t.maxWidth),
      t.maxHeight && t.maxHeight != 1 / 0 && c.push(`maxheight=` + t.maxHeight),
      t.target_browser
        ? (c.push(`pid=` + t.target_browser.m_unPID),
          c.push(`browser=` + t.target_browser.m_nBrowserID),
          t.target_browser.m_eBrowserType
            ? c.push(`browserType=` + t.target_browser.m_eBrowserType)
            : t.browserType && c.push(`browserType=` + t.browserType),
          t.availscreenwidth &&
            t.availscreenheight &&
            (c.push(`screenavailwidth=` + t.availscreenwidth),
            c.push(`screenavailheight=` + t.availscreenheight)))
        : t.browserType && c.push(`browserType=` + t.browserType),
      t.strVROverlayKey && c.push(`vrOverlayKey=` + t.strVROverlayKey),
      t.strRestoreDetails && c.push(`restoredetails=` + t.strRestoreDetails),
      t.window_opener_id && c.push(`openerid=` + t.window_opener_id),
      t.parent_container_popup_id &&
        c.push(`parentcontainerpopupid=` + t.parent_container_popup_id),
      t.center_on_window &&
        n.left === void 0 &&
        n.top === void 0 &&
        c.push(
          `centerOnBrowserID=` +
            t.center_on_window.SteamClient.Browser.GetBrowserID(),
        ),
      t.strUserAgent && c.push(`useragent=` + t.strUserAgent),
      t.hwndParent && c.push(`hwndParent=` + t.hwndParent),
      t.bPinned && c.push(`pinned=true`),
      t.bModal && c.push(`modal=true`),
      c && (s += `?` + c.join(`&`)));
    let l = (t.owner_window || window).open(s, e, o);
    if (!l)
      return (
        console.error(
          `Failed to create popup, browser/CEF may be blocking popups for "${window.location.origin}"`,
        ),
        {}
      );
    let u = ``;
    t.html_class && (u = `class="${t.html_class}"`);
    let d = ``;
    t.body_class && (d = `class="${t.body_class}"`);
    let f = ``;
    t.body_role && (f = `role="${t.body_role}"`);
    let p = ``;
    t.popup_class && (p = `class="${t.popup_class}"`);
    let m = `<!DOCTYPE html><html ${u}><head><title></title></head><body ${d} ${f}><div id="popup_target" ${p}></div></body></html>`;
    return (
      l.document.write(m),
      (l.document.title = a),
      l.document.close(),
      _s(l, hs()),
      { popup: l, element: l.document.getElementById(`popup_target`) }
    );
  }
  BShuttingDown() {
    return this.m_bShuttingDown;
  }
  GetLocalStorageKey() {
    return `PopupSavedDimensions_` + this.m_unCurrentAccountID;
  }
  LoadSavedDimensionStore() {
    if (!this.m_unCurrentAccountID) return;
    let e = this.GetLocalStorageKey();
    this.m_mapRestoreDetails.clear();
    let t = window.localStorage.getItem(e);
    if (t)
      try {
        let e = JSON.parse(t);
        this.m_mapRestoreDetails = new Map(e);
      } catch {}
  }
  SaveSavedDimensionStore() {
    if (!this.m_unCurrentAccountID || !this.m_bSaveRequired) return;
    let e = this.GetLocalStorageKey(),
      t = JSON.stringify(Array.from(this.m_mapRestoreDetails));
    try {
      (window.localStorage.setItem(e, t), (this.m_bSaveRequired = !1));
    } catch (n) {
      if (`name` in n && n.name == `QuotaExceededError`) {
        console.log(`Quota exceeded`);
        for (let t of Object.keys(window.localStorage))
          t.startsWith(`PopupSavedDimensions_`) &&
            t != e &&
            window.localStorage.removeItem(t);
        (window.localStorage.setItem(e, t), (this.m_bSaveRequired = !1));
      }
    }
  }
  DebouncedSaveSavedDimensionStore() {
    this.SaveSavedDimensionStore();
  }
  ClearSavedDimensionStore() {
    (this.m_mapRestoreDetails?.clear(), (this.m_bSaveRequired = !1));
  }
  GetRestoreDetails(e) {
    if (!this.m_mapRestoreDetails?.has(e)) return ``;
    let t = this.m_mapRestoreDetails.get(e);
    return (
      (t.last_used = Date.now()),
      (this.m_bSaveRequired = !0),
      t.strRestoreDetails
    );
  }
  SetRestoreDetails(e, t, n) {
    if (e) {
      if (t) {
        if (this.m_mapRestoreDetails.size > 50) {
          let e = null,
            t = Date.now();
          for (let n of Array.from(this.m_mapRestoreDetails.keys())) {
            let r = this.m_mapRestoreDetails.get(n);
            r.last_used < t && r.bExpires && ((t = r.last_used), (e = n));
          }
          e && this.m_mapRestoreDetails.delete(e);
        }
        let r = { strRestoreDetails: t, last_used: Date.now(), bExpires: n };
        this.m_mapRestoreDetails.set(e, r);
      } else this.m_mapRestoreDetails.delete(e);
      ((this.m_bSaveRequired = !0),
        this.m_bShuttingDown
          ? this.SaveSavedDimensionStore()
          : this.DebouncedSaveSavedDimensionStore());
    }
  }
};
S([c, mu(100)], J.prototype, `DebouncedSaveSavedDimensionStore`, null);
var qu = new J();
window.g_PopupManager = qu;
var Ju = I.createContext(null);
function Yu(e) {
  let {
      refContextMenuManager: t,
      bRegisterMenuManager: n = !0,
      children: r,
    } = e,
    i = Fu()?.ownerWindow || window,
    a = I.useRef(void 0);
  return (
    (a.current ||= new ju()),
    I.useLayoutEffect(() => {
      if (n)
        return (
          Mu.SetMenuManager(i, a.current), () => Mu.SetMenuManager(i, void 0)
        );
    }, [i, n]),
    I.useLayoutEffect(() => (is(t, a.current), () => is(t, void 0)), [t]),
    (0, B.jsx)(Ju.Provider, { value: a.current, children: r })
  );
}
function Xu() {
  return I.useContext(Ju);
}
var Zu = null;
try {
  Zu = new WebAssembly.Instance(
    new WebAssembly.Module(
      new Uint8Array([
        0, 97, 115, 109, 1, 0, 0, 0, 1, 13, 2, 96, 0, 1, 127, 96, 4, 127, 127,
        127, 127, 1, 127, 3, 7, 6, 0, 1, 1, 1, 1, 1, 6, 6, 1, 127, 1, 65, 0, 11,
        7, 50, 6, 3, 109, 117, 108, 0, 1, 5, 100, 105, 118, 95, 115, 0, 2, 5,
        100, 105, 118, 95, 117, 0, 3, 5, 114, 101, 109, 95, 115, 0, 4, 5, 114,
        101, 109, 95, 117, 0, 5, 8, 103, 101, 116, 95, 104, 105, 103, 104, 0, 0,
        10, 191, 1, 6, 4, 0, 35, 0, 11, 36, 1, 1, 126, 32, 0, 173, 32, 1, 173,
        66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 126, 34, 4,
        66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0, 173, 32,
        1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134, 132, 127,
        34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126, 32, 0,
        173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66, 32, 134,
        132, 128, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36, 1, 1, 126,
        32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3, 173, 66,
        32, 134, 132, 129, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167, 11, 36,
        1, 1, 126, 32, 0, 173, 32, 1, 173, 66, 32, 134, 132, 32, 2, 173, 32, 3,
        173, 66, 32, 134, 132, 130, 34, 4, 66, 32, 135, 167, 36, 0, 32, 4, 167,
        11,
      ]),
    ),
    {},
  ).exports;
} catch {}
function Y(e, t, n) {
  ((this.low = e | 0), (this.high = t | 0), (this.unsigned = !!n));
}
(Y.prototype.__isLong__,
  Object.defineProperty(Y.prototype, "__isLong__", { value: !0 }));
function Qu(e) {
  return (e && e.__isLong__) === !0;
}
function $u(e) {
  var t = Math.clz32(e & -e);
  return e ? 31 - t : t;
}
Y.isLong = Qu;
var ed = {},
  td = {};
function nd(e, t) {
  var n, r, i;
  return t
    ? ((e >>>= 0),
      (i = 0 <= e && e < 256) && ((r = td[e]), r)
        ? r
        : ((n = X(e, 0, !0)), i && (td[e] = n), n))
    : ((e |= 0),
      (i = -128 <= e && e < 128) && ((r = ed[e]), r)
        ? r
        : ((n = X(e, e < 0 ? -1 : 0, !1)), i && (ed[e] = n), n));
}
Y.fromInt = nd;
function rd(e, t) {
  if (isNaN(e)) return t ? md : pd;
  if (t) {
    if (e < 0) return md;
    if (e >= ud) return yd;
  } else {
    if (e <= -dd) return Z;
    if (e + 1 >= dd) return vd;
  }
  return e < 0 ? rd(-e, t).neg() : X((e % ld) | 0, (e / ld) | 0, t);
}
Y.fromNumber = rd;
function X(e, t, n) {
  return new Y(e, t, n);
}
Y.fromBits = X;
var id = Math.pow;
function ad(e, t, n) {
  if (e.length === 0) throw Error(`empty string`);
  if (
    (typeof t == `number` ? ((n = t), (t = !1)) : (t = !!t),
    e === `NaN` || e === `Infinity` || e === `+Infinity` || e === `-Infinity`)
  )
    return t ? md : pd;
  if (((n ||= 10), n < 2 || 36 < n)) throw RangeError(`radix`);
  var r;
  if ((r = e.indexOf(`-`)) > 0) throw Error(`interior hyphen`);
  if (r === 0) return ad(e.substring(1), t, n).neg();
  for (var i = rd(id(n, 8)), a = pd, o = 0; o < e.length; o += 8) {
    var s = Math.min(8, e.length - o),
      c = parseInt(e.substring(o, o + s), n);
    if (s < 8) {
      var l = rd(id(n, s));
      a = a.mul(l).add(rd(c));
    } else ((a = a.mul(i)), (a = a.add(rd(c))));
  }
  return ((a.unsigned = t), a);
}
Y.fromString = ad;
function od(e, t) {
  return typeof e == `number`
    ? rd(e, t)
    : typeof e == `string`
      ? ad(e, t)
      : X(e.low, e.high, typeof t == `boolean` ? t : e.unsigned);
}
Y.fromValue = od;
var sd = 65536,
  cd = 1 << 24,
  ld = sd * sd,
  ud = ld * ld,
  dd = ud / 2,
  fd = nd(cd),
  pd = nd(0);
Y.ZERO = pd;
var md = nd(0, !0);
Y.UZERO = md;
var hd = nd(1);
Y.ONE = hd;
var gd = nd(1, !0);
Y.UONE = gd;
var _d = nd(-1);
Y.NEG_ONE = _d;
var vd = X(-1, 2147483647, !1);
Y.MAX_VALUE = vd;
var yd = X(-1, -1, !0);
Y.MAX_UNSIGNED_VALUE = yd;
var Z = X(0, -2147483648, !1);
Y.MIN_VALUE = Z;
var Q = Y.prototype;
((Q.toInt = function () {
  return this.unsigned ? this.low >>> 0 : this.low;
}),
  (Q.toNumber = function () {
    return this.unsigned
      ? (this.high >>> 0) * ld + (this.low >>> 0)
      : this.high * ld + (this.low >>> 0);
  }),
  (Q.toString = function (e) {
    if (((e ||= 10), e < 2 || 36 < e)) throw RangeError(`radix`);
    if (this.isZero()) return `0`;
    if (this.isNegative()) {
      if (this.eq(Z)) {
        var t = rd(e),
          n = this.div(t),
          r = n.mul(t).sub(this);
        return n.toString(e) + r.toInt().toString(e);
      }
      return `-` + this.neg().toString(e);
    }
    for (var i = rd(id(e, 6), this.unsigned), a = this, o = ``; ;) {
      var s = a.div(i),
        c = (a.sub(s.mul(i)).toInt() >>> 0).toString(e);
      if (((a = s), a.isZero())) return c + o;
      for (; c.length < 6;) c = `0` + c;
      o = `` + c + o;
    }
  }),
  (Q.getHighBits = function () {
    return this.high;
  }),
  (Q.getHighBitsUnsigned = function () {
    return this.high >>> 0;
  }),
  (Q.getLowBits = function () {
    return this.low;
  }),
  (Q.getLowBitsUnsigned = function () {
    return this.low >>> 0;
  }),
  (Q.getNumBitsAbs = function () {
    if (this.isNegative()) return this.eq(Z) ? 64 : this.neg().getNumBitsAbs();
    for (
      var e = this.high == 0 ? this.low : this.high, t = 31;
      t > 0 && !(e & (1 << t));
      t--
    );
    return this.high == 0 ? t + 1 : t + 33;
  }),
  (Q.isSafeInteger = function () {
    var e = this.high >> 21;
    return (
      !e ||
      (!this.unsigned && e === -1 && (this.low !== 0 || this.high !== -2097152))
    );
  }),
  (Q.isZero = function () {
    return this.high === 0 && this.low === 0;
  }),
  (Q.eqz = Q.isZero),
  (Q.isNegative = function () {
    return !this.unsigned && this.high < 0;
  }),
  (Q.isPositive = function () {
    return this.unsigned || this.high >= 0;
  }),
  (Q.isOdd = function () {
    return (this.low & 1) == 1;
  }),
  (Q.isEven = function () {
    return !(this.low & 1);
  }),
  (Q.equals = function (e) {
    return (
      Qu(e) || (e = od(e)),
      this.unsigned !== e.unsigned &&
      this.high >>> 31 == 1 &&
      e.high >>> 31 == 1
        ? !1
        : this.high === e.high && this.low === e.low
    );
  }),
  (Q.eq = Q.equals),
  (Q.notEquals = function (e) {
    return !this.eq(e);
  }),
  (Q.neq = Q.notEquals),
  (Q.ne = Q.notEquals),
  (Q.lessThan = function (e) {
    return this.comp(e) < 0;
  }),
  (Q.lt = Q.lessThan),
  (Q.lessThanOrEqual = function (e) {
    return this.comp(e) <= 0;
  }),
  (Q.lte = Q.lessThanOrEqual),
  (Q.le = Q.lessThanOrEqual),
  (Q.greaterThan = function (e) {
    return this.comp(e) > 0;
  }),
  (Q.gt = Q.greaterThan),
  (Q.greaterThanOrEqual = function (e) {
    return this.comp(e) >= 0;
  }),
  (Q.gte = Q.greaterThanOrEqual),
  (Q.ge = Q.greaterThanOrEqual),
  (Q.compare = function (e) {
    if ((Qu(e) || (e = od(e)), this.eq(e))) return 0;
    var t = this.isNegative(),
      n = e.isNegative();
    return t && !n
      ? -1
      : !t && n
        ? 1
        : this.unsigned
          ? e.high >>> 0 > this.high >>> 0 ||
            (e.high === this.high && e.low >>> 0 > this.low >>> 0)
            ? -1
            : 1
          : this.sub(e).isNegative()
            ? -1
            : 1;
  }),
  (Q.comp = Q.compare),
  (Q.negate = function () {
    return !this.unsigned && this.eq(Z) ? Z : this.not().add(hd);
  }),
  (Q.neg = Q.negate),
  (Q.add = function (e) {
    Qu(e) || (e = od(e));
    var t = this.high >>> 16,
      n = this.high & 65535,
      r = this.low >>> 16,
      i = this.low & 65535,
      a = e.high >>> 16,
      o = e.high & 65535,
      s = e.low >>> 16,
      c = e.low & 65535,
      l = 0,
      u = 0,
      d = 0,
      f = 0;
    return (
      (f += i + c),
      (d += f >>> 16),
      (f &= 65535),
      (d += r + s),
      (u += d >>> 16),
      (d &= 65535),
      (u += n + o),
      (l += u >>> 16),
      (u &= 65535),
      (l += t + a),
      (l &= 65535),
      X((d << 16) | f, (l << 16) | u, this.unsigned)
    );
  }),
  (Q.subtract = function (e) {
    return (Qu(e) || (e = od(e)), this.add(e.neg()));
  }),
  (Q.sub = Q.subtract),
  (Q.multiply = function (e) {
    if (this.isZero()) return this;
    if ((Qu(e) || (e = od(e)), Zu))
      return X(
        Zu.mul(this.low, this.high, e.low, e.high),
        Zu.get_high(),
        this.unsigned,
      );
    if (e.isZero()) return this.unsigned ? md : pd;
    if (this.eq(Z)) return e.isOdd() ? Z : pd;
    if (e.eq(Z)) return this.isOdd() ? Z : pd;
    if (this.isNegative())
      return e.isNegative() ? this.neg().mul(e.neg()) : this.neg().mul(e).neg();
    if (e.isNegative()) return this.mul(e.neg()).neg();
    if (this.lt(fd) && e.lt(fd))
      return rd(this.toNumber() * e.toNumber(), this.unsigned);
    var t = this.high >>> 16,
      n = this.high & 65535,
      r = this.low >>> 16,
      i = this.low & 65535,
      a = e.high >>> 16,
      o = e.high & 65535,
      s = e.low >>> 16,
      c = e.low & 65535,
      l = 0,
      u = 0,
      d = 0,
      f = 0;
    return (
      (f += i * c),
      (d += f >>> 16),
      (f &= 65535),
      (d += r * c),
      (u += d >>> 16),
      (d &= 65535),
      (d += i * s),
      (u += d >>> 16),
      (d &= 65535),
      (u += n * c),
      (l += u >>> 16),
      (u &= 65535),
      (u += r * s),
      (l += u >>> 16),
      (u &= 65535),
      (u += i * o),
      (l += u >>> 16),
      (u &= 65535),
      (l += t * c + n * s + r * o + i * a),
      (l &= 65535),
      X((d << 16) | f, (l << 16) | u, this.unsigned)
    );
  }),
  (Q.mul = Q.multiply),
  (Q.divide = function (e) {
    if ((Qu(e) || (e = od(e)), e.isZero())) throw Error(`division by zero`);
    if (Zu)
      return !this.unsigned &&
        this.high === -2147483648 &&
        e.low === -1 &&
        e.high === -1
        ? this
        : X(
            (this.unsigned ? Zu.div_u : Zu.div_s)(
              this.low,
              this.high,
              e.low,
              e.high,
            ),
            Zu.get_high(),
            this.unsigned,
          );
    if (this.isZero()) return this.unsigned ? md : pd;
    var t, n, r;
    if (this.unsigned) {
      if ((e.unsigned || (e = e.toUnsigned()), e.gt(this))) return md;
      if (e.gt(this.shru(1))) return gd;
      r = md;
    } else {
      if (this.eq(Z))
        return e.eq(hd) || e.eq(_d)
          ? Z
          : e.eq(Z)
            ? hd
            : ((t = this.shr(1).div(e).shl(1)),
              t.eq(pd)
                ? e.isNegative()
                  ? hd
                  : _d
                : ((n = this.sub(e.mul(t))), (r = t.add(n.div(e))), r));
      if (e.eq(Z)) return this.unsigned ? md : pd;
      if (this.isNegative())
        return e.isNegative()
          ? this.neg().div(e.neg())
          : this.neg().div(e).neg();
      if (e.isNegative()) return this.div(e.neg()).neg();
      r = pd;
    }
    for (n = this; n.gte(e);) {
      t = Math.max(1, Math.floor(n.toNumber() / e.toNumber()));
      for (
        var i = Math.ceil(Math.log(t) / Math.LN2),
          a = i <= 48 ? 1 : id(2, i - 48),
          o = rd(t),
          s = o.mul(e);
        s.isNegative() || s.gt(n);
      )
        ((t -= a), (o = rd(t, this.unsigned)), (s = o.mul(e)));
      (o.isZero() && (o = hd), (r = r.add(o)), (n = n.sub(s)));
    }
    return r;
  }),
  (Q.div = Q.divide),
  (Q.modulo = function (e) {
    return (
      Qu(e) || (e = od(e)),
      Zu
        ? X(
            (this.unsigned ? Zu.rem_u : Zu.rem_s)(
              this.low,
              this.high,
              e.low,
              e.high,
            ),
            Zu.get_high(),
            this.unsigned,
          )
        : this.sub(this.div(e).mul(e))
    );
  }),
  (Q.mod = Q.modulo),
  (Q.rem = Q.modulo),
  (Q.not = function () {
    return X(~this.low, ~this.high, this.unsigned);
  }),
  (Q.countLeadingZeros = function () {
    return this.high ? Math.clz32(this.high) : Math.clz32(this.low) + 32;
  }),
  (Q.clz = Q.countLeadingZeros),
  (Q.countTrailingZeros = function () {
    return this.low ? $u(this.low) : $u(this.high) + 32;
  }),
  (Q.ctz = Q.countTrailingZeros),
  (Q.and = function (e) {
    return (
      Qu(e) || (e = od(e)),
      X(this.low & e.low, this.high & e.high, this.unsigned)
    );
  }),
  (Q.or = function (e) {
    return (
      Qu(e) || (e = od(e)),
      X(this.low | e.low, this.high | e.high, this.unsigned)
    );
  }),
  (Q.xor = function (e) {
    return (
      Qu(e) || (e = od(e)),
      X(this.low ^ e.low, this.high ^ e.high, this.unsigned)
    );
  }),
  (Q.shiftLeft = function (e) {
    return (
      Qu(e) && (e = e.toInt()),
      (e &= 63) == 0
        ? this
        : e < 32
          ? X(
              this.low << e,
              (this.high << e) | (this.low >>> (32 - e)),
              this.unsigned,
            )
          : X(0, this.low << (e - 32), this.unsigned)
    );
  }),
  (Q.shl = Q.shiftLeft),
  (Q.shiftRight = function (e) {
    return (
      Qu(e) && (e = e.toInt()),
      (e &= 63) == 0
        ? this
        : e < 32
          ? X(
              (this.low >>> e) | (this.high << (32 - e)),
              this.high >> e,
              this.unsigned,
            )
          : X(this.high >> (e - 32), this.high >= 0 ? 0 : -1, this.unsigned)
    );
  }),
  (Q.shr = Q.shiftRight),
  (Q.shiftRightUnsigned = function (e) {
    return (
      Qu(e) && (e = e.toInt()),
      (e &= 63) == 0
        ? this
        : e < 32
          ? X(
              (this.low >>> e) | (this.high << (32 - e)),
              this.high >>> e,
              this.unsigned,
            )
          : X(e === 32 ? this.high : this.high >>> (e - 32), 0, this.unsigned)
    );
  }),
  (Q.shru = Q.shiftRightUnsigned),
  (Q.shr_u = Q.shiftRightUnsigned),
  (Q.rotateLeft = function (e) {
    var t;
    return (
      Qu(e) && (e = e.toInt()),
      (e &= 63) == 0
        ? this
        : e === 32
          ? X(this.high, this.low, this.unsigned)
          : e < 32
            ? ((t = 32 - e),
              X(
                (this.low << e) | (this.high >>> t),
                (this.high << e) | (this.low >>> t),
                this.unsigned,
              ))
            : ((e -= 32),
              (t = 32 - e),
              X(
                (this.high << e) | (this.low >>> t),
                (this.low << e) | (this.high >>> t),
                this.unsigned,
              ))
    );
  }),
  (Q.rotl = Q.rotateLeft),
  (Q.rotateRight = function (e) {
    var t;
    return (
      Qu(e) && (e = e.toInt()),
      (e &= 63) == 0
        ? this
        : e === 32
          ? X(this.high, this.low, this.unsigned)
          : e < 32
            ? ((t = 32 - e),
              X(
                (this.high << t) | (this.low >>> e),
                (this.low << t) | (this.high >>> e),
                this.unsigned,
              ))
            : ((e -= 32),
              (t = 32 - e),
              X(
                (this.low << t) | (this.high >>> e),
                (this.high << t) | (this.low >>> e),
                this.unsigned,
              ))
    );
  }),
  (Q.rotr = Q.rotateRight),
  (Q.toSigned = function () {
    return this.unsigned ? X(this.low, this.high, !1) : this;
  }),
  (Q.toUnsigned = function () {
    return this.unsigned ? this : X(this.low, this.high, !0);
  }),
  (Q.toBytes = function (e) {
    return e ? this.toBytesLE() : this.toBytesBE();
  }),
  (Q.toBytesLE = function () {
    var e = this.high,
      t = this.low;
    return [
      t & 255,
      (t >>> 8) & 255,
      (t >>> 16) & 255,
      t >>> 24,
      e & 255,
      (e >>> 8) & 255,
      (e >>> 16) & 255,
      e >>> 24,
    ];
  }),
  (Q.toBytesBE = function () {
    var e = this.high,
      t = this.low;
    return [
      e >>> 24,
      (e >>> 16) & 255,
      (e >>> 8) & 255,
      e & 255,
      t >>> 24,
      (t >>> 16) & 255,
      (t >>> 8) & 255,
      t & 255,
    ];
  }),
  (Y.fromBytes = function (e, t, n) {
    return n ? Y.fromBytesLE(e, t) : Y.fromBytesBE(e, t);
  }),
  (Y.fromBytesLE = function (e, t) {
    return new Y(
      e[0] | (e[1] << 8) | (e[2] << 16) | (e[3] << 24),
      e[4] | (e[5] << 8) | (e[6] << 16) | (e[7] << 24),
      t,
    );
  }),
  (Y.fromBytesBE = function (e, t) {
    return new Y(
      (e[4] << 24) | (e[5] << 16) | (e[6] << 8) | e[7],
      (e[0] << 24) | (e[1] << 16) | (e[2] << 8) | e[3],
      t,
    );
  }),
  typeof BigInt == `function` &&
    ((Y.fromBigInt = function (e, t) {
      return X(
        Number(BigInt.asIntN(32, e)),
        Number(BigInt.asIntN(32, e >> BigInt(32))),
        t,
      );
    }),
    (Y.fromValue = function (e, t) {
      return typeof e == `bigint` ? Y.fromBigInt(e, t) : od(e, t);
    }),
    (Q.toBigInt = function () {
      var e = BigInt(this.low >>> 0);
      return (
        (BigInt(this.unsigned ? this.high >>> 0 : this.high) << BigInt(32)) | e
      );
    })));
var bd = I.createContext({ body_class: `` });
function xd() {
  return I.useContext(bd);
}
function Sd(e, t, n) {
  let r = I.useRef(void 0),
    [i, a] = I.useState(void 0),
    o = xd();
  return (
    (r.current ||= new wd(e, Cd(t, o), a)),
    (r.current.m_callbacks = n),
    I.useEffect(
      () => (
        r.current?.params.bNoInitialShow ||
          r.current?.Show(
            r.current?.params.eWindowBringToFront ??
              y.k_EWindowBringToFrontAndForceOS,
          ),
        () => {
          ((r.current.m_callbacks = void 0),
            r.current.window?.SteamClient.Window.SetHideOnClose &&
              r.current.window?.SteamClient.Window.SetHideOnClose(!1),
            r.current.Close());
        }
      ),
      [],
    ),
    I.useEffect(() => {
      r.current.window?.SteamClient.Window.SetHideOnClose &&
        r.current.window?.SteamClient.Window.SetHideOnClose(!!t.bHideOnClose);
    }, [t.bHideOnClose]),
    { popup: r.current.window, element: i, popupObj: r.current }
  );
}
function Cd(e, t) {
  return { ...e, body_class: C(e.body_class, t.body_class) };
}
var wd = class extends Ku {
    m_callbacks;
    m_fnReadyToRender;
    constructor(e, t, n) {
      (super(e, t), (this.m_fnReadyToRender = n));
    }
    DoCallback(e) {
      this.m_callbacks?.[e]?.(this.m_popup, this.m_element);
    }
    UpdateParamsBeforeShow(e) {
      return this.m_callbacks?.updateParamsBeforeShow
        ? this.m_callbacks.updateParamsBeforeShow(e)
        : e;
    }
    OnCreate() {
      this.m_callbacks?.onCreate &&
        this.m_callbacks.onCreate(this.m_popup, this.m_element);
    }
    OnBlur() {
      this.DoCallback(`onBlur`);
    }
    OnFocus() {
      this.DoCallback(`onFocus`);
    }
    OnLoad() {
      this.DoCallback(`onLoad`);
    }
    OnMove() {
      this.DoCallback(`onMove`);
    }
    OnResize() {
      this.DoCallback(`onResize`);
    }
    OnClose() {
      (this.DoCallback(`onClose`), this.m_fnReadyToRender(void 0));
    }
    Render(e, t) {
      this.m_fnReadyToRender(t);
    }
  },
  Td = class extends I.Component {
    state = {};
    constructor(e) {
      (super(e), (this.state.lastErrorKey = e.errorKey));
    }
    componentDidCatch(e, n) {
      (t()
        .ReportError(e, { strComponentStack: n.componentStack || void 0 })
        .then((e) => e && this.setState({ identifierHash: e.identifierHash })),
        this.setState({
          error: { error: e, info: n },
          lastErrorKey: this.props.errorKey,
        }));
    }
    Reset() {
      this.setState({ error: void 0 });
    }
    render() {
      let { children: e, fallback: n, errorKey: r } = this.props,
        { error: i, identifierHash: a, lastErrorKey: o } = this.state;
      return i && r == o
        ? n === void 0
          ? t().reporting_enabled
            ? (0, B.jsx)(Dd, {
                error: i,
                identifierHash: a,
                store: t(),
                onRefresh: this.Reset,
              })
            : (0, B.jsx)(Ed, { error: i, onDismiss: this.Reset })
          : typeof n == `function`
            ? n(i.error)
            : n
        : e || null;
    }
  };
S([c], Td.prototype, `Reset`, null);
var Ed = ({ error: e, onDismiss: t }) => {
    let n = e.error ? e.error.stack : `Stack missing`,
      r = e.info ? e.info.componentStack : ``,
      i = (e.error && e.error.message) || `unknown error`;
    return (0, B.jsxs)(kd, {
      children: [
        (0, B.jsxs)(Ad, { children: [`Error: "`, i, `"`] }),
        `\xA0\xA0\xA0`,
        (0, B.jsx)(Od, { onClick: t, children: `(x) Dismiss` }),
        (0, B.jsx)(`br`, {}),
        (0, B.jsx)(jd, { children: n }),
        (0, B.jsxs)(jd, {
          children: [`The error occurred while rendering:`, r],
        }),
      ],
    });
  },
  Dd = (e) => {
    let { error: t, onRefresh: n, identifierHash: r, store: i } = e,
      a = (t.error && t.error.message) || `unknown error`,
      o = `${i.product}_${i.version}_${r}`;
    return (0, B.jsxs)(kd, {
      children: [
        (0, B.jsxs)(Ad, {
          children: [
            `Something went wrong while displaying this content. `,
            (0, B.jsx)(Od, { onClick: n, children: `Refresh` }),
          ],
        }),
        (0, B.jsxs)(jd, { children: [`Error Reference: `, o] }),
        (0, B.jsx)(jd, { children: a }),
      ],
    });
  },
  Od = ({ onClick: e, children: t }) => {
    let n = I.useRef(null),
      r = _l();
    return (
      I.useEffect(() => {
        let e = n.current;
        r && e && !e.NavTree().GetLastFocusedNode() && e.TakeFocus();
      }, [r]),
      (0, B.jsx)(zl, {
        navRef: n,
        style: {
          color: `inherit`,
          textDecoration: `underline`,
          cursor: `pointer`,
        },
        onClick: (t) => {
          (t.preventDefault(), e());
        },
        children: t,
      })
    );
  },
  kd = ({ children: e }) =>
    (0, B.jsx)(`div`, {
      style: {
        overflow: `auto`,
        marginLeft: `15px`,
        color: `white`,
        fontSize: `16px`,
        userSelect: `auto`,
        backgroundColor: `black`,
      },
      className: `ErrorBoundary`,
      children: e,
    }),
  Ad = ({ children: e }) =>
    (0, B.jsx)(`h1`, {
      style: {
        fontSize: `20px`,
        display: `inline-block`,
        marginTop: `15px`,
        userSelect: `auto`,
      },
      children: e,
    }),
  jd = ({ children: e }) =>
    (0, B.jsx)(`pre`, {
      style: { marginTop: `15px`, opacity: 0.7, userSelect: `auto` },
      children: e,
    });
function $(e) {
  let { managerOverride: t, bSuppressMouseOverlay: n } = e,
    r = xs(),
    i = Gu(),
    a = Xu(),
    o = t ?? a;
  Ss(o.OnMenusChanged, r);
  let s = !n && o.BShouldRenderMouseOverlay(),
    c = o.GetAllMenus();
  return (0, B.jsxs)(B.Fragment, {
    children: [
      s && (0, B.jsx)(Cu, {}),
      c.map((e) =>
        (0, B.jsx)(
          Td,
          { children: (0, B.jsx)(Md, { instance: e, browserInfo: i }) },
          e.key,
        ),
      ),
    ],
  });
}
function Md(e) {
  let { instance: t, browserInfo: n, children: r } = e,
    i = gf(),
    a = Fu().ownerWindow,
    o = I.useRef(void 0);
  o.current === void 0 &&
    (o.current =
      (t.options.bForcePopup || a.innerWidth < 400 || i?.BOnlyPopups()) &&
      !!a.SteamClient?.Window);
  let s = I.useMemo(() => ({ instance: t, styles: K, presentation: 0 }), [t]),
    c = r || t.ReactElement;
  return (0, B.jsx)(gu.Provider, {
    value: s,
    children: o.current
      ? (0, B.jsx)(Pd, { instance: t, browserInfo: n, children: c })
      : (0, B.jsx)(Nd, { instance: t, children: c }),
  });
}
function Nd(e) {
  let { instance: t, children: n } = e;
  return (0, B.jsx)(Su, { ...t.position, children: n });
}
function Pd(e) {
  let { instance: t, browserInfo: n, children: r } = e,
    [i, a] = I.useState(),
    o = Fu().ownerWindow,
    s = o.SteamClient.Browser.GetBrowserID(),
    c = I.useCallback(
      (e) => {
        let { options: n, position: r } = t,
          i = r.element;
        if (n.bScreenCoordinates)
          e.dimensions = {
            left: r.clientX,
            top: r.clientY,
            width: 2,
            height: 1,
          };
        else {
          let t = ps(o, i.getBoundingClientRect());
          ((e.dimensions = { left: t.right, top: t.top, width: 2, height: 1 }),
            (e.availscreenwidth = o.screen.availWidth),
            (e.availscreenheight = o.screen.availHeight));
        }
        return e;
      },
      [o, t],
    ),
    l = t.options.bStandalone
      ? Wu(Hu.StandaloneContextMenu)
      : Wu(Hu.PopupContextMenu);
  (t.options.bCreateHidden && (l |= Vu.Hidden),
    t.options.bAlwaysOnTop && (l |= Vu.AlwaysOnTop));
  let { popupObj: u, element: d } = Sd(
    `contextmenu_` + t.key,
    {
      title: t.options.title || `Menu`,
      html_class: C(Wl, `client_chat_frame`, t.options.bStandalone && void 0),
      popup_class: void 0,
      body_class: C(void 0, `ContextMenuPopupBody`),
      replace_existing_popup: !1,
      target_browser: n,
      window_opener_id: s,
      bHideOnClose: !0,
      eCreationFlags: l,
    },
    { updateParamsBeforeShow: c },
  );
  return (
    (0, I.useEffect)(() => {
      if (u) {
        if (t.visible) {
          if (i) {
            (i.PositionMenu(), i.PositionPopupWindow());
            let e = t.options.bNoFocusWhenShown
              ? y.k_EWindowBringToFrontWithoutForcingOS
              : y.k_EWindowBringToFrontAndForceOS;
            t.TakeFocus(e);
          }
        } else
          t.options.bRetainOnHide &&
            window.setTimeout(() => {
              u.window?.SteamClient.Window.HideWindow();
            }, 30);
      }
    }, [u, t, t.visible, i]),
    _f(u.window),
    I.useEffect(() => {
      t.SetPopup(u);
    }, [t, u]),
    d
      ? hu(
          (0, B.jsx)(Su, {
            ref: a,
            ...t.position,
            parentWin: o,
            popup: u,
            children: r,
          }),
          d,
        )
      : null
  );
}
function Fd(e) {
  let [t, n] = (0, I.useState)(!0);
  return (
    (0, I.useEffect)(() => {
      (0, I.startTransition)(() => {
        n(!0);
      });
    }, []),
    t ? e.children : (e.fallback ?? null)
  );
}
function Id(e) {
  let [t, n] = I.useState(!1),
    r = I.useCallback(() => {
      cs(e, `Window.IsWindowMaximized`)
        ? e.SteamClient.Window.IsWindowMaximized().then((e) => {
            n(e);
          })
        : e?.screen &&
          n(
            e.screen.availWidth == e.innerWidth &&
              e.screen.availHeight == e.innerHeight,
          );
    }, [e]);
  return (
    I.useEffect(r, [r, e]), ys(e, `resize`, r), bs(e, `window_resized`, r), t
  );
}
function Ld(e, t = 100) {
  let [n, r] = I.useState(!1),
    i = I.useCallback(() => r(!0), [r]),
    a = I.useCallback(() => r(!1), [r]);
  return (
    I.useEffect(() => {
      if (e)
        return (
          e.addEventListener(`focus`, i),
          e.addEventListener(`blur`, a),
          () => {
            (e.removeEventListener(`focus`, i),
              e.removeEventListener(`blur`, a));
          }
        );
    }, [e, i, a]),
    Ds(n, t)
  );
}
function Rd(e) {
  let { popup: t, onMaximize: n, bOSX: r } = e,
    i = Id(t),
    a = I.useCallback(() => {
      n
        ? n()
        : cs(t, `Window.ToggleMaximize`) &&
          t.SteamClient.Window.ToggleMaximize();
    }, [t, n]);
  return (0, B.jsx)(Vd, {
    className: C(i ? `restoreButton` : `maximizeButton`, `windowControlButton`),
    onClick: a,
    children: !r && (i ? (0, B.jsx)(fu, {}) : (0, B.jsx)(uu, {})),
  });
}
function zd(e) {
  let { popup: t, onMinimize: n, bOSX: r } = e,
    i = I.useCallback(() => {
      t.SteamClient.Window.Minimize();
    }, [t]);
  return (0, B.jsx)(Vd, {
    className: `minimizeButton windowControlButton`,
    onClick: n ?? i,
    children: !r && (0, B.jsx)(du, {}),
  });
}
function Bd(e) {
  let { popup: t, onClose: n, bOSX: r } = e,
    i = I.useCallback(() => {
      t && (cs(t, `Window.Close`) ? t.SteamClient.Window.Close() : t.close());
    }, [t]);
  return (0, B.jsx)(Vd, {
    className: `closeButton windowControlButton`,
    onClick: n ?? i,
    children: !r && (0, B.jsx)(lu, {}),
  });
}
function Vd(e) {
  let { className: t, onClick: n, children: r } = e,
    i = I.useCallback(
      (e) => {
        n && (e.stopPropagation(), n(e));
      },
      [n],
    );
  return (0, B.jsx)(`div`, {
    className: C(`title-area-icon`, t),
    onClick: i,
    children: (0, B.jsx)(`div`, {
      className: `title-area-icon-inner`,
      children: r,
    }),
  });
}
function Hd(e) {
  let {
      className: t,
      style: n,
      hideActions: r,
      hideClose: i,
      hideMin: a,
      hideMax: o,
      bOSX: s = w(),
      bForceWindowFocused: c,
      onMinimize: l,
      onMaximize: u,
      onClose: d,
      extraActions: f,
      popup: p,
      children: m,
    } = e,
    h = Ld(p);
  return (0, B.jsxs)(`div`, {
    className: C(
      `TitleBar`,
      `title-area`,
      s && `OSX`,
      (h || c) && `WindowFocus`,
      t,
    ),
    style: n,
    children: [
      (0, B.jsx)(`div`, { className: `title-area-highlight` }),
      (0, B.jsx)(`div`, { className: `title-area-children`, children: m }),
      !r &&
        (0, B.jsxs)(B.Fragment, {
          children: [
            f &&
              (0, B.jsx)(`div`, {
                className: `title-bar-actions extra-actions`,
                children: f,
              }),
            (0, B.jsxs)(`div`, {
              className: `title-bar-actions window-controls`,
              children: [
                !i && (0, B.jsx)(Bd, { popup: p, onClose: d, bOSX: s }),
                !o && (0, B.jsx)(Rd, { popup: p, onMaximize: u, bOSX: s }),
                !a && (0, B.jsx)(zd, { popup: p, onMinimize: l, bOSX: s }),
              ],
            }),
          ],
        }),
    ],
  });
}
function Ud(e) {
  let { Modal: t } = e,
    { name: n, modalProps: r, options: i } = t,
    a = Fu().ownerWindow,
    { popup: o, element: s } = Sd(
      n,
      {
        title: r.strTitle,
        html_class:
          `client_chat_frame fullheight ModalDialogPopup LegacyPopup ` +
          (r.className || ``),
        body_class: `fullheight ModalDialogBody`,
        popup_class: `fullheight popup_chat_frame`,
        owner_window: void 0,
        replace_existing_popup: !0,
        target_browser: r.browserContext,
        availscreenwidth: a.screen.availWidth,
        availscreenheight: a.screen.availHeight,
        bModal: r.bHideMainWindowForPopouts,
      },
      {
        updateParamsBeforeShow: (e) => Wd(e, r, i, a),
        onClose: () => r.fnOnClose && r.fnOnClose(),
      },
    );
  ys(
    a,
    `click`,
    I.useCallback(() => {
      r.bHideMainWindowForPopouts && o?.SteamClient.Window.BringToFront();
    }, [r.bHideMainWindowForPopouts, o]),
  );
  let c = i?.bHideActions,
    l =
      typeof i?.nDragAreaHeight == `number`
        ? { height: i.nDragAreaHeight }
        : void 0;
  return s
    ? hu(
        (0, B.jsx)(Iu, {
          ownerWindow: o,
          children: (0, B.jsxs)(`div`, {
            className: `PopupFullWindow`,
            onContextMenu: Tu,
            children: [
              (0, B.jsx)(Hd, {
                hideMin: !0,
                hideMax: !0,
                popup: o,
                hideActions: c,
                style: l,
              }),
              (0, B.jsx)(hf, {
                browserInfo: r.browserContext,
                bCenterPopupsOnWindow: i.bCenterOnWindow,
                children: (0, B.jsx)(I.Suspense, {
                  fallback: null,
                  children: t.element,
                }),
              }),
            ],
          }),
        }),
        s,
      )
    : null;
}
function Wd(e, t, n, r) {
  let i,
    a,
    o = t.popupWidth || 500,
    c = t.popupHeight || 400,
    l;
  if (s.IN_CLIENT && r?.SteamClient?.Browser?.GetBrowserID)
    l = r.SteamClient.Browser.GetBrowserID();
  else {
    let e = r.screen;
    ((i = (e.availWidth - o) / 2), (a = (e.availHeight - c) / 2));
    let t = e;
    t.availLeft !== void 0 &&
      t.availTop !== void 0 &&
      ((i += t.availLeft), (a += t.availTop));
  }
  return {
    ...e,
    dimensions: { width: o, height: c, left: i, top: a },
    center_on_window: n.bCenterOnWindow ? r : void 0,
    window_opener_id: l,
  };
}
var Gd = (0, I.createContext)(!1);
function Kd(e) {
  let { ModalManager: t } = e,
    [n, r] = I.useState(void 0),
    [i, a] = I.useState(!0),
    o = I.useCallback(() => {
      I.startTransition(() => {
        a(!0);
      });
    }, []);
  (I.useEffect(() => t.RegisterMeasureModalCallback(o).Unregister, [t, o]),
    I.useLayoutEffect(() => {
      n ||
        I.startTransition(() => {
          (r(t.TakeMeasureModalRequest()), a(!1));
        });
    }, [t, n, i]));
  let s = I.useCallback((e) => {
    I.startTransition(() => {
      r((t) => (t === e ? void 0 : t));
    });
  }, []);
  return n ? (0, B.jsx)(qd, { onMeasureComplete: s, request: n }, n.id) : null;
}
function qd(e) {
  let [t, n] = I.useState(),
    r = Fu().ownerWindow;
  return (
    I.useLayoutEffect(() => {
      let e = r.document.body,
        t = r.document.createElement(`div`);
      return (
        (t.style.position = `absolute`),
        (t.style.visibility = `hidden`),
        e.appendChild(t),
        n(t),
        () => {
          e.removeChild(t);
        }
      );
    }, [r]),
    t ? Zi.createPortal((0, B.jsx)(Jd, { ...e, elContainer: t }), t) : null
  );
}
function Jd(e) {
  let { elContainer: t, onMeasureComplete: n, request: r } = e;
  return (
    I.useEffect(() => {
      let e = !1,
        i = (t) => {
          e ||= (r.fnResults(t), n(r), !0);
        };
      return (Yd(t, r.promiseContentReady).then(i), () => i(void 0));
    }, [t, n, r]),
    (0, B.jsx)(Gd.Provider, {
      value: !0,
      children: (0, B.jsx)(Td, { children: r.rctToMeasure }),
    })
  );
}
async function Yd(e, t) {
  t && (await t);
  let n = document;
  s.IN_STEAMUI && n.fonts && (await n.fonts.ready);
  let r = e.getBoundingClientRect();
  return { height: Math.ceil(r.height), width: Math.ceil(r.width) };
}
var Xd = class e {
    key;
    static sm_lastKey = 0;
    ModalClosedCallback = new T();
    constructor() {
      this.key = `Modal_${e.sm_lastKey++}`;
    }
  },
  Zd = class extends Xd {
    element;
    ModalUpdatedCallback = new T();
    constructor(e) {
      (super(), (this.element = e));
    }
    UpdateModal(e) {
      ((this.element = e), this.ModalUpdatedCallback.Dispatch());
    }
  },
  Qd = class extends Xd {
    m_OnElementReadyCallbacks = new T();
    m_OnActiveModalCallbacks = new T();
    constructor() {
      super();
    }
    get OnElementReadyCallbacks() {
      return this.m_OnElementReadyCallbacks;
    }
    get OnModalActiveCallbacks() {
      return this.m_OnActiveModalCallbacks;
    }
    RefModalElement(e) {
      e && this.m_OnElementReadyCallbacks.Dispatch(e);
    }
    SetActive(e) {
      this.m_OnActiveModalCallbacks.Dispatch(e);
    }
  };
S([c], Qd.prototype, `RefModalElement`, null);
var $d = class extends Zd {
    m_strName;
    m_modalProps;
    m_options;
    constructor(e, t, n, r) {
      (super(t),
        (this.m_strName = e),
        (this.m_modalProps = n),
        (this.m_options = r));
    }
    get name() {
      return this.m_strName;
    }
    get modalProps() {
      return this.m_modalProps;
    }
    get options() {
      return this.m_options;
    }
  },
  ef = class {
    m_bUsePopups = !0;
    m_bOnlyPopups = !1;
    m_bCenterPopupsOnWindow = !1;
    m_rgModals = [];
    m_OnModalCountChangedCallbacks = new T();
    m_OnModalShownCallbacks = new T();
    m_OnModalHiddenCallbacks = new T();
    m_cMountedOverlays = 0;
    m_rgMeasureModalRequests = [];
    m_nMeasureRequestID = 0;
    m_OnMeasureModal = new T();
    m_rgLegacyPopupModals = [];
    m_OnLegacyPopupModalCountChanged = new T();
    m_browserInfo;
    get ModalCountChangedCallbacks() {
      return this.m_OnModalCountChangedCallbacks;
    }
    get LegacyPopupModalCountChangedCallbacks() {
      return this.m_OnLegacyPopupModalCountChanged;
    }
    RegisterOnModalShownCallback(e) {
      return this.m_OnModalShownCallbacks.Register(e);
    }
    RegisterOnModalHiddenCallback(e) {
      return this.m_OnModalHiddenCallbacks.Register(e);
    }
    RegisterMeasureModalCallback(e) {
      return this.m_OnMeasureModal.Register(e);
    }
    TakeMeasureModalRequest() {
      if (this.m_rgMeasureModalRequests.length)
        return this.m_rgMeasureModalRequests.shift();
    }
    RegisterOverlay(e) {
      (n(
        this.m_cMountedOverlays == 0,
        `Duplicate modal DialogOverlay; modals will appear in both`,
      ),
        this.m_cMountedOverlays++);
      let t = this.m_OnModalCountChangedCallbacks.Register(e);
      return () => {
        (this.m_cMountedOverlays--, t.Unregister());
      };
    }
    OnModalCountChanged(e) {
      (e == `show` &&
        this.m_cMountedOverlays == 0 &&
        window.setTimeout(() => {
          n(
            this.m_cMountedOverlays > 0,
            `Modal was shown but ModalManager has no associated DialogOverlay`,
          );
        }, 50),
        this.m_OnModalCountChangedCallbacks.Dispatch(this.m_rgModals.length),
        e == `show`
          ? this.m_OnModalShownCallbacks.Dispatch(this.m_rgModals.length)
          : e == `hide` &&
            this.m_OnModalHiddenCallbacks.Dispatch(this.m_rgModals.length));
    }
    get modals() {
      return this.m_rgModals;
    }
    get active_modal() {
      if (this.m_rgModals.length)
        return this.m_rgModals[this.m_rgModals.length - 1];
    }
    ShowModal(e) {
      return this.ShowModalInternal(e);
    }
    CloseLegacyModals() {
      for (let e of this.m_rgModals.filter((e) => e instanceof Zd))
        this.RemoveModal(e);
    }
    RemoveModal(e) {
      let t = this.m_rgModals.indexOf(e);
      (t != -1 && this.m_rgModals.splice(t, 1),
        e.ModalClosedCallback.Dispatch(),
        this.OnModalCountChanged(`hide`));
    }
    ShowModalInternal(e) {
      let t = new Zd(e);
      this.m_rgModals.push(t);
      let n = {
        Close: () => {
          this.RemoveModal(t);
        },
        Update: (e) => {
          t.UpdateModal(e);
        },
        ClosedPromise: new Promise((e) => {
          let n = t.ModalClosedCallback.Register(() => {
            (e(), n.Unregister());
          });
        }),
      };
      return (this.OnModalCountChanged(`show`), n);
    }
    ShowPortalModal() {
      n(
        !this.m_bOnlyPopups,
        `Attempting to show modal in popup-only modal manager; will not display.`,
      );
      let e = new Qd();
      return (
        this.m_rgModals.push(e),
        this.OnModalCountChanged(`show`),
        {
          key: e.key,
          Close: () => {
            this.RemoveModal(e);
          },
          OnElementReadyCallbacks: e.OnElementReadyCallbacks,
          OnModalActiveCallbacks: e.OnModalActiveCallbacks,
        }
      );
    }
    SetUsePopups(e) {
      this.m_bUsePopups = e;
    }
    BUsePopups() {
      return this.m_bUsePopups || this.m_bOnlyPopups;
    }
    SetOnlyPopups(e) {
      this.m_bOnlyPopups = e;
    }
    BOnlyPopups() {
      return this.m_bOnlyPopups;
    }
    SetBrowserInfo(e) {
      this.m_browserInfo = e;
    }
    GetBrowserInfo() {
      return this.m_browserInfo;
    }
    SetCenterPopupsOnWindow(e) {
      this.m_bCenterPopupsOnWindow = e;
    }
    BCenterPopupsOnWindow() {
      return this.m_bCenterPopupsOnWindow;
    }
    RequestModalMeasure(e, t, n) {
      (this.m_rgMeasureModalRequests.push({
        id: this.m_nMeasureRequestID++,
        rctToMeasure: e,
        fnResults: t,
        promiseContentReady: n,
      }),
        this.m_OnMeasureModal.Dispatch());
    }
    get legacy_popup_modals() {
      return this.m_rgLegacyPopupModals;
    }
    ShowLegacyPopupModal(e, t, n, r) {
      let i = () => {
          let e = this.m_rgLegacyPopupModals.indexOf(a);
          (e != -1 && this.m_rgLegacyPopupModals.splice(e, 1),
            this.m_OnLegacyPopupModalCountChanged.Dispatch(
              this.m_rgLegacyPopupModals.length,
            ),
            a.ModalClosedCallback.Dispatch(),
            n.fnOnClose && n.fnOnClose());
        },
        a = new $d(
          e,
          t,
          { ...n, fnOnClose: i },
          { bCenterOnWindow: this.m_bCenterPopupsOnWindow, ...r },
        );
      return (
        this.m_rgLegacyPopupModals.push(a),
        this.m_OnLegacyPopupModalCountChanged.Dispatch(
          this.m_rgLegacyPopupModals.length,
        ),
        {
          Close: i,
          Update: (e) => {
            a.UpdateModal(e);
          },
          ClosedPromise: new Promise((e) => {
            let t = a.ModalClosedCallback.Register(() => {
              (e(), t.Unregister());
            });
          }),
        }
      );
    }
  },
  tf = new (class {
    m_mapModalManager = new WeakMap();
    GetModalManager(e) {
      let t = this.m_mapModalManager.get(e);
      return (
        t ||
          (console.assert(
            !1,
            `Early access to modal manager, creating one for ${e.document.title}`,
          ),
          (t = new ef()),
          this.m_mapModalManager.set(e, t)),
        t
      );
    }
    RegisterModalManager(e, t) {
      n(
        !this.m_mapModalManager.has(t) || t == window,
        `Stomping CModalManager for ${t.document.title}!`,
      );
      let r = this.m_mapModalManager.get(t);
      return (
        this.m_mapModalManager.set(t, e),
        () => {
          r
            ? this.m_mapModalManager.set(t, r)
            : this.m_mapModalManager.delete(t);
        }
      );
    }
    UnregisterModalManager(e) {
      this.m_mapModalManager.delete(e);
    }
  })(),
  nf = `RC476IADSfM-`,
  rf = `djO4HBSaVEk-`;
function af(e) {
  I.useEffect(() => {
    if (e)
      return (
        document.body.classList.add(nf),
        () => document.body.classList.remove(nf)
      );
  }, [e]);
}
function of(e) {
  let t = Fu().ownerWindow,
    n = xs(),
    r = I.useCallback(() => {
      t?.SteamClient?.Window && t.SteamClient.Window.BringToFront();
    }, [t]);
  (I.useEffect(() => e.RegisterOverlay(n), [e, n]),
    I.useEffect(() => e.RegisterOnModalShownCallback(r).Unregister, [e, r]));
}
function sf(e, t) {
  return os(
    (n) => {
      if (!n || !t) return;
      let r = n.ownerDocument.defaultView;
      return tf.RegisterModalManager(e, r);
    },
    [e],
  );
}
function cf(e) {
  let {
      ModalManager: t,
      bRegisterModalManager: n = !0,
      DialogWrapper: r,
      rctActiveContextMenus: i,
      bUseDialogElement: a = !0,
      style: o,
      ...s
    } = e,
    c = t.modals,
    l = c && !!c.length,
    u = t.active_modal;
  (af(l), of(t));
  let d = sf(t, n),
    f = null,
    p = !a;
  return (
    c && c.length
      ? (f = c.map((e) => {
          let t = e == u,
            n = {
              key: e.key,
              active: t,
              rctActiveContextMenus: t && a ? i : void 0,
            };
          if (e instanceof Zd)
            return (0, I.createElement)(uf, {
              ...n,
              key: n.key,
              modal: e,
              Component: r ?? df,
            });
          if (e instanceof Qd)
            return (0, I.createElement)(lf, {
              ...n,
              key: n.key,
              modal: e,
              bUseDialogElement: a,
            });
        }))
      : ((p = !0), (o = { ...o, display: `none` })),
    (0, B.jsxs)(B.Fragment, {
      children: [
        (0, B.jsxs)(Fd, {
          children: [
            (0, B.jsxs)(`div`, {
              ...s,
              style: o,
              ref: d,
              className: C(s.className, `FullModalOverlay`),
              children: [
                (0, B.jsx)(`div`, {
                  className: `ModalOverlayContent ModalOverlayBackground`,
                }),
                f,
              ],
            }),
            p && i,
          ],
        }),
        (0, B.jsx)(Kd, { ModalManager: t }),
        (0, B.jsx)(pf, { ModalManager: t }),
      ],
    })
  );
}
function lf(e) {
  let {
    modal: t,
    rctActiveContextMenus: n,
    active: r,
    bUseDialogElement: i,
  } = e;
  I.useEffect(() => {
    if (r)
      return (
        t.SetActive(r),
        () => {
          t.SetActive(!1);
        }
      );
  }, [t, r]);
  let a = (0, B.jsxs)(Td, {
    children: [
      (0, B.jsx)(`div`, {
        className: C(`ModalOverlayContent`, r ? `active` : `inactive`),
        ref: t.RefModalElement,
      }),
      n,
    ],
  });
  return i ? (0, B.jsx)(ff, { active: r, children: a }) : a;
}
function uf(e) {
  let { modal: t, active: n, rctActiveContextMenus: r, Component: i } = e,
    a = xs();
  return (
    Ss(t.ModalUpdatedCallback, a),
    (0, B.jsx)(Td, {
      children: (0, B.jsxs)(i, {
        className: C(`ModalOverlayContent`, n ? `active` : `inactive`),
        active: n,
        modalKey: t.key,
        children: [r, t.element],
      }),
    })
  );
}
function df(e) {
  let { className: t, active: n, children: r } = e;
  return (0, B.jsx)(ff, {
    active: n,
    children: (0, B.jsx)(`div`, { className: t, tabIndex: -1, children: r }),
  });
}
function ff(e) {
  let { active: t, children: n } = e,
    r = I.useRef(null),
    [i, a] = I.useState(!1);
  return (
    I.useLayoutEffect(() => {
      t && !i ? a(!0) : !t && i && r.current?.close();
    }, [t, i]),
    I.useLayoutEffect(() => {
      i && r.current.showModal();
    }, [i]),
    (0, B.jsx)(`dialog`, {
      ref: r,
      className: rf,
      onClose: () => a(!1),
      onCancel: (e) => e.preventDefault(),
      children: n,
    })
  );
}
function pf(e) {
  let { ModalManager: t } = e,
    n = xs();
  return (
    Ss(t.LegacyPopupModalCountChangedCallbacks, n),
    (0, B.jsx)(B.Fragment, {
      children: t.legacy_popup_modals.map((e) =>
        (0, B.jsx)(Ud, { Modal: e }, e.key),
      ),
    })
  );
}
var mf = I.createContext({}),
  hf = I.memo(function (e) {
    let {
        children: t,
        bRenderOverlayAtRoot: n,
        refModalManager: r,
        DialogWrapper: i,
        bUseDialogElement: a = !0,
        ContextMenuComponent: o = $,
        refContextMenuManager: s,
        browserInfo: c,
        bUsePopups: l,
        bOnlyPopups: u,
        bCenterPopupsOnWindow: d,
        bRegisterManagersWithWindow: f = !0,
        ...p
      } = e,
      m = I.useRef(void 0);
    m.current ||= new ef();
    let h = (0, B.jsx)(cf, {
      ...p,
      DialogWrapper: i,
      ModalManager: m.current,
      bUseDialogElement: a,
      bRegisterModalManager: f,
      rctActiveContextMenus: (0, B.jsx)(o, {}),
    });
    (e.bRenderOverlayAtRoot &&
      typeof document < `u` &&
      `body` in document &&
      (h = Zi.createPortal(h, document.body)),
      ss(r, m.current),
      l !== void 0 && m.current?.SetUsePopups(l),
      d !== void 0 && m.current?.SetCenterPopupsOnWindow(d),
      u !== void 0 && m.current?.SetOnlyPopups(u),
      m.current.SetBrowserInfo(c));
    let g = I.useMemo(
      () => ({ ModalManager: m.current, DialogWrapper: i }),
      [i],
    );
    return (0, B.jsx)(mf.Provider, {
      value: g,
      children: (0, B.jsxs)(Yu, {
        refContextMenuManager: s,
        bRegisterMenuManager: f,
        children: [(0, B.jsx)(Td, { children: h }), e.children],
      }),
    });
  });
function gf() {
  return I.useContext(mf).ModalManager;
}
function _f(e) {
  let t = gf();
  I.useEffect(() => {
    if (e) return tf.RegisterModalManager(t, e);
  }, [e, t]);
}
var vf = class {
    constructor() {
      ((this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this)));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          (this.listeners.delete(e), this.onUnsubscribe());
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  yf = typeof window > `u` || `Deno` in globalThis;
function bf() {}
function xf(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function Sf(e) {
  return typeof e == `number` && e >= 0 && e !== 1 / 0;
}
function Cf(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function wf(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function Tf(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function Ef(e, t) {
  let {
    type: n = `all`,
    exact: r,
    fetchStatus: i,
    predicate: a,
    queryKey: o,
    stale: s,
  } = e;
  if (o) {
    if (r) {
      if (t.queryHash !== Of(o, t.options)) return !1;
    } else if (!Af(t.queryKey, o)) return !1;
  }
  if (n !== `all`) {
    let e = t.isActive();
    if ((n === `active` && !e) || (n === `inactive` && e)) return !1;
  }
  return !(
    (typeof s == `boolean` && t.isStale() !== s) ||
    (i && i !== t.state.fetchStatus) ||
    (a && !a(t))
  );
}
function Df(e, t) {
  let { exact: n, status: r, predicate: i, mutationKey: a } = e;
  if (a) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (kf(t.options.mutationKey) !== kf(a)) return !1;
    } else if (!Af(t.options.mutationKey, a)) return !1;
  }
  return !((r && t.state.status !== r) || (i && !i(t)));
}
function Of(e, t) {
  return (t?.queryKeyHashFn || kf)(e);
}
function kf(e) {
  return JSON.stringify(e, (e, t) =>
    Nf(t)
      ? Object.keys(t)
          .sort()
          .reduce((e, n) => ((e[n] = t[n]), e), {})
      : t,
  );
}
function Af(e, t) {
  return e === t
    ? !0
    : typeof e == typeof t &&
        e &&
        t &&
        typeof e == `object` &&
        typeof t == `object`
      ? !Object.keys(t).some((n) => !Af(e[n], t[n]))
      : !1;
}
function jf(e, t) {
  if (e === t) return e;
  let n = Mf(e) && Mf(t);
  if (n || (Nf(e) && Nf(t))) {
    let r = n ? e : Object.keys(e),
      i = r.length,
      a = n ? t : Object.keys(t),
      o = a.length,
      s = n ? [] : {},
      c = 0;
    for (let i = 0; i < o; i++) {
      let o = n ? i : a[i];
      ((!n && r.includes(o)) || n) && e[o] === void 0 && t[o] === void 0
        ? ((s[o] = void 0), c++)
        : ((s[o] = jf(e[o], t[o])), s[o] === e[o] && e[o] !== void 0 && c++);
    }
    return i === o && c === i ? e : s;
  }
  return t;
}
function Mf(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function Nf(e) {
  if (!Pf(e)) return !1;
  let t = e.constructor;
  if (t === void 0) return !0;
  let n = t.prototype;
  return !(
    !Pf(n) ||
    !n.hasOwnProperty(`isPrototypeOf`) ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function Pf(e) {
  return Object.prototype.toString.call(e) === `[object Object]`;
}
function Ff(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function If(e, t, n) {
  return typeof n.structuralSharing == `function`
    ? n.structuralSharing(e, t)
    : n.structuralSharing === !1
      ? t
      : jf(e, t);
}
function Lf(e, t, n = 0) {
  let r = [...e, t];
  return n && r.length > n ? r.slice(1) : r;
}
function Rf(e, t, n = 0) {
  let r = [t, ...e];
  return n && r.length > n ? r.slice(0, -1) : r;
}
var zf = Symbol();
function Bf(e, t) {
  return !e.queryFn && t?.initialPromise
    ? () => t.initialPromise
    : !e.queryFn || e.queryFn === zf
      ? () => Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`))
      : e.queryFn;
}
var Vf = new (class extends vf {
    #e;
    #t;
    #n;
    constructor() {
      (super(),
        (this.#n = (e) => {
          if (!yf && window.addEventListener) {
            let t = () => e();
            return (
              window.addEventListener(`visibilitychange`, t, !1),
              () => {
                window.removeEventListener(`visibilitychange`, t);
              }
            );
          }
        }));
    }
    onSubscribe() {
      this.#t || this.setEventListener(this.#n);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#t?.(), (this.#t = void 0));
    }
    setEventListener(e) {
      ((this.#n = e),
        this.#t?.(),
        (this.#t = e((e) => {
          typeof e == `boolean` ? this.setFocused(e) : this.onFocus();
        })));
    }
    setFocused(e) {
      this.#e !== e && ((this.#e = e), this.onFocus());
    }
    onFocus() {
      let e = this.isFocused();
      this.listeners.forEach((t) => {
        t(e);
      });
    }
    isFocused() {
      return typeof this.#e == `boolean`
        ? this.#e
        : globalThis.document?.visibilityState !== `hidden`;
    }
  })(),
  Hf = new (class extends vf {
    #e = !0;
    #t;
    #n;
    constructor() {
      (super(),
        (this.#n = (e) => {
          if (!yf && window.addEventListener) {
            let t = () => e(!0),
              n = () => e(!1);
            return (
              window.addEventListener(`online`, t, !1),
              window.addEventListener(`offline`, n, !1),
              () => {
                (window.removeEventListener(`online`, t),
                  window.removeEventListener(`offline`, n));
              }
            );
          }
        }));
    }
    onSubscribe() {
      this.#t || this.setEventListener(this.#n);
    }
    onUnsubscribe() {
      this.hasListeners() || (this.#t?.(), (this.#t = void 0));
    }
    setEventListener(e) {
      ((this.#n = e), this.#t?.(), (this.#t = e(this.setOnline.bind(this))));
    }
    setOnline(e) {
      this.#e !== e &&
        ((this.#e = e),
        this.listeners.forEach((t) => {
          t(e);
        }));
    }
    isOnline() {
      return this.#e;
    }
  })();
function Uf() {
  let e,
    t,
    n = new Promise((n, r) => {
      ((e = n), (t = r));
    });
  ((n.status = `pending`), n.catch(() => {}));
  function r(e) {
    (Object.assign(n, e), delete n.resolve, delete n.reject);
  }
  return (
    (n.resolve = (t) => {
      (r({ status: `fulfilled`, value: t }), e(t));
    }),
    (n.reject = (e) => {
      (r({ status: `rejected`, reason: e }), t(e));
    }),
    n
  );
}
function Wf(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function Gf(e) {
  return (e ?? `online`) !== `online` || Hf.isOnline();
}
var Kf = class extends Error {
  constructor(e) {
    (super(`CancelledError`),
      (this.revert = e?.revert),
      (this.silent = e?.silent));
  }
};
function qf(e) {
  return e instanceof Kf;
}
function Jf(e) {
  let t = !1,
    n = 0,
    r = !1,
    i,
    a = Uf(),
    o = (t) => {
      r || (f(new Kf(t)), e.abort?.());
    },
    s = () => {
      t = !0;
    },
    c = () => {
      t = !1;
    },
    l = () =>
      Vf.isFocused() &&
      (e.networkMode === `always` || Hf.isOnline()) &&
      e.canRun(),
    u = () => Gf(e.networkMode) && e.canRun(),
    d = (t) => {
      r || ((r = !0), e.onSuccess?.(t), i?.(), a.resolve(t));
    },
    f = (t) => {
      r || ((r = !0), e.onError?.(t), i?.(), a.reject(t));
    },
    p = () =>
      new Promise((t) => {
        ((i = (e) => {
          (r || l()) && t(e);
        }),
          e.onPause?.());
      }).then(() => {
        ((i = void 0), r || e.onContinue?.());
      }),
    m = () => {
      if (r) return;
      let i,
        a = n === 0 ? e.initialPromise : void 0;
      try {
        i = a ?? e.fn();
      } catch (e) {
        i = Promise.reject(e);
      }
      Promise.resolve(i)
        .then(d)
        .catch((i) => {
          if (r) return;
          let a = e.retry ?? (yf ? 0 : 3),
            o = e.retryDelay ?? Wf,
            s = typeof o == `function` ? o(n, i) : o,
            c =
              a === !0 ||
              (typeof a == `number` && n < a) ||
              (typeof a == `function` && a(n, i));
          t || !c
            ? f(i)
            : (n++,
              e.onFail?.(n, i),
              Ff(s)
                .then(() => (l() ? void 0 : p()))
                .then(() => {
                  t ? f(i) : m();
                }));
        });
    };
  return {
    promise: a,
    cancel: o,
    continue: () => (i?.(), a),
    cancelRetry: s,
    continueRetry: c,
    canStart: u,
    start: () => (u() ? m() : p().then(m), a),
  };
}
function Yf() {
  let e = [],
    t = 0,
    n = (e) => {
      e();
    },
    r = (e) => {
      e();
    },
    i = (e) => setTimeout(e, 0),
    a = (r) => {
      t
        ? e.push(r)
        : i(() => {
            n(r);
          });
    },
    o = () => {
      let t = e;
      ((e = []),
        t.length &&
          i(() => {
            r(() => {
              t.forEach((e) => {
                n(e);
              });
            });
          }));
    };
  return {
    batch: (e) => {
      let n;
      t++;
      try {
        n = e();
      } finally {
        (t--, t || o());
      }
      return n;
    },
    batchCalls:
      (e) =>
      (...t) => {
        a(() => {
          e(...t);
        });
      },
    schedule: a,
    setNotifyFunction: (e) => {
      n = e;
    },
    setBatchNotifyFunction: (e) => {
      r = e;
    },
    setScheduler: (e) => {
      i = e;
    },
  };
}
var Xf = Yf(),
  Zf = class {
    #e;
    destroy() {
      this.clearGcTimeout();
    }
    scheduleGc() {
      (this.clearGcTimeout(),
        Sf(this.gcTime) &&
          (this.#e = setTimeout(() => {
            this.optionalRemove();
          }, this.gcTime)));
    }
    updateGcTime(e) {
      this.gcTime = Math.max(this.gcTime || 0, e ?? (yf ? 1 / 0 : 3e5));
    }
    clearGcTimeout() {
      this.#e &&= (clearTimeout(this.#e), void 0);
    }
  },
  Qf = class extends Zf {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    constructor(e) {
      (super(),
        (this.#a = !1),
        (this.#i = e.defaultOptions),
        this.setOptions(e.options),
        (this.observers = []),
        (this.#n = e.cache),
        (this.queryKey = e.queryKey),
        (this.queryHash = e.queryHash),
        (this.#e = ep(this.options)),
        (this.state = e.state ?? this.#e),
        this.scheduleGc());
    }
    get meta() {
      return this.options.meta;
    }
    get promise() {
      return this.#r?.promise;
    }
    setOptions(e) {
      ((this.options = { ...this.#i, ...e }),
        this.updateGcTime(this.options.gcTime));
    }
    optionalRemove() {
      !this.observers.length &&
        this.state.fetchStatus === `idle` &&
        this.#n.remove(this);
    }
    setData(e, t) {
      let n = If(this.state.data, e, this.options);
      return (
        this.#o({
          data: n,
          type: `success`,
          dataUpdatedAt: t?.updatedAt,
          manual: t?.manual,
        }),
        n
      );
    }
    setState(e, t) {
      this.#o({ type: `setState`, state: e, setStateOptions: t });
    }
    cancel(e) {
      let t = this.#r?.promise;
      return (this.#r?.cancel(e), t ? t.then(bf).catch(bf) : Promise.resolve());
    }
    destroy() {
      (super.destroy(), this.cancel({ silent: !0 }));
    }
    reset() {
      (this.destroy(), this.setState(this.#e));
    }
    isActive() {
      return this.observers.some((e) => Tf(e.options.enabled, this) !== !1);
    }
    isDisabled() {
      return this.getObserversCount() > 0
        ? !this.isActive()
        : this.options.queryFn === zf ||
            this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
    }
    isStale() {
      return this.state.isInvalidated
        ? !0
        : this.getObserversCount() > 0
          ? this.observers.some((e) => e.getCurrentResult().isStale)
          : this.state.data === void 0;
    }
    isStaleByTime(e = 0) {
      return (
        this.state.isInvalidated ||
        this.state.data === void 0 ||
        !Cf(this.state.dataUpdatedAt, e)
      );
    }
    onFocus() {
      (this.observers
        .find((e) => e.shouldFetchOnWindowFocus())
        ?.refetch({ cancelRefetch: !1 }),
        this.#r?.continue());
    }
    onOnline() {
      (this.observers
        .find((e) => e.shouldFetchOnReconnect())
        ?.refetch({ cancelRefetch: !1 }),
        this.#r?.continue());
    }
    addObserver(e) {
      this.observers.includes(e) ||
        (this.observers.push(e),
        this.clearGcTimeout(),
        this.#n.notify({ type: `observerAdded`, query: this, observer: e }));
    }
    removeObserver(e) {
      this.observers.includes(e) &&
        ((this.observers = this.observers.filter((t) => t !== e)),
        this.observers.length ||
          (this.#r &&
            (this.#a ? this.#r.cancel({ revert: !0 }) : this.#r.cancelRetry()),
          this.scheduleGc()),
        this.#n.notify({ type: `observerRemoved`, query: this, observer: e }));
    }
    getObserversCount() {
      return this.observers.length;
    }
    invalidate() {
      this.state.isInvalidated || this.#o({ type: `invalidate` });
    }
    fetch(e, t) {
      if (this.state.fetchStatus !== `idle`) {
        if (this.state.data !== void 0 && t?.cancelRefetch)
          this.cancel({ silent: !0 });
        else if (this.#r) return (this.#r.continueRetry(), this.#r.promise);
      }
      if ((e && this.setOptions(e), !this.options.queryFn)) {
        let e = this.observers.find((e) => e.options.queryFn);
        e && this.setOptions(e.options);
      }
      let n = new AbortController(),
        r = (e) => {
          Object.defineProperty(e, "signal", {
            enumerable: !0,
            get: () => ((this.#a = !0), n.signal),
          });
        },
        i = {
          fetchOptions: t,
          options: this.options,
          queryKey: this.queryKey,
          state: this.state,
          fetchFn: () => {
            let e = Bf(this.options, t),
              n = { queryKey: this.queryKey, meta: this.meta };
            return (
              r(n),
              (this.#a = !1),
              this.options.persister ? this.options.persister(e, n, this) : e(n)
            );
          },
        };
      (r(i),
        this.options.behavior?.onFetch(i, this),
        (this.#t = this.state),
        (this.state.fetchStatus === `idle` ||
          this.state.fetchMeta !== i.fetchOptions?.meta) &&
          this.#o({ type: `fetch`, meta: i.fetchOptions?.meta }));
      let a = (e) => {
        ((qf(e) && e.silent) || this.#o({ type: `error`, error: e }),
          qf(e) ||
            (this.#n.config.onError?.(e, this),
            this.#n.config.onSettled?.(this.state.data, e, this)),
          this.scheduleGc());
      };
      return (
        (this.#r = Jf({
          initialPromise: t?.initialPromise,
          fn: i.fetchFn,
          abort: n.abort.bind(n),
          onSuccess: (e) => {
            if (e === void 0) a(Error(`${this.queryHash} data is undefined`));
            else {
              try {
                this.setData(e);
              } catch (e) {
                a(e);
                return;
              }
              (this.#n.config.onSuccess?.(e, this),
                this.#n.config.onSettled?.(e, this.state.error, this),
                this.scheduleGc());
            }
          },
          onError: a,
          onFail: (e, t) => {
            this.#o({ type: `failed`, failureCount: e, error: t });
          },
          onPause: () => {
            this.#o({ type: `pause` });
          },
          onContinue: () => {
            this.#o({ type: `continue` });
          },
          retry: i.options.retry,
          retryDelay: i.options.retryDelay,
          networkMode: i.options.networkMode,
          canRun: () => !0,
        })),
        this.#r.start()
      );
    }
    #o(e) {
      let t = (t) => {
        switch (e.type) {
          case `failed`:
            return {
              ...t,
              fetchFailureCount: e.failureCount,
              fetchFailureReason: e.error,
            };
          case `pause`:
            return { ...t, fetchStatus: `paused` };
          case `continue`:
            return { ...t, fetchStatus: `fetching` };
          case `fetch`:
            return {
              ...t,
              ...$f(t.data, this.options),
              fetchMeta: e.meta ?? null,
            };
          case `success`:
            return {
              ...t,
              data: e.data,
              dataUpdateCount: t.dataUpdateCount + 1,
              dataUpdatedAt: e.dataUpdatedAt ?? Date.now(),
              error: null,
              isInvalidated: !1,
              status: `success`,
              ...(!e.manual && {
                fetchStatus: `idle`,
                fetchFailureCount: 0,
                fetchFailureReason: null,
              }),
            };
          case `error`:
            let n = e.error;
            return qf(n) && n.revert && this.#t
              ? { ...this.#t, fetchStatus: `idle` }
              : {
                  ...t,
                  error: n,
                  errorUpdateCount: t.errorUpdateCount + 1,
                  errorUpdatedAt: Date.now(),
                  fetchFailureCount: t.fetchFailureCount + 1,
                  fetchFailureReason: n,
                  fetchStatus: `idle`,
                  status: `error`,
                };
          case `invalidate`:
            return { ...t, isInvalidated: !0 };
          case `setState`:
            return { ...t, ...e.state };
        }
      };
      ((this.state = t(this.state)),
        Xf.batch(() => {
          (this.observers.forEach((e) => {
            e.onQueryUpdate();
          }),
            this.#n.notify({ query: this, type: `updated`, action: e }));
        }));
    }
  };
function $f(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: Gf(t.networkMode) ? `fetching` : `paused`,
    ...(e === void 0 && { error: null, status: `pending` }),
  };
}
function ep(e) {
  let t = typeof e.initialData == `function` ? e.initialData() : e.initialData,
    n = t !== void 0,
    r = n
      ? typeof e.initialDataUpdatedAt == `function`
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? (r ?? Date.now()) : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? `success` : `pending`,
    fetchStatus: `idle`,
  };
}
var tp = class extends vf {
    constructor(e = {}) {
      (super(), (this.config = e), (this.#e = new Map()));
    }
    #e;
    build(e, t, n) {
      let r = t.queryKey,
        i = t.queryHash ?? Of(r, t),
        a = this.get(i);
      return (
        a ||
          ((a = new Qf({
            cache: this,
            queryKey: r,
            queryHash: i,
            options: e.defaultQueryOptions(t),
            state: n,
            defaultOptions: e.getQueryDefaults(r),
          })),
          this.add(a)),
        a
      );
    }
    add(e) {
      this.#e.has(e.queryHash) ||
        (this.#e.set(e.queryHash, e), this.notify({ type: `added`, query: e }));
    }
    remove(e) {
      let t = this.#e.get(e.queryHash);
      t &&
        (e.destroy(),
        t === e && this.#e.delete(e.queryHash),
        this.notify({ type: `removed`, query: e }));
    }
    clear() {
      Xf.batch(() => {
        this.getAll().forEach((e) => {
          this.remove(e);
        });
      });
    }
    get(e) {
      return this.#e.get(e);
    }
    getAll() {
      return [...this.#e.values()];
    }
    find(e) {
      let t = { exact: !0, ...e };
      return this.getAll().find((e) => Ef(t, e));
    }
    findAll(e = {}) {
      let t = this.getAll();
      return Object.keys(e).length > 0 ? t.filter((t) => Ef(e, t)) : t;
    }
    notify(e) {
      Xf.batch(() => {
        this.listeners.forEach((t) => {
          t(e);
        });
      });
    }
    onFocus() {
      Xf.batch(() => {
        this.getAll().forEach((e) => {
          e.onFocus();
        });
      });
    }
    onOnline() {
      Xf.batch(() => {
        this.getAll().forEach((e) => {
          e.onOnline();
        });
      });
    }
  },
  np = class extends Zf {
    #e;
    #t;
    #n;
    constructor(e) {
      (super(),
        (this.mutationId = e.mutationId),
        (this.#t = e.mutationCache),
        (this.#e = []),
        (this.state = e.state || rp()),
        this.setOptions(e.options),
        this.scheduleGc());
    }
    setOptions(e) {
      ((this.options = e), this.updateGcTime(this.options.gcTime));
    }
    get meta() {
      return this.options.meta;
    }
    addObserver(e) {
      this.#e.includes(e) ||
        (this.#e.push(e),
        this.clearGcTimeout(),
        this.#t.notify({ type: `observerAdded`, mutation: this, observer: e }));
    }
    removeObserver(e) {
      ((this.#e = this.#e.filter((t) => t !== e)),
        this.scheduleGc(),
        this.#t.notify({
          type: `observerRemoved`,
          mutation: this,
          observer: e,
        }));
    }
    optionalRemove() {
      this.#e.length ||
        (this.state.status === `pending`
          ? this.scheduleGc()
          : this.#t.remove(this));
    }
    continue() {
      return this.#n?.continue() ?? this.execute(this.state.variables);
    }
    async execute(e) {
      this.#n = Jf({
        fn: () =>
          this.options.mutationFn
            ? this.options.mutationFn(e)
            : Promise.reject(Error(`No mutationFn found`)),
        onFail: (e, t) => {
          this.#r({ type: `failed`, failureCount: e, error: t });
        },
        onPause: () => {
          this.#r({ type: `pause` });
        },
        onContinue: () => {
          this.#r({ type: `continue` });
        },
        retry: this.options.retry ?? 0,
        retryDelay: this.options.retryDelay,
        networkMode: this.options.networkMode,
        canRun: () => this.#t.canRun(this),
      });
      let t = this.state.status === `pending`,
        n = !this.#n.canStart();
      try {
        if (!t) {
          (this.#r({ type: `pending`, variables: e, isPaused: n }),
            await this.#t.config.onMutate?.(e, this));
          let t = await this.options.onMutate?.(e);
          t !== this.state.context &&
            this.#r({ type: `pending`, context: t, variables: e, isPaused: n });
        }
        let r = await this.#n.start();
        return (
          await this.#t.config.onSuccess?.(r, e, this.state.context, this),
          await this.options.onSuccess?.(r, e, this.state.context),
          await this.#t.config.onSettled?.(
            r,
            null,
            this.state.variables,
            this.state.context,
            this,
          ),
          await this.options.onSettled?.(r, null, e, this.state.context),
          this.#r({ type: `success`, data: r }),
          r
        );
      } catch (t) {
        try {
          throw (
            await this.#t.config.onError?.(t, e, this.state.context, this),
            await this.options.onError?.(t, e, this.state.context),
            await this.#t.config.onSettled?.(
              void 0,
              t,
              this.state.variables,
              this.state.context,
              this,
            ),
            await this.options.onSettled?.(void 0, t, e, this.state.context),
            t
          );
        } finally {
          this.#r({ type: `error`, error: t });
        }
      } finally {
        this.#t.runNext(this);
      }
    }
    #r(e) {
      let t = (t) => {
        switch (e.type) {
          case `failed`:
            return {
              ...t,
              failureCount: e.failureCount,
              failureReason: e.error,
            };
          case `pause`:
            return { ...t, isPaused: !0 };
          case `continue`:
            return { ...t, isPaused: !1 };
          case `pending`:
            return {
              ...t,
              context: e.context,
              data: void 0,
              failureCount: 0,
              failureReason: null,
              error: null,
              isPaused: e.isPaused,
              status: `pending`,
              variables: e.variables,
              submittedAt: Date.now(),
            };
          case `success`:
            return {
              ...t,
              data: e.data,
              failureCount: 0,
              failureReason: null,
              error: null,
              status: `success`,
              isPaused: !1,
            };
          case `error`:
            return {
              ...t,
              data: void 0,
              error: e.error,
              failureCount: t.failureCount + 1,
              failureReason: e.error,
              isPaused: !1,
              status: `error`,
            };
        }
      };
      ((this.state = t(this.state)),
        Xf.batch(() => {
          (this.#e.forEach((t) => {
            t.onMutationUpdate(e);
          }),
            this.#t.notify({ mutation: this, type: `updated`, action: e }));
        }));
    }
  };
function rp() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: `idle`,
    variables: void 0,
    submittedAt: 0,
  };
}
var ip = class extends vf {
  constructor(e = {}) {
    (super(), (this.config = e), (this.#e = new Map()), (this.#t = Date.now()));
  }
  #e;
  #t;
  build(e, t, n) {
    let r = new np({
      mutationCache: this,
      mutationId: ++this.#t,
      options: e.defaultMutationOptions(t),
      state: n,
    });
    return (this.add(r), r);
  }
  add(e) {
    let t = ap(e),
      n = this.#e.get(t) ?? [];
    (n.push(e), this.#e.set(t, n), this.notify({ type: `added`, mutation: e }));
  }
  remove(e) {
    let t = ap(e);
    if (this.#e.has(t)) {
      let n = this.#e.get(t)?.filter((t) => t !== e);
      n && (n.length === 0 ? this.#e.delete(t) : this.#e.set(t, n));
    }
    this.notify({ type: `removed`, mutation: e });
  }
  canRun(e) {
    let t = this.#e.get(ap(e))?.find((e) => e.state.status === `pending`);
    return !t || t === e;
  }
  runNext(e) {
    return (
      this.#e
        .get(ap(e))
        ?.find((t) => t !== e && t.state.isPaused)
        ?.continue() ?? Promise.resolve()
    );
  }
  clear() {
    Xf.batch(() => {
      this.getAll().forEach((e) => {
        this.remove(e);
      });
    });
  }
  getAll() {
    return [...this.#e.values()].flat();
  }
  find(e) {
    let t = { exact: !0, ...e };
    return this.getAll().find((e) => Df(t, e));
  }
  findAll(e = {}) {
    return this.getAll().filter((t) => Df(e, t));
  }
  notify(e) {
    Xf.batch(() => {
      this.listeners.forEach((t) => {
        t(e);
      });
    });
  }
  resumePausedMutations() {
    let e = this.getAll().filter((e) => e.state.isPaused);
    return Xf.batch(() => Promise.all(e.map((e) => e.continue().catch(bf))));
  }
};
function ap(e) {
  return e.options.scope?.id ?? String(e.mutationId);
}
function op(e) {
  return {
    onFetch: (t, n) => {
      let r = t.options,
        i = t.fetchOptions?.meta?.fetchMore?.direction,
        a = t.state.data?.pages || [],
        o = t.state.data?.pageParams || [],
        s = { pages: [], pageParams: [] },
        c = 0,
        l = async () => {
          let n = !1,
            l = (e) => {
              Object.defineProperty(e, "signal", {
                enumerable: !0,
                get: () => (
                  t.signal.aborted
                    ? (n = !0)
                    : t.signal.addEventListener(`abort`, () => {
                        n = !0;
                      }),
                  t.signal
                ),
              });
            },
            u = Bf(t.options, t.fetchOptions),
            d = async (e, r, i) => {
              if (n) return Promise.reject();
              if (r == null && e.pages.length) return Promise.resolve(e);
              let a = {
                queryKey: t.queryKey,
                pageParam: r,
                direction: i ? `backward` : `forward`,
                meta: t.options.meta,
              };
              l(a);
              let o = await u(a),
                { maxPages: s } = t.options,
                c = i ? Rf : Lf;
              return {
                pages: c(e.pages, o, s),
                pageParams: c(e.pageParams, r, s),
              };
            };
          if (i && a.length) {
            let e = i === `backward`,
              t = e ? cp : sp,
              n = { pages: a, pageParams: o };
            s = await d(n, t(r, n), e);
          } else {
            let t = e ?? a.length;
            do {
              let e = c === 0 ? (o[0] ?? r.initialPageParam) : sp(r, s);
              if (c > 0 && e == null) break;
              ((s = await d(s, e)), c++);
            } while (c < t);
          }
          return s;
        };
      t.fetchFn = t.options.persister
        ? () =>
            t.options.persister?.(
              l,
              { queryKey: t.queryKey, meta: t.options.meta, signal: t.signal },
              n,
            )
        : l;
    },
  };
}
function sp(e, { pages: t, pageParams: n }) {
  let r = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function cp(e, { pages: t, pageParams: n }) {
  return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, n[0], n) : void 0;
}
var lp = class {
  #e;
  #t;
  #n;
  #r;
  #i;
  #a;
  #o;
  #s;
  constructor(e = {}) {
    ((this.#e = e.queryCache || new tp()),
      (this.#t = e.mutationCache || new ip()),
      (this.#n = e.defaultOptions || {}),
      (this.#r = new Map()),
      (this.#i = new Map()),
      (this.#a = 0));
  }
  mount() {
    (this.#a++,
      this.#a === 1 &&
        ((this.#o = Vf.subscribe(async (e) => {
          e && (await this.resumePausedMutations(), this.#e.onFocus());
        })),
        (this.#s = Hf.subscribe(async (e) => {
          e && (await this.resumePausedMutations(), this.#e.onOnline());
        }))));
  }
  unmount() {
    (this.#a--,
      this.#a === 0 &&
        (this.#o?.(), (this.#o = void 0), this.#s?.(), (this.#s = void 0)));
  }
  isFetching(e) {
    return this.#e.findAll({ ...e, fetchStatus: `fetching` }).length;
  }
  isMutating(e) {
    return this.#t.findAll({ ...e, status: `pending` }).length;
  }
  getQueryData(e) {
    let t = this.defaultQueryOptions({ queryKey: e });
    return this.#e.get(t.queryHash)?.state.data;
  }
  ensureQueryData(e) {
    let t = this.getQueryData(e.queryKey);
    if (t === void 0) return this.fetchQuery(e);
    {
      let n = this.defaultQueryOptions(e),
        r = this.#e.build(this, n);
      return (
        e.revalidateIfStale &&
          r.isStaleByTime(wf(n.staleTime, r)) &&
          this.prefetchQuery(n),
        Promise.resolve(t)
      );
    }
  }
  getQueriesData(e) {
    return this.#e.findAll(e).map(({ queryKey: e, state: t }) => [e, t.data]);
  }
  setQueryData(e, t, n) {
    let r = this.defaultQueryOptions({ queryKey: e }),
      i = this.#e.get(r.queryHash)?.state.data,
      a = xf(t, i);
    if (a !== void 0)
      return this.#e.build(this, r).setData(a, { ...n, manual: !0 });
  }
  setQueriesData(e, t, n) {
    return Xf.batch(() =>
      this.#e
        .findAll(e)
        .map(({ queryKey: e }) => [e, this.setQueryData(e, t, n)]),
    );
  }
  getQueryState(e) {
    let t = this.defaultQueryOptions({ queryKey: e });
    return this.#e.get(t.queryHash)?.state;
  }
  removeQueries(e) {
    let t = this.#e;
    Xf.batch(() => {
      t.findAll(e).forEach((e) => {
        t.remove(e);
      });
    });
  }
  resetQueries(e, t) {
    let n = this.#e,
      r = { type: `active`, ...e };
    return Xf.batch(
      () => (
        n.findAll(e).forEach((e) => {
          e.reset();
        }),
        this.refetchQueries(r, t)
      ),
    );
  }
  cancelQueries(e = {}, t = {}) {
    let n = { revert: !0, ...t },
      r = Xf.batch(() => this.#e.findAll(e).map((e) => e.cancel(n)));
    return Promise.all(r).then(bf).catch(bf);
  }
  invalidateQueries(e = {}, t = {}) {
    return Xf.batch(() => {
      if (
        (this.#e.findAll(e).forEach((e) => {
          e.invalidate();
        }),
        e.refetchType === `none`)
      )
        return Promise.resolve();
      let n = { ...e, type: e.refetchType ?? e.type ?? `active` };
      return this.refetchQueries(n, t);
    });
  }
  refetchQueries(e = {}, t) {
    let n = { ...t, cancelRefetch: t?.cancelRefetch ?? !0 },
      r = Xf.batch(() =>
        this.#e
          .findAll(e)
          .filter((e) => !e.isDisabled())
          .map((e) => {
            let t = e.fetch(void 0, n);
            return (
              n.throwOnError || (t = t.catch(bf)),
              e.state.fetchStatus === `paused` ? Promise.resolve() : t
            );
          }),
      );
    return Promise.all(r).then(bf);
  }
  fetchQuery(e) {
    let t = this.defaultQueryOptions(e);
    t.retry === void 0 && (t.retry = !1);
    let n = this.#e.build(this, t);
    return n.isStaleByTime(wf(t.staleTime, n))
      ? n.fetch(t)
      : Promise.resolve(n.state.data);
  }
  prefetchQuery(e) {
    return this.fetchQuery(e).then(bf).catch(bf);
  }
  fetchInfiniteQuery(e) {
    return ((e.behavior = op(e.pages)), this.fetchQuery(e));
  }
  prefetchInfiniteQuery(e) {
    return this.fetchInfiniteQuery(e).then(bf).catch(bf);
  }
  ensureInfiniteQueryData(e) {
    return ((e.behavior = op(e.pages)), this.ensureQueryData(e));
  }
  resumePausedMutations() {
    return Hf.isOnline() ? this.#t.resumePausedMutations() : Promise.resolve();
  }
  getQueryCache() {
    return this.#e;
  }
  getMutationCache() {
    return this.#t;
  }
  getDefaultOptions() {
    return this.#n;
  }
  setDefaultOptions(e) {
    this.#n = e;
  }
  setQueryDefaults(e, t) {
    this.#r.set(kf(e), { queryKey: e, defaultOptions: t });
  }
  getQueryDefaults(e) {
    let t = [...this.#r.values()],
      n = {};
    return (
      t.forEach((t) => {
        Af(e, t.queryKey) && (n = { ...n, ...t.defaultOptions });
      }),
      n
    );
  }
  setMutationDefaults(e, t) {
    this.#i.set(kf(e), { mutationKey: e, defaultOptions: t });
  }
  getMutationDefaults(e) {
    let t = [...this.#i.values()],
      n = {};
    return (
      t.forEach((t) => {
        Af(e, t.mutationKey) && (n = { ...n, ...t.defaultOptions });
      }),
      n
    );
  }
  defaultQueryOptions(e) {
    if (e._defaulted) return e;
    let t = {
      ...this.#n.queries,
      ...this.getQueryDefaults(e.queryKey),
      ...e,
      _defaulted: !0,
    };
    return (
      (t.queryHash ||= Of(t.queryKey, t)),
      t.refetchOnReconnect === void 0 &&
        (t.refetchOnReconnect = t.networkMode !== `always`),
      t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
      !t.networkMode && t.persister && (t.networkMode = `offlineFirst`),
      t.enabled !== !0 && t.queryFn === zf && (t.enabled = !1),
      t
    );
  }
  defaultMutationOptions(e) {
    return e?._defaulted
      ? e
      : {
          ...this.#n.mutations,
          ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
          ...e,
          _defaulted: !0,
        };
  }
  clear() {
    (this.#e.clear(), this.#t.clear());
  }
};
function up(e) {
  return e;
}
function dp(e) {
  return {
    mutationKey: e.options.mutationKey,
    state: e.state,
    ...(e.options.scope && { scope: e.options.scope }),
    ...(e.meta && { meta: e.meta }),
  };
}
function fp(e, t) {
  return {
    state: {
      ...e.state,
      ...(e.state.data !== void 0 && { data: t(e.state.data) }),
    },
    queryKey: e.queryKey,
    queryHash: e.queryHash,
    ...(e.state.status === `pending` && {
      promise: e.promise
        ?.then(t)
        .catch((e) => Promise.reject(Error(`redacted`))),
    }),
    ...(e.meta && { meta: e.meta }),
  };
}
function pp(e) {
  return e.state.isPaused;
}
function mp(e) {
  return e.state.status === `success`;
}
function hp(e, t = {}) {
  let n =
      t.shouldDehydrateMutation ??
      e.getDefaultOptions().dehydrate?.shouldDehydrateMutation ??
      pp,
    r = e
      .getMutationCache()
      .getAll()
      .flatMap((e) => (n(e) ? [dp(e)] : [])),
    i =
      t.shouldDehydrateQuery ??
      e.getDefaultOptions().dehydrate?.shouldDehydrateQuery ??
      mp,
    a = t.serializeData ?? e.getDefaultOptions().dehydrate?.serializeData ?? up;
  return {
    mutations: r,
    queries: e
      .getQueryCache()
      .getAll()
      .flatMap((e) => (i(e) ? [fp(e, a)] : [])),
  };
}
function gp(e, t, n) {
  if (typeof t != `object` || !t) return;
  let r = e.getMutationCache(),
    i = e.getQueryCache(),
    a =
      n?.defaultOptions?.deserializeData ??
      e.getDefaultOptions().hydrate?.deserializeData ??
      up,
    o = t.mutations || [],
    s = t.queries || [];
  (o.forEach(({ state: t, ...i }) => {
    r.build(
      e,
      {
        ...e.getDefaultOptions().hydrate?.mutations,
        ...n?.defaultOptions?.mutations,
        ...i,
      },
      t,
    );
  }),
    s.forEach(
      ({ queryKey: t, state: r, queryHash: o, meta: s, promise: c }) => {
        let l = i.get(o),
          u = r.data === void 0 ? r.data : a(r.data);
        if (l) {
          if (l.state.dataUpdatedAt < r.dataUpdatedAt) {
            let { fetchStatus: e, ...t } = r;
            l.setState({ ...t, data: u });
          }
        } else
          l = i.build(
            e,
            {
              ...e.getDefaultOptions().hydrate?.queries,
              ...n?.defaultOptions?.queries,
              queryKey: t,
              queryHash: o,
              meta: s,
            },
            { ...r, data: u, fetchStatus: `idle` },
          );
        if (c) {
          let e = Promise.resolve(c).then(a);
          l.fetch(void 0, { initialPromise: e });
        }
      },
    ));
}
var _p = I.createContext(void 0),
  vp = ({ client: e, children: t }) => (
    I.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e],
    ),
    (0, B.jsx)(_p.Provider, { value: e, children: t })
  ),
  yp = I.createContext(!1).Provider,
  bp = [`added`, `removed`, `updated`];
function xp(e) {
  return bp.includes(e);
}
async function Sp({
  queryClient: e,
  persister: t,
  maxAge: n = 864e5,
  buster: r = ``,
  hydrateOptions: i,
}) {
  try {
    let a = await t.restoreClient();
    if (a) {
      if (a.timestamp) {
        let o = Date.now() - a.timestamp > n,
          s = a.buster !== r;
        o || s ? t.removeClient() : gp(e, a.clientState, i);
      } else t.removeClient();
    }
  } catch {
    t.removeClient();
  }
}
async function Cp({
  queryClient: e,
  persister: t,
  buster: n = ``,
  dehydrateOptions: r,
}) {
  let i = { buster: n, timestamp: Date.now(), clientState: hp(e, r) };
  await t.persistClient(i);
}
function wp(e) {
  let t = e.queryClient.getQueryCache().subscribe((t) => {
      xp(t.type) && Cp(e);
    }),
    n = e.queryClient.getMutationCache().subscribe((t) => {
      xp(t.type) && Cp(e);
    });
  return () => {
    (t(), n());
  };
}
var Tp = ({
  client: e,
  children: t,
  persistOptions: n,
  onSuccess: r,
  ...i
}) => {
  let [a, o] = I.useState(!0),
    s = I.useRef({ persistOptions: n, onSuccess: r }),
    c = I.useRef(!1);
  return (
    I.useEffect(() => {
      s.current = { persistOptions: n, onSuccess: r };
    }),
    I.useEffect(() => {
      let t = { ...s.current.persistOptions, queryClient: e };
      return (
        c.current ||
          ((c.current = !0),
          Sp(t).then(async () => {
            try {
              await s.current.onSuccess?.();
            } finally {
              o(!1);
            }
          })),
        a ? void 0 : wp(t)
      );
    }, [e, a]),
    (0, B.jsx)(vp, {
      client: e,
      ...i,
      children: (0, B.jsx)(yp, { value: a, children: t }),
    })
  );
};
function Ep() {}
function Dp({
  storage: e,
  key: t = `REACT_QUERY_OFFLINE_CACHE`,
  throttleTime: n = 1e3,
  serialize: r = JSON.stringify,
  deserialize: i = JSON.parse,
  retry: a,
}) {
  if (e) {
    let o = (n) => {
      try {
        e.setItem(t, r(n));
        return;
      } catch (e) {
        return e;
      }
    };
    return {
      persistClient: Op((e) => {
        let t = e,
          n = o(t),
          r = 0;
        for (; n && t;)
          (r++,
            (t = a?.({ persistedClient: t, error: n, errorCount: r })),
            t && (n = o(t)));
      }, n),
      restoreClient: () => {
        let n = e.getItem(t);
        if (n) return i(n);
      },
      removeClient: () => {
        e.removeItem(t);
      },
    };
  }
  return { persistClient: Ep, restoreClient: Ep, removeClient: Ep };
}
function Op(e, t = 100) {
  let n = null,
    r;
  return function (...i) {
    ((r = i),
      n === null &&
        (n = setTimeout(() => {
          (e(...r), (n = null));
        }, t)));
  };
}
var kp = I.createContext(void 0).Provider;
function Ap(e) {
  let { useStorage: t, children: n } = e,
    r,
    i;
  if (`useActiveCMInterface` in e) i = r = e.useActiveCMInterface;
  else if (`useActiveSteamInterface` in e) i = e.useActiveSteamInterface;
  else
    return (
      o(
        e,
        `neither useActiveCMInterface nor useActiveSteamInterface were provided`,
      ),
      n
    );
  let a = I.useMemo(
    () => ({
      useActiveSteamInterface: i,
      useActiveCMInterface: r,
      useStorage: t,
    }),
    [i, r, t],
  );
  return I.createElement(kp, { value: a }, n);
}
var jp = I.lazy(() =>
    f(
      () => import(`./chunk~8cde87c702.js`),
      __vite__mapDeps([0, 1, 2]),
      import.meta.url,
    ),
  ),
  Mp = I.lazy(() =>
    f(
      () => import(`./chunk~0280da068b.js`),
      __vite__mapDeps([3, 1, 4]),
      import.meta.url,
    ),
  ),
  Np = new lp({
    defaultOptions: { queries: { gcTime: 864e5, staleTime: 1 / 0 } },
  }),
  Pp = Dp({ storage: window.localStorage }),
  Fp = `v1`,
  Ip = class extends I.Component {
    render() {
      return (0, B.jsx)(g, {
        children: (0, B.jsx)(Tp, {
          client: Np,
          persistOptions: {
            persister: Pp,
            buster: Fp,
            maxAge: 6e4,
            dehydrateOptions: { shouldDehydrateQuery: (e) => e.meta?.persist },
          },
          children: (0, B.jsx)(Ap, {
            useActiveSteamInterface: () => void 0,
            useStorage: () => void 0,
            children: (0, B.jsx)(hf, {
              children: (0, B.jsx)(qo, {
                basename: E.base(),
                children: (0, B.jsx)(I.Suspense, {
                  fallback: null,
                  children: (0, B.jsxs)(Ko, {
                    children: [
                      (0, B.jsx)(Go, { path: E.oldgods(), component: jp }),
                      (0, B.jsx)(Go, {
                        path: E.cityneversleeps(),
                        component: Mp,
                      }),
                      (0, B.jsx)(Go, {
                        path: E.other(`:page`),
                        render: () => (0, B.jsx)(Ro, { to: E.base() }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          }),
        }),
      });
    }
  };
Ip = S([Fa], Ip);
var Lp = Ip,
  Rp = v((e) => {
    function t(e, t) {
      var n = e.length;
      e.push(t);
      a: for (; 0 < n;) {
        var r = (n - 1) >>> 1,
          a = e[r];
        if (0 < i(a, t)) ((e[r] = t), (e[n] = a), (n = r));
        else break a;
      }
    }
    function n(e) {
      return e.length === 0 ? null : e[0];
    }
    function r(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
          var s = 2 * (r + 1) - 1,
            c = e[s],
            l = s + 1,
            u = e[l];
          if (0 > i(c, n))
            l < a && 0 > i(u, c)
              ? ((e[r] = u), (e[l] = n), (r = l))
              : ((e[r] = c), (e[s] = n), (r = s));
          else if (l < a && 0 > i(u, n)) ((e[r] = u), (e[l] = n), (r = l));
          else break a;
        }
      }
      return t;
    }
    function i(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n === 0 ? e.id - t.id : n;
    }
    if (
      ((e.unstable_now = void 0),
      typeof performance == `object` && typeof performance.now == `function`)
    ) {
      var a = performance;
      e.unstable_now = function () {
        return a.now();
      };
    } else {
      var o = Date,
        s = o.now();
      e.unstable_now = function () {
        return o.now() - s;
      };
    }
    var c = [],
      l = [],
      u = 1,
      d = null,
      f = 3,
      p = !1,
      m = !1,
      h = !1,
      g = !1,
      _ = typeof setTimeout == `function` ? setTimeout : null,
      v = typeof clearTimeout == `function` ? clearTimeout : null,
      y = typeof setImmediate < `u` ? setImmediate : null;
    function b(e) {
      for (var i = n(l); i !== null;) {
        if (i.callback === null) r(l);
        else if (i.startTime <= e)
          (r(l), (i.sortIndex = i.expirationTime), t(c, i));
        else break;
        i = n(l);
      }
    }
    function x(e) {
      if (((h = !1), b(e), !m)) {
        if (n(c) !== null) ((m = !0), S || ((S = !0), ne()));
        else {
          var t = n(l);
          t !== null && ae(x, t.startTime - e);
        }
      }
    }
    var S = !1,
      ee = -1,
      te = 5,
      C = -1;
    function w() {
      return g ? !0 : !(e.unstable_now() - C < te);
    }
    function T() {
      if (((g = !1), S)) {
        var t = e.unstable_now();
        C = t;
        var i = !0;
        try {
          a: {
            ((m = !1), h && ((h = !1), v(ee), (ee = -1)), (p = !0));
            var a = f;
            try {
              b: {
                for (
                  b(t), d = n(c);
                  d !== null && !(d.expirationTime > t && w());
                ) {
                  var o = d.callback;
                  if (typeof o == `function`) {
                    ((d.callback = null), (f = d.priorityLevel));
                    var s = o(d.expirationTime <= t);
                    if (((t = e.unstable_now()), typeof s == `function`)) {
                      ((d.callback = s), b(t), (i = !0));
                      break b;
                    }
                    (d === n(c) && r(c), b(t));
                  } else r(c);
                  d = n(c);
                }
                if (d !== null) i = !0;
                else {
                  var u = n(l);
                  (u !== null && ae(x, u.startTime - t), (i = !1));
                }
              }
              break a;
            } finally {
              ((d = null), (f = a), (p = !1));
            }
            i = void 0;
          }
        } finally {
          i ? ne() : (S = !1);
        }
      }
    }
    var ne;
    if (typeof y == `function`)
      ne = function () {
        y(T);
      };
    else if (typeof MessageChannel < `u`) {
      var re = new MessageChannel(),
        ie = re.port2;
      ((re.port1.onmessage = T),
        (ne = function () {
          ie.postMessage(null);
        }));
    } else
      ne = function () {
        _(T, 0);
      };
    function ae(t, n) {
      ee = _(function () {
        t(e.unstable_now());
      }, n);
    }
    ((e.unstable_IdlePriority = 5),
      (e.unstable_ImmediatePriority = 1),
      (e.unstable_LowPriority = 4),
      (e.unstable_NormalPriority = 3),
      (e.unstable_Profiling = null),
      (e.unstable_UserBlockingPriority = 2),
      (e.unstable_cancelCallback = function (e) {
        e.callback = null;
      }),
      (e.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e
          ? console.error(
              `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`,
            )
          : (te = 0 < e ? Math.floor(1e3 / e) : 5);
      }),
      (e.unstable_getCurrentPriorityLevel = function () {
        return f;
      }),
      (e.unstable_next = function (e) {
        switch (f) {
          case 1:
          case 2:
          case 3:
            var t = 3;
            break;
          default:
            t = f;
        }
        var n = f;
        f = t;
        try {
          return e();
        } finally {
          f = n;
        }
      }),
      (e.unstable_requestPaint = function () {
        g = !0;
      }),
      (e.unstable_runWithPriority = function (e, t) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var n = f;
        f = e;
        try {
          return t();
        } finally {
          f = n;
        }
      }),
      (e.unstable_scheduleCallback = function (r, i, a) {
        var o = e.unstable_now();
        switch (
          (typeof a == `object` && a
            ? ((a = a.delay), (a = typeof a == `number` && 0 < a ? o + a : o))
            : (a = o),
          r)
        ) {
          case 1:
            var s = -1;
            break;
          case 2:
            s = 250;
            break;
          case 5:
            s = 1073741823;
            break;
          case 4:
            s = 1e4;
            break;
          default:
            s = 5e3;
        }
        return (
          (s = a + s),
          (r = {
            id: u++,
            callback: i,
            priorityLevel: r,
            startTime: a,
            expirationTime: s,
            sortIndex: -1,
          }),
          a > o
            ? ((r.sortIndex = a),
              t(l, r),
              n(c) === null &&
                r === n(l) &&
                (h ? (v(ee), (ee = -1)) : (h = !0), ae(x, a - o)))
            : ((r.sortIndex = s),
              t(c, r),
              m || p || ((m = !0), S || ((S = !0), ne()))),
          r
        );
      }),
      (e.unstable_shouldYield = w),
      (e.unstable_wrapCallback = function (e) {
        var t = f;
        return function () {
          var n = f;
          f = t;
          try {
            return e.apply(this, arguments);
          } finally {
            f = n;
          }
        };
      }));
  }),
  zp = v((e, t) => {
    t.exports = Rp();
  }),
  Bp = v((t) => {
    var n = zp(),
      r = e(),
      i = Xi();
    function a(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function o(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function s(e) {
      var t = e,
        n = e;
      if (e.alternate) for (; t.return;) t = t.return;
      else {
        e = t;
        do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
        while (e);
      }
      return t.tag === 3 ? n : null;
    }
    function c(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function l(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function u(e) {
      if (s(e) !== e) throw Error(a(188));
    }
    function d(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = s(e)), t === null)) throw Error(a(188));
        return t === e ? e : null;
      }
      for (var n = e, r = t; ;) {
        var i = n.return;
        if (i === null) break;
        var o = i.alternate;
        if (o === null) {
          if (((r = i.return), r !== null)) {
            n = r;
            continue;
          }
          break;
        }
        if (i.child === o.child) {
          for (o = i.child; o;) {
            if (o === n) return (u(i), e);
            if (o === r) return (u(i), t);
            o = o.sibling;
          }
          throw Error(a(188));
        }
        if (n.return !== r.return) ((n = i), (r = o));
        else {
          for (var c = !1, l = i.child; l;) {
            if (l === n) {
              ((c = !0), (n = i), (r = o));
              break;
            }
            if (l === r) {
              ((c = !0), (r = i), (n = o));
              break;
            }
            l = l.sibling;
          }
          if (!c) {
            for (l = o.child; l;) {
              if (l === n) {
                ((c = !0), (n = o), (r = i));
                break;
              }
              if (l === r) {
                ((c = !0), (r = o), (n = i));
                break;
              }
              l = l.sibling;
            }
            if (!c) throw Error(a(189));
          }
        }
        if (n.alternate !== r) throw Error(a(190));
      }
      if (n.tag !== 3) throw Error(a(188));
      return n.stateNode.current === n ? e : t;
    }
    function f(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null;) {
        if (((t = f(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    var p = Object.assign,
      m = Symbol.for(`react.element`),
      h = Symbol.for(`react.transitional.element`),
      g = Symbol.for(`react.portal`),
      _ = Symbol.for(`react.fragment`),
      v = Symbol.for(`react.strict_mode`),
      y = Symbol.for(`react.profiler`),
      b = Symbol.for(`react.consumer`),
      x = Symbol.for(`react.context`),
      S = Symbol.for(`react.forward_ref`),
      ee = Symbol.for(`react.suspense`),
      te = Symbol.for(`react.suspense_list`),
      C = Symbol.for(`react.memo`),
      w = Symbol.for(`react.lazy`),
      T = Symbol.for(`react.activity`),
      ne = Symbol.for(`react.memo_cache_sentinel`),
      re = Symbol.iterator;
    function ie(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (re && e[re]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var ae = Symbol.for(`react.client.reference`);
    function oe(e) {
      if (e == null) return null;
      if (typeof e == `function`)
        return e.$$typeof === ae ? null : e.displayName || e.name || null;
      if (typeof e == `string`) return e;
      switch (e) {
        case _:
          return `Fragment`;
        case y:
          return `Profiler`;
        case v:
          return `StrictMode`;
        case ee:
          return `Suspense`;
        case te:
          return `SuspenseList`;
        case T:
          return `Activity`;
      }
      if (typeof e == `object`)
        switch (e.$$typeof) {
          case g:
            return `Portal`;
          case x:
            return e.displayName || `Context`;
          case b:
            return (e._context.displayName || `Context`) + `.Consumer`;
          case S:
            var t = e.render;
            return (
              (e = e.displayName),
              (e ||=
                ((e = t.displayName || t.name || ``),
                e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
              e
            );
          case C:
            return (
              (t = e.displayName || null), t === null ? oe(e.type) || `Memo` : t
            );
          case w:
            ((t = e._payload), (e = e._init));
            try {
              return oe(e(t));
            } catch {}
        }
      return null;
    }
    var se = Array.isArray,
      E = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      D = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      ce = { pending: !1, data: null, method: null, action: null },
      le = [],
      ue = -1;
    function de(e) {
      return { current: e };
    }
    function O(e) {
      0 > ue || ((e.current = le[ue]), (le[ue] = null), ue--);
    }
    function k(e, t) {
      (ue++, (le[ue] = e.current), (e.current = t));
    }
    var fe = de(null),
      pe = de(null),
      me = de(null),
      he = de(null);
    function ge(e, t) {
      switch ((k(me, t), k(pe, e), k(fe, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? Bd(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI)))
            ((t = Bd(t)), (e = Vd(t, e)));
          else
            switch (e) {
              case `svg`:
                e = 1;
                break;
              case `math`:
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      (O(fe), k(fe, e));
    }
    function _e() {
      (O(fe), O(pe), O(me));
    }
    function ve(e) {
      e.memoizedState !== null && k(he, e);
      var t = fe.current,
        n = Vd(t, e.type);
      t !== n && (k(pe, e), k(fe, n));
    }
    function ye(e) {
      (pe.current === e && (O(fe), O(pe)),
        he.current === e && (O(he), (Zf._currentValue = ce)));
    }
    var be, xe;
    function Se(e) {
      if (be === void 0)
        try {
          throw Error();
        } catch (e) {
          var t = e.stack.trim().match(/\n( *(at )?)/);
          ((be = (t && t[1]) || ``),
            (xe =
              -1 <
              e.stack.indexOf(`
    at`)
                ? ` (<anonymous>)`
                : -1 < e.stack.indexOf(`@`)
                  ? `@unknown:0:0`
                  : ``));
        }
      return (
        `
` +
        be +
        e +
        xe
      );
    }
    var Ce = !1;
    function we(e, t) {
      if (!e || Ce) return ``;
      Ce = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var r = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var n = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(n.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == `object` && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(n, []);
                  } catch (e) {
                    var r = e;
                  }
                  Reflect.construct(e, [], n);
                } else {
                  try {
                    n.call();
                  } catch (e) {
                    r = e;
                  }
                  e.call(n.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (e) {
                  r = e;
                }
                (n = e()) &&
                  typeof n.catch == `function` &&
                  n.catch(function () {});
              }
            } catch (e) {
              if (e && r && typeof e.stack == `string`)
                return [e.stack, r.stack];
            }
            return [null, null];
          },
        };
        r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
        var i = Object.getOwnPropertyDescriptor(
          r.DetermineComponentFrameRoot,
          `name`,
        );
        i &&
          i.configurable &&
          Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
            value: `DetermineComponentFrameRoot`,
          });
        var a = r.DetermineComponentFrameRoot(),
          o = a[0],
          s = a[1];
        if (o && s) {
          var c = o.split(`
`),
            l = s.split(`
`);
          for (
            i = r = 0;
            r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);
          )
            r++;
          for (; i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);)
            i++;
          if (r === c.length || i === l.length)
            for (
              r = c.length - 1, i = l.length - 1;
              1 <= r && 0 <= i && c[r] !== l[i];
            )
              i--;
          for (; 1 <= r && 0 <= i; r--, i--)
            if (c[r] !== l[i]) {
              if (r !== 1 || i !== 1)
                do
                  if ((r--, i--, 0 > i || c[r] !== l[i])) {
                    var u =
                      `
` + c[r].replace(` at new `, ` at `);
                    return (
                      e.displayName &&
                        u.includes(`<anonymous>`) &&
                        (u = u.replace(`<anonymous>`, e.displayName)),
                      u
                    );
                  }
                while (1 <= r && 0 <= i);
              break;
            }
        }
      } finally {
        ((Ce = !1), (Error.prepareStackTrace = n));
      }
      return (n = e ? e.displayName || e.name : ``) ? Se(n) : ``;
    }
    function Te(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Se(e.type);
        case 16:
          return Se(`Lazy`);
        case 13:
          return e.child !== t && t !== null
            ? Se(`Suspense Fallback`)
            : Se(`Suspense`);
        case 19:
          return Se(`SuspenseList`);
        case 0:
        case 15:
          return we(e.type, !1);
        case 11:
          return we(e.type.render, !1);
        case 1:
          return we(e.type, !0);
        case 31:
          return Se(`Activity`);
        default:
          return ``;
      }
    }
    function Ee(e) {
      try {
        var t = ``,
          n = null;
        do ((t += Te(e, n)), (n = e), (e = e.return));
        while (e);
        return t;
      } catch (e) {
        return (
          `
Error generating stack: ` +
          e.message +
          `
` +
          e.stack
        );
      }
    }
    var De = Object.prototype.hasOwnProperty,
      Oe = n.unstable_scheduleCallback,
      ke = n.unstable_cancelCallback,
      Ae = n.unstable_shouldYield,
      je = n.unstable_requestPaint,
      Me = n.unstable_now,
      Ne = n.unstable_getCurrentPriorityLevel,
      Pe = n.unstable_ImmediatePriority,
      Fe = n.unstable_UserBlockingPriority,
      Ie = n.unstable_NormalPriority,
      Le = n.unstable_LowPriority,
      Re = n.unstable_IdlePriority,
      ze = n.log,
      Be = n.unstable_setDisableYieldValue,
      Ve = null,
      He = null;
    function Ue(e) {
      if (
        (typeof ze == `function` && Be(e),
        He && typeof He.setStrictMode == `function`)
      )
        try {
          He.setStrictMode(Ve, e);
        } catch {}
    }
    var We = Math.clz32 ? Math.clz32 : qe,
      Ge = Math.log,
      Ke = Math.LN2;
    function qe(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((Ge(e) / Ke) | 0)) | 0);
    }
    var Je = 256,
      Ye = 262144,
      Xe = 4194304;
    function Ze(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return e;
      }
    }
    function Qe(e, t, n) {
      var r = e.pendingLanes;
      if (r === 0) return 0;
      var i = 0,
        a = e.suspendedLanes,
        o = e.pingedLanes;
      e = e.warmLanes;
      var s = r & 134217727;
      return (
        s === 0
          ? ((s = r & ~a),
            s === 0
              ? o === 0
                ? n || ((n = r & ~e), n !== 0 && (i = Ze(n)))
                : (i = Ze(o))
              : (i = Ze(s)))
          : ((r = s & ~a),
            r === 0
              ? ((o &= s),
                o === 0
                  ? n || ((n = s & ~e), n !== 0 && (i = Ze(n)))
                  : (i = Ze(o)))
              : (i = Ze(r))),
        i === 0
          ? 0
          : t !== 0 &&
              t !== i &&
              (t & a) === 0 &&
              ((a = i & -i), (n = t & -t), a >= n || (a === 32 && n & 4194048))
            ? t
            : i
      );
    }
    function A(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function $e(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function et() {
      var e = Xe;
      return ((Xe <<= 1), !(Xe & 62914560) && (Xe = 4194304), e);
    }
    function tt(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function nt(e, t) {
      ((e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
    }
    function rt(e, t, n, r, i, a) {
      var o = e.pendingLanes;
      ((e.pendingLanes = n),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= n),
        (e.entangledLanes &= n),
        (e.errorRecoveryDisabledLanes &= n),
        (e.shellSuspendCounter = 0));
      var s = e.entanglements,
        c = e.expirationTimes,
        l = e.hiddenUpdates;
      for (n = o & ~n; 0 < n;) {
        var u = 31 - We(n),
          d = 1 << u;
        ((s[u] = 0), (c[u] = -1));
        var f = l[u];
        if (f !== null)
          for (l[u] = null, u = 0; u < f.length; u++) {
            var p = f[u];
            p !== null && (p.lane &= -536870913);
          }
        n &= ~d;
      }
      (r !== 0 && it(e, r, 0),
        a !== 0 &&
          i === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= a & ~(o & ~t)));
    }
    function it(e, t, n) {
      ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
      var r = 31 - We(t);
      ((e.entangledLanes |= t),
        (e.entanglements[r] = e.entanglements[r] | 1073741824 | (n & 261930)));
    }
    function at(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n;) {
        var r = 31 - We(n),
          i = 1 << r;
        ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
      }
    }
    function ot(e, t) {
      var n = t & -t;
      return (
        (n = n & 42 ? 1 : st(n)), (n & (e.suspendedLanes | t)) === 0 ? n : 0
      );
    }
    function st(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 134217728;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function ct(e) {
      return (
        (e &= -e), 2 < e ? (8 < e ? (e & 134217727 ? 32 : 268435456) : 8) : 2
      );
    }
    function lt() {
      var e = D.p;
      return e === 0 ? ((e = window.event), e === void 0 ? 32 : pp(e.type)) : e;
    }
    function ut(e, t) {
      var n = D.p;
      try {
        return ((D.p = e), t());
      } finally {
        D.p = n;
      }
    }
    var dt = Math.random().toString(36).slice(2),
      ft = `__reactFiber$` + dt,
      pt = `__reactProps$` + dt,
      mt = `__reactContainer$` + dt,
      ht = `__reactEvents$` + dt,
      gt = `__reactListeners$` + dt,
      _t = `__reactHandles$` + dt,
      vt = `__reactResources$` + dt,
      yt = `__reactMarker$` + dt;
    function bt(e) {
      (delete e[ft], delete e[pt], delete e[ht], delete e[gt], delete e[_t]);
    }
    function xt(e) {
      var t = e[ft];
      if (t) return t;
      for (var n = e.parentNode; n;) {
        if ((t = n[mt] || n[ft])) {
          if (
            ((n = t.alternate),
            t.child !== null || (n !== null && n.child !== null))
          )
            for (e = uf(e); e !== null;) {
              if ((n = e[ft])) return n;
              e = uf(e);
            }
          return t;
        }
        ((e = n), (n = e.parentNode));
      }
      return null;
    }
    function St(e) {
      if ((e = e[ft] || e[mt])) {
        var t = e.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return e;
      }
      return null;
    }
    function Ct(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(a(33));
    }
    function wt(e) {
      var t = e[vt];
      return (
        (t ||= e[vt] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function Tt(e) {
      e[yt] = !0;
    }
    var Et = new Set(),
      Dt = {};
    function Ot(e, t) {
      (kt(e, t), kt(e + `Capture`, t));
    }
    function kt(e, t) {
      for (Dt[e] = t, e = 0; e < t.length; e++) Et.add(t[e]);
    }
    var At = RegExp(
        `^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`,
      ),
      jt = {},
      Mt = {};
    function Nt(e) {
      return De.call(Mt, e)
        ? !0
        : De.call(jt, e)
          ? !1
          : At.test(e)
            ? (Mt[e] = !0)
            : ((jt[e] = !0), !1);
    }
    function Pt(e, t, n) {
      if (Nt(t)) {
        if (n === null) e.removeAttribute(t);
        else {
          switch (typeof n) {
            case `undefined`:
            case `function`:
            case `symbol`:
              e.removeAttribute(t);
              return;
            case `boolean`:
              var r = t.toLowerCase().slice(0, 5);
              if (r !== `data-` && r !== `aria-`) {
                e.removeAttribute(t);
                return;
              }
          }
          e.setAttribute(t, `` + n);
        }
      }
    }
    function Ft(e, t, n) {
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, `` + n);
      }
    }
    function It(e, t, n, r) {
      if (r === null) e.removeAttribute(n);
      else {
        switch (typeof r) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(n);
            return;
        }
        e.setAttributeNS(t, n, `` + r);
      }
    }
    function Lt(e) {
      switch (typeof e) {
        case `bigint`:
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
          return e;
        case `object`:
          return e;
        default:
          return ``;
      }
    }
    function Rt(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === `input` &&
        (t === `checkbox` || t === `radio`)
      );
    }
    function zt(e, t, n) {
      var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        r !== void 0 &&
        typeof r.get == `function` &&
        typeof r.set == `function`
      ) {
        var i = r.get,
          a = r.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return i.call(this);
            },
            set: function (e) {
              ((n = `` + e), a.call(this, e));
            },
          }),
          Object.defineProperty(e, t, { enumerable: r.enumerable }),
          {
            getValue: function () {
              return n;
            },
            setValue: function (e) {
              n = `` + e;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function Bt(e) {
      if (!e._valueTracker) {
        var t = Rt(e) ? `checked` : `value`;
        e._valueTracker = zt(e, t, `` + e[t]);
      }
    }
    function Vt(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = ``;
      return (
        e && (r = Rt(e) ? (e.checked ? `true` : `false`) : e.value),
        (e = r),
        e !== n && (t.setValue(e), !0)
      );
    }
    function Ht(e) {
      if (((e ||= typeof document < `u` ? document : void 0), e === void 0))
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    var Ut = /[\n"\\]/g;
    function Wt(e) {
      return e.replace(Ut, function (e) {
        return `\\` + e.charCodeAt(0).toString(16) + ` `;
      });
    }
    function Gt(e, t, n, r, i, a, o, s) {
      ((e.name = ``),
        o != null &&
        typeof o != `function` &&
        typeof o != `symbol` &&
        typeof o != `boolean`
          ? (e.type = o)
          : e.removeAttribute(`type`),
        t == null
          ? (o !== `submit` && o !== `reset`) || e.removeAttribute(`value`)
          : o === `number`
            ? ((t === 0 && e.value === ``) || e.value != t) &&
              (e.value = `` + Lt(t))
            : e.value !== `` + Lt(t) && (e.value = `` + Lt(t)),
        t == null
          ? n == null
            ? r != null && e.removeAttribute(`value`)
            : qt(e, o, Lt(n))
          : qt(e, o, Lt(t)),
        i == null && a != null && (e.defaultChecked = !!a),
        i != null &&
          (e.checked = i && typeof i != `function` && typeof i != `symbol`),
        s != null &&
        typeof s != `function` &&
        typeof s != `symbol` &&
        typeof s != `boolean`
          ? (e.name = `` + Lt(s))
          : e.removeAttribute(`name`));
    }
    function Kt(e, t, n, r, i, a, o, s) {
      if (
        (a != null &&
          typeof a != `function` &&
          typeof a != `symbol` &&
          typeof a != `boolean` &&
          (e.type = a),
        t != null || n != null)
      ) {
        if (!((a !== `submit` && a !== `reset`) || t != null)) {
          Bt(e);
          return;
        }
        ((n = n == null ? `` : `` + Lt(n)),
          (t = t == null ? n : `` + Lt(t)),
          s || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((r ??= i),
        (r = typeof r != `function` && typeof r != `symbol` && !!r),
        (e.checked = s ? e.checked : !!r),
        (e.defaultChecked = !!r),
        o != null &&
          typeof o != `function` &&
          typeof o != `symbol` &&
          typeof o != `boolean` &&
          (e.name = o),
        Bt(e));
    }
    function qt(e, t, n) {
      (t === `number` && Ht(e.ownerDocument) === e) ||
        e.defaultValue === `` + n ||
        (e.defaultValue = `` + n);
    }
    function Jt(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++)
          ((i = t.hasOwnProperty(`$` + e[n].value)),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0));
      } else {
        for (n = `` + Lt(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function Yt(e, t, n) {
      t != null && ((t = `` + Lt(t)), t !== e.value && (e.value = t), n == null)
        ? e.defaultValue !== t && (e.defaultValue = t)
        : (e.defaultValue = n == null ? `` : `` + Lt(n));
    }
    function Xt(e, t, n, r) {
      if (t == null) {
        if (r != null) {
          if (n != null) throw Error(a(92));
          if (se(r)) {
            if (1 < r.length) throw Error(a(93));
            r = r[0];
          }
          n = r;
        }
        ((n ??= ``), (t = n));
      }
      ((n = Lt(t)),
        (e.defaultValue = n),
        (r = e.textContent),
        r === n && r !== `` && r !== null && (e.value = r),
        Bt(e));
    }
    function Zt(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var Qt = new Set(
      `animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(
        ` `,
      ),
    );
    function $t(e, t, n) {
      var r = t.indexOf(`--`) === 0;
      n == null || typeof n == `boolean` || n === ``
        ? r
          ? e.setProperty(t, ``)
          : t === `float`
            ? (e.cssFloat = ``)
            : (e[t] = ``)
        : r
          ? e.setProperty(t, n)
          : typeof n != `number` || n === 0 || Qt.has(t)
            ? t === `float`
              ? (e.cssFloat = n)
              : (e[t] = (`` + n).trim())
            : (e[t] = n + `px`);
    }
    function en(e, t, n) {
      if (t != null && typeof t != `object`) throw Error(a(62));
      if (((e = e.style), n != null)) {
        for (var r in n)
          !n.hasOwnProperty(r) ||
            (t != null && t.hasOwnProperty(r)) ||
            (r.indexOf(`--`) === 0
              ? e.setProperty(r, ``)
              : r === `float`
                ? (e.cssFloat = ``)
                : (e[r] = ``));
        for (var i in t)
          ((r = t[i]), t.hasOwnProperty(i) && n[i] !== r && $t(e, i, r));
      } else for (var o in t) t.hasOwnProperty(o) && $t(e, o, t[o]);
    }
    function tn(e) {
      if (e.indexOf(`-`) === -1) return !1;
      switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
          return !1;
        default:
          return !0;
      }
    }
    var nn = new Map([
        [`acceptCharset`, `accept-charset`],
        [`htmlFor`, `for`],
        [`httpEquiv`, `http-equiv`],
        [`crossOrigin`, `crossorigin`],
        [`accentHeight`, `accent-height`],
        [`alignmentBaseline`, `alignment-baseline`],
        [`arabicForm`, `arabic-form`],
        [`baselineShift`, `baseline-shift`],
        [`capHeight`, `cap-height`],
        [`clipPath`, `clip-path`],
        [`clipRule`, `clip-rule`],
        [`colorInterpolation`, `color-interpolation`],
        [`colorInterpolationFilters`, `color-interpolation-filters`],
        [`colorProfile`, `color-profile`],
        [`colorRendering`, `color-rendering`],
        [`dominantBaseline`, `dominant-baseline`],
        [`enableBackground`, `enable-background`],
        [`fillOpacity`, `fill-opacity`],
        [`fillRule`, `fill-rule`],
        [`floodColor`, `flood-color`],
        [`floodOpacity`, `flood-opacity`],
        [`fontFamily`, `font-family`],
        [`fontSize`, `font-size`],
        [`fontSizeAdjust`, `font-size-adjust`],
        [`fontStretch`, `font-stretch`],
        [`fontStyle`, `font-style`],
        [`fontVariant`, `font-variant`],
        [`fontWeight`, `font-weight`],
        [`glyphName`, `glyph-name`],
        [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
        [`glyphOrientationVertical`, `glyph-orientation-vertical`],
        [`horizAdvX`, `horiz-adv-x`],
        [`horizOriginX`, `horiz-origin-x`],
        [`imageRendering`, `image-rendering`],
        [`letterSpacing`, `letter-spacing`],
        [`lightingColor`, `lighting-color`],
        [`markerEnd`, `marker-end`],
        [`markerMid`, `marker-mid`],
        [`markerStart`, `marker-start`],
        [`overlinePosition`, `overline-position`],
        [`overlineThickness`, `overline-thickness`],
        [`paintOrder`, `paint-order`],
        [`panose-1`, `panose-1`],
        [`pointerEvents`, `pointer-events`],
        [`renderingIntent`, `rendering-intent`],
        [`shapeRendering`, `shape-rendering`],
        [`stopColor`, `stop-color`],
        [`stopOpacity`, `stop-opacity`],
        [`strikethroughPosition`, `strikethrough-position`],
        [`strikethroughThickness`, `strikethrough-thickness`],
        [`strokeDasharray`, `stroke-dasharray`],
        [`strokeDashoffset`, `stroke-dashoffset`],
        [`strokeLinecap`, `stroke-linecap`],
        [`strokeLinejoin`, `stroke-linejoin`],
        [`strokeMiterlimit`, `stroke-miterlimit`],
        [`strokeOpacity`, `stroke-opacity`],
        [`strokeWidth`, `stroke-width`],
        [`textAnchor`, `text-anchor`],
        [`textDecoration`, `text-decoration`],
        [`textRendering`, `text-rendering`],
        [`transformOrigin`, `transform-origin`],
        [`underlinePosition`, `underline-position`],
        [`underlineThickness`, `underline-thickness`],
        [`unicodeBidi`, `unicode-bidi`],
        [`unicodeRange`, `unicode-range`],
        [`unitsPerEm`, `units-per-em`],
        [`vAlphabetic`, `v-alphabetic`],
        [`vHanging`, `v-hanging`],
        [`vIdeographic`, `v-ideographic`],
        [`vMathematical`, `v-mathematical`],
        [`vectorEffect`, `vector-effect`],
        [`vertAdvY`, `vert-adv-y`],
        [`vertOriginX`, `vert-origin-x`],
        [`vertOriginY`, `vert-origin-y`],
        [`wordSpacing`, `word-spacing`],
        [`writingMode`, `writing-mode`],
        [`xmlnsXlink`, `xmlns:xlink`],
        [`xHeight`, `x-height`],
      ]),
      rn =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function an(e) {
      return rn.test(`` + e)
        ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`
        : e;
    }
    function on() {}
    var sn = null;
    function cn(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var ln = null,
      un = null;
    function dn(e) {
      var t = St(e);
      if (t && (e = t.stateNode)) {
        var n = e[pt] || null;
        a: switch (((e = t.stateNode), t.type)) {
          case `input`:
            if (
              (Gt(
                e,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name,
              ),
              (t = n.name),
              n.type === `radio` && t != null)
            ) {
              for (n = e; n.parentNode;) n = n.parentNode;
              for (
                n = n.querySelectorAll(
                  `input[name="` + Wt(`` + t) + `"][type="radio"]`,
                ),
                  t = 0;
                t < n.length;
                t++
              ) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var i = r[pt] || null;
                  if (!i) throw Error(a(90));
                  Gt(
                    r,
                    i.value,
                    i.defaultValue,
                    i.defaultValue,
                    i.checked,
                    i.defaultChecked,
                    i.type,
                    i.name,
                  );
                }
              }
              for (t = 0; t < n.length; t++)
                ((r = n[t]), r.form === e.form && Vt(r));
            }
            break a;
          case `textarea`:
            Yt(e, n.value, n.defaultValue);
            break a;
          case `select`:
            ((t = n.value), t != null && Jt(e, !!n.multiple, t, !1));
        }
      }
    }
    var fn = !1;
    function pn(e, t, n) {
      if (fn) return e(t, n);
      fn = !0;
      try {
        return e(t);
      } finally {
        if (
          ((fn = !1),
          (ln !== null || un !== null) &&
            (Su(), ln && ((t = ln), (e = un), (un = ln = null), dn(t), e)))
        )
          for (t = 0; t < e.length; t++) dn(e[t]);
      }
    }
    function mn(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = n[pt] || null;
      if (r === null) return null;
      n = r[t];
      a: switch (t) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
          ((r = !r.disabled) ||
            ((e = e.type),
            (r =
              e !== `button` &&
              e !== `input` &&
              e !== `select` &&
              e !== `textarea`)),
            (e = !r));
          break a;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && typeof n != `function`) throw Error(a(231, t, typeof n));
      return n;
    }
    var hn =
        typeof window < `u` &&
        window.document !== void 0 &&
        window.document.createElement !== void 0,
      gn = !1;
    if (hn)
      try {
        var _n = {};
        (Object.defineProperty(_n, "passive", {
          get: function () {
            gn = !0;
          },
        }),
          window.addEventListener(`test`, _n, _n),
          window.removeEventListener(`test`, _n, _n));
      } catch {
        gn = !1;
      }
    var vn = null,
      yn = null,
      bn = null;
    function xn() {
      if (bn) return bn;
      var e,
        t = yn,
        n = t.length,
        r,
        i = `value` in vn ? vn.value : vn.textContent,
        a = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var o = n - e;
      for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
      return (bn = i.slice(e, 1 < r ? 1 - r : void 0));
    }
    function Sn(e) {
      var t = e.keyCode;
      return (
        `charCode` in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function j() {
      return !0;
    }
    function Cn() {
      return !1;
    }
    function wn(e) {
      function t(t, n, r, i, a) {
        for (var o in ((this._reactName = t),
        (this._targetInst = r),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = a),
        (this.currentTarget = null),
        e))
          e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(i) : i[o]));
        return (
          (this.isDefaultPrevented = (
            i.defaultPrevented == null
              ? !1 === i.returnValue
              : i.defaultPrevented
          )
            ? j
            : Cn),
          (this.isPropagationStopped = Cn),
          this
        );
      }
      return (
        p(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != `unknown` && (e.returnValue = !1),
              (this.isDefaultPrevented = j));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
              (this.isPropagationStopped = j));
          },
          persist: function () {},
          isPersistent: j,
        }),
        t
      );
    }
    var Tn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      En = wn(Tn),
      Dn = p({}, Tn, { view: 0, detail: 0 }),
      On = wn(Dn),
      kn,
      An,
      jn,
      Mn = p({}, Dn, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: Hn,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return `movementX` in e
            ? e.movementX
            : (e !== jn &&
                (jn && e.type === `mousemove`
                  ? ((kn = e.screenX - jn.screenX),
                    (An = e.screenY - jn.screenY))
                  : (An = kn = 0),
                (jn = e)),
              kn);
        },
        movementY: function (e) {
          return `movementY` in e ? e.movementY : An;
        },
      }),
      Nn = wn(Mn),
      Pn = wn(p({}, Mn, { dataTransfer: 0 })),
      Fn = wn(p({}, Dn, { relatedTarget: 0 })),
      In = wn(
        p({}, Tn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      ),
      Ln = wn(
        p({}, Tn, {
          clipboardData: function (e) {
            return `clipboardData` in e
              ? e.clipboardData
              : window.clipboardData;
          },
        }),
      ),
      Rn = wn(p({}, Tn, { data: 0 })),
      M = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`,
      },
      zn = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`,
      },
      Bn = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`,
      };
    function Vn(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = Bn[e])
          ? !!t[e]
          : !1;
    }
    function Hn() {
      return Vn;
    }
    var Un = wn(
        p({}, Dn, {
          key: function (e) {
            if (e.key) {
              var t = M[e.key] || e.key;
              if (t !== `Unidentified`) return t;
            }
            return e.type === `keypress`
              ? ((e = Sn(e)), e === 13 ? `Enter` : String.fromCharCode(e))
              : e.type === `keydown` || e.type === `keyup`
                ? zn[e.keyCode] || `Unidentified`
                : ``;
          },
          code: 0,
          location: 0,
          ctrlKey: 0,
          shiftKey: 0,
          altKey: 0,
          metaKey: 0,
          repeat: 0,
          locale: 0,
          getModifierState: Hn,
          charCode: function (e) {
            return e.type === `keypress` ? Sn(e) : 0;
          },
          keyCode: function (e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
          },
          which: function (e) {
            return e.type === `keypress`
              ? Sn(e)
              : e.type === `keydown` || e.type === `keyup`
                ? e.keyCode
                : 0;
          },
        }),
      ),
      Wn = wn(
        p({}, Mn, {
          pointerId: 0,
          width: 0,
          height: 0,
          pressure: 0,
          tangentialPressure: 0,
          tiltX: 0,
          tiltY: 0,
          twist: 0,
          pointerType: 0,
          isPrimary: 0,
        }),
      ),
      Gn = wn(
        p({}, Dn, {
          touches: 0,
          targetTouches: 0,
          changedTouches: 0,
          altKey: 0,
          metaKey: 0,
          ctrlKey: 0,
          shiftKey: 0,
          getModifierState: Hn,
        }),
      ),
      Kn = wn(p({}, Tn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
      qn = wn(
        p({}, Mn, {
          deltaX: function (e) {
            return `deltaX` in e
              ? e.deltaX
              : `wheelDeltaX` in e
                ? -e.wheelDeltaX
                : 0;
          },
          deltaY: function (e) {
            return `deltaY` in e
              ? e.deltaY
              : `wheelDeltaY` in e
                ? -e.wheelDeltaY
                : `wheelDelta` in e
                  ? -e.wheelDelta
                  : 0;
          },
          deltaZ: 0,
          deltaMode: 0,
        }),
      ),
      Jn = wn(p({}, Tn, { newState: 0, oldState: 0 })),
      Yn = [9, 13, 27, 32],
      Xn = hn && `CompositionEvent` in window,
      Zn = null;
    hn && `documentMode` in document && (Zn = document.documentMode);
    var Qn = hn && `TextEvent` in window && !Zn,
      $n = hn && (!Xn || (Zn && 8 < Zn && 11 >= Zn)),
      er = ` `,
      tr = !1;
    function nr(e, t) {
      switch (e) {
        case `keyup`:
          return Yn.indexOf(t.keyCode) !== -1;
        case `keydown`:
          return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
          return !0;
        default:
          return !1;
      }
    }
    function rr(e) {
      return (
        (e = e.detail), typeof e == `object` && `data` in e ? e.data : null
      );
    }
    var ir = !1;
    function ar(e, t) {
      switch (e) {
        case `compositionend`:
          return rr(t);
        case `keypress`:
          return t.which === 32 ? ((tr = !0), er) : null;
        case `textInput`:
          return ((e = t.data), e === er && tr ? null : e);
        default:
          return null;
      }
    }
    function or(e, t) {
      if (ir)
        return e === `compositionend` || (!Xn && nr(e, t))
          ? ((e = xn()), (bn = yn = vn = null), (ir = !1), e)
          : null;
      switch (e) {
        case `paste`:
          return null;
        case `keypress`:
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case `compositionend`:
          return $n && t.locale !== `ko` ? null : t.data;
        default:
          return null;
      }
    }
    var sr = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function cr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === `input` ? !!sr[e.type] : t === `textarea`;
    }
    function lr(e, t, n, r) {
      (ln ? (un ? un.push(r) : (un = [r])) : (ln = r),
        (t = Td(t, `onChange`)),
        0 < t.length &&
          ((n = new En(`onChange`, `change`, null, n, r)),
          e.push({ event: n, listeners: t })));
    }
    var ur = null,
      dr = null;
    function fr(e) {
      yd(e, 0);
    }
    function pr(e) {
      if (Vt(Ct(e))) return e;
    }
    function mr(e, t) {
      if (e === `change`) return t;
    }
    var hr = !1;
    if (hn) {
      var gr;
      if (hn) {
        var _r = `oninput` in document;
        if (!_r) {
          var vr = document.createElement(`div`);
          (vr.setAttribute(`oninput`, `return;`),
            (_r = typeof vr.oninput == `function`));
        }
        gr = _r;
      } else gr = !1;
      hr = gr && (!document.documentMode || 9 < document.documentMode);
    }
    function yr() {
      ur && (ur.detachEvent(`onpropertychange`, br), (dr = ur = null));
    }
    function br(e) {
      if (e.propertyName === `value` && pr(dr)) {
        var t = [];
        (lr(t, dr, e, cn(e)), pn(fr, t));
      }
    }
    function xr(e, t, n) {
      e === `focusin`
        ? (yr(), (ur = t), (dr = n), ur.attachEvent(`onpropertychange`, br))
        : e === `focusout` && yr();
    }
    function Sr(e) {
      if (e === `selectionchange` || e === `keyup` || e === `keydown`)
        return pr(dr);
    }
    function Cr(e, t) {
      if (e === `click`) return pr(t);
    }
    function wr(e, t) {
      if (e === `input` || e === `change`) return pr(t);
    }
    function Tr(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var Er = typeof Object.is == `function` ? Object.is : Tr;
    function Dr(e, t) {
      if (Er(e, t)) return !0;
      if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!De.call(t, i) || !Er(e[i], t[i])) return !1;
      }
      return !0;
    }
    function Or(e) {
      for (; e && e.firstChild;) e = e.firstChild;
      return e;
    }
    function kr(e, t) {
      var n = Or(e);
      e = 0;
      for (var r; n;) {
        if (n.nodeType === 3) {
          if (((r = e + n.textContent.length), e <= t && r >= t))
            return { node: n, offset: t - e };
          e = r;
        }
        a: {
          for (; n;) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break a;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = Or(n);
      }
    }
    function Ar(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? Ar(e, t.parentNode)
              : `contains` in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function jr(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = Ht(e.document); t instanceof e.HTMLIFrameElement;) {
        try {
          var n = typeof t.contentWindow.location.href == `string`;
        } catch {
          n = !1;
        }
        if (n) e = t.contentWindow;
        else break;
        t = Ht(e.document);
      }
      return t;
    }
    function Mr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === `input` &&
          (e.type === `text` ||
            e.type === `search` ||
            e.type === `tel` ||
            e.type === `url` ||
            e.type === `password`)) ||
          t === `textarea` ||
          e.contentEditable === `true`)
      );
    }
    var Nr = hn && `documentMode` in document && 11 >= document.documentMode,
      Pr = null,
      Fr = null,
      Ir = null,
      Lr = !1;
    function Rr(e, t, n) {
      var r =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      Lr ||
        Pr == null ||
        Pr !== Ht(r) ||
        ((r = Pr),
        `selectionStart` in r && Mr(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = (
              (r.ownerDocument && r.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            })),
        (Ir && Dr(Ir, r)) ||
          ((Ir = r),
          (r = Td(Fr, `onSelect`)),
          0 < r.length &&
            ((t = new En(`onSelect`, `select`, null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = Pr))));
    }
    function zr(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n[`Webkit` + e] = `webkit` + t),
        (n[`Moz` + e] = `moz` + t),
        n
      );
    }
    var Br = {
        animationend: zr(`Animation`, `AnimationEnd`),
        animationiteration: zr(`Animation`, `AnimationIteration`),
        animationstart: zr(`Animation`, `AnimationStart`),
        transitionrun: zr(`Transition`, `TransitionRun`),
        transitionstart: zr(`Transition`, `TransitionStart`),
        transitioncancel: zr(`Transition`, `TransitionCancel`),
        transitionend: zr(`Transition`, `TransitionEnd`),
      },
      Vr = {},
      Hr = {};
    hn &&
      ((Hr = document.createElement(`div`).style),
      `AnimationEvent` in window ||
        (delete Br.animationend.animation,
        delete Br.animationiteration.animation,
        delete Br.animationstart.animation),
      `TransitionEvent` in window || delete Br.transitionend.transition);
    function Ur(e) {
      if (Vr[e]) return Vr[e];
      if (!Br[e]) return e;
      var t = Br[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in Hr) return (Vr[e] = t[n]);
      return e;
    }
    var Wr = Ur(`animationend`),
      Gr = Ur(`animationiteration`),
      Kr = Ur(`animationstart`),
      qr = Ur(`transitionrun`),
      Jr = Ur(`transitionstart`),
      Yr = Ur(`transitioncancel`),
      Xr = Ur(`transitionend`),
      Zr = new Map(),
      Qr =
        `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
          ` `,
        );
    Qr.push(`scrollEnd`);
    function $r(e, t) {
      (Zr.set(e, t), Ot(t, [e]));
    }
    var ei =
        typeof reportError == `function`
          ? reportError
          : function (e) {
              if (
                typeof window == `object` &&
                typeof window.ErrorEvent == `function`
              ) {
                var t = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == `object` && e && typeof e.message == `string`
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == `object` &&
                typeof process.emit == `function`
              ) {
                process.emit(`uncaughtException`, e);
                return;
              }
              console.error(e);
            },
      ti = [],
      ni = 0,
      ri = 0;
    function ii() {
      for (var e = ni, t = (ri = ni = 0); t < e;) {
        var n = ti[t];
        ti[t++] = null;
        var r = ti[t];
        ti[t++] = null;
        var i = ti[t];
        ti[t++] = null;
        var a = ti[t];
        if (((ti[t++] = null), r !== null && i !== null)) {
          var o = r.pending;
          (o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
            (r.pending = i));
        }
        a !== 0 && si(n, i, a);
      }
    }
    function ai(e, t, n, r) {
      ((ti[ni++] = e),
        (ti[ni++] = t),
        (ti[ni++] = n),
        (ti[ni++] = r),
        (ri |= r),
        (e.lanes |= r),
        (e = e.alternate),
        e !== null && (e.lanes |= r));
    }
    function N(e, t, n, r) {
      return (ai(e, t, n, r), ci(e));
    }
    function oi(e, t) {
      return (ai(e, null, null, t), ci(e));
    }
    function si(e, t, n) {
      e.lanes |= n;
      var r = e.alternate;
      r !== null && (r.lanes |= n);
      for (var i = !1, a = e.return; a !== null;)
        ((a.childLanes |= n),
          (r = a.alternate),
          r !== null && (r.childLanes |= n),
          a.tag === 22 &&
            ((e = a.stateNode), e === null || e._visibility & 1 || (i = !0)),
          (e = a),
          (a = a.return));
      return e.tag === 3
        ? ((a = e.stateNode),
          i &&
            t !== null &&
            ((i = 31 - We(n)),
            (e = a.hiddenUpdates),
            (r = e[i]),
            r === null ? (e[i] = [t]) : r.push(t),
            (t.lane = n | 536870912)),
          a)
        : null;
    }
    function ci(e) {
      if (50 < pu) throw ((pu = 0), (mu = null), Error(a(185)));
      for (var t = e.return; t !== null;) ((e = t), (t = e.return));
      return e.tag === 3 ? e.stateNode : null;
    }
    var li = {};
    function ui(e, t, n, r) {
      ((this.tag = e),
        (this.key = n),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function di(e, t, n, r) {
      return new ui(e, t, n, r);
    }
    function fi(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function pi(e, t) {
      var n = e.alternate;
      return (
        n === null
          ? ((n = di(e.tag, t, e.key, e.mode)),
            (n.elementType = e.elementType),
            (n.type = e.type),
            (n.stateNode = e.stateNode),
            (n.alternate = e),
            (e.alternate = n))
          : ((n.pendingProps = t),
            (n.type = e.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = e.flags & 65011712),
        (n.childLanes = e.childLanes),
        (n.lanes = e.lanes),
        (n.child = e.child),
        (n.memoizedProps = e.memoizedProps),
        (n.memoizedState = e.memoizedState),
        (n.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (n.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (n.sibling = e.sibling),
        (n.index = e.index),
        (n.ref = e.ref),
        (n.refCleanup = e.refCleanup),
        n
      );
    }
    function mi(e, t) {
      e.flags &= 65011714;
      var n = e.alternate;
      return (
        n === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = n.childLanes),
            (e.lanes = n.lanes),
            (e.child = n.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = n.memoizedProps),
            (e.memoizedState = n.memoizedState),
            (e.updateQueue = n.updateQueue),
            (e.type = n.type),
            (t = n.dependencies),
            (e.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function hi(e, t, n, r, i, o) {
      var s = 0;
      if (((r = e), typeof e == `function`)) fi(e) && (s = 1);
      else if (typeof e == `string`)
        s = Hf(e, n, fe.current)
          ? 26
          : e === `html` || e === `head` || e === `body`
            ? 27
            : 5;
      else
        a: switch (e) {
          case T:
            return (
              (e = di(31, n, t, i)), (e.elementType = T), (e.lanes = o), e
            );
          case _:
            return gi(n.children, i, o, t);
          case v:
            ((s = 8), (i |= 24));
            break;
          case y:
            return (
              (e = di(12, n, t, i | 2)), (e.elementType = y), (e.lanes = o), e
            );
          case ee:
            return (
              (e = di(13, n, t, i)), (e.elementType = ee), (e.lanes = o), e
            );
          case te:
            return (
              (e = di(19, n, t, i)), (e.elementType = te), (e.lanes = o), e
            );
          default:
            if (typeof e == `object` && e)
              switch (e.$$typeof) {
                case x:
                  s = 10;
                  break a;
                case b:
                  s = 9;
                  break a;
                case S:
                  s = 11;
                  break a;
                case C:
                  s = 14;
                  break a;
                case w:
                  ((s = 16), (r = null));
                  break a;
              }
            ((s = 29),
              (n = Error(a(130, e === null ? `null` : typeof e, ``))),
              (r = null));
        }
      return (
        (t = di(s, n, t, i)),
        (t.elementType = e),
        (t.type = r),
        (t.lanes = o),
        t
      );
    }
    function gi(e, t, n, r) {
      return ((e = di(7, e, r, t)), (e.lanes = n), e);
    }
    function _i(e, t, n) {
      return ((e = di(6, e, null, t)), (e.lanes = n), e);
    }
    function vi(e) {
      var t = di(18, null, null, 0);
      return ((t.stateNode = e), t);
    }
    function yi(e, t, n) {
      return (
        (t = di(4, e.children === null ? [] : e.children, e.key, t)),
        (t.lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var bi = new WeakMap();
    function xi(e, t) {
      if (typeof e == `object` && e) {
        var n = bi.get(e);
        return n === void 0
          ? ((t = { value: e, source: t, stack: Ee(t) }), bi.set(e, t), t)
          : n;
      }
      return { value: e, source: t, stack: Ee(t) };
    }
    var Si = [],
      Ci = 0,
      wi = null,
      Ti = 0,
      Ei = [],
      Di = 0,
      Oi = null,
      ki = 1,
      Ai = ``;
    function ji(e, t) {
      ((Si[Ci++] = Ti), (Si[Ci++] = wi), (wi = e), (Ti = t));
    }
    function Mi(e, t, n) {
      ((Ei[Di++] = ki), (Ei[Di++] = Ai), (Ei[Di++] = Oi), (Oi = e));
      var r = ki;
      e = Ai;
      var i = 32 - We(r) - 1;
      ((r &= ~(1 << i)), (n += 1));
      var a = 32 - We(t) + i;
      if (30 < a) {
        var o = i - (i % 5);
        ((a = (r & ((1 << o) - 1)).toString(32)),
          (r >>= o),
          (i -= o),
          (ki = (1 << (32 - We(t) + i)) | (n << i) | r),
          (Ai = a + e));
      } else ((ki = (1 << a) | (n << i) | r), (Ai = e));
    }
    function Ni(e) {
      e.return !== null && (ji(e, 1), Mi(e, 1, 0));
    }
    function Pi(e) {
      for (; e === wi;)
        ((wi = Si[--Ci]), (Si[Ci] = null), (Ti = Si[--Ci]), (Si[Ci] = null));
      for (; e === Oi;)
        ((Oi = Ei[--Di]),
          (Ei[Di] = null),
          (Ai = Ei[--Di]),
          (Ei[Di] = null),
          (ki = Ei[--Di]),
          (Ei[Di] = null));
    }
    function Fi(e, t) {
      ((Ei[Di++] = ki),
        (Ei[Di++] = Ai),
        (Ei[Di++] = Oi),
        (ki = t.id),
        (Ai = t.overflow),
        (Oi = e));
    }
    var Ii = null,
      P = null,
      F = !1,
      Li = null,
      Ri = !1,
      zi = Error(a(519));
    function Bi(e) {
      throw (
        Ki(
          xi(
            Error(
              a(
                418,
                1 < arguments.length && arguments[1] !== void 0 && arguments[1]
                  ? `text`
                  : `HTML`,
                ``,
              ),
            ),
            e,
          ),
        ),
        zi
      );
    }
    function Vi(e) {
      var t = e.stateNode,
        n = e.type,
        r = e.memoizedProps;
      switch (((t[ft] = e), (t[pt] = r), n)) {
        case `dialog`:
          (Z(`cancel`, t), Z(`close`, t));
          break;
        case `iframe`:
        case `object`:
        case `embed`:
          Z(`load`, t);
          break;
        case `video`:
        case `audio`:
          for (n = 0; n < _d.length; n++) Z(_d[n], t);
          break;
        case `source`:
          Z(`error`, t);
          break;
        case `img`:
        case `image`:
        case `link`:
          (Z(`error`, t), Z(`load`, t));
          break;
        case `details`:
          Z(`toggle`, t);
          break;
        case `input`:
          (Z(`invalid`, t),
            Kt(
              t,
              r.value,
              r.defaultValue,
              r.checked,
              r.defaultChecked,
              r.type,
              r.name,
              !0,
            ));
          break;
        case `select`:
          Z(`invalid`, t);
          break;
        case `textarea`:
          (Z(`invalid`, t), Xt(t, r.value, r.defaultValue, r.children));
      }
      ((n = r.children),
        (typeof n != `string` &&
          typeof n != `number` &&
          typeof n != `bigint`) ||
        t.textContent === `` + n ||
        !0 === r.suppressHydrationWarning ||
        jd(t.textContent, n)
          ? (r.popover != null && (Z(`beforetoggle`, t), Z(`toggle`, t)),
            r.onScroll != null && Z(`scroll`, t),
            r.onScrollEnd != null && Z(`scrollend`, t),
            r.onClick != null && (t.onclick = on),
            (t = !0))
          : (t = !1),
        t || Bi(e, !0));
    }
    function Hi(e) {
      for (Ii = e.return; Ii;)
        switch (Ii.tag) {
          case 5:
          case 31:
          case 13:
            Ri = !1;
            return;
          case 27:
          case 3:
            Ri = !0;
            return;
          default:
            Ii = Ii.return;
        }
    }
    function Ui(e) {
      if (e !== Ii) return !1;
      if (!F) return (Hi(e), (F = !0), !1);
      var t = e.tag,
        n;
      if (
        ((n = t !== 3 && t !== 27) &&
          ((n = t === 5) &&
            ((n = e.type),
            (n =
              n === `form` || n === `button` || Hd(e.type, e.memoizedProps))),
          (n = !n)),
        n && P && Bi(e),
        Hi(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(a(317));
        P = lf(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(a(317));
        P = lf(e);
      } else
        t === 27
          ? ((t = P), Xd(e.type) ? ((e = cf), (cf = null), (P = e)) : (P = t))
          : (P = Ii ? sf(e.stateNode.nextSibling) : null);
      return !0;
    }
    function Wi() {
      ((P = Ii = null), (F = !1));
    }
    function Gi() {
      var e = Li;
      return (
        e !== null &&
          ($l === null ? ($l = e) : $l.push.apply($l, e), (Li = null)),
        e
      );
    }
    function Ki(e) {
      Li === null ? (Li = [e]) : Li.push(e);
    }
    var qi = de(null),
      Ji = null,
      I = null;
    function Yi(e, t, n) {
      (k(qi, t._currentValue), (t._currentValue = n));
    }
    function Zi(e) {
      ((e._currentValue = qi.current), O(qi));
    }
    function Qi(e, t, n) {
      for (; e !== null;) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) === t
            ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
            : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
          e === n)
        )
          break;
        e = e.return;
      }
    }
    function $i(e, t, n, r) {
      var i = e.child;
      for (i !== null && (i.return = e); i !== null;) {
        var o = i.dependencies;
        if (o !== null) {
          var s = i.child;
          o = o.firstContext;
          a: for (; o !== null;) {
            var c = o;
            o = i;
            for (var l = 0; l < t.length; l++)
              if (c.context === t[l]) {
                ((o.lanes |= n),
                  (c = o.alternate),
                  c !== null && (c.lanes |= n),
                  Qi(o.return, n, e),
                  r || (s = null));
                break a;
              }
            o = c.next;
          }
        } else if (i.tag === 18) {
          if (((s = i.return), s === null)) throw Error(a(341));
          ((s.lanes |= n),
            (o = s.alternate),
            o !== null && (o.lanes |= n),
            Qi(s, n, e),
            (s = null));
        } else s = i.child;
        if (s !== null) s.return = i;
        else
          for (s = i; s !== null;) {
            if (s === e) {
              s = null;
              break;
            }
            if (((i = s.sibling), i !== null)) {
              ((i.return = s.return), (s = i));
              break;
            }
            s = s.return;
          }
        i = s;
      }
    }
    function ea(e, t, n, r) {
      e = null;
      for (var i = t, o = !1; i !== null;) {
        if (!o) {
          if (i.flags & 524288) o = !0;
          else if (i.flags & 262144) break;
        }
        if (i.tag === 10) {
          var s = i.alternate;
          if (s === null) throw Error(a(387));
          if (((s = s.memoizedProps), s !== null)) {
            var c = i.type;
            Er(i.pendingProps.value, s.value) ||
              (e === null ? (e = [c]) : e.push(c));
          }
        } else if (i === he.current) {
          if (((s = i.alternate), s === null)) throw Error(a(387));
          s.memoizedState.memoizedState !== i.memoizedState.memoizedState &&
            (e === null ? (e = [Zf]) : e.push(Zf));
        }
        i = i.return;
      }
      (e !== null && $i(t, e, n, r), (t.flags |= 262144));
    }
    function ta(e) {
      for (e = e.firstContext; e !== null;) {
        if (!Er(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function na(e) {
      ((Ji = e),
        (I = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null));
    }
    function ra(e) {
      return aa(Ji, e);
    }
    function ia(e, t) {
      return (Ji === null && na(e), aa(e, t));
    }
    function aa(e, t) {
      var n = t._currentValue;
      if (((t = { context: t, memoizedValue: n, next: null }), I === null)) {
        if (e === null) throw Error(a(308));
        ((I = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288));
      } else I = I.next = t;
      return n;
    }
    var oa =
        typeof AbortController < `u`
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (t, n) {
                    e.push(n);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  e.forEach(function (e) {
                    return e();
                  }));
              };
            },
      sa = n.unstable_scheduleCallback,
      ca = n.unstable_NormalPriority,
      la = {
        $$typeof: x,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function ua() {
      return { controller: new oa(), data: new Map(), refCount: 0 };
    }
    function da(e) {
      (e.refCount--,
        e.refCount === 0 &&
          sa(ca, function () {
            e.controller.abort();
          }));
    }
    var fa = null,
      pa = 0,
      ma = 0,
      ha = null;
    function ga(e, t) {
      if (fa === null) {
        var n = (fa = []);
        ((pa = 0),
          (ma = dd()),
          (ha = {
            status: `pending`,
            value: void 0,
            then: function (e) {
              n.push(e);
            },
          }));
      }
      return (pa++, t.then(_a, _a), t);
    }
    function _a() {
      if (--pa === 0 && fa !== null) {
        ha !== null && (ha.status = `fulfilled`);
        var e = fa;
        ((fa = null), (ma = 0), (ha = null));
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function va(e, t) {
      var n = [],
        r = {
          status: `pending`,
          value: null,
          reason: null,
          then: function (e) {
            n.push(e);
          },
        };
      return (
        e.then(
          function () {
            ((r.status = `fulfilled`), (r.value = t));
            for (var e = 0; e < n.length; e++) (0, n[e])(t);
          },
          function (e) {
            for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++)
              (0, n[e])(void 0);
          },
        ),
        r
      );
    }
    var ya = E.S;
    E.S = function (e, t) {
      ((nu = Me()),
        typeof t == `object` && t && typeof t.then == `function` && ga(e, t),
        ya !== null && ya(e, t));
    };
    var ba = de(null);
    function xa() {
      var e = ba.current;
      return e === null ? W.pooledCache : e;
    }
    function Sa(e, t) {
      t === null ? k(ba, ba.current) : k(ba, t.pool);
    }
    function Ca() {
      var e = xa();
      return e === null ? null : { parent: la._currentValue, pool: e };
    }
    var wa = Error(a(460)),
      Ta = Error(a(474)),
      Ea = Error(a(542)),
      Da = { then: function () {} };
    function Oa(e) {
      return ((e = e.status), e === `fulfilled` || e === `rejected`);
    }
    function ka(e, t, n) {
      switch (
        ((n = e[n]),
        n === void 0 ? e.push(t) : n !== t && (t.then(on, on), (t = n)),
        t.status)
      ) {
        case `fulfilled`:
          return t.value;
        case `rejected`:
          throw ((e = t.reason), Na(e), e);
        default:
          if (typeof t.status == `string`) t.then(on, on);
          else {
            if (((e = W), e !== null && 100 < e.shellSuspendCounter))
              throw Error(a(482));
            ((e = t),
              (e.status = `pending`),
              e.then(
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `fulfilled`), (n.value = e));
                  }
                },
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `rejected`), (n.reason = e));
                  }
                },
              ));
          }
          switch (t.status) {
            case `fulfilled`:
              return t.value;
            case `rejected`:
              throw ((e = t.reason), Na(e), e);
          }
          throw ((ja = t), wa);
      }
    }
    function Aa(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (e) {
        throw typeof e == `object` && e && typeof e.then == `function`
          ? ((ja = e), wa)
          : e;
      }
    }
    var ja = null;
    function Ma() {
      if (ja === null) throw Error(a(459));
      var e = ja;
      return ((ja = null), e);
    }
    function Na(e) {
      if (e === wa || e === Ea) throw Error(a(483));
    }
    var Pa = null,
      Fa = 0;
    function Ia(e) {
      var t = Fa;
      return ((Fa += 1), Pa === null && (Pa = []), ka(Pa, e, t));
    }
    function La(e, t) {
      ((t = t.props.ref), (e.ref = t === void 0 ? null : t));
    }
    function Ra(e, t) {
      throw t.$$typeof === m
        ? Error(a(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            a(
              31,
              e === `[object Object]`
                ? `object with keys {` + Object.keys(t).join(`, `) + `}`
                : e,
            ),
          ));
    }
    function za(e) {
      function t(t, n) {
        if (e) {
          var r = t.deletions;
          r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
        }
      }
      function n(n, r) {
        if (!e) return null;
        for (; r !== null;) (t(n, r), (r = r.sibling));
        return null;
      }
      function r(e) {
        for (var t = new Map(); e !== null;)
          (e.key === null ? t.set(e.index, e) : t.set(e.key, e),
            (e = e.sibling));
        return t;
      }
      function i(e, t) {
        return ((e = pi(e, t)), (e.index = 0), (e.sibling = null), e);
      }
      function o(t, n, r) {
        return (
          (t.index = r),
          e
            ? ((r = t.alternate),
              r === null
                ? ((t.flags |= 67108866), n)
                : ((r = r.index), r < n ? ((t.flags |= 67108866), n) : r))
            : ((t.flags |= 1048576), n)
        );
      }
      function s(t) {
        return (e && t.alternate === null && (t.flags |= 67108866), t);
      }
      function c(e, t, n, r) {
        return t === null || t.tag !== 6
          ? ((t = _i(n, e.mode, r)), (t.return = e), t)
          : ((t = i(t, n)), (t.return = e), t);
      }
      function l(e, t, n, r) {
        var a = n.type;
        return a === _
          ? d(e, t, n.props.children, r, n.key)
          : t !== null &&
              (t.elementType === a ||
                (typeof a == `object` &&
                  a &&
                  a.$$typeof === w &&
                  Aa(a) === t.type))
            ? ((t = i(t, n.props)), La(t, n), (t.return = e), t)
            : ((t = hi(n.type, n.key, n.props, null, e.mode, r)),
              La(t, n),
              (t.return = e),
              t);
      }
      function u(e, t, n, r) {
        return t === null ||
          t.tag !== 4 ||
          t.stateNode.containerInfo !== n.containerInfo ||
          t.stateNode.implementation !== n.implementation
          ? ((t = yi(n, e.mode, r)), (t.return = e), t)
          : ((t = i(t, n.children || [])), (t.return = e), t);
      }
      function d(e, t, n, r, a) {
        return t === null || t.tag !== 7
          ? ((t = gi(n, e.mode, r, a)), (t.return = e), t)
          : ((t = i(t, n)), (t.return = e), t);
      }
      function f(e, t, n) {
        if (
          (typeof t == `string` && t !== ``) ||
          typeof t == `number` ||
          typeof t == `bigint`
        )
          return ((t = _i(`` + t, e.mode, n)), (t.return = e), t);
        if (typeof t == `object` && t) {
          switch (t.$$typeof) {
            case h:
              return (
                (n = hi(t.type, t.key, t.props, null, e.mode, n)),
                La(n, t),
                (n.return = e),
                n
              );
            case g:
              return ((t = yi(t, e.mode, n)), (t.return = e), t);
            case w:
              return ((t = Aa(t)), f(e, t, n));
          }
          if (se(t) || ie(t))
            return ((t = gi(t, e.mode, n, null)), (t.return = e), t);
          if (typeof t.then == `function`) return f(e, Ia(t), n);
          if (t.$$typeof === x) return f(e, ia(e, t), n);
          Ra(e, t);
        }
        return null;
      }
      function p(e, t, n, r) {
        var i = t === null ? null : t.key;
        if (
          (typeof n == `string` && n !== ``) ||
          typeof n == `number` ||
          typeof n == `bigint`
        )
          return i === null ? c(e, t, `` + n, r) : null;
        if (typeof n == `object` && n) {
          switch (n.$$typeof) {
            case h:
              return n.key === i ? l(e, t, n, r) : null;
            case g:
              return n.key === i ? u(e, t, n, r) : null;
            case w:
              return ((n = Aa(n)), p(e, t, n, r));
          }
          if (se(n) || ie(n)) return i === null ? d(e, t, n, r, null) : null;
          if (typeof n.then == `function`) return p(e, t, Ia(n), r);
          if (n.$$typeof === x) return p(e, t, ia(e, n), r);
          Ra(e, n);
        }
        return null;
      }
      function m(e, t, n, r, i) {
        if (
          (typeof r == `string` && r !== ``) ||
          typeof r == `number` ||
          typeof r == `bigint`
        )
          return ((e = e.get(n) || null), c(t, e, `` + r, i));
        if (typeof r == `object` && r) {
          switch (r.$$typeof) {
            case h:
              return (
                (e = e.get(r.key === null ? n : r.key) || null), l(t, e, r, i)
              );
            case g:
              return (
                (e = e.get(r.key === null ? n : r.key) || null), u(t, e, r, i)
              );
            case w:
              return ((r = Aa(r)), m(e, t, n, r, i));
          }
          if (se(r) || ie(r))
            return ((e = e.get(n) || null), d(t, e, r, i, null));
          if (typeof r.then == `function`) return m(e, t, n, Ia(r), i);
          if (r.$$typeof === x) return m(e, t, n, ia(t, r), i);
          Ra(t, r);
        }
        return null;
      }
      function v(i, a, s, c) {
        for (
          var l = null, u = null, d = a, h = (a = 0), g = null;
          d !== null && h < s.length;
          h++
        ) {
          d.index > h ? ((g = d), (d = null)) : (g = d.sibling);
          var _ = p(i, d, s[h], c);
          if (_ === null) {
            d === null && (d = g);
            break;
          }
          (e && d && _.alternate === null && t(i, d),
            (a = o(_, a, h)),
            u === null ? (l = _) : (u.sibling = _),
            (u = _),
            (d = g));
        }
        if (h === s.length) return (n(i, d), F && ji(i, h), l);
        if (d === null) {
          for (; h < s.length; h++)
            ((d = f(i, s[h], c)),
              d !== null &&
                ((a = o(d, a, h)),
                u === null ? (l = d) : (u.sibling = d),
                (u = d)));
          return (F && ji(i, h), l);
        }
        for (d = r(d); h < s.length; h++)
          ((g = m(d, i, h, s[h], c)),
            g !== null &&
              (e &&
                g.alternate !== null &&
                d.delete(g.key === null ? h : g.key),
              (a = o(g, a, h)),
              u === null ? (l = g) : (u.sibling = g),
              (u = g)));
        return (
          e &&
            d.forEach(function (e) {
              return t(i, e);
            }),
          F && ji(i, h),
          l
        );
      }
      function y(i, s, c, l) {
        if (c == null) throw Error(a(151));
        for (
          var u = null, d = null, h = s, g = (s = 0), _ = null, v = c.next();
          h !== null && !v.done;
          g++, v = c.next()
        ) {
          h.index > g ? ((_ = h), (h = null)) : (_ = h.sibling);
          var y = p(i, h, v.value, l);
          if (y === null) {
            h === null && (h = _);
            break;
          }
          (e && h && y.alternate === null && t(i, h),
            (s = o(y, s, g)),
            d === null ? (u = y) : (d.sibling = y),
            (d = y),
            (h = _));
        }
        if (v.done) return (n(i, h), F && ji(i, g), u);
        if (h === null) {
          for (; !v.done; g++, v = c.next())
            ((v = f(i, v.value, l)),
              v !== null &&
                ((s = o(v, s, g)),
                d === null ? (u = v) : (d.sibling = v),
                (d = v)));
          return (F && ji(i, g), u);
        }
        for (h = r(h); !v.done; g++, v = c.next())
          ((v = m(h, i, g, v.value, l)),
            v !== null &&
              (e &&
                v.alternate !== null &&
                h.delete(v.key === null ? g : v.key),
              (s = o(v, s, g)),
              d === null ? (u = v) : (d.sibling = v),
              (d = v)));
        return (
          e &&
            h.forEach(function (e) {
              return t(i, e);
            }),
          F && ji(i, g),
          u
        );
      }
      function b(e, r, o, c) {
        if (
          (typeof o == `object` &&
            o &&
            o.type === _ &&
            o.key === null &&
            (o = o.props.children),
          typeof o == `object` && o)
        ) {
          switch (o.$$typeof) {
            case h:
              a: {
                for (var l = o.key; r !== null;) {
                  if (r.key === l) {
                    if (((l = o.type), l === _)) {
                      if (r.tag === 7) {
                        (n(e, r.sibling),
                          (c = i(r, o.props.children)),
                          (c.return = e),
                          (e = c));
                        break a;
                      }
                    } else if (
                      r.elementType === l ||
                      (typeof l == `object` &&
                        l &&
                        l.$$typeof === w &&
                        Aa(l) === r.type)
                    ) {
                      (n(e, r.sibling),
                        (c = i(r, o.props)),
                        La(c, o),
                        (c.return = e),
                        (e = c));
                      break a;
                    }
                    n(e, r);
                    break;
                  }
                  (t(e, r), (r = r.sibling));
                }
                o.type === _
                  ? ((c = gi(o.props.children, e.mode, c, o.key)),
                    (c.return = e),
                    (e = c))
                  : ((c = hi(o.type, o.key, o.props, null, e.mode, c)),
                    La(c, o),
                    (c.return = e),
                    (e = c));
              }
              return s(e);
            case g:
              a: {
                for (l = o.key; r !== null;) {
                  if (r.key === l) {
                    if (
                      r.tag === 4 &&
                      r.stateNode.containerInfo === o.containerInfo &&
                      r.stateNode.implementation === o.implementation
                    ) {
                      (n(e, r.sibling),
                        (c = i(r, o.children || [])),
                        (c.return = e),
                        (e = c));
                      break a;
                    }
                    n(e, r);
                    break;
                  }
                  (t(e, r), (r = r.sibling));
                }
                ((c = yi(o, e.mode, c)), (c.return = e), (e = c));
              }
              return s(e);
            case w:
              return ((o = Aa(o)), b(e, r, o, c));
          }
          if (se(o)) return v(e, r, o, c);
          if (ie(o)) {
            if (((l = ie(o)), typeof l != `function`)) throw Error(a(150));
            return ((o = l.call(o)), y(e, r, o, c));
          }
          if (typeof o.then == `function`) return b(e, r, Ia(o), c);
          if (o.$$typeof === x) return b(e, r, ia(e, o), c);
          Ra(e, o);
        }
        return (typeof o == `string` && o !== ``) ||
          typeof o == `number` ||
          typeof o == `bigint`
          ? ((o = `` + o),
            r !== null && r.tag === 6
              ? (n(e, r.sibling), (c = i(r, o)), (c.return = e), (e = c))
              : (n(e, r), (c = _i(o, e.mode, c)), (c.return = e), (e = c)),
            s(e))
          : n(e, r);
      }
      return function (e, t, n, r) {
        try {
          Fa = 0;
          var i = b(e, t, n, r);
          return ((Pa = null), i);
        } catch (t) {
          if (t === wa || t === Ea) throw t;
          var a = di(29, t, null, e.mode);
          return ((a.lanes = r), (a.return = e), a);
        }
      };
    }
    var Ba = za(!0),
      Va = za(!1),
      Ha = !1;
    function Ua(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function Wa(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null,
          }));
    }
    function Ga(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function Ka(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), U & 2)) {
        var i = r.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (r.pending = t),
          (t = ci(e)),
          si(e, null, n),
          t
        );
      }
      return (ai(e, r, t, n), ci(e));
    }
    function qa(e, t, n) {
      if (((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194048))) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), at(e, n));
      }
    }
    function Ja(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && ((r = r.updateQueue), n === r)) {
        var i = null,
          a = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var o = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null,
            };
            (a === null ? (i = a = o) : (a = a.next = o), (n = n.next));
          } while (n !== null);
          a === null ? (i = a = t) : (a = a.next = t);
        } else i = a = t;
        ((n = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: a,
          shared: r.shared,
          callbacks: r.callbacks,
        }),
          (e.updateQueue = n));
      } else
        ((e = n.lastBaseUpdate),
          e === null ? (n.firstBaseUpdate = t) : (e.next = t),
          (n.lastBaseUpdate = t));
    }
    var Ya = !1;
    function Xa() {
      if (Ya) {
        var e = ha;
        if (e !== null) throw e;
      }
    }
    function Za(e, t, n, r) {
      Ya = !1;
      var i = e.updateQueue;
      Ha = !1;
      var a = i.firstBaseUpdate,
        o = i.lastBaseUpdate,
        s = i.shared.pending;
      if (s !== null) {
        i.shared.pending = null;
        var c = s,
          l = c.next;
        ((c.next = null), o === null ? (a = l) : (o.next = l), (o = c));
        var u = e.alternate;
        u !== null &&
          ((u = u.updateQueue),
          (s = u.lastBaseUpdate),
          s !== o &&
            (s === null ? (u.firstBaseUpdate = l) : (s.next = l),
            (u.lastBaseUpdate = c)));
      }
      if (a !== null) {
        var d = i.baseState;
        ((o = 0), (u = l = c = null), (s = a));
        do {
          var f = s.lane & -536870913,
            m = f !== s.lane;
          if (m ? (K & f) === f : (r & f) === f) {
            (f !== 0 && f === ma && (Ya = !0),
              u !== null &&
                (u = u.next =
                  {
                    lane: 0,
                    tag: s.tag,
                    payload: s.payload,
                    callback: null,
                    next: null,
                  }));
            a: {
              var h = e,
                g = s;
              f = t;
              var _ = n;
              switch (g.tag) {
                case 1:
                  if (((h = g.payload), typeof h == `function`)) {
                    d = h.call(_, d, f);
                    break a;
                  }
                  d = h;
                  break a;
                case 3:
                  h.flags = (h.flags & -65537) | 128;
                case 0:
                  if (
                    ((h = g.payload),
                    (f = typeof h == `function` ? h.call(_, d, f) : h),
                    f == null)
                  )
                    break a;
                  d = p({}, d, f);
                  break a;
                case 2:
                  Ha = !0;
              }
            }
            ((f = s.callback),
              f !== null &&
                ((e.flags |= 64),
                m && (e.flags |= 8192),
                (m = i.callbacks),
                m === null ? (i.callbacks = [f]) : m.push(f)));
          } else
            ((m = {
              lane: f,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null,
            }),
              u === null ? ((l = u = m), (c = d)) : (u = u.next = m),
              (o |= f));
          if (((s = s.next), s === null)) {
            if (((s = i.shared.pending), s === null)) break;
            ((m = s),
              (s = m.next),
              (m.next = null),
              (i.lastBaseUpdate = m),
              (i.shared.pending = null));
          }
        } while (1);
        (u === null && (c = d),
          (i.baseState = c),
          (i.firstBaseUpdate = l),
          (i.lastBaseUpdate = u),
          a === null && (i.shared.lanes = 0),
          (ql |= o),
          (e.lanes = o),
          (e.memoizedState = d));
      }
    }
    function Qa(e, t) {
      if (typeof e != `function`) throw Error(a(191, e));
      e.call(t);
    }
    function $a(e, t) {
      var n = e.callbacks;
      if (n !== null)
        for (e.callbacks = null, e = 0; e < n.length; e++) Qa(n[e], t);
    }
    var eo = de(null),
      to = de(0);
    function no(e, t) {
      ((e = Gl), k(to, e), k(eo, t), (Gl = e | t.baseLanes));
    }
    function ro() {
      (k(to, Gl), k(eo, eo.current));
    }
    function io() {
      ((Gl = to.current), O(eo), O(to));
    }
    var ao = de(null),
      oo = null;
    function so(e) {
      var t = e.alternate;
      (k(po, po.current & 1),
        k(ao, e),
        oo === null &&
          (t === null || eo.current !== null || t.memoizedState !== null) &&
          (oo = e));
    }
    function co(e) {
      (k(po, po.current), k(ao, e), oo === null && (oo = e));
    }
    function lo(e) {
      e.tag === 22
        ? (k(po, po.current), k(ao, e), oo === null && (oo = e))
        : uo(e);
    }
    function uo() {
      (k(po, po.current), k(ao, ao.current));
    }
    function fo(e) {
      (O(ao), oo === e && (oo = null), O(po));
    }
    var po = de(0);
    function mo(e) {
      for (var t = e; t !== null;) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && ((n = n.dehydrated), n === null || rf(n) || af(n)))
            return t;
        } else if (
          t.tag === 19 &&
          (t.memoizedProps.revealOrder === `forwards` ||
            t.memoizedProps.revealOrder === `backwards` ||
            t.memoizedProps.revealOrder === `unstable_legacy-backwards` ||
            t.memoizedProps.revealOrder === `together`)
        ) {
          if (t.flags & 128) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var ho = 0,
      L = null,
      R = null,
      go = null,
      _o = !1,
      vo = !1,
      yo = !1,
      bo = 0,
      xo = 0,
      So = null,
      Co = 0;
    function wo() {
      throw Error(a(321));
    }
    function To(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!Er(e[n], t[n])) return !1;
      return !0;
    }
    function Eo(e, t, n, r, i, a) {
      return (
        (ho = a),
        (L = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (E.H = e === null || e.memoizedState === null ? Hs : Us),
        (yo = !1),
        (a = n(r, i)),
        (yo = !1),
        vo && (a = Oo(t, n, r, i)),
        Do(e),
        a
      );
    }
    function Do(e) {
      E.H = Vs;
      var t = R !== null && R.next !== null;
      if (((ho = 0), (go = R = L = null), (_o = !1), (xo = 0), (So = null), t))
        throw Error(a(300));
      e === null ||
        ac ||
        ((e = e.dependencies), e !== null && ta(e) && (ac = !0));
    }
    function Oo(e, t, n, r) {
      L = e;
      var i = 0;
      do {
        if ((vo && (So = null), (xo = 0), (vo = !1), 25 <= i))
          throw Error(a(301));
        if (((i += 1), (go = R = null), e.updateQueue != null)) {
          var o = e.updateQueue;
          ((o.lastEffect = null),
            (o.events = null),
            (o.stores = null),
            o.memoCache != null && (o.memoCache.index = 0));
        }
        ((E.H = Ws), (o = t(n, r)));
      } while (vo);
      return o;
    }
    function ko() {
      var e = E.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == `function` ? Io(t) : t),
        (e = e.useState()[0]),
        (R === null ? null : R.memoizedState) !== e && (L.flags |= 1024),
        t
      );
    }
    function Ao() {
      var e = bo !== 0;
      return ((bo = 0), e);
    }
    function jo(e, t, n) {
      ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n));
    }
    function Mo(e) {
      if (_o) {
        for (e = e.memoizedState; e !== null;) {
          var t = e.queue;
          (t !== null && (t.pending = null), (e = e.next));
        }
        _o = !1;
      }
      ((ho = 0), (go = R = L = null), (vo = !1), (xo = bo = 0), (So = null));
    }
    function No() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        go === null ? (L.memoizedState = go = e) : (go = go.next = e), go
      );
    }
    function Po() {
      if (R === null) {
        var e = L.alternate;
        e = e === null ? null : e.memoizedState;
      } else e = R.next;
      var t = go === null ? L.memoizedState : go.next;
      if (t !== null) ((go = t), (R = e));
      else {
        if (e === null)
          throw L.alternate === null ? Error(a(467)) : Error(a(310));
        ((R = e),
          (e = {
            memoizedState: R.memoizedState,
            baseState: R.baseState,
            baseQueue: R.baseQueue,
            queue: R.queue,
            next: null,
          }),
          go === null ? (L.memoizedState = go = e) : (go = go.next = e));
      }
      return go;
    }
    function Fo() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Io(e) {
      var t = xo;
      return (
        (xo += 1),
        So === null && (So = []),
        (e = ka(So, e, t)),
        (t = L),
        (go === null ? t.memoizedState : go.next) === null &&
          ((t = t.alternate),
          (E.H = t === null || t.memoizedState === null ? Hs : Us)),
        e
      );
    }
    function Lo(e) {
      if (typeof e == `object` && e) {
        if (typeof e.then == `function`) return Io(e);
        if (e.$$typeof === x) return ra(e);
      }
      throw Error(a(438, String(e)));
    }
    function Ro(e) {
      var t = null,
        n = L.updateQueue;
      if ((n !== null && (t = n.memoCache), t == null)) {
        var r = L.alternate;
        r !== null &&
          ((r = r.updateQueue),
          r !== null &&
            ((r = r.memoCache),
            r != null &&
              (t = {
                data: r.data.map(function (e) {
                  return e.slice();
                }),
                index: 0,
              })));
      }
      if (
        ((t ??= { data: [], index: 0 }),
        n === null && ((n = Fo()), (L.updateQueue = n)),
        (n.memoCache = t),
        (n = t.data[t.index]),
        n === void 0)
      )
        for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ne;
      return (t.index++, n);
    }
    function zo(e, t) {
      return typeof t == `function` ? t(e) : t;
    }
    function Bo(e) {
      return Vo(Po(), R, e);
    }
    function Vo(e, t, n) {
      var r = e.queue;
      if (r === null) throw Error(a(311));
      r.lastRenderedReducer = n;
      var i = e.baseQueue,
        o = r.pending;
      if (o !== null) {
        if (i !== null) {
          var s = i.next;
          ((i.next = o.next), (o.next = s));
        }
        ((t.baseQueue = i = o), (r.pending = null));
      }
      if (((o = e.baseState), i === null)) e.memoizedState = o;
      else {
        t = i.next;
        var c = (s = null),
          l = null,
          u = t,
          d = !1;
        do {
          var f = u.lane & -536870913;
          if (f === u.lane ? (ho & f) === f : (K & f) === f) {
            var p = u.revertLane;
            if (p === 0)
              (l !== null &&
                (l = l.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null,
                  }),
                f === ma && (d = !0));
            else if ((ho & p) === p) {
              ((u = u.next), p === ma && (d = !0));
              continue;
            } else
              ((f = {
                lane: 0,
                revertLane: u.revertLane,
                gesture: null,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
                l === null ? ((c = l = f), (s = o)) : (l = l.next = f),
                (L.lanes |= p),
                (ql |= p));
            ((f = u.action),
              yo && n(o, f),
              (o = u.hasEagerState ? u.eagerState : n(o, f)));
          } else
            ((p = {
              lane: f,
              revertLane: u.revertLane,
              gesture: u.gesture,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
              l === null ? ((c = l = p), (s = o)) : (l = l.next = p),
              (L.lanes |= f),
              (ql |= f));
          u = u.next;
        } while (u !== null && u !== t);
        if (
          (l === null ? (s = o) : (l.next = c),
          !Er(o, e.memoizedState) && ((ac = !0), d && ((n = ha), n !== null)))
        )
          throw n;
        ((e.memoizedState = o),
          (e.baseState = s),
          (e.baseQueue = l),
          (r.lastRenderedState = o));
      }
      return (i === null && (r.lanes = 0), [e.memoizedState, r.dispatch]);
    }
    function Ho(e) {
      var t = Po(),
        n = t.queue;
      if (n === null) throw Error(a(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        i = n.pending,
        o = t.memoizedState;
      if (i !== null) {
        n.pending = null;
        var s = (i = i.next);
        do ((o = e(o, s.action)), (s = s.next));
        while (s !== i);
        (Er(o, t.memoizedState) || (ac = !0),
          (t.memoizedState = o),
          t.baseQueue === null && (t.baseState = o),
          (n.lastRenderedState = o));
      }
      return [o, r];
    }
    function Uo(e, t, n) {
      var r = L,
        i = Po(),
        o = F;
      if (o) {
        if (n === void 0) throw Error(a(407));
        n = n();
      } else n = t();
      var s = !Er((R || i).memoizedState, n);
      if (
        (s && ((i.memoizedState = n), (ac = !0)),
        (i = i.queue),
        ms(Ko.bind(null, r, i, e), [e]),
        i.getSnapshot !== t || s || (go !== null && go.memoizedState.tag & 1))
      ) {
        if (
          ((r.flags |= 2048),
          ls(9, { destroy: void 0 }, Go.bind(null, r, i, n, t), null),
          W === null)
        )
          throw Error(a(349));
        o || ho & 127 || Wo(r, t, n);
      }
      return n;
    }
    function Wo(e, t, n) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        (t = L.updateQueue),
        t === null
          ? ((t = Fo()), (L.updateQueue = t), (t.stores = [e]))
          : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
    }
    function Go(e, t, n, r) {
      ((t.value = n), (t.getSnapshot = r), qo(t) && Jo(e));
    }
    function Ko(e, t, n) {
      return n(function () {
        qo(t) && Jo(e);
      });
    }
    function qo(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Er(e, n);
      } catch {
        return !0;
      }
    }
    function Jo(e) {
      var t = oi(e, 2);
      t !== null && _u(t, e, 2);
    }
    function Yo(e) {
      var t = No();
      if (typeof e == `function`) {
        var n = e;
        if (((e = n()), yo)) {
          Ue(!0);
          try {
            n();
          } finally {
            Ue(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: zo,
          lastRenderedState: e,
        }),
        t
      );
    }
    function Xo(e, t, n, r) {
      return ((e.baseState = n), Vo(e, R, typeof r == `function` ? r : zo));
    }
    function Zo(e, t, n, r, i) {
      if (Rs(e)) throw Error(a(485));
      if (((e = t.action), e !== null)) {
        var o = {
          payload: i,
          action: e,
          next: null,
          isTransition: !0,
          status: `pending`,
          value: null,
          reason: null,
          listeners: [],
          then: function (e) {
            o.listeners.push(e);
          },
        };
        (E.T === null ? (o.isTransition = !1) : n(!0),
          r(o),
          (n = t.pending),
          n === null
            ? ((o.next = t.pending = o), Qo(t, o))
            : ((o.next = n.next), (t.pending = n.next = o)));
      }
    }
    function Qo(e, t) {
      var n = t.action,
        r = t.payload,
        i = e.state;
      if (t.isTransition) {
        var a = E.T,
          o = {};
        E.T = o;
        try {
          var s = n(i, r),
            c = E.S;
          (c !== null && c(o, s), $o(e, t, s));
        } catch (n) {
          ts(e, t, n);
        } finally {
          (a !== null && o.types !== null && (a.types = o.types), (E.T = a));
        }
      } else
        try {
          ((a = n(i, r)), $o(e, t, a));
        } catch (n) {
          ts(e, t, n);
        }
    }
    function $o(e, t, n) {
      typeof n == `object` && n && typeof n.then == `function`
        ? n.then(
            function (n) {
              es(e, t, n);
            },
            function (n) {
              return ts(e, t, n);
            },
          )
        : es(e, t, n);
    }
    function es(e, t, n) {
      ((t.status = `fulfilled`),
        (t.value = n),
        ns(t),
        (e.state = n),
        (t = e.pending),
        t !== null &&
          ((n = t.next),
          n === t
            ? (e.pending = null)
            : ((n = n.next), (t.next = n), Qo(e, n))));
    }
    function ts(e, t, n) {
      var r = e.pending;
      if (((e.pending = null), r !== null)) {
        r = r.next;
        do ((t.status = `rejected`), (t.reason = n), ns(t), (t = t.next));
        while (t !== r);
      }
      e.action = null;
    }
    function ns(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function rs(e, t) {
      return t;
    }
    function is(e, t) {
      if (F) {
        var n = W.formState;
        if (n !== null) {
          a: {
            var r = L;
            if (F) {
              if (P) {
                b: {
                  for (var i = P, a = Ri; i.nodeType !== 8;)
                    if (!a || ((i = sf(i.nextSibling)), i === null)) {
                      i = null;
                      break b;
                    }
                  ((a = i.data), (i = a === `F!` || a === `F` ? i : null));
                }
                if (i) {
                  ((P = sf(i.nextSibling)), (r = i.data === `F!`));
                  break a;
                }
              }
              Bi(r);
            }
            r = !1;
          }
          r && (t = n[0]);
        }
      }
      return (
        (n = No()),
        (n.memoizedState = n.baseState = t),
        (r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: rs,
          lastRenderedState: t,
        }),
        (n.queue = r),
        (n = Is.bind(null, L, r)),
        (r.dispatch = n),
        (r = Yo(!1)),
        (a = Ls.bind(null, L, !1, r.queue)),
        (r = No()),
        (i = { state: t, dispatch: null, action: e, pending: null }),
        (r.queue = i),
        (n = Zo.bind(null, L, i, a, n)),
        (i.dispatch = n),
        (r.memoizedState = e),
        [t, n, !1]
      );
    }
    function as(e) {
      return os(Po(), R, e);
    }
    function os(e, t, n) {
      if (
        ((t = Vo(e, t, rs)[0]),
        (e = Bo(zo)[0]),
        typeof t == `object` && t && typeof t.then == `function`)
      )
        try {
          var r = Io(t);
        } catch (e) {
          throw e === wa ? Ea : e;
        }
      else r = t;
      t = Po();
      var i = t.queue,
        a = i.dispatch;
      return (
        n !== t.memoizedState &&
          ((L.flags |= 2048),
          ls(9, { destroy: void 0 }, ss.bind(null, i, n), null)),
        [r, a, e]
      );
    }
    function ss(e, t) {
      e.action = t;
    }
    function cs(e) {
      var t = Po(),
        n = R;
      if (n !== null) return os(t, n, e);
      (Po(), (t = t.memoizedState), (n = Po()));
      var r = n.queue.dispatch;
      return ((n.memoizedState = e), [t, r, !1]);
    }
    function ls(e, t, n, r) {
      return (
        (e = { tag: e, create: n, deps: r, inst: t, next: null }),
        (t = L.updateQueue),
        t === null && ((t = Fo()), (L.updateQueue = t)),
        (n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
        e
      );
    }
    function us() {
      return Po().memoizedState;
    }
    function ds(e, t, n, r) {
      var i = No();
      ((L.flags |= e),
        (i.memoizedState = ls(
          1 | t,
          { destroy: void 0 },
          n,
          r === void 0 ? null : r,
        )));
    }
    function fs(e, t, n, r) {
      var i = Po();
      r = r === void 0 ? null : r;
      var a = i.memoizedState.inst;
      R !== null && r !== null && To(r, R.memoizedState.deps)
        ? (i.memoizedState = ls(t, a, n, r))
        : ((L.flags |= e), (i.memoizedState = ls(1 | t, a, n, r)));
    }
    function ps(e, t) {
      ds(8390656, 8, e, t);
    }
    function ms(e, t) {
      fs(2048, 8, e, t);
    }
    function hs(e) {
      L.flags |= 4;
      var t = L.updateQueue;
      if (t === null) ((t = Fo()), (L.updateQueue = t), (t.events = [e]));
      else {
        var n = t.events;
        n === null ? (t.events = [e]) : n.push(e);
      }
    }
    function gs(e) {
      var t = Po().memoizedState;
      return (
        hs({ ref: t, nextImpl: e }),
        function () {
          if (U & 2) throw Error(a(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function _s(e, t) {
      return fs(4, 2, e, t);
    }
    function vs(e, t) {
      return fs(4, 4, e, t);
    }
    function ys(e, t) {
      if (typeof t == `function`) {
        e = e();
        var n = t(e);
        return function () {
          typeof n == `function` ? n() : t(null);
        };
      }
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function bs(e, t, n) {
      ((n = n == null ? null : n.concat([e])),
        fs(4, 4, ys.bind(null, t, e), n));
    }
    function xs() {}
    function Ss(e, t) {
      var n = Po();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return t !== null && To(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
    }
    function Cs(e, t) {
      var n = Po();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      if (t !== null && To(t, r[1])) return r[0];
      if (((r = e()), yo)) {
        Ue(!0);
        try {
          e();
        } finally {
          Ue(!1);
        }
      }
      return ((n.memoizedState = [r, t]), r);
    }
    function ws(e, t, n) {
      return n === void 0 || (ho & 1073741824 && !(K & 261930))
        ? (e.memoizedState = t)
        : ((e.memoizedState = n), (e = gu()), (L.lanes |= e), (ql |= e), n);
    }
    function Ts(e, t, n, r) {
      return Er(n, t)
        ? n
        : eo.current === null
          ? !(ho & 42) || (ho & 1073741824 && !(K & 261930))
            ? ((ac = !0), (e.memoizedState = n))
            : ((e = gu()), (L.lanes |= e), (ql |= e), t)
          : ((e = ws(e, n, r)), Er(e, t) || (ac = !0), e);
    }
    function Es(e, t, n, r, i) {
      var a = D.p;
      D.p = a !== 0 && 8 > a ? a : 8;
      var o = E.T,
        s = {};
      ((E.T = s), Ls(e, !1, t, n));
      try {
        var c = i(),
          l = E.S;
        (l !== null && l(s, c),
          typeof c == `object` && c && typeof c.then == `function`
            ? z(e, t, va(c, r), hu(e))
            : z(e, t, r, hu(e)));
      } catch (n) {
        z(e, t, { then: function () {}, status: `rejected`, reason: n }, hu());
      } finally {
        ((D.p = a),
          o !== null && s.types !== null && (o.types = s.types),
          (E.T = o));
      }
    }
    function Ds() {}
    function Os(e, t, n, r) {
      if (e.tag !== 5) throw Error(a(476));
      var i = ks(e).queue;
      Es(
        e,
        i,
        t,
        ce,
        n === null
          ? Ds
          : function () {
              return (As(e), n(r));
            },
      );
    }
    function ks(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: ce,
        baseState: ce,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: zo,
          lastRenderedState: ce,
        },
        next: null,
      };
      var n = {};
      return (
        (t.next = {
          memoizedState: n,
          baseState: n,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: zo,
            lastRenderedState: n,
          },
          next: null,
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function As(e) {
      var t = ks(e);
      (t.next === null && (t = e.alternate.memoizedState),
        z(e, t.next.queue, {}, hu()));
    }
    function js() {
      return ra(Zf);
    }
    function Ms() {
      return Po().memoizedState;
    }
    function Ns() {
      return Po().memoizedState;
    }
    function Ps(e) {
      for (var t = e.return; t !== null;) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = hu();
            e = Ga(n);
            var r = Ka(t, e, n);
            (r !== null && (_u(r, t, n), qa(r, t, n)),
              (t = { cache: ua() }),
              (e.payload = t));
            return;
        }
        t = t.return;
      }
    }
    function Fs(e, t, n) {
      var r = hu();
      ((n = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        Rs(e)
          ? zs(t, n)
          : ((n = N(e, t, n, r)), n !== null && (_u(n, e, r), Bs(n, t, r))));
    }
    function Is(e, t, n) {
      z(e, t, n, hu());
    }
    function z(e, t, n, r) {
      var i = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (Rs(e)) zs(t, i);
      else {
        var a = e.alternate;
        if (
          e.lanes === 0 &&
          (a === null || a.lanes === 0) &&
          ((a = t.lastRenderedReducer), a !== null)
        )
          try {
            var o = t.lastRenderedState,
              s = a(o, n);
            if (((i.hasEagerState = !0), (i.eagerState = s), Er(s, o)))
              return (ai(e, t, i, 0), W === null && ii(), !1);
          } catch {}
        if (((n = N(e, t, i, r)), n !== null))
          return (_u(n, e, r), Bs(n, t, r), !0);
      }
      return !1;
    }
    function Ls(e, t, n, r) {
      if (
        ((r = {
          lane: 2,
          revertLane: dd(),
          gesture: null,
          action: r,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        Rs(e))
      ) {
        if (t) throw Error(a(479));
      } else ((t = N(e, n, r, 2)), t !== null && _u(t, e, 2));
    }
    function Rs(e) {
      var t = e.alternate;
      return e === L || (t !== null && t === L);
    }
    function zs(e, t) {
      vo = _o = !0;
      var n = e.pending;
      (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (e.pending = t));
    }
    function Bs(e, t, n) {
      if (n & 4194048) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), at(e, n));
      }
    }
    var Vs = {
      readContext: ra,
      use: Lo,
      useCallback: wo,
      useContext: wo,
      useEffect: wo,
      useImperativeHandle: wo,
      useLayoutEffect: wo,
      useInsertionEffect: wo,
      useMemo: wo,
      useReducer: wo,
      useRef: wo,
      useState: wo,
      useDebugValue: wo,
      useDeferredValue: wo,
      useTransition: wo,
      useSyncExternalStore: wo,
      useId: wo,
      useHostTransitionStatus: wo,
      useFormState: wo,
      useActionState: wo,
      useOptimistic: wo,
      useMemoCache: wo,
      useCacheRefresh: wo,
    };
    Vs.useEffectEvent = wo;
    var Hs = {
        readContext: ra,
        use: Lo,
        useCallback: function (e, t) {
          return ((No().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: ra,
        useEffect: ps,
        useImperativeHandle: function (e, t, n) {
          ((n = n == null ? null : n.concat([e])),
            ds(4194308, 4, ys.bind(null, t, e), n));
        },
        useLayoutEffect: function (e, t) {
          return ds(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          ds(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = No();
          t = t === void 0 ? null : t;
          var r = e();
          if (yo) {
            Ue(!0);
            try {
              e();
            } finally {
              Ue(!1);
            }
          }
          return ((n.memoizedState = [r, t]), r);
        },
        useReducer: function (e, t, n) {
          var r = No();
          if (n !== void 0) {
            var i = n(t);
            if (yo) {
              Ue(!0);
              try {
                n(t);
              } finally {
                Ue(!1);
              }
            }
          } else i = t;
          return (
            (r.memoizedState = r.baseState = i),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: i,
            }),
            (r.queue = e),
            (e = e.dispatch = Fs.bind(null, L, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = No();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: function (e) {
          e = Yo(e);
          var t = e.queue,
            n = Is.bind(null, L, t);
          return ((t.dispatch = n), [e.memoizedState, n]);
        },
        useDebugValue: xs,
        useDeferredValue: function (e, t) {
          return ws(No(), e, t);
        },
        useTransition: function () {
          var e = Yo(!1);
          return (
            (e = Es.bind(null, L, e.queue, !0, !1)),
            (No().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, n) {
          var r = L,
            i = No();
          if (F) {
            if (n === void 0) throw Error(a(407));
            n = n();
          } else {
            if (((n = t()), W === null)) throw Error(a(349));
            K & 127 || Wo(r, t, n);
          }
          i.memoizedState = n;
          var o = { value: n, getSnapshot: t };
          return (
            (i.queue = o),
            ps(Ko.bind(null, r, o, e), [e]),
            (r.flags |= 2048),
            ls(9, { destroy: void 0 }, Go.bind(null, r, o, n, t), null),
            n
          );
        },
        useId: function () {
          var e = No(),
            t = W.identifierPrefix;
          if (F) {
            var n = Ai,
              r = ki;
            ((n = (r & ~(1 << (32 - We(r) - 1))).toString(32) + n),
              (t = `_` + t + `R_` + n),
              (n = bo++),
              0 < n && (t += `H` + n.toString(32)),
              (t += `_`));
          } else ((n = Co++), (t = `_` + t + `r_` + n.toString(32) + `_`));
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: js,
        useFormState: is,
        useActionState: is,
        useOptimistic: function (e) {
          var t = No();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = n),
            (t = Ls.bind(null, L, !0, n)),
            (n.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: Ro,
        useCacheRefresh: function () {
          return (No().memoizedState = Ps.bind(null, L));
        },
        useEffectEvent: function (e) {
          var t = No(),
            n = { impl: e };
          return (
            (t.memoizedState = n),
            function () {
              if (U & 2) throw Error(a(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        },
      },
      Us = {
        readContext: ra,
        use: Lo,
        useCallback: Ss,
        useContext: ra,
        useEffect: ms,
        useImperativeHandle: bs,
        useInsertionEffect: _s,
        useLayoutEffect: vs,
        useMemo: Cs,
        useReducer: Bo,
        useRef: us,
        useState: function () {
          return Bo(zo);
        },
        useDebugValue: xs,
        useDeferredValue: function (e, t) {
          return Ts(Po(), R.memoizedState, e, t);
        },
        useTransition: function () {
          var e = Bo(zo)[0],
            t = Po().memoizedState;
          return [typeof e == `boolean` ? e : Io(e), t];
        },
        useSyncExternalStore: Uo,
        useId: Ms,
        useHostTransitionStatus: js,
        useFormState: as,
        useActionState: as,
        useOptimistic: function (e, t) {
          return Xo(Po(), R, e, t);
        },
        useMemoCache: Ro,
        useCacheRefresh: Ns,
      };
    Us.useEffectEvent = gs;
    var Ws = {
      readContext: ra,
      use: Lo,
      useCallback: Ss,
      useContext: ra,
      useEffect: ms,
      useImperativeHandle: bs,
      useInsertionEffect: _s,
      useLayoutEffect: vs,
      useMemo: Cs,
      useReducer: Ho,
      useRef: us,
      useState: function () {
        return Ho(zo);
      },
      useDebugValue: xs,
      useDeferredValue: function (e, t) {
        var n = Po();
        return R === null ? ws(n, e, t) : Ts(n, R.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Ho(zo)[0],
          t = Po().memoizedState;
        return [typeof e == `boolean` ? e : Io(e), t];
      },
      useSyncExternalStore: Uo,
      useId: Ms,
      useHostTransitionStatus: js,
      useFormState: cs,
      useActionState: cs,
      useOptimistic: function (e, t) {
        var n = Po();
        return R === null
          ? ((n.baseState = e), [e, n.queue.dispatch])
          : Xo(n, R, e, t);
      },
      useMemoCache: Ro,
      useCacheRefresh: Ns,
    };
    Ws.useEffectEvent = gs;
    function Gs(e, t, n, r) {
      ((t = e.memoizedState),
        (n = n(r, t)),
        (n = n == null ? t : p({}, t, n)),
        (e.memoizedState = n),
        e.lanes === 0 && (e.updateQueue.baseState = n));
    }
    var Ks = {
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = hu(),
          i = Ga(r);
        ((i.payload = t),
          n != null && (i.callback = n),
          (t = Ka(e, i, r)),
          t !== null && (_u(t, e, r), qa(t, e, r)));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = hu(),
          i = Ga(r);
        ((i.tag = 1),
          (i.payload = t),
          n != null && (i.callback = n),
          (t = Ka(e, i, r)),
          t !== null && (_u(t, e, r), qa(t, e, r)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = hu(),
          r = Ga(n);
        ((r.tag = 2),
          t != null && (r.callback = t),
          (t = Ka(e, r, n)),
          t !== null && (_u(t, e, n), qa(t, e, n)));
      },
    };
    function qs(e, t, n, r, i, a, o) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == `function`
          ? e.shouldComponentUpdate(r, a, o)
          : t.prototype && t.prototype.isPureReactComponent
            ? !Dr(n, r) || !Dr(i, a)
            : !0
      );
    }
    function Js(e, t, n, r) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == `function` &&
          t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == `function` &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && Ks.enqueueReplaceState(t, t.state, null));
    }
    function Ys(e, t) {
      var n = t;
      if (`ref` in t) for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
      if ((e = e.defaultProps))
        for (var i in (n === t && (n = p({}, n)), e))
          n[i] === void 0 && (n[i] = e[i]);
      return n;
    }
    function Xs(e) {
      ei(e);
    }
    function Zs(e) {
      console.error(e);
    }
    function Qs(e) {
      ei(e);
    }
    function $s(e, t) {
      try {
        var n = e.onUncaughtError;
        n(t.value, { componentStack: t.stack });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function ec(e, t, n) {
      try {
        var r = e.onCaughtError;
        r(n.value, {
          componentStack: n.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function B(e, t, n) {
      return (
        (n = Ga(n)),
        (n.tag = 3),
        (n.payload = { element: null }),
        (n.callback = function () {
          $s(e, t);
        }),
        n
      );
    }
    function tc(e) {
      return ((e = Ga(e)), (e.tag = 3), e);
    }
    function nc(e, t, n, r) {
      var i = n.type.getDerivedStateFromError;
      if (typeof i == `function`) {
        var a = r.value;
        ((e.payload = function () {
          return i(a);
        }),
          (e.callback = function () {
            ec(t, n, r);
          }));
      }
      var o = n.stateNode;
      o !== null &&
        typeof o.componentDidCatch == `function` &&
        (e.callback = function () {
          (ec(t, n, r),
            typeof i != `function` &&
              (au === null ? (au = new Set([this])) : au.add(this)));
          var e = r.stack;
          this.componentDidCatch(r.value, {
            componentStack: e === null ? `` : e,
          });
        });
    }
    function rc(e, t, n, r, i) {
      if (
        ((n.flags |= 32768),
        typeof r == `object` && r && typeof r.then == `function`)
      ) {
        if (
          ((t = n.alternate),
          t !== null && ea(t, n, i, !0),
          (n = ao.current),
          n !== null)
        ) {
          switch (n.tag) {
            case 31:
            case 13:
              return (
                oo === null
                  ? ku()
                  : n.alternate === null && Kl === 0 && (Kl = 3),
                (n.flags &= -257),
                (n.flags |= 65536),
                (n.lanes = i),
                r === Da
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null ? (n.updateQueue = new Set([r])) : t.add(r),
                    qu(e, r, i)),
                !1
              );
            case 22:
              return (
                (n.flags |= 65536),
                r === Da
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([r]),
                        }),
                        (n.updateQueue = t))
                      : ((n = t.retryQueue),
                        n === null ? (t.retryQueue = new Set([r])) : n.add(r)),
                    qu(e, r, i)),
                !1
              );
          }
          throw Error(a(435, n.tag));
        }
        return (qu(e, r, i), ku(), !1);
      }
      if (F)
        return (
          (t = ao.current),
          t === null
            ? (r !== zi && ((t = Error(a(423), { cause: r })), Ki(xi(t, n))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (i &= -i),
              (e.lanes |= i),
              (r = xi(r, n)),
              (i = B(e.stateNode, r, i)),
              Ja(e, i),
              Kl !== 4 && (Kl = 2))
            : (!(t.flags & 65536) && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = i),
              r !== zi && ((e = Error(a(422), { cause: r })), Ki(xi(e, n)))),
          !1
        );
      var o = Error(a(520), { cause: r });
      if (
        ((o = xi(o, n)),
        Ql === null ? (Ql = [o]) : Ql.push(o),
        Kl !== 4 && (Kl = 2),
        t === null)
      )
        return !0;
      ((r = xi(r, n)), (n = t));
      do {
        switch (n.tag) {
          case 3:
            return (
              (n.flags |= 65536),
              (e = i & -i),
              (n.lanes |= e),
              (e = B(n.stateNode, r, e)),
              Ja(n, e),
              !1
            );
          case 1:
            if (
              ((t = n.type),
              (o = n.stateNode),
              !(n.flags & 128) &&
                (typeof t.getDerivedStateFromError == `function` ||
                  (o !== null &&
                    typeof o.componentDidCatch == `function` &&
                    (au === null || !au.has(o)))))
            )
              return (
                (n.flags |= 65536),
                (i &= -i),
                (n.lanes |= i),
                (i = tc(i)),
                nc(i, e, n, r),
                Ja(n, i),
                !1
              );
        }
        n = n.return;
      } while (n !== null);
      return !1;
    }
    var ic = Error(a(461)),
      ac = !1;
    function oc(e, t, n, r) {
      t.child = e === null ? Va(t, null, n, r) : Ba(t, e.child, n, r);
    }
    function sc(e, t, n, r, i) {
      n = n.render;
      var a = t.ref;
      if (`ref` in r) {
        var o = {};
        for (var s in r) s !== `ref` && (o[s] = r[s]);
      } else o = r;
      return (
        na(t),
        (r = Eo(e, t, n, o, a, i)),
        (s = Ao()),
        e !== null && !ac
          ? (jo(e, t, i), jc(e, t, i))
          : (F && s && Ni(t), (t.flags |= 1), oc(e, t, r, i), t.child)
      );
    }
    function cc(e, t, n, r, i) {
      if (e === null) {
        var a = n.type;
        return typeof a == `function` &&
          !fi(a) &&
          a.defaultProps === void 0 &&
          n.compare === null
          ? ((t.tag = 15), (t.type = a), lc(e, t, a, r, i))
          : ((e = hi(n.type, null, r, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((a = e.child), !Mc(e, i))) {
        var o = a.memoizedProps;
        if (
          ((n = n.compare),
          (n = n === null ? Dr : n),
          n(o, r) && e.ref === t.ref)
        )
          return jc(e, t, i);
      }
      return (
        (t.flags |= 1),
        (e = pi(a, r)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function lc(e, t, n, r, i) {
      if (e !== null) {
        var a = e.memoizedProps;
        if (Dr(a, r) && e.ref === t.ref) {
          if (((ac = !1), (t.pendingProps = r = a), Mc(e, i)))
            e.flags & 131072 && (ac = !0);
          else return ((t.lanes = e.lanes), jc(e, t, i));
        }
      }
      return _c(e, t, n, r, i);
    }
    function uc(e, t, n, r) {
      var i = r.children,
        a = e === null ? null : e.memoizedState;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        r.mode === `hidden`)
      ) {
        if (t.flags & 128) {
          if (((a = a === null ? n : a.baseLanes | n), e !== null)) {
            for (r = t.child = e.child, i = 0; r !== null;)
              ((i = i | r.lanes | r.childLanes), (r = r.sibling));
            r = i & ~a;
          } else ((r = 0), (t.child = null));
          return fc(e, t, a, n, r);
        }
        if (n & 536870912)
          ((t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && Sa(t, a === null ? null : a.cachePool),
            a === null ? ro() : no(t, a),
            lo(t));
        else
          return (
            (r = t.lanes = 536870912),
            fc(e, t, a === null ? n : a.baseLanes | n, n, r)
          );
      } else
        a === null
          ? (e !== null && Sa(t, null), ro(), uo(t))
          : (Sa(t, a.cachePool), no(t, a), uo(t), (t.memoizedState = null));
      return (oc(e, t, i, n), t.child);
    }
    function dc(e, t) {
      return (
        (e !== null && e.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function fc(e, t, n, r, i) {
      var a = xa();
      return (
        (a = a === null ? null : { parent: la._currentValue, pool: a }),
        (t.memoizedState = { baseLanes: n, cachePool: a }),
        e !== null && Sa(t, null),
        ro(),
        lo(t),
        e !== null && ea(e, t, r, !0),
        (t.childLanes = i),
        null
      );
    }
    function pc(e, t) {
      return (
        (t = Ec({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function mc(e, t, n) {
      return (
        Ba(t, e.child, null, n),
        (e = pc(t, t.pendingProps)),
        (e.flags |= 2),
        fo(t),
        (t.memoizedState = null),
        e
      );
    }
    function hc(e, t, n) {
      var r = t.pendingProps,
        i = !!(t.flags & 128);
      if (((t.flags &= -129), e === null)) {
        if (F) {
          if (r.mode === `hidden`)
            return ((e = pc(t, r)), (t.lanes = 536870912), dc(null, e));
          if (
            (co(t),
            (e = P)
              ? ((e = nf(e, Ri)),
                (e = e !== null && e.data === `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Oi === null ? null : { id: ki, overflow: Ai },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = vi(e)),
                  (n.return = t),
                  (t.child = n),
                  (Ii = t),
                  (P = null)))
              : (e = null),
            e === null)
          )
            throw Bi(t);
          return ((t.lanes = 536870912), null);
        }
        return pc(t, r);
      }
      var o = e.memoizedState;
      if (o !== null) {
        var s = o.dehydrated;
        if ((co(t), i)) {
          if (t.flags & 256) ((t.flags &= -257), (t = mc(e, t, n)));
          else if (t.memoizedState !== null)
            ((t.child = e.child), (t.flags |= 128), (t = null));
          else throw Error(a(558));
        } else if (
          (ac || ea(e, t, n, !1), (i = (n & e.childLanes) !== 0), ac || i)
        ) {
          if (
            ((r = W),
            r !== null && ((s = ot(r, n)), s !== 0 && s !== o.retryLane))
          )
            throw ((o.retryLane = s), oi(e, s), _u(r, e, s), ic);
          (ku(), (t = mc(e, t, n)));
        } else
          ((e = o.treeContext),
            (P = sf(s.nextSibling)),
            (Ii = t),
            (F = !0),
            (Li = null),
            (Ri = !1),
            e !== null && Fi(t, e),
            (t = pc(t, r)),
            (t.flags |= 4096));
        return t;
      }
      return (
        (e = pi(e.child, { mode: r.mode, children: r.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function gc(e, t) {
      var n = t.ref;
      if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof n != `function` && typeof n != `object`) throw Error(a(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816);
      }
    }
    function _c(e, t, n, r, i) {
      return (
        na(t),
        (n = Eo(e, t, n, r, void 0, i)),
        (r = Ao()),
        e !== null && !ac
          ? (jo(e, t, i), jc(e, t, i))
          : (F && r && Ni(t), (t.flags |= 1), oc(e, t, n, i), t.child)
      );
    }
    function vc(e, t, n, r, i, a) {
      return (
        na(t),
        (t.updateQueue = null),
        (n = Oo(t, r, n, i)),
        Do(e),
        (r = Ao()),
        e !== null && !ac
          ? (jo(e, t, a), jc(e, t, a))
          : (F && r && Ni(t), (t.flags |= 1), oc(e, t, n, a), t.child)
      );
    }
    function yc(e, t, n, r, i) {
      if ((na(t), t.stateNode === null)) {
        var a = li,
          o = n.contextType;
        (typeof o == `object` && o && (a = ra(o)),
          (a = new n(r, a)),
          (t.memoizedState =
            a.state !== null && a.state !== void 0 ? a.state : null),
          (a.updater = Ks),
          (t.stateNode = a),
          (a._reactInternals = t),
          (a = t.stateNode),
          (a.props = r),
          (a.state = t.memoizedState),
          (a.refs = {}),
          Ua(t),
          (o = n.contextType),
          (a.context = typeof o == `object` && o ? ra(o) : li),
          (a.state = t.memoizedState),
          (o = n.getDerivedStateFromProps),
          typeof o == `function` &&
            (Gs(t, n, o, r), (a.state = t.memoizedState)),
          typeof n.getDerivedStateFromProps == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function` ||
            (typeof a.UNSAFE_componentWillMount != `function` &&
              typeof a.componentWillMount != `function`) ||
            ((o = a.state),
            typeof a.componentWillMount == `function` && a.componentWillMount(),
            typeof a.UNSAFE_componentWillMount == `function` &&
              a.UNSAFE_componentWillMount(),
            o !== a.state && Ks.enqueueReplaceState(a, a.state, null),
            Za(t, r, a, i),
            Xa(),
            (a.state = t.memoizedState)),
          typeof a.componentDidMount == `function` && (t.flags |= 4194308),
          (r = !0));
      } else if (e === null) {
        a = t.stateNode;
        var s = t.memoizedProps,
          c = Ys(n, s);
        a.props = c;
        var l = a.context,
          u = n.contextType;
        ((o = li), typeof u == `object` && u && (o = ra(u)));
        var d = n.getDerivedStateFromProps;
        ((u =
          typeof d == `function` ||
          typeof a.getSnapshotBeforeUpdate == `function`),
          (s = t.pendingProps !== s),
          u ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((s || l !== o) && Js(t, a, r, o)),
          (Ha = !1));
        var f = t.memoizedState;
        ((a.state = f),
          Za(t, r, a, i),
          Xa(),
          (l = t.memoizedState),
          s || f !== l || Ha
            ? (typeof d == `function` &&
                (Gs(t, n, d, r), (l = t.memoizedState)),
              (c = Ha || qs(t, n, c, r, f, l, o))
                ? (u ||
                    (typeof a.UNSAFE_componentWillMount != `function` &&
                      typeof a.componentWillMount != `function`) ||
                    (typeof a.componentWillMount == `function` &&
                      a.componentWillMount(),
                    typeof a.UNSAFE_componentWillMount == `function` &&
                      a.UNSAFE_componentWillMount()),
                  typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308))
                : (typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = l)),
              (a.props = r),
              (a.state = l),
              (a.context = o),
              (r = c))
            : (typeof a.componentDidMount == `function` && (t.flags |= 4194308),
              (r = !1)));
      } else {
        ((a = t.stateNode),
          Wa(e, t),
          (o = t.memoizedProps),
          (u = Ys(n, o)),
          (a.props = u),
          (d = t.pendingProps),
          (f = a.context),
          (l = n.contextType),
          (c = li),
          typeof l == `object` && l && (c = ra(l)),
          (s = n.getDerivedStateFromProps),
          (l =
            typeof s == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function`) ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((o !== d || f !== c) && Js(t, a, r, c)),
          (Ha = !1),
          (f = t.memoizedState),
          (a.state = f),
          Za(t, r, a, i),
          Xa());
        var p = t.memoizedState;
        o !== d ||
        f !== p ||
        Ha ||
        (e !== null && e.dependencies !== null && ta(e.dependencies))
          ? (typeof s == `function` && (Gs(t, n, s, r), (p = t.memoizedState)),
            (u =
              Ha ||
              qs(t, n, u, r, f, p, c) ||
              (e !== null && e.dependencies !== null && ta(e.dependencies)))
              ? (l ||
                  (typeof a.UNSAFE_componentWillUpdate != `function` &&
                    typeof a.componentWillUpdate != `function`) ||
                  (typeof a.componentWillUpdate == `function` &&
                    a.componentWillUpdate(r, p, c),
                  typeof a.UNSAFE_componentWillUpdate == `function` &&
                    a.UNSAFE_componentWillUpdate(r, p, c)),
                typeof a.componentDidUpdate == `function` && (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate == `function` &&
                  (t.flags |= 1024))
              : (typeof a.componentDidUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = p)),
            (a.props = r),
            (a.state = p),
            (a.context = c),
            (r = u))
          : (typeof a.componentDidUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return (
        (a = r),
        gc(e, t),
        (r = !!(t.flags & 128)),
        a || r
          ? ((a = t.stateNode),
            (n =
              r && typeof n.getDerivedStateFromError != `function`
                ? null
                : a.render()),
            (t.flags |= 1),
            e !== null && r
              ? ((t.child = Ba(t, e.child, null, i)),
                (t.child = Ba(t, null, n, i)))
              : oc(e, t, n, i),
            (t.memoizedState = a.state),
            (e = t.child))
          : (e = jc(e, t, i)),
        e
      );
    }
    function bc(e, t, n, r) {
      return (Wi(), (t.flags |= 256), oc(e, t, n, r), t.child);
    }
    var xc = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function Sc(e) {
      return { baseLanes: e, cachePool: Ca() };
    }
    function Cc(e, t, n) {
      return ((e = e === null ? 0 : e.childLanes & ~n), t && (e |= Xl), e);
    }
    function wc(e, t, n) {
      var r = t.pendingProps,
        i = !1,
        o = !!(t.flags & 128),
        s;
      if (
        ((s = o) ||
          (s =
            e !== null && e.memoizedState === null ? !1 : !!(po.current & 2)),
        s && ((i = !0), (t.flags &= -129)),
        (s = !!(t.flags & 32)),
        (t.flags &= -33),
        e === null)
      ) {
        if (F) {
          if (
            (i ? so(t) : uo(t),
            (e = P)
              ? ((e = nf(e, Ri)),
                (e = e !== null && e.data !== `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: Oi === null ? null : { id: ki, overflow: Ai },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = vi(e)),
                  (n.return = t),
                  (t.child = n),
                  (Ii = t),
                  (P = null)))
              : (e = null),
            e === null)
          )
            throw Bi(t);
          return (af(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
        }
        var c = r.children;
        return (
          (r = r.fallback),
          i
            ? (uo(t),
              (i = t.mode),
              (c = Ec({ mode: `hidden`, children: c }, i)),
              (r = gi(r, i, n, null)),
              (c.return = t),
              (r.return = t),
              (c.sibling = r),
              (t.child = c),
              (r = t.child),
              (r.memoizedState = Sc(n)),
              (r.childLanes = Cc(e, s, n)),
              (t.memoizedState = xc),
              dc(null, r))
            : (so(t), Tc(t, c))
        );
      }
      var l = e.memoizedState;
      if (l !== null && ((c = l.dehydrated), c !== null)) {
        if (o)
          t.flags & 256
            ? (so(t), (t.flags &= -257), (t = Dc(e, t, n)))
            : t.memoizedState === null
              ? (uo(t),
                (c = r.fallback),
                (i = t.mode),
                (r = Ec({ mode: `visible`, children: r.children }, i)),
                (c = gi(c, i, n, null)),
                (c.flags |= 2),
                (r.return = t),
                (c.return = t),
                (r.sibling = c),
                (t.child = r),
                Ba(t, e.child, null, n),
                (r = t.child),
                (r.memoizedState = Sc(n)),
                (r.childLanes = Cc(e, s, n)),
                (t.memoizedState = xc),
                (t = dc(null, r)))
              : (uo(t), (t.child = e.child), (t.flags |= 128), (t = null));
        else if ((so(t), af(c))) {
          if (((s = c.nextSibling && c.nextSibling.dataset), s)) var u = s.dgst;
          ((s = u),
            (r = Error(a(419))),
            (r.stack = ``),
            (r.digest = s),
            Ki({ value: r, source: null, stack: null }),
            (t = Dc(e, t, n)));
        } else if (
          (ac || ea(e, t, n, !1), (s = (n & e.childLanes) !== 0), ac || s)
        ) {
          if (
            ((s = W),
            s !== null && ((r = ot(s, n)), r !== 0 && r !== l.retryLane))
          )
            throw ((l.retryLane = r), oi(e, r), _u(s, e, r), ic);
          (rf(c) || ku(), (t = Dc(e, t, n)));
        } else
          rf(c)
            ? ((t.flags |= 192), (t.child = e.child), (t = null))
            : ((e = l.treeContext),
              (P = sf(c.nextSibling)),
              (Ii = t),
              (F = !0),
              (Li = null),
              (Ri = !1),
              e !== null && Fi(t, e),
              (t = Tc(t, r.children)),
              (t.flags |= 4096));
        return t;
      }
      return i
        ? (uo(t),
          (c = r.fallback),
          (i = t.mode),
          (l = e.child),
          (u = l.sibling),
          (r = pi(l, { mode: `hidden`, children: r.children })),
          (r.subtreeFlags = l.subtreeFlags & 65011712),
          u === null
            ? ((c = gi(c, i, n, null)), (c.flags |= 2))
            : (c = pi(u, c)),
          (c.return = t),
          (r.return = t),
          (r.sibling = c),
          (t.child = r),
          dc(null, r),
          (r = t.child),
          (c = e.child.memoizedState),
          c === null
            ? (c = Sc(n))
            : ((i = c.cachePool),
              i === null
                ? (i = Ca())
                : ((l = la._currentValue),
                  (i = i.parent === l ? i : { parent: l, pool: l })),
              (c = { baseLanes: c.baseLanes | n, cachePool: i })),
          (r.memoizedState = c),
          (r.childLanes = Cc(e, s, n)),
          (t.memoizedState = xc),
          dc(e.child, r))
        : (so(t),
          (n = e.child),
          (e = n.sibling),
          (n = pi(n, { mode: `visible`, children: r.children })),
          (n.return = t),
          (n.sibling = null),
          e !== null &&
            ((s = t.deletions),
            s === null ? ((t.deletions = [e]), (t.flags |= 16)) : s.push(e)),
          (t.child = n),
          (t.memoizedState = null),
          n);
    }
    function Tc(e, t) {
      return (
        (t = Ec({ mode: `visible`, children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function Ec(e, t) {
      return ((e = di(22, e, null, t)), (e.lanes = 0), e);
    }
    function Dc(e, t, n) {
      return (
        Ba(t, e.child, null, n),
        (e = Tc(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function Oc(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      (r !== null && (r.lanes |= t), Qi(e.return, t, n));
    }
    function kc(e, t, n, r, i, a) {
      var o = e.memoizedState;
      o === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: i,
            treeForkCount: a,
          })
        : ((o.isBackwards = t),
          (o.rendering = null),
          (o.renderingStartTime = 0),
          (o.last = r),
          (o.tail = n),
          (o.tailMode = i),
          (o.treeForkCount = a));
    }
    function Ac(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        a = r.tail;
      r = r.children;
      var o = po.current,
        s = !!(o & 2);
      if (
        (s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
        k(po, o),
        oc(e, t, r, n),
        (r = F ? Ti : 0),
        !s && e !== null && e.flags & 128)
      )
        a: for (e = t.child; e !== null;) {
          if (e.tag === 13) e.memoizedState !== null && Oc(e, n, t);
          else if (e.tag === 19) Oc(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break a;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) break a;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      switch (i) {
        case `forwards`:
          for (n = t.child, i = null; n !== null;)
            ((e = n.alternate),
              e !== null && mo(e) === null && (i = n),
              (n = n.sibling));
          ((n = i),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null)),
            kc(t, !1, i, n, a, r));
          break;
        case `backwards`:
        case `unstable_legacy-backwards`:
          for (n = null, i = t.child, t.child = null; i !== null;) {
            if (((e = i.alternate), e !== null && mo(e) === null)) {
              t.child = i;
              break;
            }
            ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
          }
          kc(t, !0, n, null, a, r);
          break;
        case `together`:
          kc(t, !1, null, null, void 0, r);
          break;
        default:
          t.memoizedState = null;
      }
      return t.child;
    }
    function jc(e, t, n) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (ql |= t.lanes),
        (n & t.childLanes) === 0)
      ) {
        if (e !== null) {
          if ((ea(e, t, n, !1), (n & t.childLanes) === 0)) return null;
        } else return null;
      }
      if (e !== null && t.child !== e.child) throw Error(a(153));
      if (t.child !== null) {
        for (
          e = t.child, n = pi(e, e.pendingProps), t.child = n, n.return = t;
          e.sibling !== null;
        )
          ((e = e.sibling),
            (n = n.sibling = pi(e, e.pendingProps)),
            (n.return = t));
        n.sibling = null;
      }
      return t.child;
    }
    function Mc(e, t) {
      return (
        (e.lanes & t) !== 0 || ((e = e.dependencies), !!(e !== null && ta(e)))
      );
    }
    function Nc(e, t, n) {
      switch (t.tag) {
        case 3:
          (ge(t, t.stateNode.containerInfo),
            Yi(t, la, e.memoizedState.cache),
            Wi());
          break;
        case 27:
        case 5:
          ve(t);
          break;
        case 4:
          ge(t, t.stateNode.containerInfo);
          break;
        case 10:
          Yi(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return ((t.flags |= 128), co(t), null);
          break;
        case 13:
          var r = t.memoizedState;
          if (r !== null)
            return r.dehydrated === null
              ? (n & t.child.childLanes) === 0
                ? (so(t), (e = jc(e, t, n)), e === null ? null : e.sibling)
                : wc(e, t, n)
              : (so(t), (t.flags |= 128), null);
          so(t);
          break;
        case 19:
          var i = !!(e.flags & 128);
          if (
            ((r = (n & t.childLanes) !== 0),
            (r ||= (ea(e, t, n, !1), (n & t.childLanes) !== 0)),
            i)
          ) {
            if (r) return Ac(e, t, n);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            k(po, po.current),
            r)
          )
            break;
          return null;
        case 22:
          return ((t.lanes = 0), uc(e, t, n, t.pendingProps));
        case 24:
          Yi(t, la, e.memoizedState.cache);
      }
      return jc(e, t, n);
    }
    function Pc(e, t, n) {
      if (e !== null) {
        if (e.memoizedProps !== t.pendingProps) ac = !0;
        else {
          if (!Mc(e, n) && !(t.flags & 128)) return ((ac = !1), Nc(e, t, n));
          ac = !!(e.flags & 131072);
        }
      } else ((ac = !1), F && t.flags & 1048576 && Mi(t, Ti, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          a: {
            var r = t.pendingProps;
            if (((e = Aa(t.elementType)), (t.type = e), typeof e == `function`))
              fi(e)
                ? ((r = Ys(e, r)), (t.tag = 1), (t = yc(null, t, e, r, n)))
                : ((t.tag = 0), (t = _c(null, t, e, r, n)));
            else {
              if (e != null) {
                var i = e.$$typeof;
                if (i === S) {
                  ((t.tag = 11), (t = sc(null, t, e, r, n)));
                  break a;
                }
                if (i === C) {
                  ((t.tag = 14), (t = cc(null, t, e, r, n)));
                  break a;
                }
              }
              throw ((t = oe(e) || e), Error(a(306, t, ``)));
            }
          }
          return t;
        case 0:
          return _c(e, t, t.type, t.pendingProps, n);
        case 1:
          return ((r = t.type), (i = Ys(r, t.pendingProps)), yc(e, t, r, i, n));
        case 3:
          a: {
            if ((ge(t, t.stateNode.containerInfo), e === null))
              throw Error(a(387));
            r = t.pendingProps;
            var o = t.memoizedState;
            ((i = o.element), Wa(e, t), Za(t, r, null, n));
            var s = t.memoizedState;
            if (
              ((r = s.cache),
              Yi(t, la, r),
              r !== o.cache && $i(t, [la], n, !0),
              Xa(),
              (r = s.element),
              o.isDehydrated)
            ) {
              if (
                ((o = { element: r, isDehydrated: !1, cache: s.cache }),
                (t.updateQueue.baseState = o),
                (t.memoizedState = o),
                t.flags & 256)
              ) {
                t = bc(e, t, r, n);
                break a;
              }
              if (r !== i) {
                ((i = xi(Error(a(424)), t)), Ki(i), (t = bc(e, t, r, n)));
                break a;
              }
              switch (((e = t.stateNode.containerInfo), e.nodeType)) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === `HTML` ? e.ownerDocument.body : e;
              }
              for (
                P = sf(e.firstChild),
                  Ii = t,
                  F = !0,
                  Li = null,
                  Ri = !0,
                  n = Va(t, null, r, n),
                  t.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
            } else {
              if ((Wi(), r === i)) {
                t = jc(e, t, n);
                break a;
              }
              oc(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            gc(e, t),
            e === null
              ? (n = Of(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = n)
                : F ||
                  ((n = t.type),
                  (e = t.pendingProps),
                  (r = zd(me.current).createElement(n)),
                  (r[ft] = t),
                  (r[pt] = e),
                  Nd(r, n, e),
                  Tt(r),
                  (t.stateNode = r))
              : (t.memoizedState = Of(
                  t.type,
                  e.memoizedProps,
                  t.pendingProps,
                  e.memoizedState,
                )),
            null
          );
        case 27:
          return (
            ve(t),
            e === null &&
              F &&
              ((r = t.stateNode = df(t.type, t.pendingProps, me.current)),
              (Ii = t),
              (Ri = !0),
              (i = P),
              Xd(t.type) ? ((cf = i), (P = sf(r.firstChild))) : (P = i)),
            oc(e, t, t.pendingProps.children, n),
            gc(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              F &&
              ((i = r = P) &&
                ((r = ef(r, t.type, t.pendingProps, Ri)),
                r === null
                  ? (i = !1)
                  : ((t.stateNode = r),
                    (Ii = t),
                    (P = sf(r.firstChild)),
                    (Ri = !1),
                    (i = !0))),
              i || Bi(t)),
            ve(t),
            (i = t.type),
            (o = t.pendingProps),
            (s = e === null ? null : e.memoizedProps),
            (r = o.children),
            Hd(i, o) ? (r = null) : s !== null && Hd(i, s) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((i = Eo(e, t, ko, null, null, n)), (Zf._currentValue = i)),
            gc(e, t),
            oc(e, t, r, n),
            t.child
          );
        case 6:
          return (
            e === null &&
              F &&
              ((e = n = P) &&
                ((n = tf(n, t.pendingProps, Ri)),
                n === null
                  ? (e = !1)
                  : ((t.stateNode = n), (Ii = t), (P = null), (e = !0))),
              e || Bi(t)),
            null
          );
        case 13:
          return wc(e, t, n);
        case 4:
          return (
            ge(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = Ba(t, null, r, n)) : oc(e, t, r, n),
            t.child
          );
        case 11:
          return sc(e, t, t.type, t.pendingProps, n);
        case 7:
          return (oc(e, t, t.pendingProps, n), t.child);
        case 8:
          return (oc(e, t, t.pendingProps.children, n), t.child);
        case 12:
          return (oc(e, t, t.pendingProps.children, n), t.child);
        case 10:
          return (
            (r = t.pendingProps),
            Yi(t, t.type, r.value),
            oc(e, t, r.children, n),
            t.child
          );
        case 9:
          return (
            (i = t.type._context),
            (r = t.pendingProps.children),
            na(t),
            (i = ra(i)),
            (r = r(i)),
            (t.flags |= 1),
            oc(e, t, r, n),
            t.child
          );
        case 14:
          return cc(e, t, t.type, t.pendingProps, n);
        case 15:
          return lc(e, t, t.type, t.pendingProps, n);
        case 19:
          return Ac(e, t, n);
        case 31:
          return hc(e, t, n);
        case 22:
          return uc(e, t, n, t.pendingProps);
        case 24:
          return (
            na(t),
            (r = ra(la)),
            e === null
              ? ((i = xa()),
                i === null &&
                  ((i = W),
                  (o = ua()),
                  (i.pooledCache = o),
                  o.refCount++,
                  o !== null && (i.pooledCacheLanes |= n),
                  (i = o)),
                (t.memoizedState = { parent: r, cache: i }),
                Ua(t),
                Yi(t, la, i))
              : ((e.lanes & n) !== 0 && (Wa(e, t), Za(t, null, null, n), Xa()),
                (i = e.memoizedState),
                (o = t.memoizedState),
                i.parent === r
                  ? ((r = o.cache),
                    Yi(t, la, r),
                    r !== i.cache && $i(t, [la], n, !0))
                  : ((i = { parent: r, cache: r }),
                    (t.memoizedState = i),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = i),
                    Yi(t, la, r))),
            oc(e, t, t.pendingProps.children, n),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(a(156, t.tag));
    }
    function Fc(e) {
      e.flags |= 4;
    }
    function Ic(e, t, n, r, i) {
      if (((t = !!(e.mode & 32)) && (t = !1), t)) {
        if (((e.flags |= 16777216), (i & 335544128) === i)) {
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Eu()) e.flags |= 8192;
          else throw ((ja = Da), Ta);
        }
      } else e.flags &= -16777217;
    }
    function Lc(e, t) {
      if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
      else if (((e.flags |= 16777216), !Uf(t))) {
        if (Eu()) e.flags |= 8192;
        else throw ((ja = Da), Ta);
      }
    }
    function Rc(e, t) {
      (t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag === 22 ? 536870912 : et()), (e.lanes |= t), (Zl |= t)));
    }
    function zc(e, t) {
      if (!F)
        switch (e.tailMode) {
          case `hidden`:
            t = e.tail;
            for (var n = null; t !== null;)
              (t.alternate !== null && (n = t), (t = t.sibling));
            n === null ? (e.tail = null) : (n.sibling = null);
            break;
          case `collapsed`:
            n = e.tail;
            for (var r = null; n !== null;)
              (n.alternate !== null && (r = n), (n = n.sibling));
            r === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
        }
    }
    function V(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var i = e.child; i !== null;)
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags & 65011712),
            (r |= i.flags & 65011712),
            (i.return = e),
            (i = i.sibling));
      else
        for (i = e.child; i !== null;)
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags),
            (r |= i.flags),
            (i.return = e),
            (i = i.sibling));
      return ((e.subtreeFlags |= r), (e.childLanes = n), t);
    }
    function Bc(e, t, n) {
      var r = t.pendingProps;
      switch ((Pi(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (V(t), null);
        case 1:
          return (V(t), null);
        case 3:
          return (
            (n = t.stateNode),
            (r = null),
            e !== null && (r = e.memoizedState.cache),
            t.memoizedState.cache !== r && (t.flags |= 2048),
            Zi(la),
            _e(),
            n.pendingContext &&
              ((n.context = n.pendingContext), (n.pendingContext = null)),
            (e === null || e.child === null) &&
              (Ui(t)
                ? Fc(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                  ((t.flags |= 1024), Gi())),
            V(t),
            null
          );
        case 26:
          var i = t.type,
            o = t.memoizedState;
          return (
            e === null
              ? (Fc(t),
                o === null ? (V(t), Ic(t, i, null, r, n)) : (V(t), Lc(t, o)))
              : o
                ? o === e.memoizedState
                  ? (V(t), (t.flags &= -16777217))
                  : (Fc(t), V(t), Lc(t, o))
                : ((e = e.memoizedProps),
                  e !== r && Fc(t),
                  V(t),
                  Ic(t, i, e, r, n)),
            null
          );
        case 27:
          if (
            (ye(t),
            (n = me.current),
            (i = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== r && Fc(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(a(166));
              return (V(t), null);
            }
            ((e = fe.current),
              Ui(t) ? Vi(t, e) : ((e = df(i, r, n)), (t.stateNode = e), Fc(t)));
          }
          return (V(t), null);
        case 5:
          if ((ye(t), (i = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== r && Fc(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(a(166));
              return (V(t), null);
            }
            if (((o = fe.current), Ui(t))) Vi(t, o);
            else {
              var s = zd(me.current);
              switch (o) {
                case 1:
                  o = s.createElementNS(`http://www.w3.org/2000/svg`, i);
                  break;
                case 2:
                  o = s.createElementNS(
                    `http://www.w3.org/1998/Math/MathML`,
                    i,
                  );
                  break;
                default:
                  switch (i) {
                    case `svg`:
                      o = s.createElementNS(`http://www.w3.org/2000/svg`, i);
                      break;
                    case `math`:
                      o = s.createElementNS(
                        `http://www.w3.org/1998/Math/MathML`,
                        i,
                      );
                      break;
                    case `script`:
                      ((o = s.createElement(`div`)),
                        (o.innerHTML = `<script><\/script>`),
                        (o = o.removeChild(o.firstChild)));
                      break;
                    case `select`:
                      ((o =
                        typeof r.is == `string`
                          ? s.createElement(`select`, { is: r.is })
                          : s.createElement(`select`)),
                        r.multiple
                          ? (o.multiple = !0)
                          : r.size && (o.size = r.size));
                      break;
                    default:
                      o =
                        typeof r.is == `string`
                          ? s.createElement(i, { is: r.is })
                          : s.createElement(i);
                  }
              }
              ((o[ft] = t), (o[pt] = r));
              a: for (s = t.child; s !== null;) {
                if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
                else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                  ((s.child.return = s), (s = s.child));
                  continue;
                }
                if (s === t) break a;
                for (; s.sibling === null;) {
                  if (s.return === null || s.return === t) break a;
                  s = s.return;
                }
                ((s.sibling.return = s.return), (s = s.sibling));
              }
              t.stateNode = o;
              a: switch ((Nd(o, i, r), i)) {
                case `button`:
                case `input`:
                case `select`:
                case `textarea`:
                  r = !!r.autoFocus;
                  break a;
                case `img`:
                  r = !0;
                  break a;
                default:
                  r = !1;
              }
              r && Fc(t);
            }
          }
          return (
            V(t),
            Ic(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              n,
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== r && Fc(t);
          else {
            if (typeof r != `string` && t.stateNode === null)
              throw Error(a(166));
            if (((e = me.current), Ui(t))) {
              if (
                ((e = t.stateNode),
                (n = t.memoizedProps),
                (r = null),
                (i = Ii),
                i !== null)
              )
                switch (i.tag) {
                  case 27:
                  case 5:
                    r = i.memoizedProps;
                }
              ((e[ft] = t),
                (e = !!(
                  e.nodeValue === n ||
                  (r !== null && !0 === r.suppressHydrationWarning) ||
                  jd(e.nodeValue, n)
                )),
                e || Bi(t, !0));
            } else
              ((e = zd(e).createTextNode(r)), (e[ft] = t), (t.stateNode = e));
          }
          return (V(t), null);
        case 31:
          if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((r = Ui(t)), n !== null)) {
              if (e === null) {
                if (!r) throw Error(a(318));
                if (
                  ((e = t.memoizedState),
                  (e = e === null ? null : e.dehydrated),
                  !e)
                )
                  throw Error(a(557));
                e[ft] = t;
              } else
                (Wi(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (V(t), (e = !1));
            } else
              ((n = Gi()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = n),
                (e = !0));
            if (!e) return t.flags & 256 ? (fo(t), t) : (fo(t), null);
            if (t.flags & 128) throw Error(a(558));
          }
          return (V(t), null);
        case 13:
          if (
            ((r = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((i = Ui(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!i) throw Error(a(318));
                if (
                  ((i = t.memoizedState),
                  (i = i === null ? null : i.dehydrated),
                  !i)
                )
                  throw Error(a(317));
                i[ft] = t;
              } else
                (Wi(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (V(t), (i = !1));
            } else
              ((i = Gi()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = i),
                (i = !0));
            if (!i) return t.flags & 256 ? (fo(t), t) : (fo(t), null);
          }
          return (
            fo(t),
            t.flags & 128
              ? ((t.lanes = n), t)
              : ((n = r !== null),
                (e = e !== null && e.memoizedState !== null),
                n &&
                  ((r = t.child),
                  (i = null),
                  r.alternate !== null &&
                    r.alternate.memoizedState !== null &&
                    r.alternate.memoizedState.cachePool !== null &&
                    (i = r.alternate.memoizedState.cachePool.pool),
                  (o = null),
                  r.memoizedState !== null &&
                    r.memoizedState.cachePool !== null &&
                    (o = r.memoizedState.cachePool.pool),
                  o !== i && (r.flags |= 2048)),
                n !== e && n && (t.child.flags |= 8192),
                Rc(t, t.updateQueue),
                V(t),
                null)
          );
        case 4:
          return (
            _e(), e === null && xd(t.stateNode.containerInfo), V(t), null
          );
        case 10:
          return (Zi(t.type), V(t), null);
        case 19:
          if ((O(po), (r = t.memoizedState), r === null)) return (V(t), null);
          if (((i = !!(t.flags & 128)), (o = r.rendering), o === null)) {
            if (i) zc(r, !1);
            else {
              if (Kl !== 0 || (e !== null && e.flags & 128))
                for (e = t.child; e !== null;) {
                  if (((o = mo(e)), o !== null)) {
                    for (
                      t.flags |= 128,
                        zc(r, !1),
                        e = o.updateQueue,
                        t.updateQueue = e,
                        Rc(t, e),
                        t.subtreeFlags = 0,
                        e = n,
                        n = t.child;
                      n !== null;
                    )
                      (mi(n, e), (n = n.sibling));
                    return (
                      k(po, (po.current & 1) | 2),
                      F && ji(t, r.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              r.tail !== null &&
                Me() > ru &&
                ((t.flags |= 128), (i = !0), zc(r, !1), (t.lanes = 4194304));
            }
          } else {
            if (!i) {
              if (((e = mo(o)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (i = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  Rc(t, e),
                  zc(r, !0),
                  r.tail === null &&
                    r.tailMode === `hidden` &&
                    !o.alternate &&
                    !F)
                )
                  return (V(t), null);
              } else
                2 * Me() - r.renderingStartTime > ru &&
                  n !== 536870912 &&
                  ((t.flags |= 128), (i = !0), zc(r, !1), (t.lanes = 4194304));
            }
            r.isBackwards
              ? ((o.sibling = t.child), (t.child = o))
              : ((e = r.last),
                e === null ? (t.child = o) : (e.sibling = o),
                (r.last = o));
          }
          return r.tail === null
            ? (V(t), null)
            : ((e = r.tail),
              (r.rendering = e),
              (r.tail = e.sibling),
              (r.renderingStartTime = Me()),
              (e.sibling = null),
              (n = po.current),
              k(po, i ? (n & 1) | 2 : n & 1),
              F && ji(t, r.treeForkCount),
              e);
        case 22:
        case 23:
          return (
            fo(t),
            io(),
            (r = t.memoizedState !== null),
            e === null
              ? r && (t.flags |= 8192)
              : (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r
              ? n & 536870912 &&
                !(t.flags & 128) &&
                (V(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : V(t),
            (n = t.updateQueue),
            n !== null && Rc(t, n.retryQueue),
            (n = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (n = e.memoizedState.cachePool.pool),
            (r = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (r = t.memoizedState.cachePool.pool),
            r !== n && (t.flags |= 2048),
            e !== null && O(ba),
            null
          );
        case 24:
          return (
            (n = null),
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            Zi(la),
            V(t),
            null
          );
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(a(156, t.tag));
    }
    function Vc(e, t) {
      switch ((Pi(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            Zi(la),
            _e(),
            (e = t.flags),
            e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 26:
        case 27:
        case 5:
          return (ye(t), null);
        case 31:
          if (t.memoizedState !== null) {
            if ((fo(t), t.alternate === null)) throw Error(a(340));
            Wi();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (fo(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(a(340));
            Wi();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (O(po), null);
        case 4:
          return (_e(), null);
        case 10:
          return (Zi(t.type), null);
        case 22:
        case 23:
          return (
            fo(t),
            io(),
            e !== null && O(ba),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return (Zi(la), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Hc(e, t) {
      switch ((Pi(t), t.tag)) {
        case 3:
          (Zi(la), _e());
          break;
        case 26:
        case 27:
        case 5:
          ye(t);
          break;
        case 4:
          _e();
          break;
        case 31:
          t.memoizedState !== null && fo(t);
          break;
        case 13:
          fo(t);
          break;
        case 19:
          O(po);
          break;
        case 10:
          Zi(t.type);
          break;
        case 22:
        case 23:
          (fo(t), io(), e !== null && O(ba));
          break;
        case 24:
          Zi(la);
      }
    }
    function Uc(e, t) {
      try {
        var n = t.updateQueue,
          r = n === null ? null : n.lastEffect;
        if (r !== null) {
          var i = r.next;
          n = i;
          do {
            if ((n.tag & e) === e) {
              r = void 0;
              var a = n.create,
                o = n.inst;
              ((r = a()), (o.destroy = r));
            }
            n = n.next;
          } while (n !== i);
        }
      } catch (e) {
        J(t, t.return, e);
      }
    }
    function Wc(e, t, n) {
      try {
        var r = t.updateQueue,
          i = r === null ? null : r.lastEffect;
        if (i !== null) {
          var a = i.next;
          r = a;
          do {
            if ((r.tag & e) === e) {
              var o = r.inst,
                s = o.destroy;
              if (s !== void 0) {
                ((o.destroy = void 0), (i = t));
                var c = n,
                  l = s;
                try {
                  l();
                } catch (e) {
                  J(i, c, e);
                }
              }
            }
            r = r.next;
          } while (r !== a);
        }
      } catch (e) {
        J(t, t.return, e);
      }
    }
    function Gc(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        try {
          $a(t, n);
        } catch (t) {
          J(e, e.return, t);
        }
      }
    }
    function Kc(e, t, n) {
      ((n.props = Ys(e.type, e.memoizedProps)), (n.state = e.memoizedState));
      try {
        n.componentWillUnmount();
      } catch (n) {
        J(e, t, n);
      }
    }
    function qc(e, t) {
      try {
        var n = e.ref;
        if (n !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var r = e.stateNode;
              break;
            case 30:
              r = e.stateNode;
              break;
            default:
              r = e.stateNode;
          }
          typeof n == `function` ? (e.refCleanup = n(r)) : (n.current = r);
        }
      } catch (n) {
        J(e, t, n);
      }
    }
    function H(e, t) {
      var n = e.ref,
        r = e.refCleanup;
      if (n !== null) {
        if (typeof r == `function`)
          try {
            r();
          } catch (n) {
            J(e, t, n);
          } finally {
            ((e.refCleanup = null),
              (e = e.alternate),
              e != null && (e.refCleanup = null));
          }
        else if (typeof n == `function`)
          try {
            n(null);
          } catch (n) {
            J(e, t, n);
          }
        else n.current = null;
      }
    }
    function Jc(e) {
      var t = e.type,
        n = e.memoizedProps,
        r = e.stateNode;
      try {
        a: switch (t) {
          case `button`:
          case `input`:
          case `select`:
          case `textarea`:
            n.autoFocus && r.focus();
            break a;
          case `img`:
            n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
        }
      } catch (t) {
        J(e, e.return, t);
      }
    }
    function Yc(e, t, n) {
      try {
        var r = e.stateNode;
        (Pd(r, e.type, n, t), (r[pt] = t));
      } catch (t) {
        J(e, e.return, t);
      }
    }
    function Xc(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && Xd(e.type)) ||
        e.tag === 4
      );
    }
    function Zc(e) {
      a: for (;;) {
        for (; e.sibling === null;) {
          if (e.return === null || Xc(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
        ) {
          if (
            (e.tag === 27 && Xd(e.type)) ||
            e.flags & 2 ||
            e.child === null ||
            e.tag === 4
          )
            continue a;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Qc(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6)
        ((e = e.stateNode),
          t
            ? (n.nodeType === 9
                ? n.body
                : n.nodeName === `HTML`
                  ? n.ownerDocument.body
                  : n
              ).insertBefore(e, t)
            : ((t =
                n.nodeType === 9
                  ? n.body
                  : n.nodeName === `HTML`
                    ? n.ownerDocument.body
                    : n),
              t.appendChild(e),
              (n = n._reactRootContainer),
              n != null || t.onclick !== null || (t.onclick = on)));
      else if (
        r !== 4 &&
        (r === 27 && Xd(e.type) && ((n = e.stateNode), (t = null)),
        (e = e.child),
        e !== null)
      )
        for (Qc(e, t, n), e = e.sibling; e !== null;)
          (Qc(e, t, n), (e = e.sibling));
    }
    function $c(e, t, n) {
      var r = e.tag;
      if (r === 5 || r === 6)
        ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
      else if (
        r !== 4 &&
        (r === 27 && Xd(e.type) && (n = e.stateNode), (e = e.child), e !== null)
      )
        for ($c(e, t, n), e = e.sibling; e !== null;)
          ($c(e, t, n), (e = e.sibling));
    }
    function el(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var r = e.type, i = t.attributes; i.length;)
          t.removeAttributeNode(i[0]);
        (Nd(t, r, n), (t[ft] = e), (t[pt] = n));
      } catch (t) {
        J(e, e.return, t);
      }
    }
    var tl = !1,
      nl = !1,
      rl = !1,
      il = typeof WeakSet == `function` ? WeakSet : Set,
      al = null;
    function ol(e, t) {
      if (((e = e.containerInfo), (Ld = op), (e = jr(e)), Mr(e))) {
        if (`selectionStart` in e)
          var n = { start: e.selectionStart, end: e.selectionEnd };
        else
          a: {
            n = ((n = e.ownerDocument) && n.defaultView) || window;
            var r = n.getSelection && n.getSelection();
            if (r && r.rangeCount !== 0) {
              n = r.anchorNode;
              var i = r.anchorOffset,
                o = r.focusNode;
              r = r.focusOffset;
              try {
                (n.nodeType, o.nodeType);
              } catch {
                n = null;
                break a;
              }
              var s = 0,
                c = -1,
                l = -1,
                u = 0,
                d = 0,
                f = e,
                p = null;
              b: for (;;) {
                for (
                  var m;
                  f !== n || (i !== 0 && f.nodeType !== 3) || (c = s + i),
                    f !== o || (r !== 0 && f.nodeType !== 3) || (l = s + r),
                    f.nodeType === 3 && (s += f.nodeValue.length),
                    (m = f.firstChild) !== null;
                )
                  ((p = f), (f = m));
                for (;;) {
                  if (f === e) break b;
                  if (
                    (p === n && ++u === i && (c = s),
                    p === o && ++d === r && (l = s),
                    (m = f.nextSibling) !== null)
                  )
                    break;
                  ((f = p), (p = f.parentNode));
                }
                f = m;
              }
              n = c === -1 || l === -1 ? null : { start: c, end: l };
            } else n = null;
          }
        n ||= { start: 0, end: 0 };
      } else n = null;
      for (
        Rd = { focusedElem: e, selectionRange: n }, op = !1, al = t;
        al !== null;
      )
        if (((t = al), (e = t.child), t.subtreeFlags & 1028 && e !== null))
          ((e.return = t), (al = e));
        else
          for (; al !== null;) {
            switch (((t = al), (o = t.alternate), (e = t.flags), t.tag)) {
              case 0:
                if (
                  e & 4 &&
                  ((e = t.updateQueue),
                  (e = e === null ? null : e.events),
                  e !== null)
                )
                  for (n = 0; n < e.length; n++)
                    ((i = e[n]), (i.ref.impl = i.nextImpl));
                break;
              case 11:
              case 15:
                break;
              case 1:
                if (e & 1024 && o !== null) {
                  ((e = void 0),
                    (n = t),
                    (i = o.memoizedProps),
                    (o = o.memoizedState),
                    (r = n.stateNode));
                  try {
                    var h = Ys(n.type, i);
                    ((e = r.getSnapshotBeforeUpdate(h, o)),
                      (r.__reactInternalSnapshotBeforeUpdate = e));
                  } catch (e) {
                    J(n, n.return, e);
                  }
                }
                break;
              case 3:
                if (e & 1024) {
                  if (
                    ((e = t.stateNode.containerInfo), (n = e.nodeType), n === 9)
                  )
                    $d(e);
                  else if (n === 1)
                    switch (e.nodeName) {
                      case `HEAD`:
                      case `HTML`:
                      case `BODY`:
                        $d(e);
                        break;
                      default:
                        e.textContent = ``;
                    }
                }
                break;
              case 5:
              case 26:
              case 27:
              case 6:
              case 4:
              case 17:
                break;
              default:
                if (e & 1024) throw Error(a(163));
            }
            if (((e = t.sibling), e !== null)) {
              ((e.return = t.return), (al = e));
              break;
            }
            al = t.return;
          }
    }
    function sl(e, t, n) {
      var r = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (Sl(e, n), r & 4 && Uc(5, n));
          break;
        case 1:
          if ((Sl(e, n), r & 4)) {
            if (((e = n.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (e) {
                J(n, n.return, e);
              }
            else {
              var i = Ys(n.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(
                  i,
                  t,
                  e.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (e) {
                J(n, n.return, e);
              }
            }
          }
          (r & 64 && Gc(n), r & 512 && qc(n, n.return));
          break;
        case 3:
          if ((Sl(e, n), r & 64 && ((e = n.updateQueue), e !== null))) {
            if (((t = null), n.child !== null))
              switch (n.child.tag) {
                case 27:
                case 5:
                  t = n.child.stateNode;
                  break;
                case 1:
                  t = n.child.stateNode;
              }
            try {
              $a(e, t);
            } catch (e) {
              J(n, n.return, e);
            }
          }
          break;
        case 27:
          t === null && r & 4 && el(n);
        case 26:
        case 5:
          (Sl(e, n), t === null && r & 4 && Jc(n), r & 512 && qc(n, n.return));
          break;
        case 12:
          Sl(e, n);
          break;
        case 31:
          (Sl(e, n), r & 4 && pl(e, n));
          break;
        case 13:
          (Sl(e, n),
            r & 4 && ml(e, n),
            r & 64 &&
              ((e = n.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((n = Xu.bind(null, n)), of(e, n)))));
          break;
        case 22:
          if (((r = n.memoizedState !== null || tl), !r)) {
            ((t = (t !== null && t.memoizedState !== null) || nl), (i = tl));
            var a = nl;
            ((tl = r),
              (nl = t) && !a ? wl(e, n, !!(n.subtreeFlags & 8772)) : Sl(e, n),
              (tl = i),
              (nl = a));
          }
          break;
        case 30:
          break;
        default:
          Sl(e, n);
      }
    }
    function cl(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), cl(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && bt(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    var ll = null,
      ul = !1;
    function dl(e, t, n) {
      for (n = n.child; n !== null;) (fl(e, t, n), (n = n.sibling));
    }
    function fl(e, t, n) {
      if (He && typeof He.onCommitFiberUnmount == `function`)
        try {
          He.onCommitFiberUnmount(Ve, n);
        } catch {}
      switch (n.tag) {
        case 26:
          (nl || H(n, t),
            dl(e, t, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode &&
                ((n = n.stateNode), n.parentNode.removeChild(n)));
          break;
        case 27:
          nl || H(n, t);
          var r = ll,
            i = ul;
          (Xd(n.type) && ((ll = n.stateNode), (ul = !1)),
            dl(e, t, n),
            ff(n.stateNode),
            (ll = r),
            (ul = i));
          break;
        case 5:
          nl || H(n, t);
        case 6:
          if (
            ((r = ll),
            (i = ul),
            (ll = null),
            dl(e, t, n),
            (ll = r),
            (ul = i),
            ll !== null)
          ) {
            if (ul)
              try {
                (ll.nodeType === 9
                  ? ll.body
                  : ll.nodeName === `HTML`
                    ? ll.ownerDocument.body
                    : ll
                ).removeChild(n.stateNode);
              } catch (e) {
                J(n, t, e);
              }
            else
              try {
                ll.removeChild(n.stateNode);
              } catch (e) {
                J(n, t, e);
              }
          }
          break;
        case 18:
          ll !== null &&
            (ul
              ? ((e = ll),
                Zd(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === `HTML`
                      ? e.ownerDocument.body
                      : e,
                  n.stateNode,
                ),
                Mp(e))
              : Zd(ll, n.stateNode));
          break;
        case 4:
          ((r = ll),
            (i = ul),
            (ll = n.stateNode.containerInfo),
            (ul = !0),
            dl(e, t, n),
            (ll = r),
            (ul = i));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (Wc(2, n, t), nl || Wc(4, n, t), dl(e, t, n));
          break;
        case 1:
          (nl ||
            (H(n, t),
            (r = n.stateNode),
            typeof r.componentWillUnmount == `function` && Kc(n, t, r)),
            dl(e, t, n));
          break;
        case 21:
          dl(e, t, n);
          break;
        case 22:
          ((nl = (r = nl) || n.memoizedState !== null), dl(e, t, n), (nl = r));
          break;
        default:
          dl(e, t, n);
      }
    }
    function pl(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          Mp(e);
        } catch (e) {
          J(t, t.return, e);
        }
      }
    }
    function ml(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null &&
          ((e = e.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          Mp(e);
        } catch (e) {
          J(t, t.return, e);
        }
    }
    function hl(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return (t === null && (t = e.stateNode = new il()), t);
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new il()),
            t
          );
        default:
          throw Error(a(435, e.tag));
      }
    }
    function gl(e, t) {
      var n = hl(e);
      t.forEach(function (t) {
        if (!n.has(t)) {
          n.add(t);
          var r = Zu.bind(null, e, t);
          t.then(r, r);
        }
      });
    }
    function _l(e, t) {
      var n = t.deletions;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r],
            o = e,
            s = t,
            c = s;
          a: for (; c !== null;) {
            switch (c.tag) {
              case 27:
                if (Xd(c.type)) {
                  ((ll = c.stateNode), (ul = !1));
                  break a;
                }
                break;
              case 5:
                ((ll = c.stateNode), (ul = !1));
                break a;
              case 3:
              case 4:
                ((ll = c.stateNode.containerInfo), (ul = !0));
                break a;
            }
            c = c.return;
          }
          if (ll === null) throw Error(a(160));
          (fl(o, s, i),
            (ll = null),
            (ul = !1),
            (o = i.alternate),
            o !== null && (o.return = null),
            (i.return = null));
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null;) (yl(t, e), (t = t.sibling));
    }
    var vl = null;
    function yl(e, t) {
      var n = e.alternate,
        r = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (_l(t, e),
            bl(e),
            r & 4 && (Wc(3, e, e.return), Uc(3, e), Wc(5, e, e.return)));
          break;
        case 1:
          (_l(t, e),
            bl(e),
            r & 512 && (nl || n === null || H(n, n.return)),
            r & 64 &&
              tl &&
              ((e = e.updateQueue),
              e !== null &&
                ((r = e.callbacks),
                r !== null &&
                  ((n = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = n === null ? r : n.concat(r))))));
          break;
        case 26:
          var i = vl;
          if (
            (_l(t, e),
            bl(e),
            r & 512 && (nl || n === null || H(n, n.return)),
            r & 4)
          ) {
            var o = n === null ? null : n.memoizedState;
            if (((r = e.memoizedState), n === null)) {
              if (r === null) {
                if (e.stateNode === null) {
                  a: {
                    ((r = e.type),
                      (n = e.memoizedProps),
                      (i = i.ownerDocument || i));
                    b: switch (r) {
                      case `title`:
                        ((o = i.getElementsByTagName(`title`)[0]),
                          (!o ||
                            o[yt] ||
                            o[ft] ||
                            o.namespaceURI === `http://www.w3.org/2000/svg` ||
                            o.hasAttribute(`itemprop`)) &&
                            ((o = i.createElement(r)),
                            i.head.insertBefore(
                              o,
                              i.querySelector(`head > title`),
                            )),
                          Nd(o, r, n),
                          (o[ft] = e),
                          Tt(o),
                          (r = o));
                        break a;
                      case `link`:
                        var s = Bf(`link`, `href`, i).get(r + (n.href || ``));
                        if (s) {
                          for (var c = 0; c < s.length; c++)
                            if (
                              ((o = s[c]),
                              o.getAttribute(`href`) ===
                                (n.href == null || n.href === ``
                                  ? null
                                  : n.href) &&
                                o.getAttribute(`rel`) ===
                                  (n.rel == null ? null : n.rel) &&
                                o.getAttribute(`title`) ===
                                  (n.title == null ? null : n.title) &&
                                o.getAttribute(`crossorigin`) ===
                                  (n.crossOrigin == null
                                    ? null
                                    : n.crossOrigin))
                            ) {
                              s.splice(c, 1);
                              break b;
                            }
                        }
                        ((o = i.createElement(r)),
                          Nd(o, r, n),
                          i.head.appendChild(o));
                        break;
                      case `meta`:
                        if (
                          (s = Bf(`meta`, `content`, i).get(
                            r + (n.content || ``),
                          ))
                        ) {
                          for (c = 0; c < s.length; c++)
                            if (
                              ((o = s[c]),
                              o.getAttribute(`content`) ===
                                (n.content == null ? null : `` + n.content) &&
                                o.getAttribute(`name`) ===
                                  (n.name == null ? null : n.name) &&
                                o.getAttribute(`property`) ===
                                  (n.property == null ? null : n.property) &&
                                o.getAttribute(`http-equiv`) ===
                                  (n.httpEquiv == null ? null : n.httpEquiv) &&
                                o.getAttribute(`charset`) ===
                                  (n.charSet == null ? null : n.charSet))
                            ) {
                              s.splice(c, 1);
                              break b;
                            }
                        }
                        ((o = i.createElement(r)),
                          Nd(o, r, n),
                          i.head.appendChild(o));
                        break;
                      default:
                        throw Error(a(468, r));
                    }
                    ((o[ft] = e), Tt(o), (r = o));
                  }
                  e.stateNode = r;
                } else Vf(i, e.type, e.stateNode);
              } else e.stateNode = Ff(i, r, e.memoizedProps);
            } else
              o === r
                ? r === null &&
                  e.stateNode !== null &&
                  Yc(e, e.memoizedProps, n.memoizedProps)
                : (o === null
                    ? n.stateNode !== null &&
                      ((n = n.stateNode), n.parentNode.removeChild(n))
                    : o.count--,
                  r === null
                    ? Vf(i, e.type, e.stateNode)
                    : Ff(i, r, e.memoizedProps));
          }
          break;
        case 27:
          (_l(t, e),
            bl(e),
            r & 512 && (nl || n === null || H(n, n.return)),
            n !== null && r & 4 && Yc(e, e.memoizedProps, n.memoizedProps));
          break;
        case 5:
          if (
            (_l(t, e),
            bl(e),
            r & 512 && (nl || n === null || H(n, n.return)),
            e.flags & 32)
          ) {
            i = e.stateNode;
            try {
              Zt(i, ``);
            } catch (t) {
              J(e, e.return, t);
            }
          }
          (r & 4 &&
            e.stateNode != null &&
            ((i = e.memoizedProps), Yc(e, i, n === null ? i : n.memoizedProps)),
            r & 1024 && (rl = !0));
          break;
        case 6:
          if ((_l(t, e), bl(e), r & 4)) {
            if (e.stateNode === null) throw Error(a(162));
            ((r = e.memoizedProps), (n = e.stateNode));
            try {
              n.nodeValue = r;
            } catch (t) {
              J(e, e.return, t);
            }
          }
          break;
        case 3:
          if (
            ((zf = null),
            (i = vl),
            (vl = hf(t.containerInfo)),
            _l(t, e),
            (vl = i),
            bl(e),
            r & 4 && n !== null && n.memoizedState.isDehydrated)
          )
            try {
              Mp(t.containerInfo);
            } catch (t) {
              J(e, e.return, t);
            }
          rl && ((rl = !1), xl(e));
          break;
        case 4:
          ((r = vl),
            (vl = hf(e.stateNode.containerInfo)),
            _l(t, e),
            bl(e),
            (vl = r));
          break;
        case 12:
          (_l(t, e), bl(e));
          break;
        case 31:
          (_l(t, e),
            bl(e),
            r & 4 &&
              ((r = e.updateQueue),
              r !== null && ((e.updateQueue = null), gl(e, r))));
          break;
        case 13:
          (_l(t, e),
            bl(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (n !== null && n.memoizedState !== null) &&
              (tu = Me()),
            r & 4 &&
              ((r = e.updateQueue),
              r !== null && ((e.updateQueue = null), gl(e, r))));
          break;
        case 22:
          i = e.memoizedState !== null;
          var l = n !== null && n.memoizedState !== null,
            u = tl,
            d = nl;
          if (
            ((tl = u || i),
            (nl = d || l),
            _l(t, e),
            (nl = d),
            (tl = u),
            bl(e),
            r & 8192)
          )
            a: for (
              t = e.stateNode,
                t._visibility = i ? t._visibility & -2 : t._visibility | 1,
                i && (n === null || l || tl || nl || Cl(e)),
                n = null,
                t = e;
              ;
            ) {
              if (t.tag === 5 || t.tag === 26) {
                if (n === null) {
                  l = n = t;
                  try {
                    if (((o = l.stateNode), i))
                      ((s = o.style),
                        typeof s.setProperty == `function`
                          ? s.setProperty(`display`, `none`, `important`)
                          : (s.display = `none`));
                    else {
                      c = l.stateNode;
                      var f = l.memoizedProps.style,
                        p =
                          f != null && f.hasOwnProperty(`display`)
                            ? f.display
                            : null;
                      c.style.display =
                        p == null || typeof p == `boolean`
                          ? ``
                          : (`` + p).trim();
                    }
                  } catch (e) {
                    J(l, l.return, e);
                  }
                }
              } else if (t.tag === 6) {
                if (n === null) {
                  l = t;
                  try {
                    l.stateNode.nodeValue = i ? `` : l.memoizedProps;
                  } catch (e) {
                    J(l, l.return, e);
                  }
                }
              } else if (t.tag === 18) {
                if (n === null) {
                  l = t;
                  try {
                    var m = l.stateNode;
                    i ? Qd(m, !0) : Qd(l.stateNode, !1);
                  } catch (e) {
                    J(l, l.return, e);
                  }
                }
              } else if (
                ((t.tag !== 22 && t.tag !== 23) ||
                  t.memoizedState === null ||
                  t === e) &&
                t.child !== null
              ) {
                ((t.child.return = t), (t = t.child));
                continue;
              }
              if (t === e) break a;
              for (; t.sibling === null;) {
                if (t.return === null || t.return === e) break a;
                (n === t && (n = null), (t = t.return));
              }
              (n === t && (n = null),
                (t.sibling.return = t.return),
                (t = t.sibling));
            }
          r & 4 &&
            ((r = e.updateQueue),
            r !== null &&
              ((n = r.retryQueue),
              n !== null && ((r.retryQueue = null), gl(e, n))));
          break;
        case 19:
          (_l(t, e),
            bl(e),
            r & 4 &&
              ((r = e.updateQueue),
              r !== null && ((e.updateQueue = null), gl(e, r))));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          (_l(t, e), bl(e));
      }
    }
    function bl(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var n, r = e.return; r !== null;) {
            if (Xc(r)) {
              n = r;
              break;
            }
            r = r.return;
          }
          if (n == null) throw Error(a(160));
          switch (n.tag) {
            case 27:
              var i = n.stateNode;
              $c(e, Zc(e), i);
              break;
            case 5:
              var o = n.stateNode;
              (n.flags & 32 && (Zt(o, ``), (n.flags &= -33)), $c(e, Zc(e), o));
              break;
            case 3:
            case 4:
              var s = n.stateNode.containerInfo;
              Qc(e, Zc(e), s);
              break;
            default:
              throw Error(a(161));
          }
        } catch (t) {
          J(e, e.return, t);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function xl(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null;) {
          var t = e;
          (xl(t),
            t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
            (e = e.sibling));
        }
    }
    function Sl(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null;) (sl(e, t.alternate, t), (t = t.sibling));
    }
    function Cl(e) {
      for (e = e.child; e !== null;) {
        var t = e;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (Wc(4, t, t.return), Cl(t));
            break;
          case 1:
            H(t, t.return);
            var n = t.stateNode;
            (typeof n.componentWillUnmount == `function` && Kc(t, t.return, n),
              Cl(t));
            break;
          case 27:
            ff(t.stateNode);
          case 26:
          case 5:
            (H(t, t.return), Cl(t));
            break;
          case 22:
            t.memoizedState === null && Cl(t);
            break;
          case 30:
            Cl(t);
            break;
          default:
            Cl(t);
        }
        e = e.sibling;
      }
    }
    function wl(e, t, n) {
      for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) {
        var r = t.alternate,
          i = e,
          a = t,
          o = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            (wl(i, a, n), Uc(4, a));
            break;
          case 1:
            if (
              (wl(i, a, n),
              (r = a),
              (i = r.stateNode),
              typeof i.componentDidMount == `function`)
            )
              try {
                i.componentDidMount();
              } catch (e) {
                J(r, r.return, e);
              }
            if (((r = a), (i = r.updateQueue), i !== null)) {
              var s = r.stateNode;
              try {
                var c = i.shared.hiddenCallbacks;
                if (c !== null)
                  for (
                    i.shared.hiddenCallbacks = null, i = 0;
                    i < c.length;
                    i++
                  )
                    Qa(c[i], s);
              } catch (e) {
                J(r, r.return, e);
              }
            }
            (n && o & 64 && Gc(a), qc(a, a.return));
            break;
          case 27:
            el(a);
          case 26:
          case 5:
            (wl(i, a, n), n && r === null && o & 4 && Jc(a), qc(a, a.return));
            break;
          case 12:
            wl(i, a, n);
            break;
          case 31:
            (wl(i, a, n), n && o & 4 && pl(i, a));
            break;
          case 13:
            (wl(i, a, n), n && o & 4 && ml(i, a));
            break;
          case 22:
            (a.memoizedState === null && wl(i, a, n), qc(a, a.return));
            break;
          case 30:
            break;
          default:
            wl(i, a, n);
        }
        t = t.sibling;
      }
    }
    function Tl(e, t) {
      var n = null;
      (e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (n = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++, n != null && da(n)));
    }
    function El(e, t) {
      ((e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && da(e)));
    }
    function Dl(e, t, n, r) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) (Ol(e, t, n, r), (t = t.sibling));
    }
    function Ol(e, t, n, r) {
      var i = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (Dl(e, t, n, r), i & 2048 && Uc(9, t));
          break;
        case 1:
          Dl(e, t, n, r);
          break;
        case 3:
          (Dl(e, t, n, r),
            i & 2048 &&
              ((e = null),
              t.alternate !== null && (e = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== e && (t.refCount++, e != null && da(e))));
          break;
        case 12:
          if (i & 2048) {
            (Dl(e, t, n, r), (e = t.stateNode));
            try {
              var a = t.memoizedProps,
                o = a.id,
                s = a.onPostCommit;
              typeof s == `function` &&
                s(
                  o,
                  t.alternate === null ? `mount` : `update`,
                  e.passiveEffectDuration,
                  -0,
                );
            } catch (e) {
              J(t, t.return, e);
            }
          } else Dl(e, t, n, r);
          break;
        case 31:
          Dl(e, t, n, r);
          break;
        case 13:
          Dl(e, t, n, r);
          break;
        case 23:
          break;
        case 22:
          ((a = t.stateNode),
            (o = t.alternate),
            t.memoizedState === null
              ? a._visibility & 2
                ? Dl(e, t, n, r)
                : ((a._visibility |= 2),
                  kl(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))
              : a._visibility & 2
                ? Dl(e, t, n, r)
                : Al(e, t),
            i & 2048 && Tl(o, t));
          break;
        case 24:
          (Dl(e, t, n, r), i & 2048 && El(t.alternate, t));
          break;
        default:
          Dl(e, t, n, r);
      }
    }
    function kl(e, t, n, r, i) {
      for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
        var a = e,
          o = t,
          s = n,
          c = r,
          l = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            (kl(a, o, s, c, i), Uc(8, o));
            break;
          case 23:
            break;
          case 22:
            var u = o.stateNode;
            (o.memoizedState === null
              ? ((u._visibility |= 2), kl(a, o, s, c, i))
              : u._visibility & 2
                ? kl(a, o, s, c, i)
                : Al(a, o),
              i && l & 2048 && Tl(o.alternate, o));
            break;
          case 24:
            (kl(a, o, s, c, i), i && l & 2048 && El(o.alternate, o));
            break;
          default:
            kl(a, o, s, c, i);
        }
        t = t.sibling;
      }
    }
    function Al(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) {
          var n = e,
            r = t,
            i = r.flags;
          switch (r.tag) {
            case 22:
              (Al(n, r), i & 2048 && Tl(r.alternate, r));
              break;
            case 24:
              (Al(n, r), i & 2048 && El(r.alternate, r));
              break;
            default:
              Al(n, r);
          }
          t = t.sibling;
        }
    }
    var jl = 8192;
    function Ml(e, t, n) {
      if (e.subtreeFlags & jl)
        for (e = e.child; e !== null;) (Nl(e, t, n), (e = e.sibling));
    }
    function Nl(e, t, n) {
      switch (e.tag) {
        case 26:
          (Ml(e, t, n),
            e.flags & jl &&
              e.memoizedState !== null &&
              Wf(n, vl, e.memoizedState, e.memoizedProps));
          break;
        case 5:
          Ml(e, t, n);
          break;
        case 3:
        case 4:
          var r = vl;
          ((vl = hf(e.stateNode.containerInfo)), Ml(e, t, n), (vl = r));
          break;
        case 22:
          e.memoizedState === null &&
            ((r = e.alternate),
            r !== null && r.memoizedState !== null
              ? ((r = jl), (jl = 16777216), Ml(e, t, n), (jl = r))
              : Ml(e, t, n));
          break;
        default:
          Ml(e, t, n);
      }
    }
    function Pl(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do ((t = e.sibling), (e.sibling = null), (e = t));
        while (e !== null);
      }
    }
    function Fl(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((al = r), Rl(r, e));
          }
        Pl(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null;) (Il(e), (e = e.sibling));
    }
    function Il(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (Fl(e), e.flags & 2048 && Wc(9, e, e.return));
          break;
        case 3:
          Fl(e);
          break;
        case 12:
          Fl(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), Ll(e))
            : Fl(e);
          break;
        default:
          Fl(e);
      }
    }
    function Ll(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((al = r), Rl(r, e));
          }
        Pl(e);
      }
      for (e = e.child; e !== null;) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            (Wc(8, t, t.return), Ll(t));
            break;
          case 22:
            ((n = t.stateNode),
              n._visibility & 2 && ((n._visibility &= -3), Ll(t)));
            break;
          default:
            Ll(t);
        }
        e = e.sibling;
      }
    }
    function Rl(e, t) {
      for (; al !== null;) {
        var n = al;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            Wc(8, n, t);
            break;
          case 23:
          case 22:
            if (
              n.memoizedState !== null &&
              n.memoizedState.cachePool !== null
            ) {
              var r = n.memoizedState.cachePool.pool;
              r != null && r.refCount++;
            }
            break;
          case 24:
            da(n.memoizedState.cache);
        }
        if (((r = n.child), r !== null)) ((r.return = n), (al = r));
        else
          a: for (n = e; al !== null;) {
            r = al;
            var i = r.sibling,
              a = r.return;
            if ((cl(r), r === n)) {
              al = null;
              break a;
            }
            if (i !== null) {
              ((i.return = a), (al = i));
              break a;
            }
            al = a;
          }
      }
    }
    var zl = {
        getCacheForType: function (e) {
          var t = ra(la),
            n = t.data.get(e);
          return (n === void 0 && ((n = e()), t.data.set(e, n)), n);
        },
        cacheSignal: function () {
          return ra(la).controller.signal;
        },
      },
      Bl = typeof WeakMap == `function` ? WeakMap : Map,
      U = 0,
      W = null,
      G = null,
      K = 0,
      q = 0,
      Vl = null,
      Hl = !1,
      Ul = !1,
      Wl = !1,
      Gl = 0,
      Kl = 0,
      ql = 0,
      Jl = 0,
      Yl = 0,
      Xl = 0,
      Zl = 0,
      Ql = null,
      $l = null,
      eu = !1,
      tu = 0,
      nu = 0,
      ru = 1 / 0,
      iu = null,
      au = null,
      ou = 0,
      su = null,
      cu = null,
      lu = 0,
      uu = 0,
      du = null,
      fu = null,
      pu = 0,
      mu = null;
    function hu() {
      return U & 2 && K !== 0 ? K & -K : E.T === null ? lt() : dd();
    }
    function gu() {
      if (Xl === 0) {
        if (!(K & 536870912) || F) {
          var e = Ye;
          ((Ye <<= 1), !(Ye & 3932160) && (Ye = 262144), (Xl = e));
        } else Xl = 536870912;
      }
      return ((e = ao.current), e !== null && (e.flags |= 32), Xl);
    }
    function _u(e, t, n) {
      (((e === W && (q === 2 || q === 9)) || e.cancelPendingCommit !== null) &&
        (wu(e, 0), xu(e, K, Xl, !1)),
        nt(e, n),
        (U & 2 && e === W) ||
          (e === W && (!(U & 2) && (Jl |= n), Kl === 4 && xu(e, K, Xl, !1)),
          X(e)));
    }
    function vu(e, t, n) {
      if (U & 6) throw Error(a(327));
      var r = (!n && !(t & 127) && (t & e.expiredLanes) === 0) || A(e, t),
        i = r ? Mu(e, t) : Au(e, t, !0),
        o = r;
      do {
        if (i === 0) {
          Ul && !r && xu(e, t, 0, !1);
          break;
        }
        if (((n = e.current.alternate), o && !bu(n)))
          ((i = Au(e, t, !1)), (o = !1));
        else {
          if (i === 2) {
            if (((o = t), e.errorRecoveryDisabledLanes & o)) var s = 0;
            else
              ((s = e.pendingLanes & -536870913),
                (s = s === 0 ? (s & 536870912 ? 536870912 : 0) : s));
            if (s !== 0) {
              t = s;
              a: {
                var c = e;
                i = Ql;
                var l = c.current.memoizedState.isDehydrated;
                if (
                  (l && (wu(c, s).flags |= 256), (s = Au(c, s, !1)), s !== 2)
                ) {
                  if (Wl && !l) {
                    ((c.errorRecoveryDisabledLanes |= o), (Jl |= o), (i = 4));
                    break a;
                  }
                  ((o = $l),
                    ($l = i),
                    o !== null &&
                      ($l === null ? ($l = o) : $l.push.apply($l, o)));
                }
                i = s;
              }
              if (((o = !1), i !== 2)) continue;
            }
          }
          if (i === 1) {
            (wu(e, 0), xu(e, t, 0, !0));
            break;
          }
          a: {
            switch (((r = e), (o = i), o)) {
              case 0:
              case 1:
                throw Error(a(345));
              case 4:
                if ((t & 4194048) !== t) break;
              case 6:
                xu(r, t, Xl, !Hl);
                break a;
              case 2:
                $l = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(a(329));
            }
            if ((t & 62914560) === t && ((i = tu + 300 - Me()), 10 < i)) {
              if ((xu(r, t, Xl, !Hl), Qe(r, 0, !0) !== 0)) break a;
              ((lu = t),
                (r.timeoutHandle = Gd(
                  yu.bind(
                    null,
                    r,
                    n,
                    $l,
                    iu,
                    eu,
                    t,
                    Xl,
                    Jl,
                    Zl,
                    Hl,
                    o,
                    `Throttled`,
                    -0,
                    0,
                  ),
                  i,
                )));
              break a;
            }
            yu(r, n, $l, iu, eu, t, Xl, Jl, Zl, Hl, o, null, -0, 0);
          }
          break;
        }
      } while (1);
      X(e);
    }
    function yu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
      if (
        ((e.timeoutHandle = -1),
        (d = t.subtreeFlags),
        d & 8192 || (d & 16785408) == 16785408)
      ) {
        ((d = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: on,
        }),
          Nl(t, a, d));
        var m =
          (a & 62914560) === a
            ? tu - Me()
            : (a & 4194048) === a
              ? nu - Me()
              : 0;
        if (((m = Kf(d, m)), m !== null)) {
          ((lu = a),
            (e.cancelPendingCommit = m(
              zu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p),
            )),
            xu(e, a, o, !l));
          return;
        }
      }
      zu(e, t, a, n, r, i, o, s, c);
    }
    function bu(e) {
      for (var t = e; ;) {
        var n = t.tag;
        if (
          (n === 0 || n === 11 || n === 15) &&
          t.flags & 16384 &&
          ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
        )
          for (var r = 0; r < n.length; r++) {
            var i = n[r],
              a = i.getSnapshot;
            i = i.value;
            try {
              if (!Er(a(), i)) return !1;
            } catch {
              return !1;
            }
          }
        if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
          ((n.return = t), (t = n));
        else {
          if (t === e) break;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function xu(e, t, n, r) {
      ((t &= ~Yl),
        (t &= ~Jl),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        r && (e.warmLanes |= t),
        (r = e.expirationTimes));
      for (var i = t; 0 < i;) {
        var a = 31 - We(i),
          o = 1 << a;
        ((r[a] = -1), (i &= ~o));
      }
      n !== 0 && it(e, n, t);
    }
    function Su() {
      return U & 6 ? !0 : (id(0, !1), !1);
    }
    function Cu() {
      if (G !== null) {
        if (q === 0) var e = G.return;
        else ((e = G), (I = Ji = null), Mo(e), (Pa = null), (Fa = 0), (e = G));
        for (; e !== null;) (Hc(e.alternate, e), (e = e.return));
        G = null;
      }
    }
    function wu(e, t) {
      var n = e.timeoutHandle;
      (n !== -1 && ((e.timeoutHandle = -1), Kd(n)),
        (n = e.cancelPendingCommit),
        n !== null && ((e.cancelPendingCommit = null), n()),
        (lu = 0),
        Cu(),
        (W = e),
        (G = n = pi(e.current, null)),
        (K = t),
        (q = 0),
        (Vl = null),
        (Hl = !1),
        (Ul = A(e, t)),
        (Wl = !1),
        (Zl = Xl = Yl = Jl = ql = Kl = 0),
        ($l = Ql = null),
        (eu = !1),
        t & 8 && (t |= t & 32));
      var r = e.entangledLanes;
      if (r !== 0)
        for (e = e.entanglements, r &= t; 0 < r;) {
          var i = 31 - We(r),
            a = 1 << i;
          ((t |= e[i]), (r &= ~a));
        }
      return ((Gl = t), ii(), n);
    }
    function Tu(e, t) {
      ((L = null),
        (E.H = Vs),
        t === wa || t === Ea
          ? ((t = Ma()), (q = 3))
          : t === Ta
            ? ((t = Ma()), (q = 4))
            : (q =
                t === ic
                  ? 8
                  : typeof t == `object` && t && typeof t.then == `function`
                    ? 6
                    : 1),
        (Vl = t),
        G === null && ((Kl = 1), $s(e, xi(t, e.current))));
    }
    function Eu() {
      var e = ao.current;
      return e === null
        ? !0
        : (K & 4194048) === K
          ? oo === null
          : (K & 62914560) === K || K & 536870912
            ? e === oo
            : !1;
    }
    function Du() {
      var e = E.H;
      return ((E.H = Vs), e === null ? Vs : e);
    }
    function Ou() {
      var e = E.A;
      return ((E.A = zl), e);
    }
    function ku() {
      ((Kl = 4),
        Hl || ((K & 4194048) !== K && ao.current !== null) || (Ul = !0),
        (!(ql & 134217727) && !(Jl & 134217727)) ||
          W === null ||
          xu(W, K, Xl, !1));
    }
    function Au(e, t, n) {
      var r = U;
      U |= 2;
      var i = Du(),
        a = Ou();
      ((W !== e || K !== t) && ((iu = null), wu(e, t)), (t = !1));
      var o = Kl;
      a: do
        try {
          if (q !== 0 && G !== null) {
            var s = G,
              c = Vl;
            switch (q) {
              case 8:
                (Cu(), (o = 6));
                break a;
              case 3:
              case 2:
              case 9:
              case 6:
                ao.current === null && (t = !0);
                var l = q;
                if (((q = 0), (Vl = null), Iu(e, s, c, l), n && Ul)) {
                  o = 0;
                  break a;
                }
                break;
              default:
                ((l = q), (q = 0), (Vl = null), Iu(e, s, c, l));
            }
          }
          (ju(), (o = Kl));
          break;
        } catch (t) {
          Tu(e, t);
        }
      while (1);
      return (
        t && e.shellSuspendCounter++,
        (I = Ji = null),
        (U = r),
        (E.H = i),
        (E.A = a),
        G === null && ((W = null), (K = 0), ii()),
        o
      );
    }
    function ju() {
      for (; G !== null;) Pu(G);
    }
    function Mu(e, t) {
      var n = U;
      U |= 2;
      var r = Du(),
        i = Ou();
      W !== e || K !== t
        ? ((iu = null), (ru = Me() + 500), wu(e, t))
        : (Ul = A(e, t));
      a: do
        try {
          if (q !== 0 && G !== null) {
            t = G;
            var o = Vl;
            b: switch (q) {
              case 1:
                ((q = 0), (Vl = null), Iu(e, t, o, 1));
                break;
              case 2:
              case 9:
                if (Oa(o)) {
                  ((q = 0), (Vl = null), Fu(t));
                  break;
                }
                ((t = function () {
                  ((q !== 2 && q !== 9) || W !== e || (q = 7), X(e));
                }),
                  o.then(t, t));
                break a;
              case 3:
                q = 7;
                break a;
              case 4:
                q = 5;
                break a;
              case 7:
                Oa(o)
                  ? ((q = 0), (Vl = null), Fu(t))
                  : ((q = 0), (Vl = null), Iu(e, t, o, 7));
                break;
              case 5:
                var s = null;
                switch (G.tag) {
                  case 26:
                    s = G.memoizedState;
                  case 5:
                  case 27:
                    var c = G;
                    if (s ? Uf(s) : c.stateNode.complete) {
                      ((q = 0), (Vl = null));
                      var l = c.sibling;
                      if (l !== null) G = l;
                      else {
                        var u = c.return;
                        u === null ? (G = null) : ((G = u), Lu(u));
                      }
                      break b;
                    }
                }
                ((q = 0), (Vl = null), Iu(e, t, o, 5));
                break;
              case 6:
                ((q = 0), (Vl = null), Iu(e, t, o, 6));
                break;
              case 8:
                (Cu(), (Kl = 6));
                break a;
              default:
                throw Error(a(462));
            }
          }
          Nu();
          break;
        } catch (t) {
          Tu(e, t);
        }
      while (1);
      return (
        (I = Ji = null),
        (E.H = r),
        (E.A = i),
        (U = n),
        G === null ? ((W = null), (K = 0), ii(), Kl) : 0
      );
    }
    function Nu() {
      for (; G !== null && !Ae();) Pu(G);
    }
    function Pu(e) {
      var t = Pc(e.alternate, e, Gl);
      ((e.memoizedProps = e.pendingProps), t === null ? Lu(e) : (G = t));
    }
    function Fu(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = vc(n, t, t.pendingProps, t.type, void 0, K);
          break;
        case 11:
          t = vc(n, t, t.pendingProps, t.type.render, t.ref, K);
          break;
        case 5:
          Mo(t);
        default:
          (Hc(n, t), (t = G = mi(t, Gl)), (t = Pc(n, t, Gl)));
      }
      ((e.memoizedProps = e.pendingProps), t === null ? Lu(e) : (G = t));
    }
    function Iu(e, t, n, r) {
      ((I = Ji = null), Mo(t), (Pa = null), (Fa = 0));
      var i = t.return;
      try {
        if (rc(e, i, t, n, K)) {
          ((Kl = 1), $s(e, xi(n, e.current)), (G = null));
          return;
        }
      } catch (t) {
        if (i !== null) throw ((G = i), t);
        ((Kl = 1), $s(e, xi(n, e.current)), (G = null));
        return;
      }
      t.flags & 32768
        ? (F || r === 1
            ? (e = !0)
            : Ul || K & 536870912
              ? (e = !1)
              : ((Hl = e = !0),
                (r === 2 || r === 9 || r === 3 || r === 6) &&
                  ((r = ao.current),
                  r !== null && r.tag === 13 && (r.flags |= 16384))),
          Ru(t, e))
        : Lu(t);
    }
    function Lu(e) {
      var t = e;
      do {
        if (t.flags & 32768) {
          Ru(t, Hl);
          return;
        }
        e = t.return;
        var n = Bc(t.alternate, t, Gl);
        if (n !== null) {
          G = n;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          G = t;
          return;
        }
        G = t = e;
      } while (t !== null);
      Kl === 0 && (Kl = 5);
    }
    function Ru(e, t) {
      do {
        var n = Vc(e.alternate, e);
        if (n !== null) {
          ((n.flags &= 32767), (G = n));
          return;
        }
        if (
          ((n = e.return),
          n !== null &&
            ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          G = e;
          return;
        }
        G = e = n;
      } while (e !== null);
      ((Kl = 6), (G = null));
    }
    function zu(e, t, n, r, i, o, s, c, l) {
      e.cancelPendingCommit = null;
      do Wu();
      while (ou !== 0);
      if (U & 6) throw Error(a(327));
      if (t !== null) {
        if (t === e.current) throw Error(a(177));
        if (
          ((o = t.lanes | t.childLanes),
          (o |= ri),
          rt(e, n, o, s, c, l),
          e === W && ((G = W = null), (K = 0)),
          (cu = t),
          (su = e),
          (lu = n),
          (uu = o),
          (du = i),
          (fu = r),
          t.subtreeFlags & 10256 || t.flags & 10256
            ? ((e.callbackNode = null),
              (e.callbackPriority = 0),
              Y(Ie, function () {
                return (Gu(), null);
              }))
            : ((e.callbackNode = null), (e.callbackPriority = 0)),
          (r = !!(t.flags & 13878)),
          t.subtreeFlags & 13878 || r)
        ) {
          ((r = E.T), (E.T = null), (i = D.p), (D.p = 2), (s = U), (U |= 4));
          try {
            ol(e, t, n);
          } finally {
            ((U = s), (D.p = i), (E.T = r));
          }
        }
        ((ou = 1), Bu(), Vu(), Hu());
      }
    }
    function Bu() {
      if (ou === 1) {
        ou = 0;
        var e = su,
          t = cu,
          n = !!(t.flags & 13878);
        if (t.subtreeFlags & 13878 || n) {
          ((n = E.T), (E.T = null));
          var r = D.p;
          D.p = 2;
          var i = U;
          U |= 4;
          try {
            yl(t, e);
            var a = Rd,
              o = jr(e.containerInfo),
              s = a.focusedElem,
              c = a.selectionRange;
            if (
              o !== s &&
              s &&
              s.ownerDocument &&
              Ar(s.ownerDocument.documentElement, s)
            ) {
              if (c !== null && Mr(s)) {
                var l = c.start,
                  u = c.end;
                if ((u === void 0 && (u = l), `selectionStart` in s))
                  ((s.selectionStart = l),
                    (s.selectionEnd = Math.min(u, s.value.length)));
                else {
                  var d = s.ownerDocument || document,
                    f = (d && d.defaultView) || window;
                  if (f.getSelection) {
                    var p = f.getSelection(),
                      m = s.textContent.length,
                      h = Math.min(c.start, m),
                      g = c.end === void 0 ? h : Math.min(c.end, m);
                    !p.extend && h > g && ((o = g), (g = h), (h = o));
                    var _ = kr(s, h),
                      v = kr(s, g);
                    if (
                      _ &&
                      v &&
                      (p.rangeCount !== 1 ||
                        p.anchorNode !== _.node ||
                        p.anchorOffset !== _.offset ||
                        p.focusNode !== v.node ||
                        p.focusOffset !== v.offset)
                    ) {
                      var y = d.createRange();
                      (y.setStart(_.node, _.offset),
                        p.removeAllRanges(),
                        h > g
                          ? (p.addRange(y), p.extend(v.node, v.offset))
                          : (y.setEnd(v.node, v.offset), p.addRange(y)));
                    }
                  }
                }
              }
              for (d = [], p = s; (p = p.parentNode);)
                p.nodeType === 1 &&
                  d.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
              for (
                typeof s.focus == `function` && s.focus(), s = 0;
                s < d.length;
                s++
              ) {
                var b = d[s];
                ((b.element.scrollLeft = b.left),
                  (b.element.scrollTop = b.top));
              }
            }
            ((op = !!Ld), (Rd = Ld = null));
          } finally {
            ((U = i), (D.p = r), (E.T = n));
          }
        }
        ((e.current = t), (ou = 2));
      }
    }
    function Vu() {
      if (ou === 2) {
        ou = 0;
        var e = su,
          t = cu,
          n = !!(t.flags & 8772);
        if (t.subtreeFlags & 8772 || n) {
          ((n = E.T), (E.T = null));
          var r = D.p;
          D.p = 2;
          var i = U;
          U |= 4;
          try {
            sl(e, t.alternate, t);
          } finally {
            ((U = i), (D.p = r), (E.T = n));
          }
        }
        ou = 3;
      }
    }
    function Hu() {
      if (ou === 4 || ou === 3) {
        ((ou = 0), je());
        var e = su,
          t = cu,
          n = lu,
          r = fu;
        t.subtreeFlags & 10256 || t.flags & 10256
          ? (ou = 5)
          : ((ou = 0), (cu = su = null), Uu(e, e.pendingLanes));
        var i = e.pendingLanes;
        if (
          (i === 0 && (au = null),
          ct(n),
          (t = t.stateNode),
          He && typeof He.onCommitFiberRoot == `function`)
        )
          try {
            He.onCommitFiberRoot(Ve, t, void 0, (t.current.flags & 128) == 128);
          } catch {}
        if (r !== null) {
          ((t = E.T), (i = D.p), (D.p = 2), (E.T = null));
          try {
            for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
              var s = r[o];
              a(s.value, { componentStack: s.stack });
            }
          } finally {
            ((E.T = t), (D.p = i));
          }
        }
        (lu & 3 && Wu(),
          X(e),
          (i = e.pendingLanes),
          n & 261930 && i & 42
            ? e === mu
              ? pu++
              : ((pu = 0), (mu = e))
            : (pu = 0),
          id(0, !1));
      }
    }
    function Uu(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), da(t)));
    }
    function Wu() {
      return (Bu(), Vu(), Hu(), Gu());
    }
    function Gu() {
      if (ou !== 5) return !1;
      var e = su,
        t = uu;
      uu = 0;
      var n = ct(lu),
        r = E.T,
        i = D.p;
      try {
        ((D.p = 32 > n ? 32 : n), (E.T = null), (n = du), (du = null));
        var o = su,
          s = lu;
        if (((ou = 0), (cu = su = null), (lu = 0), U & 6)) throw Error(a(331));
        var c = U;
        if (
          ((U |= 4),
          Il(o.current),
          Ol(o, o.current, s, n),
          (U = c),
          id(0, !1),
          He && typeof He.onPostCommitFiberRoot == `function`)
        )
          try {
            He.onPostCommitFiberRoot(Ve, o);
          } catch {}
        return !0;
      } finally {
        ((D.p = i), (E.T = r), Uu(e, t));
      }
    }
    function Ku(e, t, n) {
      ((t = xi(n, t)),
        (t = B(e.stateNode, t, 2)),
        (e = Ka(e, t, 2)),
        e !== null && (nt(e, 2), X(e)));
    }
    function J(e, t, n) {
      if (e.tag === 3) Ku(e, e, n);
      else
        for (; t !== null;) {
          if (t.tag === 3) {
            Ku(t, e, n);
            break;
          }
          if (t.tag === 1) {
            var r = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == `function` ||
              (typeof r.componentDidCatch == `function` &&
                (au === null || !au.has(r)))
            ) {
              ((e = xi(n, e)),
                (n = tc(2)),
                (r = Ka(t, n, 2)),
                r !== null && (nc(n, r, t, e), nt(r, 2), X(r)));
              break;
            }
          }
          t = t.return;
        }
    }
    function qu(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new Bl();
        var i = new Set();
        r.set(t, i);
      } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
      i.has(n) ||
        ((Wl = !0), i.add(n), (e = Ju.bind(null, e, t, n)), t.then(e, e));
    }
    function Ju(e, t, n) {
      var r = e.pingCache;
      (r !== null && r.delete(t),
        (e.pingedLanes |= e.suspendedLanes & n),
        (e.warmLanes &= ~n),
        W === e &&
          (K & n) === n &&
          (Kl === 4 || (Kl === 3 && (K & 62914560) === K && 300 > Me() - tu)
            ? !(U & 2) && wu(e, 0)
            : (Yl |= n),
          Zl === K && (Zl = 0)),
        X(e));
    }
    function Yu(e, t) {
      (t === 0 && (t = et()), (e = oi(e, t)), e !== null && (nt(e, t), X(e)));
    }
    function Xu(e) {
      var t = e.memoizedState,
        n = 0;
      (t !== null && (n = t.retryLane), Yu(e, n));
    }
    function Zu(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var r = e.stateNode,
            i = e.memoizedState;
          i !== null && (n = i.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        case 22:
          r = e.stateNode._retryCache;
          break;
        default:
          throw Error(a(314));
      }
      (r !== null && r.delete(t), Yu(e, n));
    }
    function Y(e, t) {
      return Oe(e, t);
    }
    var Qu = null,
      $u = null,
      ed = !1,
      td = !1,
      nd = !1,
      rd = 0;
    function X(e) {
      (e !== $u &&
        e.next === null &&
        ($u === null ? (Qu = $u = e) : ($u = $u.next = e)),
        (td = !0),
        ed || ((ed = !0), ud()));
    }
    function id(e, t) {
      if (!nd && td) {
        nd = !0;
        do
          for (var n = !1, r = Qu; r !== null;) {
            if (!t) {
              if (e !== 0) {
                var i = r.pendingLanes;
                if (i === 0) var a = 0;
                else {
                  var o = r.suspendedLanes,
                    s = r.pingedLanes;
                  ((a = (1 << (31 - We(42 | e) + 1)) - 1),
                    (a &= i & ~(o & ~s)),
                    (a = a & 201326741 ? (a & 201326741) | 1 : a ? a | 2 : 0));
                }
                a !== 0 && ((n = !0), ld(r, a));
              } else
                ((a = K),
                  (a = Qe(
                    r,
                    r === W ? a : 0,
                    r.cancelPendingCommit !== null || r.timeoutHandle !== -1,
                  )),
                  !(a & 3) || A(r, a) || ((n = !0), ld(r, a)));
            }
            r = r.next;
          }
        while (n);
        nd = !1;
      }
    }
    function ad() {
      od();
    }
    function od() {
      td = ed = !1;
      var e = 0;
      rd !== 0 && Wd() && (e = rd);
      for (var t = Me(), n = null, r = Qu; r !== null;) {
        var i = r.next,
          a = sd(r, t);
        (a === 0
          ? ((r.next = null),
            n === null ? (Qu = i) : (n.next = i),
            i === null && ($u = n))
          : ((n = r), (e !== 0 || a & 3) && (td = !0)),
          (r = i));
      }
      ((ou !== 0 && ou !== 5) || id(e, !1), rd !== 0 && (rd = 0));
    }
    function sd(e, t) {
      for (
        var n = e.suspendedLanes,
          r = e.pingedLanes,
          i = e.expirationTimes,
          a = e.pendingLanes & -62914561;
        0 < a;
      ) {
        var o = 31 - We(a),
          s = 1 << o,
          c = i[o];
        (c === -1
          ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = $e(s, t))
          : c <= t && (e.expiredLanes |= s),
          (a &= ~s));
      }
      if (
        ((t = W),
        (n = K),
        (n = Qe(
          e,
          e === t ? n : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        (r = e.callbackNode),
        n === 0 ||
          (e === t && (q === 2 || q === 9)) ||
          e.cancelPendingCommit !== null)
      )
        return (
          r !== null && r !== null && ke(r),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if (!(n & 3) || A(e, n)) {
        if (((t = n & -n), t === e.callbackPriority)) return t;
        switch ((r !== null && ke(r), ct(n))) {
          case 2:
          case 8:
            n = Fe;
            break;
          case 32:
            n = Ie;
            break;
          case 268435456:
            n = Re;
            break;
          default:
            n = Ie;
        }
        return (
          (r = cd.bind(null, e)),
          (n = Oe(n, r)),
          (e.callbackPriority = t),
          (e.callbackNode = n),
          t
        );
      }
      return (
        r !== null && r !== null && ke(r),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function cd(e, t) {
      if (ou !== 0 && ou !== 5)
        return ((e.callbackNode = null), (e.callbackPriority = 0), null);
      var n = e.callbackNode;
      if (Wu() && e.callbackNode !== n) return null;
      var r = K;
      return (
        (r = Qe(
          e,
          e === W ? r : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        r === 0
          ? null
          : (vu(e, r, t),
            sd(e, Me()),
            e.callbackNode != null && e.callbackNode === n
              ? cd.bind(null, e)
              : null)
      );
    }
    function ld(e, t) {
      if (Wu()) return null;
      vu(e, t, !0);
    }
    function ud() {
      Jd(function () {
        U & 6 ? Oe(Pe, ad) : od();
      });
    }
    function dd() {
      if (rd === 0) {
        var e = ma;
        (e === 0 && ((e = Je), (Je <<= 1), !(Je & 261888) && (Je = 256)),
          (rd = e));
      }
      return rd;
    }
    function fd(e) {
      return e == null || typeof e == `symbol` || typeof e == `boolean`
        ? null
        : typeof e == `function`
          ? e
          : an(`` + e);
    }
    function pd(e, t) {
      var n = t.ownerDocument.createElement(`input`);
      return (
        (n.name = t.name),
        (n.value = t.value),
        e.id && n.setAttribute(`form`, e.id),
        t.parentNode.insertBefore(n, t),
        (e = new FormData(e)),
        n.parentNode.removeChild(n),
        e
      );
    }
    function md(e, t, n, r, i) {
      if (t === `submit` && n && n.stateNode === i) {
        var a = fd((i[pt] || null).action),
          o = r.submitter;
        o &&
          ((t = (t = o[pt] || null)
            ? fd(t.formAction)
            : o.getAttribute(`formAction`)),
          t !== null && ((a = t), (o = null)));
        var s = new En(`action`, `action`, null, r, i);
        e.push({
          event: s,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (r.defaultPrevented) {
                  if (rd !== 0) {
                    var e = o ? pd(i, o) : new FormData(i);
                    Os(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      null,
                      e,
                    );
                  }
                } else
                  typeof a == `function` &&
                    (s.preventDefault(),
                    (e = o ? pd(i, o) : new FormData(i)),
                    Os(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      a,
                      e,
                    ));
              },
              currentTarget: i,
            },
          ],
        });
      }
    }
    for (var hd = 0; hd < Qr.length; hd++) {
      var gd = Qr[hd];
      $r(gd.toLowerCase(), `on` + (gd[0].toUpperCase() + gd.slice(1)));
    }
    ($r(Wr, `onAnimationEnd`),
      $r(Gr, `onAnimationIteration`),
      $r(Kr, `onAnimationStart`),
      $r(`dblclick`, `onDoubleClick`),
      $r(`focusin`, `onFocus`),
      $r(`focusout`, `onBlur`),
      $r(qr, `onTransitionRun`),
      $r(Jr, `onTransitionStart`),
      $r(Yr, `onTransitionCancel`),
      $r(Xr, `onTransitionEnd`),
      kt(`onMouseEnter`, [`mouseout`, `mouseover`]),
      kt(`onMouseLeave`, [`mouseout`, `mouseover`]),
      kt(`onPointerEnter`, [`pointerout`, `pointerover`]),
      kt(`onPointerLeave`, [`pointerout`, `pointerover`]),
      Ot(
        `onChange`,
        `change click focusin focusout input keydown keyup selectionchange`.split(
          ` `,
        ),
      ),
      Ot(
        `onSelect`,
        `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
          ` `,
        ),
      ),
      Ot(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
      Ot(
        `onCompositionEnd`,
        `compositionend focusout keydown keypress keyup mousedown`.split(` `),
      ),
      Ot(
        `onCompositionStart`,
        `compositionstart focusout keydown keypress keyup mousedown`.split(` `),
      ),
      Ot(
        `onCompositionUpdate`,
        `compositionupdate focusout keydown keypress keyup mousedown`.split(
          ` `,
        ),
      ));
    var _d =
        `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(
          ` `,
        ),
      vd = new Set(
        `beforetoggle cancel close invalid load scroll scrollend toggle`
          .split(` `)
          .concat(_d),
      );
    function yd(e, t) {
      t = !!(t & 4);
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.event;
        r = r.listeners;
        a: {
          var a = void 0;
          if (t)
            for (var o = r.length - 1; 0 <= o; o--) {
              var s = r[o],
                c = s.instance,
                l = s.currentTarget;
              if (((s = s.listener), c !== a && i.isPropagationStopped()))
                break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                ei(e);
              }
              ((i.currentTarget = null), (a = c));
            }
          else
            for (o = 0; o < r.length; o++) {
              if (
                ((s = r[o]),
                (c = s.instance),
                (l = s.currentTarget),
                (s = s.listener),
                c !== a && i.isPropagationStopped())
              )
                break a;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                ei(e);
              }
              ((i.currentTarget = null), (a = c));
            }
        }
      }
    }
    function Z(e, t) {
      var n = t[ht];
      n === void 0 && (n = t[ht] = new Set());
      var r = e + `__bubble`;
      n.has(r) || (Sd(t, e, 2, !1), n.add(r));
    }
    function Q(e, t, n) {
      var r = 0;
      (t && (r |= 4), Sd(n, e, r, t));
    }
    var bd = `_reactListening` + Math.random().toString(36).slice(2);
    function xd(e) {
      if (!e[bd]) {
        ((e[bd] = !0),
          Et.forEach(function (t) {
            t !== `selectionchange` && (vd.has(t) || Q(t, !1, e), Q(t, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[bd] || ((t[bd] = !0), Q(`selectionchange`, !1, t));
      }
    }
    function Sd(e, t, n, r) {
      switch (pp(t)) {
        case 2:
          var i = sp;
          break;
        case 8:
          i = cp;
          break;
        default:
          i = lp;
      }
      ((n = i.bind(null, t, n, e)),
        (i = void 0),
        !gn ||
          (t !== `touchstart` && t !== `touchmove` && t !== `wheel`) ||
          (i = !0),
        r
          ? i === void 0
            ? e.addEventListener(t, n, !0)
            : e.addEventListener(t, n, { capture: !0, passive: i })
          : i === void 0
            ? e.addEventListener(t, n, !1)
            : e.addEventListener(t, n, { passive: i }));
    }
    function Cd(e, t, n, r, i) {
      var a = r;
      if (!(t & 1) && !(t & 2) && r !== null)
        a: for (;;) {
          if (r === null) return;
          var o = r.tag;
          if (o === 3 || o === 4) {
            var c = r.stateNode.containerInfo;
            if (c === i) break;
            if (o === 4)
              for (o = r.return; o !== null;) {
                var l = o.tag;
                if ((l === 3 || l === 4) && o.stateNode.containerInfo === i)
                  return;
                o = o.return;
              }
            for (; c !== null;) {
              if (((o = xt(c)), o === null)) return;
              if (((l = o.tag), l === 5 || l === 6 || l === 26 || l === 27)) {
                r = a = o;
                continue a;
              }
              c = c.parentNode;
            }
          }
          r = r.return;
        }
      pn(function () {
        var r = a,
          i = cn(n),
          o = [];
        a: {
          var c = Zr.get(e);
          if (c !== void 0) {
            var l = En,
              u = e;
            switch (e) {
              case `keypress`:
                if (Sn(n) === 0) break a;
              case `keydown`:
              case `keyup`:
                l = Un;
                break;
              case `focusin`:
                ((u = `focus`), (l = Fn));
                break;
              case `focusout`:
                ((u = `blur`), (l = Fn));
                break;
              case `beforeblur`:
              case `afterblur`:
                l = Fn;
                break;
              case `click`:
                if (n.button === 2) break a;
              case `auxclick`:
              case `dblclick`:
              case `mousedown`:
              case `mousemove`:
              case `mouseup`:
              case `mouseout`:
              case `mouseover`:
              case `contextmenu`:
                l = Nn;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                l = Pn;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                l = Gn;
                break;
              case Wr:
              case Gr:
              case Kr:
                l = In;
                break;
              case Xr:
                l = Kn;
                break;
              case `scroll`:
              case `scrollend`:
                l = On;
                break;
              case `wheel`:
                l = qn;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                l = Ln;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                l = Wn;
                break;
              case `toggle`:
              case `beforetoggle`:
                l = Jn;
            }
            var d = !!(t & 4),
              f = !d && (e === `scroll` || e === `scrollend`),
              p = d ? (c === null ? null : c + `Capture`) : c;
            d = [];
            for (var m = r, h; m !== null;) {
              var g = m;
              if (
                ((h = g.stateNode),
                (g = g.tag),
                (g !== 5 && g !== 26 && g !== 27) ||
                  h === null ||
                  p === null ||
                  ((g = mn(m, p)), g != null && d.push(wd(m, g, h))),
                f)
              )
                break;
              m = m.return;
            }
            0 < d.length &&
              ((c = new l(c, u, null, n, i)),
              o.push({ event: c, listeners: d }));
          }
        }
        if (!(t & 7)) {
          a: {
            if (
              ((c = e === `mouseover` || e === `pointerover`),
              (l = e === `mouseout` || e === `pointerout`),
              c &&
                n !== sn &&
                (u = n.relatedTarget || n.fromElement) &&
                (xt(u) || u[mt]))
            )
              break a;
            if (
              (l || c) &&
              ((c =
                i.window === i
                  ? i
                  : (c = i.ownerDocument)
                    ? c.defaultView || c.parentWindow
                    : window),
              l
                ? ((u = n.relatedTarget || n.toElement),
                  (l = r),
                  (u = u ? xt(u) : null),
                  u !== null &&
                    ((f = s(u)),
                    (d = u.tag),
                    u !== f || (d !== 5 && d !== 27 && d !== 6)) &&
                    (u = null))
                : ((l = null), (u = r)),
              l !== u)
            ) {
              if (
                ((d = Nn),
                (g = `onMouseLeave`),
                (p = `onMouseEnter`),
                (m = `mouse`),
                (e === `pointerout` || e === `pointerover`) &&
                  ((d = Wn),
                  (g = `onPointerLeave`),
                  (p = `onPointerEnter`),
                  (m = `pointer`)),
                (f = l == null ? c : Ct(l)),
                (h = u == null ? c : Ct(u)),
                (c = new d(g, m + `leave`, l, n, i)),
                (c.target = f),
                (c.relatedTarget = h),
                (g = null),
                xt(i) === r &&
                  ((d = new d(p, m + `enter`, u, n, i)),
                  (d.target = h),
                  (d.relatedTarget = f),
                  (g = d)),
                (f = g),
                l && u)
              )
                b: {
                  for (d = Ed, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
                  g = 0;
                  for (var _ = m; _; _ = d(_)) g++;
                  for (; 0 < h - g;) ((p = d(p)), h--);
                  for (; 0 < g - h;) ((m = d(m)), g--);
                  for (; h--;) {
                    if (p === m || (m !== null && p === m.alternate)) {
                      d = p;
                      break b;
                    }
                    ((p = d(p)), (m = d(m)));
                  }
                  d = null;
                }
              else d = null;
              (l !== null && Dd(o, c, l, d, !1),
                u !== null && f !== null && Dd(o, f, u, d, !0));
            }
          }
          a: {
            if (
              ((c = r ? Ct(r) : window),
              (l = c.nodeName && c.nodeName.toLowerCase()),
              l === `select` || (l === `input` && c.type === `file`))
            )
              var v = mr;
            else if (cr(c)) {
              if (hr) v = wr;
              else {
                v = Sr;
                var y = xr;
              }
            } else
              ((l = c.nodeName),
                !l ||
                l.toLowerCase() !== `input` ||
                (c.type !== `checkbox` && c.type !== `radio`)
                  ? r && tn(r.elementType) && (v = mr)
                  : (v = Cr));
            if ((v &&= v(e, r))) {
              lr(o, v, n, i);
              break a;
            }
            (y && y(e, c, r),
              e === `focusout` &&
                r &&
                c.type === `number` &&
                r.memoizedProps.value != null &&
                qt(c, `number`, c.value));
          }
          switch (((y = r ? Ct(r) : window), e)) {
            case `focusin`:
              (cr(y) || y.contentEditable === `true`) &&
                ((Pr = y), (Fr = r), (Ir = null));
              break;
            case `focusout`:
              Ir = Fr = Pr = null;
              break;
            case `mousedown`:
              Lr = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              ((Lr = !1), Rr(o, n, i));
              break;
            case `selectionchange`:
              if (Nr) break;
            case `keydown`:
            case `keyup`:
              Rr(o, n, i);
          }
          var b;
          if (Xn)
            b: {
              switch (e) {
                case `compositionstart`:
                  var x = `onCompositionStart`;
                  break b;
                case `compositionend`:
                  x = `onCompositionEnd`;
                  break b;
                case `compositionupdate`:
                  x = `onCompositionUpdate`;
                  break b;
              }
              x = void 0;
            }
          else
            ir
              ? nr(e, n) && (x = `onCompositionEnd`)
              : e === `keydown` &&
                n.keyCode === 229 &&
                (x = `onCompositionStart`);
          (x &&
            ($n &&
              n.locale !== `ko` &&
              (ir || x !== `onCompositionStart`
                ? x === `onCompositionEnd` && ir && (b = xn())
                : ((vn = i),
                  (yn = `value` in vn ? vn.value : vn.textContent),
                  (ir = !0))),
            (y = Td(r, x)),
            0 < y.length &&
              ((x = new Rn(x, e, null, n, i)),
              o.push({ event: x, listeners: y }),
              b ? (x.data = b) : ((b = rr(n)), b !== null && (x.data = b)))),
            (b = Qn ? ar(e, n) : or(e, n)) &&
              ((x = Td(r, `onBeforeInput`)),
              0 < x.length &&
                ((y = new Rn(`onBeforeInput`, `beforeinput`, null, n, i)),
                o.push({ event: y, listeners: x }),
                (y.data = b))),
            md(o, e, r, n, i));
        }
        yd(o, t);
      });
    }
    function wd(e, t, n) {
      return { instance: e, listener: t, currentTarget: n };
    }
    function Td(e, t) {
      for (var n = t + `Capture`, r = []; e !== null;) {
        var i = e,
          a = i.stateNode;
        if (
          ((i = i.tag),
          (i !== 5 && i !== 26 && i !== 27) ||
            a === null ||
            ((i = mn(e, n)),
            i != null && r.unshift(wd(e, i, a)),
            (i = mn(e, t)),
            i != null && r.push(wd(e, i, a))),
          e.tag === 3)
        )
          return r;
        e = e.return;
      }
      return [];
    }
    function Ed(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Dd(e, t, n, r, i) {
      for (var a = t._reactName, o = []; n !== null && n !== r;) {
        var s = n,
          c = s.alternate,
          l = s.stateNode;
        if (((s = s.tag), c !== null && c === r)) break;
        ((s !== 5 && s !== 26 && s !== 27) ||
          l === null ||
          ((c = l),
          i
            ? ((l = mn(n, a)), l != null && o.unshift(wd(n, l, c)))
            : i || ((l = mn(n, a)), l != null && o.push(wd(n, l, c)))),
          (n = n.return));
      }
      o.length !== 0 && e.push({ event: t, listeners: o });
    }
    var Od = /\r\n?/g,
      kd = /\u0000|\uFFFD/g;
    function Ad(e) {
      return (typeof e == `string` ? e : `` + e)
        .replace(
          Od,
          `
`,
        )
        .replace(kd, ``);
    }
    function jd(e, t) {
      return ((t = Ad(t)), Ad(e) === t);
    }
    function $(e, t, n, r, i, o) {
      switch (n) {
        case `children`:
          typeof r == `string`
            ? t === `body` || (t === `textarea` && r === ``) || Zt(e, r)
            : (typeof r == `number` || typeof r == `bigint`) &&
              t !== `body` &&
              Zt(e, `` + r);
          break;
        case `className`:
          Ft(e, `class`, r);
          break;
        case `tabIndex`:
          Ft(e, `tabindex`, r);
          break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
          Ft(e, n, r);
          break;
        case `style`:
          en(e, r, o);
          break;
        case `data`:
          if (t !== `object`) {
            Ft(e, `data`, r);
            break;
          }
        case `src`:
        case `href`:
          if (
            (r === `` && (t !== `a` || n !== `href`)) ||
            r == null ||
            typeof r == `function` ||
            typeof r == `symbol` ||
            typeof r == `boolean`
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = an(`` + r)), e.setAttribute(n, r));
          break;
        case `action`:
        case `formAction`:
          if (typeof r == `function`) {
            e.setAttribute(
              n,
              `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`,
            );
            break;
          }
          if (
            (typeof o == `function` &&
              (n === `formAction`
                ? (t !== `input` && $(e, t, `name`, i.name, i, null),
                  $(e, t, `formEncType`, i.formEncType, i, null),
                  $(e, t, `formMethod`, i.formMethod, i, null),
                  $(e, t, `formTarget`, i.formTarget, i, null))
                : ($(e, t, `encType`, i.encType, i, null),
                  $(e, t, `method`, i.method, i, null),
                  $(e, t, `target`, i.target, i, null))),
            r == null || typeof r == `symbol` || typeof r == `boolean`)
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = an(`` + r)), e.setAttribute(n, r));
          break;
        case `onClick`:
          r != null && (e.onclick = on);
          break;
        case `onScroll`:
          r != null && Z(`scroll`, e);
          break;
        case `onScrollEnd`:
          r != null && Z(`scrollend`, e);
          break;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(a(61));
            if (((n = r.__html), n != null)) {
              if (i.children != null) throw Error(a(60));
              e.innerHTML = n;
            }
          }
          break;
        case `multiple`:
          e.multiple = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `muted`:
          e.muted = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `defaultValue`:
        case `defaultChecked`:
        case `innerHTML`:
        case `ref`:
          break;
        case `autoFocus`:
          break;
        case `xlinkHref`:
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `boolean` ||
            typeof r == `symbol`
          ) {
            e.removeAttribute(`xlink:href`);
            break;
          }
          ((n = an(`` + r)),
            e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n));
          break;
        case `contentEditable`:
        case `spellCheck`:
        case `draggable`:
        case `value`:
        case `autoReverse`:
        case `externalResourcesRequired`:
        case `focusable`:
        case `preserveAlpha`:
          r != null && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, `` + r)
            : e.removeAttribute(n);
          break;
        case `inert`:
        case `allowFullScreen`:
        case `async`:
        case `autoPlay`:
        case `controls`:
        case `default`:
        case `defer`:
        case `disabled`:
        case `disablePictureInPicture`:
        case `disableRemotePlayback`:
        case `formNoValidate`:
        case `hidden`:
        case `loop`:
        case `noModule`:
        case `noValidate`:
        case `open`:
        case `playsInline`:
        case `readOnly`:
        case `required`:
        case `reversed`:
        case `scoped`:
        case `seamless`:
        case `itemScope`:
          r && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, ``)
            : e.removeAttribute(n);
          break;
        case `capture`:
        case `download`:
          !0 === r
            ? e.setAttribute(n, ``)
            : !1 !== r &&
                r != null &&
                typeof r != `function` &&
                typeof r != `symbol`
              ? e.setAttribute(n, r)
              : e.removeAttribute(n);
          break;
        case `cols`:
        case `rows`:
        case `size`:
        case `span`:
          r != null &&
          typeof r != `function` &&
          typeof r != `symbol` &&
          !isNaN(r) &&
          1 <= r
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `rowSpan`:
        case `start`:
          r == null ||
          typeof r == `function` ||
          typeof r == `symbol` ||
          isNaN(r)
            ? e.removeAttribute(n)
            : e.setAttribute(n, r);
          break;
        case `popover`:
          (Z(`beforetoggle`, e), Z(`toggle`, e), Pt(e, `popover`, r));
          break;
        case `xlinkActuate`:
          It(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
          break;
        case `xlinkArcrole`:
          It(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
          break;
        case `xlinkRole`:
          It(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
          break;
        case `xlinkShow`:
          It(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
          break;
        case `xlinkTitle`:
          It(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
          break;
        case `xlinkType`:
          It(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
          break;
        case `xmlBase`:
          It(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
          break;
        case `xmlLang`:
          It(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
          break;
        case `xmlSpace`:
          It(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
          break;
        case `is`:
          Pt(e, `is`, r);
          break;
        case `innerText`:
        case `textContent`:
          break;
        default:
          (!(2 < n.length) ||
            (n[0] !== `o` && n[0] !== `O`) ||
            (n[1] !== `n` && n[1] !== `N`)) &&
            ((n = nn.get(n) || n), Pt(e, n, r));
      }
    }
    function Md(e, t, n, r, i, o) {
      switch (n) {
        case `style`:
          en(e, r, o);
          break;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(a(61));
            if (((n = r.__html), n != null)) {
              if (i.children != null) throw Error(a(60));
              e.innerHTML = n;
            }
          }
          break;
        case `children`:
          typeof r == `string`
            ? Zt(e, r)
            : (typeof r == `number` || typeof r == `bigint`) && Zt(e, `` + r);
          break;
        case `onScroll`:
          r != null && Z(`scroll`, e);
          break;
        case `onScrollEnd`:
          r != null && Z(`scrollend`, e);
          break;
        case `onClick`:
          r != null && (e.onclick = on);
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `innerHTML`:
        case `ref`:
          break;
        case `innerText`:
        case `textContent`:
          break;
        default:
          if (!Dt.hasOwnProperty(n))
            a: {
              if (
                n[0] === `o` &&
                n[1] === `n` &&
                ((i = n.endsWith(`Capture`)),
                (t = n.slice(2, i ? n.length - 7 : void 0)),
                (o = e[pt] || null),
                (o = o == null ? null : o[n]),
                typeof o == `function` && e.removeEventListener(t, o, i),
                typeof r == `function`)
              ) {
                (typeof o != `function` &&
                  o !== null &&
                  (n in e
                    ? (e[n] = null)
                    : e.hasAttribute(n) && e.removeAttribute(n)),
                  e.addEventListener(t, r, i));
                break a;
              }
              n in e
                ? (e[n] = r)
                : !0 === r
                  ? e.setAttribute(n, ``)
                  : Pt(e, n, r);
            }
      }
    }
    function Nd(e, t, n) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `img`:
          (Z(`error`, e), Z(`load`, e));
          var r = !1,
            i = !1,
            o;
          for (o in n)
            if (n.hasOwnProperty(o)) {
              var s = n[o];
              if (s != null)
                switch (o) {
                  case `src`:
                    r = !0;
                    break;
                  case `srcSet`:
                    i = !0;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    throw Error(a(137, t));
                  default:
                    $(e, t, o, s, n, null);
                }
            }
          (i && $(e, t, `srcSet`, n.srcSet, n, null),
            r && $(e, t, `src`, n.src, n, null));
          return;
        case `input`:
          Z(`invalid`, e);
          var c = (o = s = i = null),
            l = null,
            u = null;
          for (r in n)
            if (n.hasOwnProperty(r)) {
              var d = n[r];
              if (d != null)
                switch (r) {
                  case `name`:
                    i = d;
                    break;
                  case `type`:
                    s = d;
                    break;
                  case `checked`:
                    l = d;
                    break;
                  case `defaultChecked`:
                    u = d;
                    break;
                  case `value`:
                    o = d;
                    break;
                  case `defaultValue`:
                    c = d;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    if (d != null) throw Error(a(137, t));
                    break;
                  default:
                    $(e, t, r, d, n, null);
                }
            }
          Kt(e, o, c, l, u, s, i, !1);
          return;
        case `select`:
          for (i in (Z(`invalid`, e), (r = s = o = null), n))
            if (n.hasOwnProperty(i) && ((c = n[i]), c != null))
              switch (i) {
                case `value`:
                  o = c;
                  break;
                case `defaultValue`:
                  s = c;
                  break;
                case `multiple`:
                  r = c;
                default:
                  $(e, t, i, c, n, null);
              }
          ((t = o),
            (n = s),
            (e.multiple = !!r),
            t == null ? n != null && Jt(e, !!r, n, !0) : Jt(e, !!r, t, !1));
          return;
        case `textarea`:
          for (s in (Z(`invalid`, e), (o = i = r = null), n))
            if (n.hasOwnProperty(s) && ((c = n[s]), c != null))
              switch (s) {
                case `value`:
                  r = c;
                  break;
                case `defaultValue`:
                  i = c;
                  break;
                case `children`:
                  o = c;
                  break;
                case `dangerouslySetInnerHTML`:
                  if (c != null) throw Error(a(91));
                  break;
                default:
                  $(e, t, s, c, n, null);
              }
          Xt(e, r, i, o);
          return;
        case `option`:
          for (l in n)
            if (n.hasOwnProperty(l) && ((r = n[l]), r != null))
              switch (l) {
                case `selected`:
                  e.selected =
                    r && typeof r != `function` && typeof r != `symbol`;
                  break;
                default:
                  $(e, t, l, r, n, null);
              }
          return;
        case `dialog`:
          (Z(`beforetoggle`, e), Z(`toggle`, e), Z(`cancel`, e), Z(`close`, e));
          break;
        case `iframe`:
        case `object`:
          Z(`load`, e);
          break;
        case `video`:
        case `audio`:
          for (r = 0; r < _d.length; r++) Z(_d[r], e);
          break;
        case `image`:
          (Z(`error`, e), Z(`load`, e));
          break;
        case `details`:
          Z(`toggle`, e);
          break;
        case `embed`:
        case `source`:
        case `link`:
          (Z(`error`, e), Z(`load`, e));
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (u in n)
            if (n.hasOwnProperty(u) && ((r = n[u]), r != null))
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  throw Error(a(137, t));
                default:
                  $(e, t, u, r, n, null);
              }
          return;
        default:
          if (tn(t)) {
            for (d in n)
              n.hasOwnProperty(d) &&
                ((r = n[d]), r !== void 0 && Md(e, t, d, r, n, void 0));
            return;
          }
      }
      for (c in n)
        n.hasOwnProperty(c) &&
          ((r = n[c]), r != null && $(e, t, c, r, n, null));
    }
    function Pd(e, t, n, r) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `input`:
          var i = null,
            o = null,
            s = null,
            c = null,
            l = null,
            u = null,
            d = null;
          for (m in n) {
            var f = n[m];
            if (n.hasOwnProperty(m) && f != null)
              switch (m) {
                case `checked`:
                  break;
                case `value`:
                  break;
                case `defaultValue`:
                  l = f;
                default:
                  r.hasOwnProperty(m) || $(e, t, m, null, r, f);
              }
          }
          for (var p in r) {
            var m = r[p];
            if (((f = n[p]), r.hasOwnProperty(p) && (m != null || f != null)))
              switch (p) {
                case `type`:
                  o = m;
                  break;
                case `name`:
                  i = m;
                  break;
                case `checked`:
                  u = m;
                  break;
                case `defaultChecked`:
                  d = m;
                  break;
                case `value`:
                  s = m;
                  break;
                case `defaultValue`:
                  c = m;
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (m != null) throw Error(a(137, t));
                  break;
                default:
                  m !== f && $(e, t, p, m, r, f);
              }
          }
          Gt(e, s, c, l, u, d, o, i);
          return;
        case `select`:
          for (o in ((m = s = c = p = null), n))
            if (((l = n[o]), n.hasOwnProperty(o) && l != null))
              switch (o) {
                case `value`:
                  break;
                case `multiple`:
                  m = l;
                default:
                  r.hasOwnProperty(o) || $(e, t, o, null, r, l);
              }
          for (i in r)
            if (
              ((o = r[i]),
              (l = n[i]),
              r.hasOwnProperty(i) && (o != null || l != null))
            )
              switch (i) {
                case `value`:
                  p = o;
                  break;
                case `defaultValue`:
                  c = o;
                  break;
                case `multiple`:
                  s = o;
                default:
                  o !== l && $(e, t, i, o, r, l);
              }
          ((t = c),
            (n = s),
            (r = m),
            p == null
              ? !!r != !!n &&
                (t == null ? Jt(e, !!n, n ? [] : ``, !1) : Jt(e, !!n, t, !0))
              : Jt(e, !!n, p, !1));
          return;
        case `textarea`:
          for (c in ((m = p = null), n))
            if (
              ((i = n[c]),
              n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c))
            )
              switch (c) {
                case `value`:
                  break;
                case `children`:
                  break;
                default:
                  $(e, t, c, null, r, i);
              }
          for (s in r)
            if (
              ((i = r[s]),
              (o = n[s]),
              r.hasOwnProperty(s) && (i != null || o != null))
            )
              switch (s) {
                case `value`:
                  p = i;
                  break;
                case `defaultValue`:
                  m = i;
                  break;
                case `children`:
                  break;
                case `dangerouslySetInnerHTML`:
                  if (i != null) throw Error(a(91));
                  break;
                default:
                  i !== o && $(e, t, s, i, r, o);
              }
          Yt(e, p, m);
          return;
        case `option`:
          for (var h in n)
            if (
              ((p = n[h]),
              n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h))
            )
              switch (h) {
                case `selected`:
                  e.selected = !1;
                  break;
                default:
                  $(e, t, h, null, r, p);
              }
          for (l in r)
            if (
              ((p = r[l]),
              (m = n[l]),
              r.hasOwnProperty(l) && p !== m && (p != null || m != null))
            )
              switch (l) {
                case `selected`:
                  e.selected =
                    p && typeof p != `function` && typeof p != `symbol`;
                  break;
                default:
                  $(e, t, l, p, r, m);
              }
          return;
        case `img`:
        case `link`:
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `embed`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `source`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (var g in n)
            ((p = n[g]),
              n.hasOwnProperty(g) &&
                p != null &&
                !r.hasOwnProperty(g) &&
                $(e, t, g, null, r, p));
          for (u in r)
            if (
              ((p = r[u]),
              (m = n[u]),
              r.hasOwnProperty(u) && p !== m && (p != null || m != null))
            )
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (p != null) throw Error(a(137, t));
                  break;
                default:
                  $(e, t, u, p, r, m);
              }
          return;
        default:
          if (tn(t)) {
            for (var _ in n)
              ((p = n[_]),
                n.hasOwnProperty(_) &&
                  p !== void 0 &&
                  !r.hasOwnProperty(_) &&
                  Md(e, t, _, void 0, r, p));
            for (d in r)
              ((p = r[d]),
                (m = n[d]),
                !r.hasOwnProperty(d) ||
                  p === m ||
                  (p === void 0 && m === void 0) ||
                  Md(e, t, d, p, r, m));
            return;
          }
      }
      for (var v in n)
        ((p = n[v]),
          n.hasOwnProperty(v) &&
            p != null &&
            !r.hasOwnProperty(v) &&
            $(e, t, v, null, r, p));
      for (f in r)
        ((p = r[f]),
          (m = n[f]),
          !r.hasOwnProperty(f) ||
            p === m ||
            (p == null && m == null) ||
            $(e, t, f, p, r, m));
    }
    function Fd(e) {
      switch (e) {
        case `css`:
        case `script`:
        case `font`:
        case `img`:
        case `image`:
        case `input`:
        case `link`:
          return !0;
        default:
          return !1;
      }
    }
    function Id() {
      if (typeof performance.getEntriesByType == `function`) {
        for (
          var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0;
          r < n.length;
          r++
        ) {
          var i = n[r],
            a = i.transferSize,
            o = i.initiatorType,
            s = i.duration;
          if (a && s && Fd(o)) {
            for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
              var c = n[r],
                l = c.startTime;
              if (l > s) break;
              var u = c.transferSize,
                d = c.initiatorType;
              u &&
                Fd(d) &&
                ((c = c.responseEnd),
                (o += u * (c < s ? 1 : (s - l) / (c - l))));
            }
            if ((--r, (t += (8 * (a + o)) / (i.duration / 1e3)), e++, 10 < e))
              break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection &&
        ((e = navigator.connection.downlink), typeof e == `number`)
        ? e
        : 5;
    }
    var Ld = null,
      Rd = null;
    function zd(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function Bd(e) {
      switch (e) {
        case `http://www.w3.org/2000/svg`:
          return 1;
        case `http://www.w3.org/1998/Math/MathML`:
          return 2;
        default:
          return 0;
      }
    }
    function Vd(e, t) {
      if (e === 0)
        switch (t) {
          case `svg`:
            return 1;
          case `math`:
            return 2;
          default:
            return 0;
        }
      return e === 1 && t === `foreignObject` ? 0 : e;
    }
    function Hd(e, t) {
      return (
        e === `textarea` ||
        e === `noscript` ||
        typeof t.children == `string` ||
        typeof t.children == `number` ||
        typeof t.children == `bigint` ||
        (typeof t.dangerouslySetInnerHTML == `object` &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Ud = null;
    function Wd() {
      var e = window.event;
      return e && e.type === `popstate`
        ? e !== Ud && ((Ud = e), !0)
        : ((Ud = null), !1);
    }
    var Gd = typeof setTimeout == `function` ? setTimeout : void 0,
      Kd = typeof clearTimeout == `function` ? clearTimeout : void 0,
      qd = typeof Promise == `function` ? Promise : void 0,
      Jd =
        typeof queueMicrotask == `function`
          ? queueMicrotask
          : qd === void 0
            ? Gd
            : function (e) {
                return qd.resolve(null).then(e).catch(Yd);
              };
    function Yd(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function Xd(e) {
      return e === `head`;
    }
    function Zd(e, t) {
      var n = t,
        r = 0;
      do {
        var i = n.nextSibling;
        if ((e.removeChild(n), i && i.nodeType === 8)) {
          if (((n = i.data), n === `/$` || n === `/&`)) {
            if (r === 0) {
              (e.removeChild(i), Mp(t));
              return;
            }
            r--;
          } else if (
            n === `$` ||
            n === `$?` ||
            n === `$~` ||
            n === `$!` ||
            n === `&`
          )
            r++;
          else if (n === `html`) ff(e.ownerDocument.documentElement);
          else if (n === `head`) {
            ((n = e.ownerDocument.head), ff(n));
            for (var a = n.firstChild; a;) {
              var o = a.nextSibling,
                s = a.nodeName;
              (a[yt] ||
                s === `SCRIPT` ||
                s === `STYLE` ||
                (s === `LINK` && a.rel.toLowerCase() === `stylesheet`) ||
                n.removeChild(a),
                (a = o));
            }
          } else n === `body` && ff(e.ownerDocument.body);
        }
        n = i;
      } while (n);
      Mp(t);
    }
    function Qd(e, t) {
      var n = e;
      e = 0;
      do {
        var r = n.nextSibling;
        if (
          (n.nodeType === 1
            ? t
              ? ((n._stashedDisplay = n.style.display),
                (n.style.display = `none`))
              : ((n.style.display = n._stashedDisplay || ``),
                n.getAttribute(`style`) === `` && n.removeAttribute(`style`))
            : n.nodeType === 3 &&
              (t
                ? ((n._stashedText = n.nodeValue), (n.nodeValue = ``))
                : (n.nodeValue = n._stashedText || ``)),
          r && r.nodeType === 8)
        ) {
          if (((n = r.data), n === `/$`)) {
            if (e === 0) break;
            e--;
          } else (n !== `$` && n !== `$?` && n !== `$~` && n !== `$!`) || e++;
        }
        n = r;
      } while (n);
    }
    function $d(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
        var n = t;
        switch (((t = t.nextSibling), n.nodeName)) {
          case `HTML`:
          case `HEAD`:
          case `BODY`:
            ($d(n), bt(n));
            continue;
          case `SCRIPT`:
          case `STYLE`:
            continue;
          case `LINK`:
            if (n.rel.toLowerCase() === `stylesheet`) continue;
        }
        e.removeChild(n);
      }
    }
    function ef(e, t, n, r) {
      for (; e.nodeType === 1;) {
        var i = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
        } else if (!r) {
          if (t === `input` && e.type === `hidden`) {
            var a = i.name == null ? null : `` + i.name;
            if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
          } else return e;
        } else if (!e[yt])
          switch (t) {
            case `meta`:
              if (!e.hasAttribute(`itemprop`)) break;
              return e;
            case `link`:
              if (
                ((a = e.getAttribute(`rel`)),
                (a === `stylesheet` && e.hasAttribute(`data-precedence`)) ||
                  a !== i.rel ||
                  e.getAttribute(`href`) !==
                    (i.href == null || i.href === `` ? null : i.href) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin) ||
                  e.getAttribute(`title`) !==
                    (i.title == null ? null : i.title))
              )
                break;
              return e;
            case `style`:
              if (e.hasAttribute(`data-precedence`)) break;
              return e;
            case `script`:
              if (
                ((a = e.getAttribute(`src`)),
                (a !== (i.src == null ? null : i.src) ||
                  e.getAttribute(`type`) !== (i.type == null ? null : i.type) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  a &&
                  e.hasAttribute(`async`) &&
                  !e.hasAttribute(`itemprop`))
              )
                break;
              return e;
            default:
              return e;
          }
        if (((e = sf(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function tf(e, t, n) {
      if (t === ``) return null;
      for (; e.nodeType !== 3;)
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !n) ||
          ((e = sf(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function nf(e, t) {
      for (; e.nodeType !== 8;)
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !t) ||
          ((e = sf(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function rf(e) {
      return e.data === `$?` || e.data === `$~`;
    }
    function af(e) {
      return (
        e.data === `$!` ||
        (e.data === `$?` && e.ownerDocument.readyState !== `loading`)
      );
    }
    function of(e, t) {
      var n = e.ownerDocument;
      if (e.data === `$~`) e._reactRetry = t;
      else if (e.data !== `$?` || n.readyState !== `loading`) t();
      else {
        var r = function () {
          (t(), n.removeEventListener(`DOMContentLoaded`, r));
        };
        (n.addEventListener(`DOMContentLoaded`, r), (e._reactRetry = r));
      }
    }
    function sf(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === `$` ||
              t === `$!` ||
              t === `$?` ||
              t === `$~` ||
              t === `&` ||
              t === `F!` ||
              t === `F`)
          )
            break;
          if (t === `/$` || t === `/&`) return null;
        }
      }
      return e;
    }
    var cf = null;
    function lf(e) {
      e = e.nextSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `/$` || n === `/&`) {
            if (t === 0) return sf(e.nextSibling);
            t--;
          } else
            (n !== `$` &&
              n !== `$!` &&
              n !== `$?` &&
              n !== `$~` &&
              n !== `&`) ||
              t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function uf(e) {
      e = e.previousSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (
            n === `$` ||
            n === `$!` ||
            n === `$?` ||
            n === `$~` ||
            n === `&`
          ) {
            if (t === 0) return e;
            t--;
          } else (n !== `/$` && n !== `/&`) || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function df(e, t, n) {
      switch (((t = zd(n)), e)) {
        case `html`:
          if (((e = t.documentElement), !e)) throw Error(a(452));
          return e;
        case `head`:
          if (((e = t.head), !e)) throw Error(a(453));
          return e;
        case `body`:
          if (((e = t.body), !e)) throw Error(a(454));
          return e;
        default:
          throw Error(a(451));
      }
    }
    function ff(e) {
      for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
      bt(e);
    }
    var pf = new Map(),
      mf = new Set();
    function hf(e) {
      return typeof e.getRootNode == `function`
        ? e.getRootNode()
        : e.nodeType === 9
          ? e
          : e.ownerDocument;
    }
    var gf = D.d;
    D.d = { f: _f, r: vf, D: xf, C: Sf, L: Cf, m: wf, X: Ef, S: Tf, M: Df };
    function _f() {
      var e = gf.f(),
        t = Su();
      return e || t;
    }
    function vf(e) {
      var t = St(e);
      t !== null && t.tag === 5 && t.type === `form` ? As(t) : gf.r(e);
    }
    var yf = typeof document > `u` ? null : document;
    function bf(e, t, n) {
      var r = yf;
      if (r && typeof t == `string` && t) {
        var i = Wt(t);
        ((i = `link[rel="` + e + `"][href="` + i + `"]`),
          typeof n == `string` && (i += `[crossorigin="` + n + `"]`),
          mf.has(i) ||
            (mf.add(i),
            (e = { rel: e, crossOrigin: n, href: t }),
            r.querySelector(i) === null &&
              ((t = r.createElement(`link`)),
              Nd(t, `link`, e),
              Tt(t),
              r.head.appendChild(t))));
      }
    }
    function xf(e) {
      (gf.D(e), bf(`dns-prefetch`, e, null));
    }
    function Sf(e, t) {
      (gf.C(e, t), bf(`preconnect`, e, t));
    }
    function Cf(e, t, n) {
      gf.L(e, t, n);
      var r = yf;
      if (r && e && t) {
        var i = `link[rel="preload"][as="` + Wt(t) + `"]`;
        t === `image` && n && n.imageSrcSet
          ? ((i += `[imagesrcset="` + Wt(n.imageSrcSet) + `"]`),
            typeof n.imageSizes == `string` &&
              (i += `[imagesizes="` + Wt(n.imageSizes) + `"]`))
          : (i += `[href="` + Wt(e) + `"]`);
        var a = i;
        switch (t) {
          case `style`:
            a = kf(e);
            break;
          case `script`:
            a = Nf(e);
        }
        pf.has(a) ||
          ((e = p(
            {
              rel: `preload`,
              href: t === `image` && n && n.imageSrcSet ? void 0 : e,
              as: t,
            },
            n,
          )),
          pf.set(a, e),
          r.querySelector(i) !== null ||
            (t === `style` && r.querySelector(Af(a))) ||
            (t === `script` && r.querySelector(Pf(a))) ||
            ((t = r.createElement(`link`)),
            Nd(t, `link`, e),
            Tt(t),
            r.head.appendChild(t)));
      }
    }
    function wf(e, t) {
      gf.m(e, t);
      var n = yf;
      if (n && e) {
        var r = t && typeof t.as == `string` ? t.as : `script`,
          i =
            `link[rel="modulepreload"][as="` +
            Wt(r) +
            `"][href="` +
            Wt(e) +
            `"]`,
          a = i;
        switch (r) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            a = Nf(e);
        }
        if (
          !pf.has(a) &&
          ((e = p({ rel: `modulepreload`, href: e }, t)),
          pf.set(a, e),
          n.querySelector(i) === null)
        ) {
          switch (r) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`:
              if (n.querySelector(Pf(a))) return;
          }
          ((r = n.createElement(`link`)),
            Nd(r, `link`, e),
            Tt(r),
            n.head.appendChild(r));
        }
      }
    }
    function Tf(e, t, n) {
      gf.S(e, t, n);
      var r = yf;
      if (r && e) {
        var i = wt(r).hoistableStyles,
          a = kf(e);
        t ||= `default`;
        var o = i.get(a);
        if (!o) {
          var s = { loading: 0, preload: null };
          if ((o = r.querySelector(Af(a)))) s.loading = 5;
          else {
            ((e = p({ rel: `stylesheet`, href: e, "data-precedence": t }, n)),
              (n = pf.get(a)) && Lf(e, n));
            var c = (o = r.createElement(`link`));
            (Tt(c),
              Nd(c, `link`, e),
              (c._p = new Promise(function (e, t) {
                ((c.onload = e), (c.onerror = t));
              })),
              c.addEventListener(`load`, function () {
                s.loading |= 1;
              }),
              c.addEventListener(`error`, function () {
                s.loading |= 2;
              }),
              (s.loading |= 4),
              If(o, t, r));
          }
          ((o = { type: `stylesheet`, instance: o, count: 1, state: s }),
            i.set(a, o));
        }
      }
    }
    function Ef(e, t) {
      gf.X(e, t);
      var n = yf;
      if (n && e) {
        var r = wt(n).hoistableScripts,
          i = Nf(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(Pf(i))),
          a ||
            ((e = p({ src: e, async: !0 }, t)),
            (t = pf.get(i)) && Rf(e, t),
            (a = n.createElement(`script`)),
            Tt(a),
            Nd(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Df(e, t) {
      gf.M(e, t);
      var n = yf;
      if (n && e) {
        var r = wt(n).hoistableScripts,
          i = Nf(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(Pf(i))),
          a ||
            ((e = p({ src: e, async: !0, type: `module` }, t)),
            (t = pf.get(i)) && Rf(e, t),
            (a = n.createElement(`script`)),
            Tt(a),
            Nd(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Of(e, t, n, r) {
      var i = (i = me.current) ? hf(i) : null;
      if (!i) throw Error(a(446));
      switch (e) {
        case `meta`:
        case `title`:
          return null;
        case `style`:
          return typeof n.precedence == `string` && typeof n.href == `string`
            ? ((t = kf(n.href)),
              (n = wt(i).hoistableStyles),
              (r = n.get(t)),
              r ||
                ((r = { type: `style`, instance: null, count: 0, state: null }),
                n.set(t, r)),
              r)
            : { type: `void`, instance: null, count: 0, state: null };
        case `link`:
          if (
            n.rel === `stylesheet` &&
            typeof n.href == `string` &&
            typeof n.precedence == `string`
          ) {
            e = kf(n.href);
            var o = wt(i).hoistableStyles,
              s = o.get(e);
            if (
              (s ||
                ((i = i.ownerDocument || i),
                (s = {
                  type: `stylesheet`,
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                o.set(e, s),
                (o = i.querySelector(Af(e))) &&
                  !o._p &&
                  ((s.instance = o), (s.state.loading = 5)),
                pf.has(e) ||
                  ((n = {
                    rel: `preload`,
                    as: `style`,
                    href: n.href,
                    crossOrigin: n.crossOrigin,
                    integrity: n.integrity,
                    media: n.media,
                    hrefLang: n.hrefLang,
                    referrerPolicy: n.referrerPolicy,
                  }),
                  pf.set(e, n),
                  o || Mf(i, e, n, s.state))),
              t && r === null)
            )
              throw Error(a(528, ``));
            return s;
          }
          if (t && r !== null) throw Error(a(529, ``));
          return null;
        case `script`:
          return (
            (t = n.async),
            (n = n.src),
            typeof n == `string` &&
            t &&
            typeof t != `function` &&
            typeof t != `symbol`
              ? ((t = Nf(n)),
                (n = wt(i).hoistableScripts),
                (r = n.get(t)),
                r ||
                  ((r = {
                    type: `script`,
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  n.set(t, r)),
                r)
              : { type: `void`, instance: null, count: 0, state: null }
          );
        default:
          throw Error(a(444, e));
      }
    }
    function kf(e) {
      return `href="` + Wt(e) + `"`;
    }
    function Af(e) {
      return `link[rel="stylesheet"][` + e + `]`;
    }
    function jf(e) {
      return p({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function Mf(e, t, n, r) {
      e.querySelector(`link[rel="preload"][as="style"][` + t + `]`)
        ? (r.loading = 1)
        : ((t = e.createElement(`link`)),
          (r.preload = t),
          t.addEventListener(`load`, function () {
            return (r.loading |= 1);
          }),
          t.addEventListener(`error`, function () {
            return (r.loading |= 2);
          }),
          Nd(t, `link`, n),
          Tt(t),
          e.head.appendChild(t));
    }
    function Nf(e) {
      return `[src="` + Wt(e) + `"]`;
    }
    function Pf(e) {
      return `script[async]` + e;
    }
    function Ff(e, t, n) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case `style`:
            var r = e.querySelector(`style[data-href~="` + Wt(n.href) + `"]`);
            if (r) return ((t.instance = r), Tt(r), r);
            var i = p({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null,
            });
            return (
              (r = (e.ownerDocument || e).createElement(`style`)),
              Tt(r),
              Nd(r, `style`, i),
              If(r, n.precedence, e),
              (t.instance = r)
            );
          case `stylesheet`:
            i = kf(n.href);
            var o = e.querySelector(Af(i));
            if (o) return ((t.state.loading |= 4), (t.instance = o), Tt(o), o);
            ((r = jf(n)),
              (i = pf.get(i)) && Lf(r, i),
              (o = (e.ownerDocument || e).createElement(`link`)),
              Tt(o));
            var s = o;
            return (
              (s._p = new Promise(function (e, t) {
                ((s.onload = e), (s.onerror = t));
              })),
              Nd(o, `link`, r),
              (t.state.loading |= 4),
              If(o, n.precedence, e),
              (t.instance = o)
            );
          case `script`:
            return (
              (o = Nf(n.src)),
              (i = e.querySelector(Pf(o)))
                ? ((t.instance = i), Tt(i), i)
                : ((r = n),
                  (i = pf.get(o)) && ((r = p({}, n)), Rf(r, i)),
                  (e = e.ownerDocument || e),
                  (i = e.createElement(`script`)),
                  Tt(i),
                  Nd(i, `link`, r),
                  e.head.appendChild(i),
                  (t.instance = i))
            );
          case `void`:
            return null;
          default:
            throw Error(a(443, t.type));
        }
      else
        t.type === `stylesheet` &&
          !(t.state.loading & 4) &&
          ((r = t.instance), (t.state.loading |= 4), If(r, n.precedence, e));
      return t.instance;
    }
    function If(e, t, n) {
      for (
        var r = n.querySelectorAll(
            `link[rel="stylesheet"][data-precedence],style[data-precedence]`,
          ),
          i = r.length ? r[r.length - 1] : null,
          a = i,
          o = 0;
        o < r.length;
        o++
      ) {
        var s = r[o];
        if (s.dataset.precedence === t) a = s;
        else if (a !== i) break;
      }
      a
        ? a.parentNode.insertBefore(e, a.nextSibling)
        : ((t = n.nodeType === 9 ? n.head : n),
          t.insertBefore(e, t.firstChild));
    }
    function Lf(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.title ??= t.title));
    }
    function Rf(e, t) {
      ((e.crossOrigin ??= t.crossOrigin),
        (e.referrerPolicy ??= t.referrerPolicy),
        (e.integrity ??= t.integrity));
    }
    var zf = null;
    function Bf(e, t, n) {
      if (zf === null) {
        var r = new Map(),
          i = (zf = new Map());
        i.set(n, r);
      } else ((i = zf), (r = i.get(n)), r || ((r = new Map()), i.set(n, r)));
      if (r.has(e)) return r;
      for (
        r.set(e, null), n = n.getElementsByTagName(e), i = 0;
        i < n.length;
        i++
      ) {
        var a = n[i];
        if (
          !(
            a[yt] ||
            a[ft] ||
            (e === `link` && a.getAttribute(`rel`) === `stylesheet`)
          ) &&
          a.namespaceURI !== `http://www.w3.org/2000/svg`
        ) {
          var o = a.getAttribute(t) || ``;
          o = e + o;
          var s = r.get(o);
          s ? s.push(a) : r.set(o, [a]);
        }
      }
      return r;
    }
    function Vf(e, t, n) {
      ((e = e.ownerDocument || e),
        e.head.insertBefore(
          n,
          t === `title` ? e.querySelector(`head > title`) : null,
        ));
    }
    function Hf(e, t, n) {
      if (n === 1 || t.itemProp != null) return !1;
      switch (e) {
        case `meta`:
        case `title`:
          return !0;
        case `style`:
          if (
            typeof t.precedence != `string` ||
            typeof t.href != `string` ||
            t.href === ``
          )
            break;
          return !0;
        case `link`:
          if (
            typeof t.rel != `string` ||
            typeof t.href != `string` ||
            t.href === `` ||
            t.onLoad ||
            t.onError
          )
            break;
          switch (t.rel) {
            case `stylesheet`:
              return (
                (e = t.disabled), typeof t.precedence == `string` && e == null
              );
            default:
              return !0;
          }
        case `script`:
          if (
            t.async &&
            typeof t.async != `function` &&
            typeof t.async != `symbol` &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == `string`
          )
            return !0;
      }
      return !1;
    }
    function Uf(e) {
      return !(e.type === `stylesheet` && !(e.state.loading & 3));
    }
    function Wf(e, t, n, r) {
      if (
        n.type === `stylesheet` &&
        (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) &&
        !(n.state.loading & 4)
      ) {
        if (n.instance === null) {
          var i = kf(r.href),
            a = t.querySelector(Af(i));
          if (a) {
            ((t = a._p),
              typeof t == `object` &&
                t &&
                typeof t.then == `function` &&
                (e.count++, (e = qf.bind(e)), t.then(e, e)),
              (n.state.loading |= 4),
              (n.instance = a),
              Tt(a));
            return;
          }
          ((a = t.ownerDocument || t),
            (r = jf(r)),
            (i = pf.get(i)) && Lf(r, i),
            (a = a.createElement(`link`)),
            Tt(a));
          var o = a;
          ((o._p = new Promise(function (e, t) {
            ((o.onload = e), (o.onerror = t));
          })),
            Nd(a, `link`, r),
            (n.instance = a));
        }
        (e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(n, t),
          (t = n.state.preload) &&
            !(n.state.loading & 3) &&
            (e.count++,
            (n = qf.bind(e)),
            t.addEventListener(`load`, n),
            t.addEventListener(`error`, n)));
      }
    }
    var Gf = 0;
    function Kf(e, t) {
      return (
        e.stylesheets && e.count === 0 && Yf(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function (n) {
              var r = setTimeout(function () {
                if ((e.stylesheets && Yf(e, e.stylesheets), e.unsuspend)) {
                  var t = e.unsuspend;
                  ((e.unsuspend = null), t());
                }
              }, 6e4 + t);
              0 < e.imgBytes && Gf === 0 && (Gf = 62500 * Id());
              var i = setTimeout(
                function () {
                  if (
                    ((e.waitingForImages = !1),
                    e.count === 0 &&
                      (e.stylesheets && Yf(e, e.stylesheets), e.unsuspend))
                  ) {
                    var t = e.unsuspend;
                    ((e.unsuspend = null), t());
                  }
                },
                (e.imgBytes > Gf ? 50 : 800) + t,
              );
              return (
                (e.unsuspend = n),
                function () {
                  ((e.unsuspend = null), clearTimeout(r), clearTimeout(i));
                }
              );
            }
          : null
      );
    }
    function qf() {
      if (
        (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
      ) {
        if (this.stylesheets) Yf(this, this.stylesheets);
        else if (this.unsuspend) {
          var e = this.unsuspend;
          ((this.unsuspend = null), e());
        }
      }
    }
    var Jf = null;
    function Yf(e, t) {
      ((e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++,
          (Jf = new Map()),
          t.forEach(Xf, e),
          (Jf = null),
          qf.call(e)));
    }
    function Xf(e, t) {
      if (!(t.state.loading & 4)) {
        var n = Jf.get(e);
        if (n) var r = n.get(null);
        else {
          ((n = new Map()), Jf.set(e, n));
          for (
            var i = e.querySelectorAll(
                `link[data-precedence],style[data-precedence]`,
              ),
              a = 0;
            a < i.length;
            a++
          ) {
            var o = i[a];
            (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) &&
              (n.set(o.dataset.precedence, o), (r = o));
          }
          r && n.set(null, r);
        }
        ((i = t.instance),
          (o = i.getAttribute(`data-precedence`)),
          (a = n.get(o) || r),
          a === r && n.set(null, i),
          n.set(o, i),
          this.count++,
          (r = qf.bind(this)),
          i.addEventListener(`load`, r),
          i.addEventListener(`error`, r),
          a
            ? a.parentNode.insertBefore(i, a.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e),
              e.insertBefore(i, e.firstChild)),
          (t.state.loading |= 4));
      }
    }
    var Zf = {
      $$typeof: x,
      Provider: null,
      Consumer: null,
      _currentValue: ce,
      _currentValue2: ce,
      _threadCount: 0,
    };
    function Qf(e, t, n, r, i, a, o, s, c) {
      ((this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = tt(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = tt(0)),
        (this.hiddenUpdates = tt(null)),
        (this.identifierPrefix = r),
        (this.onUncaughtError = i),
        (this.onCaughtError = a),
        (this.onRecoverableError = o),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = c),
        (this.incompleteTransitions = new Map()));
    }
    function $f(e, t, n, r, i, a, o, s, c, l, u, d) {
      return (
        (e = new Qf(e, t, n, o, c, l, u, d, s)),
        (t = 1),
        !0 === a && (t |= 24),
        (a = di(3, null, null, t)),
        (e.current = a),
        (a.stateNode = e),
        (t = ua()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (a.memoizedState = { element: r, isDehydrated: n, cache: t }),
        Ua(a),
        e
      );
    }
    function ep(e) {
      return e ? ((e = li), e) : li;
    }
    function tp(e, t, n, r, i, a) {
      ((i = ep(i)),
        r.context === null ? (r.context = i) : (r.pendingContext = i),
        (r = Ga(t)),
        (r.payload = { element: n }),
        (a = a === void 0 ? null : a),
        a !== null && (r.callback = a),
        (n = Ka(e, r, t)),
        n !== null && (_u(n, e, t), qa(n, e, t)));
    }
    function np(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function rp(e, t) {
      (np(e, t), (e = e.alternate) && np(e, t));
    }
    function ip(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = oi(e, 67108864);
        (t !== null && _u(t, e, 67108864), rp(e, 67108864));
      }
    }
    function ap(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = hu();
        t = st(t);
        var n = oi(e, t);
        (n !== null && _u(n, e, t), rp(e, t));
      }
    }
    var op = !0;
    function sp(e, t, n, r) {
      var i = E.T;
      E.T = null;
      var a = D.p;
      try {
        ((D.p = 2), lp(e, t, n, r));
      } finally {
        ((D.p = a), (E.T = i));
      }
    }
    function cp(e, t, n, r) {
      var i = E.T;
      E.T = null;
      var a = D.p;
      try {
        ((D.p = 8), lp(e, t, n, r));
      } finally {
        ((D.p = a), (E.T = i));
      }
    }
    function lp(e, t, n, r) {
      if (op) {
        var i = up(r);
        if (i === null) (Cd(e, t, r, dp, n), Sp(e, r));
        else if (wp(i, e, t, n, r)) r.stopPropagation();
        else if ((Sp(e, r), t & 4 && -1 < xp.indexOf(e))) {
          for (; i !== null;) {
            var a = St(i);
            if (a !== null)
              switch (a.tag) {
                case 3:
                  if (
                    ((a = a.stateNode), a.current.memoizedState.isDehydrated)
                  ) {
                    var o = Ze(a.pendingLanes);
                    if (o !== 0) {
                      var s = a;
                      for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
                        var c = 1 << (31 - We(o));
                        ((s.entanglements[1] |= c), (o &= ~c));
                      }
                      (X(a), !(U & 6) && ((ru = Me() + 500), id(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((s = oi(a, 2)), s !== null && _u(s, a, 2), Su(), rp(a, 2));
              }
            if (((a = up(r)), a === null && Cd(e, t, r, dp, n), a === i)) break;
            i = a;
          }
          i !== null && r.stopPropagation();
        } else Cd(e, t, r, null, n);
      }
    }
    function up(e) {
      return ((e = cn(e)), fp(e));
    }
    var dp = null;
    function fp(e) {
      if (((dp = null), (e = xt(e)), e !== null)) {
        var t = s(e);
        if (t === null) e = null;
        else {
          var n = t.tag;
          if (n === 13) {
            if (((e = c(t)), e !== null)) return e;
            e = null;
          } else if (n === 31) {
            if (((e = l(t)), e !== null)) return e;
            e = null;
          } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return ((dp = e), null);
    }
    function pp(e) {
      switch (e) {
        case `beforetoggle`:
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `resize`:
        case `seeked`:
        case `submit`:
        case `toggle`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
          return 2;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `scroll`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
          return 8;
        case `message`:
          switch (Ne()) {
            case Pe:
              return 2;
            case Fe:
              return 8;
            case Ie:
            case Le:
              return 32;
            case Re:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var mp = !1,
      hp = null,
      gp = null,
      _p = null,
      vp = new Map(),
      yp = new Map(),
      bp = [],
      xp =
        `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(
          ` `,
        );
    function Sp(e, t) {
      switch (e) {
        case `focusin`:
        case `focusout`:
          hp = null;
          break;
        case `dragenter`:
        case `dragleave`:
          gp = null;
          break;
        case `mouseover`:
        case `mouseout`:
          _p = null;
          break;
        case `pointerover`:
        case `pointerout`:
          vp.delete(t.pointerId);
          break;
        case `gotpointercapture`:
        case `lostpointercapture`:
          yp.delete(t.pointerId);
      }
    }
    function Cp(e, t, n, r, i, a) {
      return e === null || e.nativeEvent !== a
        ? ((e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: a,
            targetContainers: [i],
          }),
          t !== null && ((t = St(t)), t !== null && ip(t)),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          i !== null && t.indexOf(i) === -1 && t.push(i),
          e);
    }
    function wp(e, t, n, r, i) {
      switch (t) {
        case `focusin`:
          return ((hp = Cp(hp, e, t, n, r, i)), !0);
        case `dragenter`:
          return ((gp = Cp(gp, e, t, n, r, i)), !0);
        case `mouseover`:
          return ((_p = Cp(_p, e, t, n, r, i)), !0);
        case `pointerover`:
          var a = i.pointerId;
          return (vp.set(a, Cp(vp.get(a) || null, e, t, n, r, i)), !0);
        case `gotpointercapture`:
          return (
            (a = i.pointerId),
            yp.set(a, Cp(yp.get(a) || null, e, t, n, r, i)),
            !0
          );
      }
      return !1;
    }
    function Tp(e) {
      var t = xt(e.target);
      if (t !== null) {
        var n = s(t);
        if (n !== null) {
          if (((t = n.tag), t === 13)) {
            if (((t = c(n)), t !== null)) {
              ((e.blockedOn = t),
                ut(e.priority, function () {
                  ap(n);
                }));
              return;
            }
          } else if (t === 31) {
            if (((t = l(n)), t !== null)) {
              ((e.blockedOn = t),
                ut(e.priority, function () {
                  ap(n);
                }));
              return;
            }
          } else if (
            t === 3 &&
            n.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Ep(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length;) {
        var n = up(e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          ((sn = r), n.target.dispatchEvent(r), (sn = null));
        } else return ((t = St(n)), t !== null && ip(t), (e.blockedOn = n), !1);
        t.shift();
      }
      return !0;
    }
    function Dp(e, t, n) {
      Ep(e) && n.delete(t);
    }
    function Op() {
      ((mp = !1),
        hp !== null && Ep(hp) && (hp = null),
        gp !== null && Ep(gp) && (gp = null),
        _p !== null && Ep(_p) && (_p = null),
        vp.forEach(Dp),
        yp.forEach(Dp));
    }
    function kp(e, t) {
      e.blockedOn === t &&
        ((e.blockedOn = null),
        mp ||
          ((mp = !0),
          n.unstable_scheduleCallback(n.unstable_NormalPriority, Op)));
    }
    var Ap = null;
    function jp(e) {
      Ap !== e &&
        ((Ap = e),
        n.unstable_scheduleCallback(n.unstable_NormalPriority, function () {
          Ap === e && (Ap = null);
          for (var t = 0; t < e.length; t += 3) {
            var n = e[t],
              r = e[t + 1],
              i = e[t + 2];
            if (typeof r != `function`) {
              if (fp(r || n) === null) continue;
              break;
            }
            var a = St(n);
            a !== null &&
              (e.splice(t, 3),
              (t -= 3),
              Os(
                a,
                { pending: !0, data: i, method: n.method, action: r },
                r,
                i,
              ));
          }
        }));
    }
    function Mp(e) {
      function t(t) {
        return kp(t, e);
      }
      (hp !== null && kp(hp, e),
        gp !== null && kp(gp, e),
        _p !== null && kp(_p, e),
        vp.forEach(t),
        yp.forEach(t));
      for (var n = 0; n < bp.length; n++) {
        var r = bp[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
      for (; 0 < bp.length && ((n = bp[0]), n.blockedOn === null);)
        (Tp(n), n.blockedOn === null && bp.shift());
      if (((n = (e.ownerDocument || e).$$reactFormReplay), n != null))
        for (r = 0; r < n.length; r += 3) {
          var i = n[r],
            a = n[r + 1],
            o = i[pt] || null;
          if (typeof a == `function`) o || jp(n);
          else if (o) {
            var s = null;
            if (a && a.hasAttribute(`formAction`)) {
              if (((i = a), (o = a[pt] || null))) s = o.formAction;
              else if (fp(i) !== null) continue;
            } else s = o.action;
            (typeof s == `function`
              ? (n[r + 1] = s)
              : (n.splice(r, 3), (r -= 3)),
              jp(n));
          }
        }
    }
    function Np() {
      function e(e) {
        e.canIntercept &&
          e.info === `react-transition` &&
          e.intercept({
            handler: function () {
              return new Promise(function (e) {
                return (i = e);
              });
            },
            focusReset: `manual`,
            scroll: `manual`,
          });
      }
      function t() {
        (i !== null && (i(), (i = null)), r || setTimeout(n, 20));
      }
      function n() {
        if (!r && !navigation.transition) {
          var e = navigation.currentEntry;
          e &&
            e.url != null &&
            navigation.navigate(e.url, {
              state: e.getState(),
              info: `react-transition`,
              history: `replace`,
            });
        }
      }
      if (typeof navigation == `object`) {
        var r = !1,
          i = null;
        return (
          navigation.addEventListener(`navigate`, e),
          navigation.addEventListener(`navigatesuccess`, t),
          navigation.addEventListener(`navigateerror`, t),
          setTimeout(n, 100),
          function () {
            ((r = !0),
              navigation.removeEventListener(`navigate`, e),
              navigation.removeEventListener(`navigatesuccess`, t),
              navigation.removeEventListener(`navigateerror`, t),
              i !== null && (i(), (i = null)));
          }
        );
      }
    }
    function Pp(e) {
      this._internalRoot = e;
    }
    ((Fp.prototype.render = Pp.prototype.render =
      function (e) {
        var t = this._internalRoot;
        if (t === null) throw Error(a(409));
        var n = t.current;
        tp(n, hu(), e, t, null, null);
      }),
      (Fp.prototype.unmount = Pp.prototype.unmount =
        function () {
          var e = this._internalRoot;
          if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            (tp(e.current, 2, null, e, null, null), Su(), (t[mt] = null));
          }
        }));
    function Fp(e) {
      this._internalRoot = e;
    }
    Fp.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = lt();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < bp.length && t !== 0 && t < bp[n].priority; n++);
        (bp.splice(n, 0, e), n === 0 && Tp(e));
      }
    };
    var Ip = r.version;
    if (Ip !== `19.2.9`) throw Error(a(527, Ip, `19.2.9`));
    D.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == `function`
          ? Error(a(188))
          : ((e = Object.keys(e).join(`,`)), Error(a(268, e)));
      return (
        (e = d(t)),
        (e = e === null ? null : f(e)),
        (e = e === null ? null : e.stateNode),
        e
      );
    };
    var Lp = {
      bundleType: 0,
      version: `19.2.9`,
      rendererPackageName: `react-dom`,
      currentDispatcherRef: E,
      reconcilerVersion: `19.2.9`,
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var Rp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Rp.isDisabled && Rp.supportsFiber)
        try {
          ((Ve = Rp.inject(Lp)), (He = Rp));
        } catch {}
    }
    t.createRoot = function (e, t) {
      if (!o(e)) throw Error(a(299));
      var n = !1,
        r = ``,
        i = Xs,
        s = Zs,
        c = Qs;
      return (
        t != null &&
          (!0 === t.unstable_strictMode && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (i = t.onUncaughtError),
          t.onCaughtError !== void 0 && (s = t.onCaughtError),
          t.onRecoverableError !== void 0 && (c = t.onRecoverableError)),
        (t = $f(e, 1, !1, null, null, n, r, null, i, s, c, Np)),
        (e[mt] = t.current),
        xd(e),
        new Pp(t)
      );
    };
  }),
  Vp = a(
    v((e, t) => {
      function n() {
        if (
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
        )
          try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
          } catch (e) {
            console.error(e);
          }
      }
      (n(), (t.exports = Bp()));
    })(),
  ),
  Hp = class {
    Init() {
      Vp.createRoot(document.getElementById(`react_root`)).render(
        I.createElement(Lp, { app: this }),
      );
    }
  },
  Up = v((e, t) => {
    t.exports = function (e, t) {
      return function () {
        for (var n = Array(arguments.length), r = 0; r < n.length; r++)
          n[r] = arguments[r];
        return e.apply(t, n);
      };
    };
  }),
  Wp = v((e, t) => {
    var n = Up(),
      r = Object.prototype.toString,
      i = (function (e) {
        return function (t) {
          var n = r.call(t);
          return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
        };
      })(Object.create(null));
    function a(e) {
      return (
        (e = e.toLowerCase()),
        function (t) {
          return i(t) === e;
        }
      );
    }
    function o(e) {
      return Array.isArray(e);
    }
    function s(e) {
      return e === void 0;
    }
    function c(e) {
      return (
        e !== null &&
        !s(e) &&
        e.constructor !== null &&
        !s(e.constructor) &&
        typeof e.constructor.isBuffer == `function` &&
        e.constructor.isBuffer(e)
      );
    }
    var l = a(`ArrayBuffer`);
    function u(e) {
      return typeof ArrayBuffer < `u` && ArrayBuffer.isView
        ? ArrayBuffer.isView(e)
        : e && e.buffer && l(e.buffer);
    }
    function d(e) {
      return typeof e == `string`;
    }
    function f(e) {
      return typeof e == `number`;
    }
    function p(e) {
      return typeof e == `object` && !!e;
    }
    function m(e) {
      if (i(e) !== `object`) return !1;
      var t = Object.getPrototypeOf(e);
      return t === null || t === Object.prototype;
    }
    var h = a(`Date`),
      g = a(`File`),
      _ = a(`Blob`),
      v = a(`FileList`);
    function y(e) {
      return r.call(e) === `[object Function]`;
    }
    function b(e) {
      return p(e) && y(e.pipe);
    }
    function x(e) {
      var t = `[object FormData]`;
      return (
        e &&
        ((typeof FormData == `function` && e instanceof FormData) ||
          r.call(e) === t ||
          (y(e.toString) && e.toString() === t))
      );
    }
    var S = a(`URLSearchParams`);
    function ee(e) {
      return e.trim ? e.trim() : e.replace(/^\s+|\s+$/g, ``);
    }
    function te() {
      return typeof navigator < `u` &&
        (navigator.product === `ReactNative` ||
          navigator.product === `NativeScript` ||
          navigator.product === `NS`)
        ? !1
        : typeof window < `u` && typeof document < `u`;
    }
    function C(e, t) {
      if (e != null) {
        if ((typeof e != `object` && (e = [e]), o(e)))
          for (var n = 0, r = e.length; n < r; n++) t.call(null, e[n], n, e);
        else
          for (var i in e)
            Object.prototype.hasOwnProperty.call(e, i) &&
              t.call(null, e[i], i, e);
      }
    }
    function w() {
      var e = {};
      function t(t, n) {
        e[n] =
          m(e[n]) && m(t) ? w(e[n], t) : m(t) ? w({}, t) : o(t) ? t.slice() : t;
      }
      for (var n = 0, r = arguments.length; n < r; n++) C(arguments[n], t);
      return e;
    }
    function T(e, t, r) {
      return (
        C(t, function (t, i) {
          e[i] = r && typeof t == `function` ? n(t, r) : t;
        }),
        e
      );
    }
    function ne(e) {
      return (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e);
    }
    function re(e, t, n, r) {
      ((e.prototype = Object.create(t.prototype, r)),
        (e.prototype.constructor = e),
        n && Object.assign(e.prototype, n));
    }
    function ie(e, t, n) {
      var r,
        i,
        a,
        o = {};
      t ||= {};
      do {
        for (r = Object.getOwnPropertyNames(e), i = r.length; i-- > 0;)
          ((a = r[i]), o[a] || ((t[a] = e[a]), (o[a] = !0)));
        e = Object.getPrototypeOf(e);
      } while (e && (!n || n(e, t)) && e !== Object.prototype);
      return t;
    }
    function ae(e, t, n) {
      ((e = String(e)),
        (n === void 0 || n > e.length) && (n = e.length),
        (n -= t.length));
      var r = e.indexOf(t, n);
      return r !== -1 && r === n;
    }
    function oe(e) {
      if (!e) return null;
      var t = e.length;
      if (s(t)) return null;
      for (var n = Array(t); t-- > 0;) n[t] = e[t];
      return n;
    }
    t.exports = {
      isArray: o,
      isArrayBuffer: l,
      isBuffer: c,
      isFormData: x,
      isArrayBufferView: u,
      isString: d,
      isNumber: f,
      isObject: p,
      isPlainObject: m,
      isUndefined: s,
      isDate: h,
      isFile: g,
      isBlob: _,
      isFunction: y,
      isStream: b,
      isURLSearchParams: S,
      isStandardBrowserEnv: te,
      forEach: C,
      merge: w,
      extend: T,
      trim: ee,
      stripBOM: ne,
      inherits: re,
      toFlatObject: ie,
      kindOf: i,
      kindOfTest: a,
      endsWith: ae,
      toArray: oe,
      isTypedArray: (function (e) {
        return function (t) {
          return e && t instanceof e;
        };
      })(typeof Uint8Array < `u` && Object.getPrototypeOf(Uint8Array)),
      isFileList: v,
    };
  }),
  Gp = v((e, t) => {
    var n = Wp();
    function r(e) {
      return encodeURIComponent(e)
        .replace(/%3A/gi, `:`)
        .replace(/%24/g, `$`)
        .replace(/%2C/gi, `,`)
        .replace(/%20/g, `+`)
        .replace(/%5B/gi, `[`)
        .replace(/%5D/gi, `]`);
    }
    t.exports = function (e, t, i) {
      if (!t) return e;
      var a;
      if (i) a = i(t);
      else if (n.isURLSearchParams(t)) a = t.toString();
      else {
        var o = [];
        (n.forEach(t, function (e, t) {
          e != null &&
            (n.isArray(e) ? (t += `[]`) : (e = [e]),
            n.forEach(e, function (e) {
              (n.isDate(e)
                ? (e = e.toISOString())
                : n.isObject(e) && (e = JSON.stringify(e)),
                o.push(r(t) + `=` + r(e)));
            }));
        }),
          (a = o.join(`&`)));
      }
      if (a) {
        var s = e.indexOf(`#`);
        (s !== -1 && (e = e.slice(0, s)),
          (e += (e.indexOf(`?`) === -1 ? `?` : `&`) + a));
      }
      return e;
    };
  }),
  Kp = v((e, t) => {
    var n = Wp();
    function r() {
      this.handlers = [];
    }
    ((r.prototype.use = function (e, t, n) {
      return (
        this.handlers.push({
          fulfilled: e,
          rejected: t,
          synchronous: n ? n.synchronous : !1,
          runWhen: n ? n.runWhen : null,
        }),
        this.handlers.length - 1
      );
    }),
      (r.prototype.eject = function (e) {
        this.handlers[e] && (this.handlers[e] = null);
      }),
      (r.prototype.forEach = function (e) {
        n.forEach(this.handlers, function (t) {
          t !== null && e(t);
        });
      }),
      (t.exports = r));
  }),
  qp = v((e, t) => {
    var n = Wp();
    t.exports = function (e, t) {
      n.forEach(e, function (n, r) {
        r !== t &&
          r.toUpperCase() === t.toUpperCase() &&
          ((e[t] = n), delete e[r]);
      });
    };
  }),
  Jp = v((e, t) => {
    var n = Wp();
    function r(e, t, n, r, i) {
      (Error.call(this),
        (this.message = e),
        (this.name = `AxiosError`),
        t && (this.code = t),
        n && (this.config = n),
        r && (this.request = r),
        i && (this.response = i));
    }
    n.inherits(r, Error, {
      toJSON: function () {
        return {
          message: this.message,
          name: this.name,
          description: this.description,
          number: this.number,
          fileName: this.fileName,
          lineNumber: this.lineNumber,
          columnNumber: this.columnNumber,
          stack: this.stack,
          config: this.config,
          code: this.code,
          status:
            this.response && this.response.status ? this.response.status : null,
        };
      },
    });
    var i = r.prototype,
      a = {};
    ([
      `ERR_BAD_OPTION_VALUE`,
      `ERR_BAD_OPTION`,
      `ECONNABORTED`,
      `ETIMEDOUT`,
      `ERR_NETWORK`,
      `ERR_FR_TOO_MANY_REDIRECTS`,
      `ERR_DEPRECATED`,
      `ERR_BAD_RESPONSE`,
      `ERR_BAD_REQUEST`,
      `ERR_CANCELED`,
    ].forEach(function (e) {
      a[e] = { value: e };
    }),
      Object.defineProperties(r, a),
      Object.defineProperty(i, "isAxiosError", { value: !0 }),
      (r.from = function (e, t, a, o, s, c) {
        var l = Object.create(i);
        return (
          n.toFlatObject(e, l, function (e) {
            return e !== Error.prototype;
          }),
          r.call(l, e.message, t, a, o, s),
          (l.name = e.name),
          c && Object.assign(l, c),
          l
        );
      }),
      (t.exports = r));
  }),
  Yp = v((e, t) => {
    t.exports = {
      silentJSONParsing: !0,
      forcedJSONParsing: !0,
      clarifyTimeoutError: !1,
    };
  }),
  Xp = v((e, t) => {
    var n = Wp();
    function r(e, t) {
      t ||= new FormData();
      var r = [];
      function i(e) {
        return e === null
          ? ``
          : n.isDate(e)
            ? e.toISOString()
            : n.isArrayBuffer(e) || n.isTypedArray(e)
              ? typeof Blob == `function`
                ? new Blob([e])
                : Buffer.from(e)
              : e;
      }
      function a(e, o) {
        if (n.isPlainObject(e) || n.isArray(e)) {
          if (r.indexOf(e) !== -1)
            throw Error(`Circular reference detected in ` + o);
          (r.push(e),
            n.forEach(e, function (e, r) {
              if (!n.isUndefined(e)) {
                var s = o ? o + `.` + r : r,
                  c;
                if (e && !o && typeof e == `object`) {
                  if (n.endsWith(r, `{}`)) e = JSON.stringify(e);
                  else if (n.endsWith(r, `[]`) && (c = n.toArray(e))) {
                    c.forEach(function (e) {
                      !n.isUndefined(e) && t.append(s, i(e));
                    });
                    return;
                  }
                }
                a(e, s);
              }
            }),
            r.pop());
        } else t.append(o, i(e));
      }
      return (a(e), t);
    }
    t.exports = r;
  }),
  Zp = v((e, t) => {
    var n = Jp();
    t.exports = function (e, t, r) {
      var i = r.config.validateStatus;
      !r.status || !i || i(r.status)
        ? e(r)
        : t(
            new n(
              `Request failed with status code ` + r.status,
              [n.ERR_BAD_REQUEST, n.ERR_BAD_RESPONSE][
                Math.floor(r.status / 100) - 4
              ],
              r.config,
              r.request,
              r,
            ),
          );
    };
  }),
  Qp = v((e, t) => {
    var n = Wp();
    t.exports = n.isStandardBrowserEnv()
      ? (function () {
          return {
            write: function (e, t, r, i, a, o) {
              var s = [];
              (s.push(e + `=` + encodeURIComponent(t)),
                n.isNumber(r) && s.push(`expires=` + new Date(r).toGMTString()),
                n.isString(i) && s.push(`path=` + i),
                n.isString(a) && s.push(`domain=` + a),
                o === !0 && s.push(`secure`),
                (document.cookie = s.join(`; `)));
            },
            read: function (e) {
              var t = document.cookie.match(
                RegExp(`(^|;\\s*)(` + e + `)=([^;]*)`),
              );
              return t ? decodeURIComponent(t[3]) : null;
            },
            remove: function (e) {
              this.write(e, ``, Date.now() - 864e5);
            },
          };
        })()
      : (function () {
          return {
            write: function () {},
            read: function () {
              return null;
            },
            remove: function () {},
          };
        })();
  }),
  $p = v((e, t) => {
    t.exports = function (e) {
      return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
    };
  }),
  em = v((e, t) => {
    t.exports = function (e, t) {
      return t ? e.replace(/\/+$/, ``) + `/` + t.replace(/^\/+/, ``) : e;
    };
  }),
  tm = v((e, t) => {
    var n = $p(),
      r = em();
    t.exports = function (e, t) {
      return e && !n(t) ? r(e, t) : t;
    };
  }),
  nm = v((e, t) => {
    var n = Wp(),
      r = [
        `age`,
        `authorization`,
        `content-length`,
        `content-type`,
        `etag`,
        `expires`,
        `from`,
        `host`,
        `if-modified-since`,
        `if-unmodified-since`,
        `last-modified`,
        `location`,
        `max-forwards`,
        `proxy-authorization`,
        `referer`,
        `retry-after`,
        `user-agent`,
      ];
    t.exports = function (e) {
      var t = {},
        i,
        a,
        o;
      return (
        e &&
          n.forEach(
            e.split(`
`),
            function (e) {
              if (
                ((o = e.indexOf(`:`)),
                (i = n.trim(e.substr(0, o)).toLowerCase()),
                (a = n.trim(e.substr(o + 1))),
                i)
              ) {
                if (t[i] && r.indexOf(i) >= 0) return;
                i === `set-cookie`
                  ? (t[i] = (t[i] ? t[i] : []).concat([a]))
                  : (t[i] = t[i] ? t[i] + `, ` + a : a);
              }
            },
          ),
        t
      );
    };
  }),
  rm = v((e, t) => {
    var n = Wp();
    t.exports = n.isStandardBrowserEnv()
      ? (function () {
          var e = /(msie|trident)/i.test(navigator.userAgent),
            t = document.createElement(`a`),
            r;
          function i(n) {
            var r = n;
            return (
              e && (t.setAttribute(`href`, r), (r = t.href)),
              t.setAttribute(`href`, r),
              {
                href: t.href,
                protocol: t.protocol ? t.protocol.replace(/:$/, ``) : ``,
                host: t.host,
                search: t.search ? t.search.replace(/^\?/, ``) : ``,
                hash: t.hash ? t.hash.replace(/^#/, ``) : ``,
                hostname: t.hostname,
                port: t.port,
                pathname:
                  t.pathname.charAt(0) === `/` ? t.pathname : `/` + t.pathname,
              }
            );
          }
          return (
            (r = i(window.location.href)),
            function (e) {
              var t = n.isString(e) ? i(e) : e;
              return t.protocol === r.protocol && t.host === r.host;
            }
          );
        })()
      : (function () {
          return function () {
            return !0;
          };
        })();
  }),
  im = v((e, t) => {
    var n = Jp(),
      r = Wp();
    function i(e) {
      (n.call(this, e ?? `canceled`, n.ERR_CANCELED),
        (this.name = `CanceledError`));
    }
    (r.inherits(i, n, { __CANCEL__: !0 }), (t.exports = i));
  }),
  am = v((e, t) => {
    t.exports = function (e) {
      var t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
      return (t && t[1]) || ``;
    };
  }),
  om = v((e, t) => {
    var n = Wp(),
      r = Zp(),
      i = Qp(),
      a = Gp(),
      o = tm(),
      s = nm(),
      c = rm(),
      l = Yp(),
      u = Jp(),
      d = im(),
      f = am();
    t.exports = function (e) {
      return new Promise(function (t, p) {
        var m = e.data,
          h = e.headers,
          g = e.responseType,
          _;
        function v() {
          (e.cancelToken && e.cancelToken.unsubscribe(_),
            e.signal && e.signal.removeEventListener(`abort`, _));
        }
        n.isFormData(m) && n.isStandardBrowserEnv() && delete h[`Content-Type`];
        var y = new XMLHttpRequest();
        if (e.auth) {
          var b = e.auth.username || ``,
            x = e.auth.password
              ? unescape(encodeURIComponent(e.auth.password))
              : ``;
          h.Authorization = `Basic ` + btoa(b + `:` + x);
        }
        var S = o(e.baseURL, e.url);
        (y.open(e.method.toUpperCase(), a(S, e.params, e.paramsSerializer), !0),
          (y.timeout = e.timeout));
        function ee() {
          if (y) {
            var n =
              `getAllResponseHeaders` in y
                ? s(y.getAllResponseHeaders())
                : null;
            (r(
              function (e) {
                (t(e), v());
              },
              function (e) {
                (p(e), v());
              },
              {
                data:
                  !g || g === `text` || g === `json`
                    ? y.responseText
                    : y.response,
                status: y.status,
                statusText: y.statusText,
                headers: n,
                config: e,
                request: y,
              },
            ),
              (y = null));
          }
        }
        if (
          (`onloadend` in y
            ? (y.onloadend = ee)
            : (y.onreadystatechange = function () {
                y &&
                  y.readyState === 4 &&
                  (y.status !== 0 ||
                    (y.responseURL && y.responseURL.indexOf(`file:`) === 0)) &&
                  setTimeout(ee);
              }),
          (y.onabort = function () {
            y &&= (p(new u(`Request aborted`, u.ECONNABORTED, e, y)), null);
          }),
          (y.onerror = function () {
            (p(new u(`Network Error`, u.ERR_NETWORK, e, y, y)), (y = null));
          }),
          (y.ontimeout = function () {
            var t = e.timeout
                ? `timeout of ` + e.timeout + `ms exceeded`
                : `timeout exceeded`,
              n = e.transitional || l;
            (e.timeoutErrorMessage && (t = e.timeoutErrorMessage),
              p(
                new u(
                  t,
                  n.clarifyTimeoutError ? u.ETIMEDOUT : u.ECONNABORTED,
                  e,
                  y,
                ),
              ),
              (y = null));
          }),
          n.isStandardBrowserEnv())
        ) {
          var te =
            (e.withCredentials || c(S)) && e.xsrfCookieName
              ? i.read(e.xsrfCookieName)
              : void 0;
          te && (h[e.xsrfHeaderName] = te);
        }
        (`setRequestHeader` in y &&
          n.forEach(h, function (e, t) {
            m === void 0 && t.toLowerCase() === `content-type`
              ? delete h[t]
              : y.setRequestHeader(t, e);
          }),
          n.isUndefined(e.withCredentials) ||
            (y.withCredentials = !!e.withCredentials),
          g && g !== `json` && (y.responseType = e.responseType),
          typeof e.onDownloadProgress == `function` &&
            y.addEventListener(`progress`, e.onDownloadProgress),
          typeof e.onUploadProgress == `function` &&
            y.upload &&
            y.upload.addEventListener(`progress`, e.onUploadProgress),
          (e.cancelToken || e.signal) &&
            ((_ = function (e) {
              y &&= (p(!e || (e && e.type) ? new d() : e), y.abort(), null);
            }),
            e.cancelToken && e.cancelToken.subscribe(_),
            e.signal &&
              (e.signal.aborted ? _() : e.signal.addEventListener(`abort`, _))),
          (m ||= null));
        var C = f(S);
        C && [`http`, `https`, `file`].indexOf(C) === -1
          ? p(new u(`Unsupported protocol ` + C + `:`, u.ERR_BAD_REQUEST, e))
          : y.send(m);
      });
    };
  }),
  sm = v((e, t) => {
    t.exports = null;
  }),
  cm = v((e, t) => {
    var n = Wp(),
      r = qp(),
      i = Jp(),
      a = Yp(),
      o = Xp(),
      s = { "Content-Type": `application/x-www-form-urlencoded` };
    function c(e, t) {
      !n.isUndefined(e) &&
        n.isUndefined(e[`Content-Type`]) &&
        (e[`Content-Type`] = t);
    }
    function l() {
      var e;
      return (
        (typeof XMLHttpRequest < `u` ||
          (typeof process < `u` &&
            Object.prototype.toString.call(process) === `[object process]`)) &&
          (e = om()),
        e
      );
    }
    function u(e, t, r) {
      if (n.isString(e))
        try {
          return ((t || JSON.parse)(e), n.trim(e));
        } catch (e) {
          if (e.name !== `SyntaxError`) throw e;
        }
      return (r || JSON.stringify)(e);
    }
    var d = {
      transitional: a,
      adapter: l(),
      transformRequest: [
        function (e, t) {
          if (
            (r(t, `Accept`),
            r(t, `Content-Type`),
            n.isFormData(e) ||
              n.isArrayBuffer(e) ||
              n.isBuffer(e) ||
              n.isStream(e) ||
              n.isFile(e) ||
              n.isBlob(e))
          )
            return e;
          if (n.isArrayBufferView(e)) return e.buffer;
          if (n.isURLSearchParams(e))
            return (
              c(t, `application/x-www-form-urlencoded;charset=utf-8`),
              e.toString()
            );
          var i = n.isObject(e),
            a = t && t[`Content-Type`],
            s;
          if ((s = n.isFileList(e)) || (i && a === `multipart/form-data`)) {
            var l = this.env && this.env.FormData;
            return o(s ? { "files[]": e } : e, l && new l());
          }
          return i || a === `application/json`
            ? (c(t, `application/json`), u(e))
            : e;
        },
      ],
      transformResponse: [
        function (e) {
          var t = this.transitional || d.transitional,
            r = t && t.silentJSONParsing,
            a = t && t.forcedJSONParsing,
            o = !r && this.responseType === `json`;
          if (o || (a && n.isString(e) && e.length))
            try {
              return JSON.parse(e);
            } catch (e) {
              if (o)
                throw e.name === `SyntaxError`
                  ? i.from(e, i.ERR_BAD_RESPONSE, this, null, this.response)
                  : e;
            }
          return e;
        },
      ],
      timeout: 0,
      xsrfCookieName: `XSRF-TOKEN`,
      xsrfHeaderName: `X-XSRF-TOKEN`,
      maxContentLength: -1,
      maxBodyLength: -1,
      env: { FormData: sm() },
      validateStatus: function (e) {
        return e >= 200 && e < 300;
      },
      headers: { common: { Accept: `application/json, text/plain, */*` } },
    };
    (n.forEach([`delete`, `get`, `head`], function (e) {
      d.headers[e] = {};
    }),
      n.forEach([`post`, `put`, `patch`], function (e) {
        d.headers[e] = n.merge(s);
      }),
      (t.exports = d));
  }),
  lm = v((e, t) => {
    var n = Wp(),
      r = cm();
    t.exports = function (e, t, i) {
      var a = this || r;
      return (
        n.forEach(i, function (n) {
          e = n.call(a, e, t);
        }),
        e
      );
    };
  }),
  um = v((e, t) => {
    t.exports = function (e) {
      return !!(e && e.__CANCEL__);
    };
  }),
  dm = v((e, t) => {
    var n = Wp(),
      r = lm(),
      i = um(),
      a = cm(),
      o = im();
    function s(e) {
      if (
        (e.cancelToken && e.cancelToken.throwIfRequested(),
        e.signal && e.signal.aborted)
      )
        throw new o();
    }
    t.exports = function (e) {
      return (
        s(e),
        (e.headers = e.headers || {}),
        (e.data = r.call(e, e.data, e.headers, e.transformRequest)),
        (e.headers = n.merge(
          e.headers.common || {},
          e.headers[e.method] || {},
          e.headers,
        )),
        n.forEach(
          [`delete`, `get`, `head`, `post`, `put`, `patch`, `common`],
          function (t) {
            delete e.headers[t];
          },
        ),
        (e.adapter || a.adapter)(e).then(
          function (t) {
            return (
              s(e),
              (t.data = r.call(e, t.data, t.headers, e.transformResponse)),
              t
            );
          },
          function (t) {
            return (
              i(t) ||
                (s(e),
                t &&
                  t.response &&
                  (t.response.data = r.call(
                    e,
                    t.response.data,
                    t.response.headers,
                    e.transformResponse,
                  ))),
              Promise.reject(t)
            );
          },
        )
      );
    };
  }),
  fm = v((e, t) => {
    var n = Wp();
    t.exports = function (e, t) {
      t ||= {};
      var r = {};
      function i(e, t) {
        return n.isPlainObject(e) && n.isPlainObject(t)
          ? n.merge(e, t)
          : n.isPlainObject(t)
            ? n.merge({}, t)
            : n.isArray(t)
              ? t.slice()
              : t;
      }
      function a(r) {
        if (!n.isUndefined(t[r])) return i(e[r], t[r]);
        if (!n.isUndefined(e[r])) return i(void 0, e[r]);
      }
      function o(e) {
        if (!n.isUndefined(t[e])) return i(void 0, t[e]);
      }
      function s(r) {
        if (!n.isUndefined(t[r])) return i(void 0, t[r]);
        if (!n.isUndefined(e[r])) return i(void 0, e[r]);
      }
      function c(n) {
        if (n in t) return i(e[n], t[n]);
        if (n in e) return i(void 0, e[n]);
      }
      var l = {
        url: o,
        method: o,
        data: o,
        baseURL: s,
        transformRequest: s,
        transformResponse: s,
        paramsSerializer: s,
        timeout: s,
        timeoutMessage: s,
        withCredentials: s,
        adapter: s,
        responseType: s,
        xsrfCookieName: s,
        xsrfHeaderName: s,
        onUploadProgress: s,
        onDownloadProgress: s,
        decompress: s,
        maxContentLength: s,
        maxBodyLength: s,
        beforeRedirect: s,
        transport: s,
        httpAgent: s,
        httpsAgent: s,
        cancelToken: s,
        socketPath: s,
        responseEncoding: s,
        validateStatus: c,
      };
      return (
        n.forEach(Object.keys(e).concat(Object.keys(t)), function (e) {
          var t = l[e] || a,
            i = t(e);
          (n.isUndefined(i) && t !== c) || (r[e] = i);
        }),
        r
      );
    };
  }),
  pm = v((e, t) => {
    t.exports = { version: `0.27.2` };
  }),
  mm = v((e, t) => {
    var n = pm().version,
      r = Jp(),
      i = {};
    [`object`, `boolean`, `number`, `function`, `string`, `symbol`].forEach(
      function (e, t) {
        i[e] = function (n) {
          return typeof n === e || `a` + (t < 1 ? `n ` : ` `) + e;
        };
      },
    );
    var a = {};
    i.transitional = function (e, t, i) {
      function o(e, t) {
        return (
          `[Axios v` +
          n +
          `] Transitional option '` +
          e +
          `'` +
          t +
          (i ? `. ` + i : ``)
        );
      }
      return function (n, i, s) {
        if (e === !1)
          throw new r(
            o(i, ` has been removed` + (t ? ` in ` + t : ``)),
            r.ERR_DEPRECATED,
          );
        return (
          t &&
            !a[i] &&
            ((a[i] = !0),
            console.warn(
              o(
                i,
                ` has been deprecated since v` +
                  t +
                  ` and will be removed in the near future`,
              ),
            )),
          !e || e(n, i, s)
        );
      };
    };
    function o(e, t, n) {
      if (typeof e != `object`)
        throw new r(`options must be an object`, r.ERR_BAD_OPTION_VALUE);
      for (var i = Object.keys(e), a = i.length; a-- > 0;) {
        var o = i[a],
          s = t[o];
        if (s) {
          var c = e[o],
            l = c === void 0 || s(c, o, e);
          if (l !== !0)
            throw new r(
              `option ` + o + ` must be ` + l,
              r.ERR_BAD_OPTION_VALUE,
            );
        } else if (n !== !0)
          throw new r(`Unknown option ` + o, r.ERR_BAD_OPTION);
      }
    }
    t.exports = { assertOptions: o, validators: i };
  }),
  hm = v((e, t) => {
    var n = Wp(),
      r = Gp(),
      i = Kp(),
      a = dm(),
      o = fm(),
      s = tm(),
      c = mm(),
      l = c.validators;
    function u(e) {
      ((this.defaults = e),
        (this.interceptors = { request: new i(), response: new i() }));
    }
    ((u.prototype.request = function (e, t) {
      (typeof e == `string` ? ((t ||= {}), (t.url = e)) : (t = e || {}),
        (t = o(this.defaults, t)),
        t.method
          ? (t.method = t.method.toLowerCase())
          : this.defaults.method
            ? (t.method = this.defaults.method.toLowerCase())
            : (t.method = `get`));
      var n = t.transitional;
      n !== void 0 &&
        c.assertOptions(
          n,
          {
            silentJSONParsing: l.transitional(l.boolean),
            forcedJSONParsing: l.transitional(l.boolean),
            clarifyTimeoutError: l.transitional(l.boolean),
          },
          !1,
        );
      var r = [],
        i = !0;
      this.interceptors.request.forEach(function (e) {
        (typeof e.runWhen != `function` || e.runWhen(t) !== !1) &&
          ((i &&= e.synchronous), r.unshift(e.fulfilled, e.rejected));
      });
      var s = [];
      this.interceptors.response.forEach(function (e) {
        s.push(e.fulfilled, e.rejected);
      });
      var u;
      if (!i) {
        var d = [a, void 0];
        for (
          Array.prototype.unshift.apply(d, r),
            d = d.concat(s),
            u = Promise.resolve(t);
          d.length;
        )
          u = u.then(d.shift(), d.shift());
        return u;
      }
      for (var f = t; r.length;) {
        var p = r.shift(),
          m = r.shift();
        try {
          f = p(f);
        } catch (e) {
          m(e);
          break;
        }
      }
      try {
        u = a(f);
      } catch (e) {
        return Promise.reject(e);
      }
      for (; s.length;) u = u.then(s.shift(), s.shift());
      return u;
    }),
      (u.prototype.getUri = function (e) {
        return (
          (e = o(this.defaults, e)),
          r(s(e.baseURL, e.url), e.params, e.paramsSerializer)
        );
      }),
      n.forEach([`delete`, `get`, `head`, `options`], function (e) {
        u.prototype[e] = function (t, n) {
          return this.request(
            o(n || {}, { method: e, url: t, data: (n || {}).data }),
          );
        };
      }),
      n.forEach([`post`, `put`, `patch`], function (e) {
        function t(t) {
          return function (n, r, i) {
            return this.request(
              o(i || {}, {
                method: e,
                headers: t ? { "Content-Type": `multipart/form-data` } : {},
                url: n,
                data: r,
              }),
            );
          };
        }
        ((u.prototype[e] = t()), (u.prototype[e + `Form`] = t(!0)));
      }),
      (t.exports = u));
  }),
  gm = v((e, t) => {
    var n = im();
    function r(e) {
      if (typeof e != `function`)
        throw TypeError(`executor must be a function.`);
      var t;
      this.promise = new Promise(function (e) {
        t = e;
      });
      var r = this;
      (this.promise.then(function (e) {
        if (r._listeners) {
          var t,
            n = r._listeners.length;
          for (t = 0; t < n; t++) r._listeners[t](e);
          r._listeners = null;
        }
      }),
        (this.promise.then = function (e) {
          var t,
            n = new Promise(function (e) {
              (r.subscribe(e), (t = e));
            }).then(e);
          return (
            (n.cancel = function () {
              r.unsubscribe(t);
            }),
            n
          );
        }),
        e(function (e) {
          r.reason || ((r.reason = new n(e)), t(r.reason));
        }));
    }
    ((r.prototype.throwIfRequested = function () {
      if (this.reason) throw this.reason;
    }),
      (r.prototype.subscribe = function (e) {
        this.reason
          ? e(this.reason)
          : this._listeners
            ? this._listeners.push(e)
            : (this._listeners = [e]);
      }),
      (r.prototype.unsubscribe = function (e) {
        if (this._listeners) {
          var t = this._listeners.indexOf(e);
          t !== -1 && this._listeners.splice(t, 1);
        }
      }),
      (r.source = function () {
        var e;
        return {
          token: new r(function (t) {
            e = t;
          }),
          cancel: e,
        };
      }),
      (t.exports = r));
  }),
  _m = v((e, t) => {
    t.exports = function (e) {
      return function (t) {
        return e.apply(null, t);
      };
    };
  }),
  vm = v((e, t) => {
    var n = Wp();
    t.exports = function (e) {
      return n.isObject(e) && e.isAxiosError === !0;
    };
  }),
  ym = v((e, t) => {
    var n = Wp(),
      r = Up(),
      i = hm(),
      a = fm(),
      o = cm();
    function s(e) {
      var t = new i(e),
        o = r(i.prototype.request, t);
      return (
        n.extend(o, i.prototype, t),
        n.extend(o, t),
        (o.create = function (t) {
          return s(a(e, t));
        }),
        o
      );
    }
    var c = s(o);
    ((c.Axios = i),
      (c.CanceledError = im()),
      (c.CancelToken = gm()),
      (c.isCancel = um()),
      (c.VERSION = pm().version),
      (c.toFormData = Xp()),
      (c.AxiosError = Jp()),
      (c.Cancel = c.CanceledError),
      (c.all = function (e) {
        return Promise.all(e);
      }),
      (c.spread = _m()),
      (c.isAxiosError = vm()),
      (t.exports = c),
      (t.exports.default = c));
  });
(v((e, t) => {
  t.exports = ym();
})(),
  `VALVE_PUBLIC_PATH` in window
    ? (globalThis.__webpack_public_path__ = window.VALVE_PUBLIC_PATH)
    : console.error(
        `VALVE_PUBLIC_PATH not defined; check for a call to CHTMLHelpers::WebpackConfigScriptlet`,
      ),
  Array.from(new Set([123]))[0] !== 123 &&
    console.error(`Should not include prototypejs.`));
var bm = new Hp(),
  xm = [`main`, `oldgods`, `cityneversleeps`];
document.addEventListener(`DOMContentLoaded`, async function () {
  (ne(`application_config`), l(), await Sm(h.LANGUAGE), bm.Init());
});
async function Sm(e) {
  let [t] = await Promise.all([
      Promise.all(
        xm.map((t) =>
          ie(
            Object.assign({
              "../localization/cityneversleeps_english.json": () =>
                f(() => import(`./chunk~0c6408a28e.js`), [], import.meta.url),
              "../localization/main_english.json": () =>
                f(() => import(`./chunk~fbc9faf024.js`), [], import.meta.url),
              "../localization/oldgods_english.json": () =>
                f(() => import(`./chunk~dfe6d2e843.js`), [], import.meta.url),
            }),
            `../localization/${t}_${e}.json`,
            3,
          ),
        ),
      ),
      te.Ready(),
    ]),
    n = {};
  for (let e of t) n = { ...n, ...e };
  let r = x.GetLanguageFallback(e);
  if (r !== e) {
    let e = await Promise.all([
        ...xm.map((e) =>
          ie(
            Object.assign({
              "../localization/cityneversleeps_english.json": () =>
                f(() => import(`./chunk~0c6408a28e.js`), [], import.meta.url),
              "../localization/main_english.json": () =>
                f(() => import(`./chunk~fbc9faf024.js`), [], import.meta.url),
              "../localization/oldgods_english.json": () =>
                f(() => import(`./chunk~dfe6d2e843.js`), [], import.meta.url),
            }),
            `../localization/${e}_${r}.json`,
            3,
          ),
        ),
      ]),
      t = {};
    for (let n of e) t = { ...t, ...n };
    _.InitFromObjects(n, t);
  } else _.InitFromObjects(n, null);
}
export { bm as g_App };
