/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
/* Third-party software licenses can be found at licenses.txt */
import { o as e } from "./chunk~f025431ab0.js";
import { It as t, M as n, dt as r } from "./chunk~01cfc309bf.js";
import { f as i } from "./chunk~4eed35ad1f.js";
import { t as a } from "./chunk~a8caa1e785.js";
import { n as o } from "./chunk~710e3cfd2f.js";
import {
  Ab as s,
  Ax as c,
  Eb as l,
  Ec as u,
  Px as d,
  Qc as f,
  Ro as p,
  St as m,
  Tr as h,
  Tt as g,
  Vo as _,
  al as v,
  bo as y,
  eu as b,
  fo as x,
  io as S,
  jl as C,
  jx as w,
  ts as T,
  vo as E,
  yo as ee,
  yx as te,
} from "./main.js";
var D = e(t());
function ne(e, t) {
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
function O(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ne(Object(n), !0).forEach(function (t) {
          j(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ne(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function k(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function re(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, r.key, r));
  }
}
function A(e, t, n) {
  return (
    t && re(e.prototype, t),
    n && re(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function j(e, t, n) {
  return (
    t in e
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
function M() {
  return (M = Object.assign
    ? Object.assign.bind()
    : function (e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = arguments[t];
          for (var r in n)
            Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
        }
        return e;
      }).apply(this, arguments);
}
function N(e, t) {
  if (typeof t != `function` && t !== null)
    throw TypeError(`Super expression must either be null or a function`);
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && ae(e, t));
}
function ie(e) {
  return (ie = Object.setPrototypeOf
    ? Object.getPrototypeOf.bind()
    : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
}
function ae(e, t) {
  return (ae = Object.setPrototypeOf
    ? Object.setPrototypeOf.bind()
    : function (e, t) {
        return ((e.__proto__ = t), e);
      })(e, t);
}
function oe() {
  if (typeof Reflect > `u` || !Reflect.construct || Reflect.construct.sham)
    return !1;
  if (typeof Proxy == `function`) return !0;
  try {
    return (
      Boolean.prototype.valueOf.call(
        Reflect.construct(Boolean, [], function () {}),
      ),
      !0
    );
  } catch {
    return !1;
  }
}
function se(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = {},
    a = Object.keys(e);
  for (r = 0; r < a.length; r++)
    ((n = a[r]), t.indexOf(n) >= 0 || (i[n] = e[n]));
  return i;
}
function P(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = se(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) >= 0 ||
          (Object.prototype.propertyIsEnumerable.call(e, n) && (i[n] = e[n])));
  }
  return i;
}
function F(e) {
  if (e === void 0)
    throw ReferenceError(
      `this hasn't been initialised - super() hasn't been called`,
    );
  return e;
}
function ce(e, t) {
  if (t && (typeof t == `object` || typeof t == `function`)) return t;
  if (t !== void 0)
    throw TypeError(`Derived constructors may only return object or undefined`);
  return F(e);
}
function I(e) {
  var t = oe();
  return function () {
    var n,
      r = ie(e);
    if (t) {
      var i = ie(this).constructor;
      n = Reflect.construct(r, arguments, i);
    } else n = r.apply(this, arguments);
    return ce(this, n);
  };
}
function le(e) {
  return ue(e) || de(e) || fe(e) || me();
}
function ue(e) {
  if (Array.isArray(e)) return pe(e);
}
function de(e) {
  if (
    (typeof Symbol < `u` && e[Symbol.iterator] != null) ||
    e[`@@iterator`] != null
  )
    return Array.from(e);
}
function fe(e, t) {
  if (e) {
    if (typeof e == `string`) return pe(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? pe(e, t)
          : void 0
    );
  }
}
function pe(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function me() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function he(e, t) {
  return ((t = { exports: {} }), e(t, t.exports), t.exports);
}
function ge() {}
function _e() {}
function L(e) {
  return e
    .map(function (e) {
      return !1 === e ? null : e;
    })
    .join(` `)
    .replace(/\s+/g, ` `)
    .trim();
}
function ve(e, t) {
  return ((100 / e) * t) / t;
}
function ye(e, t) {
  return (100 * e) / t;
}
function R(e) {
  return `${e}%`;
}
function be(e, t, n) {
  if (e === t) return !0;
  var r = W[Ke(e)],
    i = W[Ke(t)];
  return !(!r || r !== i) && r(e, t, n);
}
function xe(e) {
  return function (t, n, r) {
    if (!r) return e(t, n, []);
    for (var i, a = r.length; (i = r[--a]);)
      if (i[0] === t && i[1] === n) return !0;
    return e(t, n, r);
  };
}
function Se(e, t, n) {
  var r = e.length;
  if (r !== t.length) return !1;
  for (n.push([e, t]); r--;) if (!be(e[r], t[r], n)) return !1;
  return !0;
}
function Ce(e, t, n) {
  if (typeof e.equal == `function`) return (n.push([e, t]), e.equal(t, n));
  var r = we(e),
    i = we(t),
    a = r.length;
  if (a !== i.length) return !1;
  for (r.sort(), i.sort(); a--;) if (r[a] !== i[a]) return !1;
  for (n.push([e, t]), a = r.length; a--;) {
    var o = r[a];
    if (!be(e[o], t[o], n)) return !1;
  }
  return !0;
}
function we(e) {
  var t = [];
  for (var n in e) n !== `constructor` && t.push(n);
  return t;
}
function Te(e) {
  return !!e && typeof e == `object`;
}
function Ee(e) {
  var t = Object.prototype.toString.call(e);
  return t === `[object RegExp]` || t === `[object Date]` || De(e);
}
function De(e) {
  return e.$$typeof === Ye;
}
function Oe(e) {
  return Array.isArray(e) ? [] : {};
}
function z(e, t) {
  return !1 !== t.clone && t.isMergeableObject(e) ? B(Oe(e), e, t) : e;
}
function ke(e, t, n) {
  return e.concat(t).map(function (e) {
    return z(e, n);
  });
}
function Ae(e, t) {
  if (!t.customMerge) return B;
  var n = t.customMerge(e);
  return typeof n == `function` ? n : B;
}
function je(e) {
  return Object.getOwnPropertySymbols
    ? Object.getOwnPropertySymbols(e).filter(function (t) {
        return Object.propertyIsEnumerable.call(e, t);
      })
    : [];
}
function Me(e) {
  return Object.keys(e).concat(je(e));
}
function Ne(e, t) {
  try {
    return t in e;
  } catch {
    return !1;
  }
}
function Pe(e, t) {
  return (
    Ne(e, t) &&
    !(
      Object.hasOwnProperty.call(e, t) && Object.propertyIsEnumerable.call(e, t)
    )
  );
}
function Fe(e, t, n) {
  var r = {};
  return (
    n.isMergeableObject(e) &&
      Me(e).forEach(function (t) {
        r[t] = z(e[t], n);
      }),
    Me(t).forEach(function (i) {
      Pe(e, i) ||
        (r[i] =
          Ne(e, i) && n.isMergeableObject(t[i])
            ? Ae(i, n)(e[i], t[i], n)
            : z(t[i], n));
    }),
    r
  );
}
function B(e, t, n) {
  (((n ||= {}).arrayMerge = n.arrayMerge || ke),
    (n.isMergeableObject = n.isMergeableObject || Je),
    (n.cloneUnlessOtherwiseSpecified = z));
  var r = Array.isArray(t);
  return r === Array.isArray(e)
    ? r
      ? n.arrayMerge(e, t, n)
      : Fe(e, t, n)
    : z(t, n);
}
function V(e) {
  var t =
      arguments.length > 1 && arguments[1] !== void 0
        ? arguments[1]
        : function () {
            return {};
          },
    n = (function (n) {
      function r(e, n) {
        var a;
        return (
          k(this, r),
          (a = i.call(this, e, n)),
          (a.state = t(O({}, n.state))),
          (a.updateStateProps = a.updateStateProps.bind(F(a))),
          a
        );
      }
      N(r, n);
      var i = I(r);
      return (
        A(r, [
          {
            key: `componentDidMount`,
            value: function () {
              this.context.subscribe(this.updateStateProps);
            },
          },
          {
            key: `shouldComponentUpdate`,
            value: function (e, t) {
              return !qe(t, this.state) || !qe(e, this.props);
            },
          },
          {
            key: `componentWillUnmount`,
            value: function () {
              this.context.unsubscribe(this.updateStateProps);
            },
          },
          {
            key: `updateStateProps`,
            value: function () {
              this.setState(t(O({}, this.context.state)));
            },
          },
          {
            key: `render`,
            value: function () {
              var t = this,
                n = this.props,
                r = n.children,
                i = P(n, rt),
                a = Xe(this.state, i, He);
              return D.createElement(
                e,
                M(
                  {
                    ref: function (e) {
                      t.instance = e;
                    },
                  },
                  a,
                  {
                    carouselStore: {
                      getStoreState: this.context.getStoreState,
                      masterSpinnerError: this.context.masterSpinnerError,
                      masterSpinnerSuccess: this.context.masterSpinnerSuccess,
                      setStoreState: this.context.setStoreState,
                      subscribeMasterSpinner:
                        this.context.subscribeMasterSpinner,
                      unsubscribeAllMasterSpinner:
                        this.context.unsubscribeAllMasterSpinner,
                      unsubscribeMasterSpinner:
                        this.context.unsubscribeMasterSpinner,
                    },
                  },
                ),
                r,
              );
            },
          },
        ]),
        r
      );
    })(D.Component);
  return (
    j(n, `contextType`, G),
    j(n, `propTypes`, { children: U.children }),
    j(n, `defaultProps`, { children: null }),
    n
  );
}
var Ie = `SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`;
_e.resetWarningCache = ge;
var Le = function () {
    function e(e, t, n, r, i, a) {
      if (a !== Ie) {
        var o = Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types",
        );
        throw ((o.name = `Invariant Violation`), o);
      }
    }
    function t() {
      return e;
    }
    e.isRequired = e;
    var n = {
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
      checkPropTypes: _e,
      resetWarningCache: ge,
    };
    return ((n.PropTypes = n), n);
  },
  H = he(function (e) {
    e.exports = Le();
  }),
  Re = `loading`,
  ze = `success`,
  Be = `error`,
  U = {
    children: H.oneOfType([H.arrayOf(H.node), H.node]),
    direction: H.oneOf([`forward`, `backward`]),
    height: function (e, t) {
      var n = e[t];
      return e.orientation !== `vertical` ||
        (n !== null && typeof n == `number`)
        ? null
        : Error(
            `Missing required property '${t}' when orientation is vertical.  You must supply a number representing the height in pixels`,
          );
    },
    orientation: H.oneOf([`horizontal`, `vertical`]),
    isBgImage: function (e, t) {
      return !0 === e[t] && e.tag === `img`
        ? Error(
            `HTML img elements should not have a backgroundImage.  Please use ${t} for other block-level HTML tags, like div, a, section, etc...`,
          )
        : null;
    },
  },
  Ve = function (e) {
    var t = e.min,
      n = e.max,
      r = e.x;
    return Math.min(n, Math.max(t, r));
  },
  He = {
    arrayMerge: function (e, t) {
      return t;
    },
    clone: !1,
    customMerge: function (e) {
      if (
        e === `$$typeof` ||
        e === `_owner` ||
        e === `_store` ||
        e === `ref` ||
        e === `key`
      )
        return function (e, t) {
          return t;
        };
    },
  },
  Ue = { buttonBack: `buttonBack___1mlaL` },
  We = [
    `carouselStore`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `step`,
    `totalSlides`,
    `visibleSlides`,
    `infinite`,
  ],
  Ge = (function (e) {
    function t(e) {
      var r;
      return (
        k(this, t),
        (r = n.call(this, e)),
        (r.handleOnClick = r.handleOnClick.bind(F(r))),
        r
      );
    }
    N(t, e);
    var n = I(t);
    return (
      A(
        t,
        [
          {
            key: `handleOnClick`,
            value: function (e) {
              var t = this.props,
                n = t.carouselStore,
                r = t.currentSlide,
                i = t.onClick,
                a = t.step,
                o = t.infinite,
                s = t.visibleSlides,
                c = t.totalSlides - s,
                l = Math.max(r - a, 0);
              (o && (l = r === 0 ? c : l),
                n.setStoreState(
                  { currentSlide: l, isPlaying: !1 },
                  i !== null && i.call(this, e),
                ));
            },
          },
          {
            key: `render`,
            value: function () {
              var e = this.props,
                n = (e.carouselStore, e.className),
                r =
                  (e.currentSlide,
                  e.disabled,
                  e.onClick,
                  e.step,
                  e.totalSlides,
                  e.visibleSlides,
                  e.infinite),
                i = P(e, We),
                a = L([Ue.buttonBack, `carousel__back-button`, n]),
                o = t.setDisabled(
                  this.props.disabled,
                  this.props.currentSlide,
                  r,
                );
              return D.createElement(
                `button`,
                M(
                  {
                    type: `button`,
                    "aria-label": `previous`,
                    className: a,
                    onClick: this.handleOnClick,
                    disabled: o,
                  },
                  i,
                ),
                this.props.children,
              );
            },
          },
        ],
        [
          {
            key: `setDisabled`,
            value: function (e, t, n) {
              return e === null ? t === 0 && !n : e;
            },
          },
        ],
      ),
      t
    );
  })(D.Component);
(j(Ge, `propTypes`, {
  carouselStore: H.object.isRequired,
  children: U.children.isRequired,
  className: H.string,
  currentSlide: H.number.isRequired,
  disabled: H.bool,
  onClick: H.func,
  step: H.number.isRequired,
  totalSlides: H.number.isRequired,
  visibleSlides: H.number.isRequired,
  infinite: H.bool,
}),
  j(Ge, `defaultProps`, {
    className: null,
    disabled: null,
    onClick: null,
    infinite: !1,
  }));
var Ke = he(function (e, t) {
  var n = {}.toString,
    r = typeof window < `u` ? window.Node : Function;
  e.exports = t = function (e) {
    var t = typeof e;
    if (t != `object`) return t;
    if (((t = i[n.call(e)]), t == `object`))
      return e instanceof Map ? `map` : e instanceof Set ? `set` : `object`;
    if (t) return t;
    if (e instanceof r)
      switch (e.nodeType) {
        case 1:
          return `element`;
        case 3:
          return `text-node`;
        case 9:
          return `document`;
        case 11:
          return `document-fragment`;
        default:
          return `dom-node`;
      }
  };
  var i = (t.types = {
    "[object Function]": `function`,
    "[object Date]": `date`,
    "[object RegExp]": `regexp`,
    "[object Arguments]": `arguments`,
    "[object Array]": `array`,
    "[object Set]": `set`,
    "[object String]": `string`,
    "[object Null]": `null`,
    "[object Undefined]": `undefined`,
    "[object Number]": `number`,
    "[object Boolean]": `boolean`,
    "[object Object]": `object`,
    "[object Map]": `map`,
    "[object Text]": `text-node`,
    "[object Uint8Array]": `bit-array`,
    "[object Uint16Array]": `bit-array`,
    "[object Uint32Array]": `bit-array`,
    "[object Uint8ClampedArray]": `bit-array`,
    "[object Error]": `error`,
    "[object FormData]": `form-data`,
    "[object File]": `file`,
    "[object Blob]": `blob`,
  });
});
Ke.types;
var W = {};
((W.number = function (e, t) {
  return e !== e && t !== t;
}),
  (W.function = function (e, t, n) {
    return (
      e.toString() === t.toString() &&
      W.object(e, t, n) &&
      be(e.prototype, t.prototype)
    );
  }),
  (W.date = function (e, t) {
    return +e == +t;
  }),
  (W.regexp = function (e, t) {
    return e.toString() === t.toString();
  }),
  (W.element = function (e, t) {
    return e.outerHTML === t.outerHTML;
  }),
  (W.textnode = function (e, t) {
    return e.textContent === t.textContent;
  }),
  (W.arguments = W[`bit-array`] = W.array = xe(Se)),
  (W.object = xe(Ce)));
var qe = be,
  Je = function (e) {
    return Te(e) && !Ee(e);
  },
  Ye =
    typeof Symbol == `function` && Symbol.for
      ? Symbol.for(`react.element`)
      : 60103;
B.all = function (e, t) {
  if (!Array.isArray(e)) throw Error(`first argument should be an array`);
  return e.reduce(function (e, n) {
    return B(e, n, t);
  }, {});
};
var Xe = B,
  G = D.createContext(),
  Ze = function e(t) {
    return (
      Object.freeze(t),
      Object.getOwnPropertyNames(t).forEach(function (n) {
        !t.hasOwnProperty(n) ||
          t[n] === null ||
          (typeof t[n] != `object` && typeof t[n] != `function`) ||
          Object.isFrozen(t[n]) ||
          e(t[n]);
      }),
      t
    );
  },
  Qe = { masterSpinnerFinished: !1 },
  $e = (function () {
    function e(t) {
      (k(this, e),
        (this.state = Ze(Xe(Qe, t, He))),
        (this.subscriptions = []),
        (this.masterSpinnerSubscriptions = {}),
        (this.setStoreState = this.setStoreState.bind(this)),
        (this.getStoreState = this.getStoreState.bind(this)),
        (this.subscribe = this.subscribe.bind(this)),
        (this.unsubscribe = this.unsubscribe.bind(this)),
        (this.updateSubscribers = this.updateSubscribers.bind(this)),
        (this.subscribeMasterSpinner = this.subscribeMasterSpinner.bind(this)),
        (this.unsubscribeMasterSpinner =
          this.unsubscribeMasterSpinner.bind(this)),
        (this.unsubscribeAllMasterSpinner =
          this.unsubscribeAllMasterSpinner.bind(this)),
        (this.masterSpinnerSuccess = this.masterSpinnerSuccess.bind(this)),
        (this.masterSpinnerError = this.masterSpinnerError.bind(this)));
    }
    return (
      A(e, [
        {
          key: `setStoreState`,
          value: function (e, t) {
            ((this.state = Ze(Xe(this.state, e, He))),
              this.updateSubscribers(t));
          },
        },
        {
          key: `getStoreState`,
          value: function () {
            return Xe({}, this.state, He);
          },
        },
        {
          key: `subscribe`,
          value: function (e) {
            this.subscriptions.push(e);
          },
        },
        {
          key: `unsubscribe`,
          value: function (e) {
            var t = this.subscriptions.indexOf(e);
            t !== -1 && this.subscriptions.splice(t, 1);
          },
        },
        {
          key: `updateSubscribers`,
          value: function (e) {
            (this.subscriptions.forEach(function (e) {
              return e();
            }),
              typeof e == `function` && e(this.getStoreState()));
          },
        },
        {
          key: `subscribeMasterSpinner`,
          value: function (e) {
            Object.keys(this.masterSpinnerSubscriptions).indexOf(e) === -1 &&
              (this.masterSpinnerSubscriptions[e] = {
                success: !1,
                error: !1,
                complete: !1,
              });
          },
        },
        {
          key: `unsubscribeMasterSpinner`,
          value: function (e) {
            return (
              Object.keys(this.masterSpinnerSubscriptions).indexOf(e) !== -1 &&
              (this.setMasterSpinnerFinished(),
              delete this.masterSpinnerSubscriptions[e])
            );
          },
        },
        {
          key: `unsubscribeAllMasterSpinner`,
          value: function () {
            ((this.masterSpinnerSubscriptions = {}),
              this.setMasterSpinnerFinished());
          },
        },
        {
          key: `masterSpinnerSuccess`,
          value: function (e) {
            ((this.masterSpinnerSubscriptions[e].success = !0),
              (this.masterSpinnerSubscriptions[e].complete = !0),
              this.setMasterSpinnerFinished());
          },
        },
        {
          key: `masterSpinnerError`,
          value: function (e) {
            ((this.masterSpinnerSubscriptions[e].error = !0),
              (this.masterSpinnerSubscriptions[e].complete = !0),
              this.setMasterSpinnerFinished());
          },
        },
        {
          key: `setMasterSpinnerFinished`,
          value: function () {
            this.setStoreState({
              masterSpinnerFinished: this.isMasterSpinnerFinished(),
            });
          },
        },
        {
          key: `isMasterSpinnerFinished`,
          value: function () {
            var e = this;
            return (
              Object.keys(this.masterSpinnerSubscriptions).filter(function (t) {
                return !0 !== e.masterSpinnerSubscriptions[t].complete;
              }).length === 0
            );
          },
        },
      ]),
      e
    );
  })(),
  et = [
    `children`,
    `className`,
    `currentSlide`,
    `disableAnimation`,
    `disableKeyboard`,
    `hasMasterSpinner`,
    `interval`,
    `isPageScrollLocked`,
    `isPlaying`,
    `lockOnWindowScroll`,
    `naturalSlideHeight`,
    `naturalSlideWidth`,
    `orientation`,
    `playDirection`,
    `step`,
    `dragStep`,
    `tag`,
    `totalSlides`,
    `touchEnabled`,
    `dragEnabled`,
    `visibleSlides`,
    `infinite`,
    `isIntrinsicHeight`,
  ],
  tt = (function (e) {
    function t(e) {
      var r;
      if (
        (k(this, t),
        (r = n.call(this, e)),
        e.isIntrinsicHeight && e.orientation !== `horizontal`)
      )
        throw Error(
          `isIntrinsicHeight can only be used in "horizontal" orientation. See Readme for more information.`,
        );
      var i = {
        currentSlide: e.currentSlide,
        disableAnimation: e.disableAnimation,
        disableKeyboard: e.disableKeyboard,
        hasMasterSpinner: e.hasMasterSpinner,
        imageErrorCount: 0,
        imageSuccessCount: 0,
        interval: e.interval,
        isPageScrollLocked: e.isPageScrollLocked,
        isPlaying: e.isPlaying,
        lockOnWindowScroll: e.lockOnWindowScroll,
        masterSpinnerThreshold: 0,
        naturalSlideHeight: e.naturalSlideHeight,
        naturalSlideWidth: e.naturalSlideWidth,
        orientation: e.orientation,
        playDirection: e.playDirection,
        privateUnDisableAnimation: !1,
        slideSize: ve(e.totalSlides, e.visibleSlides),
        slideTraySize: ye(e.totalSlides, e.visibleSlides),
        step: e.step,
        dragStep: e.dragStep,
        totalSlides: e.totalSlides,
        touchEnabled: e.touchEnabled,
        dragEnabled: e.dragEnabled,
        visibleSlides: e.visibleSlides,
        infinite: e.infinite,
        isIntrinsicHeight: e.isIntrinsicHeight,
      };
      return ((r.carouselStore = new $e(i)), r);
    }
    N(t, e);
    var n = I(t);
    return (
      A(t, [
        {
          key: `componentDidUpdate`,
          value: function (e) {
            var t = this,
              n = {};
            ([
              `currentSlide`,
              `disableAnimation`,
              `disableKeyboard`,
              `hasMasterSpinner`,
              `interval`,
              `isPlaying`,
              `naturalSlideHeight`,
              `naturalSlideWidth`,
              `lockOnWindowScroll`,
              `orientation`,
              `playDirection`,
              `step`,
              `dragStep`,
              `totalSlides`,
              `touchEnabled`,
              `dragEnabled`,
              `visibleSlides`,
            ].forEach(function (r) {
              e[r] !== t.props[r] && (n[r] = t.props[r]);
            }),
              this.props.currentSlide !== e.currentSlide &&
                !this.props.disableAnimation &&
                ((n.disableAnimation = !0), (n.privateUnDisableAnimation = !0)),
              (this.props.totalSlides === e.totalSlides &&
                this.props.visibleSlides === e.visibleSlides) ||
                ((n.slideSize = ve(
                  this.props.totalSlides,
                  this.props.visibleSlides,
                )),
                (n.slideTraySize = ye(
                  this.props.totalSlides,
                  this.props.visibleSlides,
                ))),
              this.carouselStore.state.currentSlide >= this.props.totalSlides &&
                (n.currentSlide = Math.max(this.props.totalSlides - 1, 0)),
              Object.keys(n).length > 0 && this.carouselStore.setStoreState(n));
          },
        },
        {
          key: `componentWillUnmount`,
          value: function () {
            this.carouselStore.unsubscribeAllMasterSpinner();
          },
        },
        {
          key: `getStore`,
          value: function () {
            return this.carouselStore;
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t =
                (e.children,
                e.className,
                e.currentSlide,
                e.disableAnimation,
                e.disableKeyboard,
                e.hasMasterSpinner,
                e.interval,
                e.isPageScrollLocked,
                e.isPlaying,
                e.lockOnWindowScroll,
                e.naturalSlideHeight,
                e.naturalSlideWidth,
                e.orientation,
                e.playDirection,
                e.step,
                e.dragStep,
                e.tag),
              n =
                (e.totalSlides,
                e.touchEnabled,
                e.dragEnabled,
                e.visibleSlides,
                e.infinite,
                e.isIntrinsicHeight,
                P(e, et)),
              r = L([`carousel`, this.props.className]);
            return D.createElement(
              t,
              M({ className: r }, n),
              D.createElement(
                G.Provider,
                { value: this.carouselStore },
                this.props.children,
              ),
            );
          },
        },
      ]),
      t
    );
  })(D.Component),
  nt =
    (j(tt, `propTypes`, {
      children: U.children.isRequired,
      className: H.string,
      currentSlide: H.number,
      disableAnimation: H.bool,
      disableKeyboard: H.bool,
      hasMasterSpinner: H.bool,
      interval: H.number,
      isPageScrollLocked: H.bool,
      isPlaying: H.bool,
      lockOnWindowScroll: H.bool,
      naturalSlideHeight: H.number.isRequired,
      naturalSlideWidth: H.number.isRequired,
      orientation: U.orientation,
      playDirection: U.direction,
      step: H.number,
      dragStep: H.number,
      tag: H.string,
      totalSlides: H.number.isRequired,
      touchEnabled: H.bool,
      dragEnabled: H.bool,
      visibleSlides: H.number,
      infinite: H.bool,
      isIntrinsicHeight: H.bool,
    }),
    j(tt, `defaultProps`, {
      className: null,
      currentSlide: 0,
      disableAnimation: !1,
      disableKeyboard: !1,
      hasMasterSpinner: !1,
      interval: 5e3,
      isPageScrollLocked: !1,
      isPlaying: !1,
      lockOnWindowScroll: !1,
      orientation: `horizontal`,
      playDirection: `forward`,
      step: 1,
      dragStep: 1,
      tag: `div`,
      touchEnabled: !0,
      dragEnabled: !0,
      visibleSlides: 1,
      infinite: !1,
      isIntrinsicHeight: !1,
    }),
    tt);
G.Consumer;
var rt = [`children`],
  it = V(Ge, function (e) {
    return {
      currentSlide: e.currentSlide,
      step: e.step,
      totalSlides: e.totalSlides,
      visibleSlides: e.visibleSlides,
      infinite: e.infinite,
    };
  }),
  at = { buttonFirst: `buttonFirst___2rhFr` },
  ot = [
    `carouselStore`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `totalSlides`,
  ],
  st = (function (e) {
    function t() {
      var e;
      return (
        k(this, t),
        (e = n.call(this)),
        (e.handleOnClick = e.handleOnClick.bind(F(e))),
        e
      );
    }
    N(t, e);
    var n = I(t);
    return (
      A(t, [
        {
          key: `handleOnClick`,
          value: function (e) {
            var t = this.props,
              n = t.carouselStore,
              r = t.onClick;
            n.setStoreState(
              { currentSlide: 0, isPlaying: !1 },
              r !== null && r.call(this, e),
            );
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t = (e.carouselStore, e.className),
              n = e.currentSlide,
              r = e.disabled,
              i = (e.onClick, e.totalSlides, P(e, ot)),
              a = L([at.buttonFirst, `carousel__first-button`, t]),
              o = r === null ? n === 0 : r;
            return D.createElement(
              `button`,
              M(
                {
                  type: `button`,
                  "aria-label": `first`,
                  className: a,
                  onClick: this.handleOnClick,
                  disabled: o,
                },
                i,
              ),
              this.props.children,
            );
          },
        },
      ]),
      t
    );
  })(D.Component);
V(
  (j(st, `propTypes`, {
    carouselStore: H.object.isRequired,
    children: U.children.isRequired,
    className: H.string,
    currentSlide: H.number.isRequired,
    disabled: H.bool,
    onClick: H.func,
    totalSlides: H.number.isRequired,
  }),
  j(st, `defaultProps`, { className: null, disabled: null, onClick: null }),
  st),
  function (e) {
    return { currentSlide: e.currentSlide, totalSlides: e.totalSlides };
  },
);
var ct = { buttonLast: `buttonLast___2yuh0` },
  lt = [
    `carouselStore`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `totalSlides`,
    `visibleSlides`,
  ],
  ut = (function (e) {
    function t() {
      var e;
      return (
        k(this, t),
        (e = n.call(this)),
        (e.handleOnClick = e.handleOnClick.bind(F(e))),
        e
      );
    }
    N(t, e);
    var n = I(t);
    return (
      A(t, [
        {
          key: `handleOnClick`,
          value: function (e) {
            var t = this.props,
              n = t.carouselStore,
              r = t.onClick,
              i = t.totalSlides,
              a = t.visibleSlides;
            n.setStoreState(
              { currentSlide: i - a, isPlaying: !1 },
              r !== null && r.call(this, e),
            );
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t = (e.carouselStore, e.className),
              n = e.currentSlide,
              r = e.disabled,
              i = (e.onClick, e.totalSlides),
              a = e.visibleSlides,
              o = P(e, lt),
              s = L([ct.buttonLast, `carousel__last-button`, t]),
              c = r === null ? n >= i - a : r;
            return D.createElement(
              `button`,
              M(
                {
                  type: `button`,
                  "aria-label": `last`,
                  className: s,
                  onClick: this.handleOnClick,
                  disabled: c,
                },
                o,
              ),
              this.props.children,
            );
          },
        },
      ]),
      t
    );
  })(D.Component);
V(
  (j(ut, `propTypes`, {
    carouselStore: H.object.isRequired,
    children: U.children.isRequired,
    className: H.string,
    currentSlide: H.number.isRequired,
    disabled: H.bool,
    onClick: H.func,
    totalSlides: H.number.isRequired,
    visibleSlides: H.number.isRequired,
  }),
  j(ut, `defaultProps`, { className: null, disabled: null, onClick: null }),
  ut),
  function (e) {
    return {
      currentSlide: e.currentSlide,
      totalSlides: e.totalSlides,
      visibleSlides: e.visibleSlides,
    };
  },
);
var dt = { buttonNext: `buttonNext___2mOCa` },
  ft = [
    `carouselStore`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `step`,
    `totalSlides`,
    `visibleSlides`,
    `infinite`,
  ],
  pt = (function (e) {
    function t(e) {
      var r;
      return (
        k(this, t),
        (r = n.call(this, e)),
        (r.handleOnClick = r.handleOnClick.bind(F(r))),
        r
      );
    }
    N(t, e);
    var n = I(t);
    return (
      A(
        t,
        [
          {
            key: `handleOnClick`,
            value: function (e) {
              var t = this.props,
                n = t.currentSlide,
                r = t.onClick,
                i = t.step,
                a = t.carouselStore,
                o = t.infinite,
                s = t.totalSlides - t.visibleSlides,
                c = i + n,
                l = Math.min(c, s);
              (o && (l = s === n ? 0 : l),
                a.setStoreState(
                  { currentSlide: l, isPlaying: !1 },
                  r !== null && r.call(this, e),
                ));
            },
          },
          {
            key: `render`,
            value: function () {
              var e = this.props,
                n = (e.carouselStore, e.className),
                r = e.currentSlide,
                i = e.disabled,
                a = (e.onClick, e.step, e.totalSlides),
                o = e.visibleSlides,
                s = e.infinite,
                c = P(e, ft),
                l = L([dt.buttonNext, `carousel__next-button`, n]),
                u = t.setDisabled(i, r, o, a, s);
              return D.createElement(
                `button`,
                M(
                  {
                    type: `button`,
                    "aria-label": `next`,
                    className: l,
                    onClick: this.handleOnClick,
                    disabled: u,
                  },
                  c,
                ),
                this.props.children,
              );
            },
          },
        ],
        [
          {
            key: `setDisabled`,
            value: function (e, t, n, r, i) {
              return e === null ? t >= r - n && !i : e;
            },
          },
        ],
      ),
      t
    );
  })(D.PureComponent),
  mt = V(
    (j(pt, `propTypes`, {
      carouselStore: H.object.isRequired,
      children: U.children.isRequired,
      className: H.string,
      currentSlide: H.number.isRequired,
      disabled: H.bool,
      onClick: H.func,
      step: H.number.isRequired,
      totalSlides: H.number.isRequired,
      visibleSlides: H.number.isRequired,
      infinite: H.bool,
    }),
    j(pt, `defaultProps`, {
      className: null,
      disabled: null,
      onClick: null,
      infinite: !1,
    }),
    pt),
    function (e) {
      return {
        currentSlide: e.currentSlide,
        step: e.step,
        totalSlides: e.totalSlides,
        visibleSlides: e.visibleSlides,
        infinite: e.infinite,
      };
    },
  ),
  ht = { buttonNext: `buttonNext___3Lm3s` },
  gt = [
    `carouselStore`,
    `children`,
    `childrenPaused`,
    `childrenPlaying`,
    `className`,
    `isPlaying`,
    `onClick`,
  ],
  _t = (function (e) {
    function t(e) {
      var r;
      return (
        k(this, t),
        (r = n.call(this, e)),
        (r.handleOnClick = r.handleOnClick.bind(F(r))),
        r
      );
    }
    N(t, e);
    var n = I(t);
    return (
      A(t, [
        {
          key: `handleOnClick`,
          value: function (e) {
            var t = this.props.onClick;
            this.props.carouselStore.setStoreState(
              { isPlaying: !this.props.isPlaying },
              t !== null && t.call(this, e),
            );
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t = (e.carouselStore, e.children, e.childrenPaused),
              n = e.childrenPlaying,
              r = e.className,
              i = e.isPlaying,
              a = (e.onClick, P(e, gt)),
              o = L([ht.buttonNext, `carousel__play-button`, r]);
            return D.createElement(
              `button`,
              M(
                {
                  type: `button`,
                  "aria-label": `play`,
                  className: o,
                  onClick: this.handleOnClick,
                },
                a,
              ),
              i && n,
              !i && t,
              this.props.children,
            );
          },
        },
      ]),
      t
    );
  })(D.PureComponent);
V(
  (j(_t, `propTypes`, {
    carouselStore: H.object.isRequired,
    children: H.node,
    childrenPaused: H.node,
    childrenPlaying: H.node,
    className: H.string,
    isPlaying: H.bool.isRequired,
    onClick: H.func,
  }),
  j(_t, `defaultProps`, {
    children: null,
    childrenPaused: null,
    childrenPlaying: null,
    className: null,
    onClick: null,
  }),
  _t),
  function (e) {
    return { isPlaying: e.isPlaying };
  },
);
var vt = { dot: `dot___3c3SI` },
  yt = [
    `carouselStore`,
    `children`,
    `className`,
    `currentSlide`,
    `disabled`,
    `onClick`,
    `selected`,
    `slide`,
    `totalSlides`,
    `visibleSlides`,
  ],
  bt = (function (e) {
    function t(e) {
      var r;
      return (
        k(this, t),
        (r = n.call(this, e)),
        (r.handleOnClick = r.handleOnClick.bind(F(r))),
        r
      );
    }
    N(t, e);
    var n = I(t);
    return (
      A(t, [
        {
          key: `handleOnClick`,
          value: function (e) {
            var t = this.props,
              n = t.carouselStore,
              r = t.onClick,
              i = t.slide,
              a = t.totalSlides,
              o = t.visibleSlides,
              s = i >= a - o ? a - o : i;
            n.setStoreState(
              { currentSlide: s, isPlaying: !1 },
              r !== null && r.call(this, e),
            );
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t = (e.carouselStore, e.children, e.className),
              n = e.currentSlide,
              r = e.disabled,
              i = (e.onClick, e.selected),
              a = e.slide,
              o = (e.totalSlides, e.visibleSlides),
              s = P(e, yt),
              c = a >= n && a < n + o,
              l = typeof i == `boolean` ? i : c,
              u = typeof r == `boolean` ? r : !0 === c,
              d = L([
                vt.dot,
                l && vt.dotSelected,
                `carousel__dot`,
                `carousel__dot--${a}`,
                l && `carousel__dot--selected`,
                t,
              ]);
            return D.createElement(
              `button`,
              M(
                {
                  "aria-label": `slide dot`,
                  type: `button`,
                  onClick: this.handleOnClick,
                  className: d,
                  disabled: u,
                },
                s,
              ),
              this.props.children,
            );
          },
        },
      ]),
      t
    );
  })(D.Component),
  xt = V(
    (j(bt, `propTypes`, {
      carouselStore: H.object.isRequired,
      children: U.children,
      className: H.string,
      currentSlide: H.number.isRequired,
      disabled: H.bool,
      onClick: H.func,
      selected: H.bool,
      slide: H.number.isRequired,
      totalSlides: H.number.isRequired,
      visibleSlides: H.number.isRequired,
    }),
    j(bt, `defaultProps`, {
      children: null,
      className: null,
      disabled: null,
      onClick: null,
      selected: null,
    }),
    bt),
    function (e) {
      return {
        currentSlide: e.currentSlide,
        totalSlides: e.totalSlides,
        visibleSlides: e.visibleSlides,
      };
    },
  ),
  St = {},
  Ct = [`renderDots`],
  wt = [
    `carouselStore`,
    `children`,
    `className`,
    `currentSlide`,
    `dotNumbers`,
    `totalSlides`,
    `visibleSlides`,
    `disableActiveDots`,
    `showAsSelectedForCurrentSlideOnly`,
    `renderDots`,
  ],
  Tt = (function (e) {
    function t() {
      return (k(this, t), n.apply(this, arguments));
    }
    N(t, e);
    var n = I(t);
    return (
      A(t, [
        {
          key: `renderDots`,
          value: function () {
            var e = this.props,
              t = e.currentSlide,
              n = e.totalSlides,
              r = e.visibleSlides,
              i = e.disableActiveDots,
              a = e.showAsSelectedForCurrentSlideOnly,
              o = e.renderDots;
            if (o) {
              var s = this.props;
              return (s.renderDots, o(P(s, Ct)));
            }
            for (var c = [], l = 0; l < n; l += 1) {
              var u = l >= t && l < t + r,
                d = a ? l === t : u,
                f = l >= n - r ? n - r : l;
              c.push(
                D.createElement(
                  xt,
                  { key: l, slide: f, selected: d, disabled: !!i && d },
                  D.createElement(
                    `span`,
                    { className: L[`carousel__dot-group-dot`] },
                    this.props.dotNumbers && l + 1,
                  ),
                ),
              );
            }
            return c;
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t = (e.carouselStore, e.children),
              n = e.className,
              r =
                (e.currentSlide,
                e.dotNumbers,
                e.totalSlides,
                e.visibleSlides,
                e.disableActiveDots,
                e.showAsSelectedForCurrentSlideOnly,
                e.renderDots,
                P(e, wt)),
              i = L([St.DotGroup, `carousel__dot-group`, n]);
            return D.createElement(
              `div`,
              M({ className: i }, r),
              this.renderDots(),
              t,
            );
          },
        },
      ]),
      t
    );
  })(D.Component);
V(
  (j(Tt, `propTypes`, {
    children: U.children,
    className: H.string,
    currentSlide: H.number.isRequired,
    carouselStore: H.object.isRequired,
    totalSlides: H.number.isRequired,
    visibleSlides: H.number.isRequired,
    dotNumbers: H.bool,
    disableActiveDots: H.bool,
    showAsSelectedForCurrentSlideOnly: H.bool,
    renderDots: H.func,
  }),
  j(Tt, `defaultProps`, {
    children: null,
    className: null,
    dotNumbers: !1,
    disableActiveDots: !0,
    showAsSelectedForCurrentSlideOnly: !1,
    renderDots: null,
  }),
  Tt),
  function (e) {
    return {
      currentSlide: e.currentSlide,
      totalSlides: e.totalSlides,
      visibleSlides: e.visibleSlides,
    };
  },
);
var K = { image: `image___xtQGH` },
  Et = [`src`, `alt`],
  Dt = [
    `carouselStore`,
    `children`,
    `className`,
    `hasMasterSpinner`,
    `isBgImage`,
    `onError`,
    `onLoad`,
    `renderError`,
    `renderLoading`,
    `style`,
    `tag`,
  ],
  Ot = (function (e) {
    function t(e) {
      var r;
      return (
        k(this, t),
        (r = n.call(this, e)),
        (r.state = { imageStatus: Re }),
        (r.handleImageLoad = r.handleImageLoad.bind(F(r))),
        (r.handleImageError = r.handleImageError.bind(F(r))),
        (r.image = null),
        r
      );
    }
    N(t, e);
    var n = I(t);
    return (
      A(
        t,
        [
          {
            key: `componentDidMount`,
            value: function () {
              (t.subscribeMasterSpinner(this.props), this.initImage());
            },
          },
          {
            key: `componentDidUpdate`,
            value: function (e) {
              e.src !== this.props.src &&
                (t.unsubscribeMasterSpinner(e),
                t.subscribeMasterSpinner(this.props),
                this.initImage());
            },
          },
          {
            key: `componentWillUnmount`,
            value: function () {
              (t.unsubscribeMasterSpinner(this.props),
                this.image.removeEventListener(`load`, this.handleImageLoad),
                this.image.removeEventListener(`error`, this.handleImageError),
                (this.image = null));
            },
          },
          {
            key: `initImage`,
            value: function () {
              if (
                (this.setState({ imageStatus: Re }),
                (this.image = document.createElement(`img`)),
                this.image.addEventListener(`load`, this.handleImageLoad, !1),
                this.image.addEventListener(`error`, this.handleImageError, !1),
                (this.image.src = this.props.src),
                this.image.readyState || this.image.complete)
              ) {
                var e = this.image.src;
                ((this.image.src = `data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==`),
                  (this.image.src = e));
              }
            },
          },
          {
            key: `handleImageLoad`,
            value: function (e) {
              (this.setState({ imageStatus: ze }),
                this.props.hasMasterSpinner &&
                  this.props.carouselStore.masterSpinnerSuccess(this.props.src),
                this.props.onLoad && this.props.onLoad(e));
            },
          },
          {
            key: `handleImageError`,
            value: function (e) {
              (this.setState({ imageStatus: Be }),
                this.props.hasMasterSpinner &&
                  this.props.carouselStore.masterSpinnerError(this.props.src),
                this.props.onError && this.props.onError(e));
            },
          },
          {
            key: `tempTag`,
            value: function () {
              return this.props.tag === `img` ? `div` : this.props.tag;
            },
          },
          {
            key: `customRender`,
            value: function (e) {
              return typeof this.props[e] == `function`
                ? this.props[e]()
                : this.props.children;
            },
          },
          {
            key: `renderLoading`,
            value: function (e) {
              var t = this.tempTag(),
                n = L([
                  K.image,
                  K.imageLoading,
                  `carousel__image`,
                  this.props.isBgImage && `carousel__image--with-background`,
                  `carousel__image--loading`,
                  this.props.className,
                ]);
              return D.createElement(
                t,
                M({ className: n }, e),
                this.customRender(`renderLoading`),
              );
            },
          },
          {
            key: `renderError`,
            value: function (e) {
              var t = this.tempTag(),
                n = L([
                  K.image,
                  K.imageError,
                  `carousel__image`,
                  this.props.isBgImage && `carousel__image--with-background`,
                  `carousel__image--error`,
                  this.props.className,
                ]);
              return D.createElement(
                t,
                M({ className: n }, e),
                this.customRender(`renderError`),
              );
            },
          },
          {
            key: `renderSuccess`,
            value: function (e) {
              var t = this.props,
                n = t.style,
                r = t.tag,
                i = L([
                  K.image,
                  `carousel__image`,
                  this.props.isBgImage && `carousel__image--with-background`,
                  `carousel__image--success`,
                  this.props.className,
                ]),
                a = M({}, n),
                o = e;
              if (r !== `img`) {
                var s = e.src;
                (e.alt,
                  (o = P(e, Et)),
                  (a = M({}, n, {
                    backgroundImage: `url("${s}")`,
                    backgroundSize: `cover`,
                  })));
              }
              return D.createElement(
                r,
                M({ className: i, style: a }, o),
                this.props.children,
              );
            },
          },
          {
            key: `render`,
            value: function () {
              var e = this.props,
                t =
                  (e.carouselStore,
                  e.children,
                  e.className,
                  e.hasMasterSpinner,
                  e.isBgImage,
                  e.onError,
                  e.onLoad,
                  e.renderError,
                  e.renderLoading,
                  e.style,
                  e.tag,
                  P(e, Dt));
              switch (this.state.imageStatus) {
                case Re:
                  return this.renderLoading(t);
                case ze:
                  return this.renderSuccess(t);
                case Be:
                  return this.renderError(t);
                default:
                  throw Error(`unknown value for this.state.imageStatus`);
              }
            },
          },
        ],
        [
          {
            key: `subscribeMasterSpinner`,
            value: function (e) {
              e.hasMasterSpinner &&
                e.carouselStore.subscribeMasterSpinner(e.src);
            },
          },
          {
            key: `unsubscribeMasterSpinner`,
            value: function (e) {
              e.hasMasterSpinner &&
                e.carouselStore.unsubscribeMasterSpinner(e.src);
            },
          },
        ],
      ),
      t
    );
  })(D.Component);
(j(Ot, `propTypes`, {
  alt: H.string,
  carouselStore: H.object.isRequired,
  children: U.children,
  className: H.string,
  hasMasterSpinner: H.bool.isRequired,
  isBgImage: U.isBgImage,
  onError: H.func,
  onLoad: H.func,
  renderError: H.func,
  renderLoading: H.func,
  src: H.string.isRequired,
  style: H.object,
  tag: H.string,
}),
  j(Ot, `defaultProps`, {
    alt: ``,
    children: null,
    className: null,
    isBgImage: !1,
    onError: null,
    onLoad: null,
    renderError: null,
    renderLoading: null,
    style: null,
    tag: `img`,
  }));
var kt = V(Ot, function (e) {
    return { hasMasterSpinner: e.hasMasterSpinner, orientation: e.orientation };
  }),
  At = { spinner: `spinner___27VUp`, spin: `spin___S3UuE` },
  jt = [`className`],
  Mt = (function (e) {
    function t() {
      return (k(this, t), n.apply(this, arguments));
    }
    N(t, e);
    var n = I(t);
    return (
      A(t, [
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t = e.className,
              n = P(e, jt),
              r = L([At.spinner, `carousel__spinner`, t]);
            return D.createElement(`div`, M({ className: r }, n));
          },
        },
      ]),
      t
    );
  })(D.PureComponent),
  Nt =
    (j(Mt, `propTypes`, { className: H.string }),
    j(Mt, `defaultProps`, { className: null }),
    Mt),
  q = {
    container: `container___2O72F`,
    overlay: `overlay___IV4qY`,
    hover: `hover___MYy31`,
    zoom: `zoom___3kqYk`,
    loading: `loading___1pvNI`,
    imageLoadingSpinnerContainer: `imageLoadingSpinnerContainer___3UIPD`,
  },
  Pt = [
    `alt`,
    `bgImageProps`,
    `bgImageTag`,
    `carouselStore`,
    `className`,
    `imageClassName`,
    `overlayClassName`,
    `isPinchZoomEnabled`,
    `spinner`,
    `src`,
    `srcZoomed`,
    `tag`,
  ],
  Ft,
  It = 2,
  Lt = 3;
V(
  ((Ft = (function (e) {
    function t(e) {
      var r;
      return (
        k(this, t),
        (r = n.call(this, e)),
        (r.state = {
          isImageLoading: !0,
          isImageLoadingError: !0,
          isHovering: !1,
          isZooming: !1,
          x: null,
          y: null,
          scale: 1,
        }),
        (r.tpCache = {}),
        (r.handleImageComplete = r.handleImageComplete.bind(F(r))),
        (r.handleImageLoadError = r.handleImageLoadError.bind(F(r))),
        (r.handleOnMouseMove = r.handleOnMouseMove.bind(F(r))),
        (r.handleOnMouseOut = r.handleOnMouseOut.bind(F(r))),
        (r.handleOnMouseOver = r.handleOnMouseOver.bind(F(r))),
        (r.handleOnTouchEnd = r.handleOnTouchEnd.bind(F(r))),
        (r.handleOnTouchMove = r.handleOnTouchMove.bind(F(r))),
        (r.handleOnTouchStart = r.handleOnTouchStart.bind(F(r))),
        r
      );
    }
    N(t, e);
    var n = I(t);
    return (
      A(
        t,
        [
          {
            key: `componentDidUpdate`,
            value: function (e, t) {
              (!1 === t.isZooming &&
                !0 === this.state.isZooming &&
                this.props.carouselStore.setStoreState({
                  isPageScrollLocked: !0,
                }),
                !0 === t.isZooming &&
                  !1 === this.state.isZooming &&
                  this.props.carouselStore.setStoreState({
                    isPageScrollLocked: !1,
                  }));
            },
          },
          {
            key: `handleImageComplete`,
            value: function (e) {
              (this.setState({ isImageLoading: !1 }),
                this.props && this.props.onLoad && this.props.onLoad(e));
            },
          },
          {
            key: `handleImageLoadError`,
            value: function (e) {
              (this.setState({ isImageLoadingError: !0, isImageLoading: !1 }),
                this.props && this.props.onError && this.props.onError(e));
            },
          },
          {
            key: `handleOnMouseOver`,
            value: function () {
              this.state.isZooming ||
                this.setState({ isHovering: !0, scale: It });
            },
          },
          {
            key: `handleOnMouseOut`,
            value: function () {
              this.state.isZooming ||
                this.setState({ isHovering: !1, scale: 1 });
            },
          },
          {
            key: `handleOnMouseMove`,
            value: function (e) {
              if (!this.state.isZooming) {
                var t = R((e.nativeEvent.offsetX / e.target.offsetWidth) * 100),
                  n = R((e.nativeEvent.offsetY / e.target.offsetHeight) * 100);
                this.setState({ x: t, y: n });
              }
            },
          },
          {
            key: `handleOnTouchStart`,
            value: function (e) {
              var t = this;
              this.props.isPinchZoomEnabled &&
                (le(e.targetTouches).forEach(function (e) {
                  t.tpCache[e.identifier] = {
                    clientX: e.clientX,
                    clientY: e.clientY,
                  };
                }),
                this.setState(function (e) {
                  return {
                    isZooming: e.isZooming || Object.keys(t.tpCache).length > 1,
                  };
                }));
            },
          },
          {
            key: `handleOnTouchMove`,
            value: function (e) {
              var n = this;
              if (this.state.isZooming) {
                e.persist();
                var r = le(e.targetTouches)
                  .filter(function (e) {
                    return n.tpCache[e.identifier];
                  })
                  .slice(0, 2);
                if (r.length === 2) {
                  e.stopPropagation();
                  var i = e.target.getBoundingClientRect(),
                    a = r[0].identifier,
                    o = r[1].identifier,
                    s = {
                      x1: this.tpCache[a].clientX,
                      y1: this.tpCache[a].clientY,
                      x2: this.tpCache[o].clientX,
                      y2: this.tpCache[o].clientY,
                    };
                  s.distance = t.distanceBetweenTwoTouches(O({}, s));
                  var c = t.midpointBetweenTwoTouches(O({}, s));
                  ((s.cx = c.x), (s.cy = c.y));
                  var l = {
                    x1: r[0].clientX,
                    y1: r[0].clientY,
                    x2: r[1].clientX,
                    y2: r[1].clientY,
                  };
                  l.distance = t.distanceBetweenTwoTouches(O({}, l));
                  var u = t.midpointBetweenTwoTouches(O({}, l));
                  ((l.cx = u.x), (l.cy = u.y));
                  var d = R(
                      Ve({
                        min: 0,
                        max: 100,
                        x: ((l.cx - i.left) / i.width) * 100,
                      }),
                    ),
                    f = R(
                      Ve({
                        min: 0,
                        max: 100,
                        x: ((l.cy - i.top) / i.height) * 100,
                      }),
                    ),
                    p = function (e) {
                      return Ve({
                        min: 1,
                        max: Lt,
                        x: e.scale + (l.distance - s.distance) / 100,
                      });
                    };
                  this.setState(function (e) {
                    return { isZooming: p(e) !== 1, scale: p(e), x: d, y: f };
                  });
                }
              }
            },
          },
          {
            key: `handleOnTouchEnd`,
            value: function (e) {
              var t = this;
              this.props.isPinchZoomEnabled &&
                (le(e.changedTouches).forEach(function (e) {
                  delete t.tpCache[e.identifier];
                }),
                Object.keys(this.tpCache).length === 0 &&
                  this.setState({ isZooming: !1 }));
            },
          },
          {
            key: `renderLoading`,
            value: function () {
              if (this.state.isImageLoading) {
                var e = this.props.spinner;
                return D.createElement(
                  `div`,
                  {
                    className: L([
                      q.imageLoadingSpinnerContainer,
                      `carousel__image-loading-spinner-container`,
                    ]),
                  },
                  e && e(),
                  !e && D.createElement(Nt, null),
                );
              }
              return null;
            },
          },
          {
            key: `render`,
            value: function () {
              var e = this.props,
                t = e.alt,
                n = e.bgImageProps,
                r = e.bgImageTag,
                i = (e.carouselStore, e.className),
                a = e.imageClassName,
                o = e.overlayClassName,
                s = (e.isPinchZoomEnabled, e.spinner, e.src),
                c = e.srcZoomed,
                l = e.tag,
                u = P(e, Pt),
                d = L([q.container, i]),
                f = L([q.image, `carousel__zoom-image`, a]),
                p = L([
                  q.overlay,
                  `carousel__zoom-image-overlay`,
                  this.state.isHovering && q.hover,
                  this.state.isZooming && q.zoom,
                  this.state.isHovering &&
                    `carousel__zoom-image-overlay--hovering`,
                  this.state.isZooming &&
                    `carousel__zoom-image-overlay--zooming`,
                  o,
                ]),
                m = {};
              return (
                (this.state.isHovering || this.state.isZooming) &&
                  ((m.transformOrigin = `${this.state.x} ${this.state.y}`),
                  (m.transform = `scale(${this.state.scale})`)),
                D.createElement(
                  l,
                  M({ className: d }, u),
                  D.createElement(
                    kt,
                    M(
                      {
                        alt: t,
                        className: f,
                        tag: r,
                        src: s,
                        onLoad: this.handleImageComplete,
                        onError: this.handleImageLoadError,
                      },
                      n,
                    ),
                  ),
                  D.createElement(kt, {
                    className: p,
                    tag: `div`,
                    src: c || s,
                    style: m,
                    isBgImage: !0,
                    onFocus: this.handleOnMouseOver,
                    onMouseOver: this.handleOnMouseOver,
                    onBlur: this.handleOnMouseOut,
                    onMouseOut: this.handleOnMouseOut,
                    onMouseMove: this.handleOnMouseMove,
                    onTouchStart: this.handleOnTouchStart,
                    onTouchEnd: this.handleOnTouchEnd,
                    onTouchMove: this.handleOnTouchMove,
                  }),
                  this.renderLoading(),
                )
              );
            },
          },
        ],
        [
          {
            key: `midpointBetweenTwoTouches`,
            value: function (e) {
              var t = e.x1,
                n = e.y1;
              return { x: (t + e.x2) / 2, y: (n + e.y2) / 2 };
            },
          },
          {
            key: `distanceBetweenTwoTouches`,
            value: function (e) {
              var t = e.x1,
                n = e.y1,
                r = e.x2,
                i = e.y2;
              return Math.sqrt((r - t) ** 2 + (i - n) ** 2);
            },
          },
        ],
      ),
      t
    );
  })(D.Component)),
  j(Ft, `propTypes`, {
    alt: H.string,
    bgImageProps: H.object,
    bgImageTag: H.string,
    carouselStore: H.object.isRequired,
    className: H.string,
    imageClassName: H.string,
    overlayClassName: H.string,
    spinner: H.func,
    onLoad: H.func,
    onError: H.func,
    src: H.string.isRequired,
    srcZoomed: H.string,
    tag: H.string,
    isPinchZoomEnabled: H.bool,
  }),
  j(Ft, `defaultProps`, {
    alt: void 0,
    bgImageProps: {},
    bgImageTag: `div`,
    className: null,
    imageClassName: null,
    overlayClassName: null,
    isPinchZoomEnabled: !0,
    spinner: null,
    onLoad: null,
    onError: null,
    srcZoomed: null,
    tag: `div`,
  }),
  Ft),
  function () {
    return {};
  },
);
var Rt = {
    slide: `slide___3-Nqo`,
    slideHorizontal: `slideHorizontal___1NzNV`,
    slideInner: `slideInner___2mfX9`,
    focusRing: `focusRing___1airF`,
  },
  zt = [
    `ariaLabel`,
    `carouselStore`,
    `children`,
    `className`,
    `classNameHidden`,
    `classNameVisible`,
    `currentSlide`,
    `index`,
    `innerClassName`,
    `innerTag`,
    `naturalSlideHeight`,
    `naturalSlideWidth`,
    `onBlur`,
    `onFocus`,
    `orientation`,
    `slideSize`,
    `style`,
    `tag`,
    `totalSlides`,
    `visibleSlides`,
    `isIntrinsicHeight`,
  ],
  Bt = (function (e) {
    function t(e) {
      var r;
      return (
        k(this, t),
        (r = n.call(this, e)),
        (r.handleOnFocus = r.handleOnFocus.bind(F(r))),
        (r.handleOnBlur = r.handleOnBlur.bind(F(r))),
        (r.state = { focused: !1 }),
        r
      );
    }
    N(t, e);
    var n = I(t);
    return (
      A(t, [
        {
          key: `isVisible`,
          value: function () {
            var e = this.props,
              t = e.currentSlide,
              n = e.index,
              r = e.visibleSlides;
            return n >= t && n < t + r;
          },
        },
        {
          key: `handleOnFocus`,
          value: function (e) {
            var t = this,
              n = this.props.onFocus;
            this.setState({ focused: !0 }, function () {
              n !== null && n.call(t, e);
            });
          },
        },
        {
          key: `handleOnBlur`,
          value: function (e) {
            var t = this,
              n = this.props.onBlur;
            this.setState({ focused: !1 }, function () {
              n !== null && n.call(t, e);
            });
          },
        },
        {
          key: `renderFocusRing`,
          value: function () {
            return this.state.focused
              ? D.createElement(`div`, {
                  className: [Rt.focusRing, `carousel__slide-focus-ring`].join(
                    ` `,
                  ),
                })
              : null;
          },
        },
        {
          key: `render`,
          value: function () {
            var e = this,
              t = this.props,
              n = t.ariaLabel,
              r = (t.carouselStore, t.children, t.className),
              i = t.classNameHidden,
              a = t.classNameVisible,
              o = (t.currentSlide, t.index, t.innerClassName),
              s = t.innerTag,
              c = t.naturalSlideHeight,
              l = t.naturalSlideWidth,
              u = (t.onBlur, t.onFocus, t.orientation),
              d = t.slideSize,
              f = t.style,
              p = t.tag,
              m = t.totalSlides,
              h = (t.visibleSlides, t.isIntrinsicHeight),
              g = P(t, zt),
              _ = {};
            u === `horizontal`
              ? ((_.width = R(d)), (_.paddingBottom = R((100 * c) / (l * m))))
              : ((_.width = R(100)), (_.paddingBottom = R((100 * c) / l)));
            var v = {};
            h &&
              (u === `horizontal` ? (_.height = `unset`) : (_.width = `unset`),
              (_.paddingBottom = `unset`),
              (v.position = `unset`));
            var y = M({}, _, f),
              b = this.isVisible(),
              x = L([
                Rt.slide,
                u === `horizontal` && Rt.slideHorizontal,
                `carousel__slide`,
                this.state.focused && `carousel__slide--focused`,
                b && a,
                b && `carousel__slide--visible`,
                !b && i,
                !b && `carousel__slide--hidden`,
                r,
              ]),
              S = L([Rt.slideInner, `carousel__inner-slide`, o]);
            return D.createElement(
              p,
              M(
                {
                  ref: function (t) {
                    e.tagRef = t;
                  },
                  "aria-selected": this.isVisible(),
                  "aria-label": n,
                  role: this.props.role,
                  onFocus: this.handleOnFocus,
                  onBlur: this.handleOnBlur,
                  className: x,
                  style: y,
                },
                g,
              ),
              D.createElement(
                s,
                {
                  ref: function (t) {
                    e.innerTagRef = t;
                  },
                  className: S,
                  style: v,
                },
                this.props.children,
                this.renderFocusRing(),
              ),
            );
          },
        },
      ]),
      t
    );
  })(D.PureComponent),
  Vt = V(
    (j(Bt, `propTypes`, {
      ariaLabel: H.string,
      carouselStore: H.object,
      children: U.children,
      className: H.string,
      classNameHidden: H.string,
      classNameVisible: H.string,
      currentSlide: H.number.isRequired,
      index: H.number.isRequired,
      innerClassName: H.string,
      innerTag: H.string,
      naturalSlideHeight: H.number.isRequired,
      naturalSlideWidth: H.number.isRequired,
      onBlur: H.func,
      onFocus: H.func,
      orientation: U.orientation.isRequired,
      slideSize: H.number.isRequired,
      role: H.string,
      style: H.object,
      tag: H.string,
      totalSlides: H.number.isRequired,
      visibleSlides: H.number.isRequired,
      isIntrinsicHeight: H.bool,
    }),
    j(Bt, `defaultProps`, {
      ariaLabel: `slide`,
      carouselStore: null,
      children: null,
      className: null,
      classNameHidden: null,
      classNameVisible: null,
      innerClassName: null,
      innerTag: `div`,
      onBlur: null,
      onFocus: null,
      role: `option`,
      style: {},
      tag: `div`,
      isIntrinsicHeight: !1,
    }),
    Bt),
    function (e) {
      return {
        currentSlide: e.currentSlide,
        naturalSlideHeight: e.naturalSlideHeight,
        naturalSlideWidth: e.naturalSlideWidth,
        orientation: e.orientation,
        slideSize: e.slideSize,
        totalSlides: e.totalSlides,
        visibleSlides: e.visibleSlides,
        isIntrinsicHeight: e.isIntrinsicHeight,
      };
    },
  ),
  Ht = (function () {
    function e() {
      k(this, e);
    }
    return (
      A(
        e,
        [
          {
            key: `parents`,
            value: function (e, t) {
              return e.parentNode === null
                ? t
                : this.parents(e.parentNode, t.concat([e]));
            },
          },
          {
            key: `scrollParent`,
            value: function (t) {
              for (
                var n = this.parents(t.parentNode, []), r = 0;
                r < n.length;
                r += 1
              )
                if (e.scroll(n[r])) return n[r];
              return document.scrollingElement || document.documentElement;
            },
          },
          {
            key: `getScrollParent`,
            value: function (t) {
              return e.isNodeValid(t) ? this.scrollParent(t) : null;
            },
          },
        ],
        [
          {
            key: `style`,
            value: function (e, t) {
              return getComputedStyle(e, null).getPropertyValue(t);
            },
          },
          {
            key: `overflow`,
            value: function (t) {
              return (
                e.style(t, `overflow`) +
                e.style(t, `overflow-y`) +
                e.style(t, `overflow-x`)
              );
            },
          },
          {
            key: `scroll`,
            value: function (t) {
              return /(auto|scroll)/.test(e.overflow(t));
            },
          },
          {
            key: `isNodeValid`,
            value: function (e) {
              return e instanceof HTMLElement || e instanceof SVGElement;
            },
          },
        ],
      ),
      e
    );
  })(),
  J = {
    horizontalSlider: `horizontalSlider___281Ls`,
    touchDisabled: `touchDisabled___2qs4y`,
    horizontalSliderTray: `horizontalSliderTray___1L-0W`,
    verticalSlider: `verticalSlider___34ZFD`,
    verticalSliderTray: `verticalSliderTray___267D8`,
    verticalTray: `verticalTray___12Key`,
    verticalSlideTrayWrap: `verticalSlideTrayWrap___2nO7o`,
    sliderTray: `sliderTray___-vHFQ`,
    sliderAnimation: `sliderAnimation___300FY`,
    masterSpinnerContainer: `masterSpinnerContainer___1Z6hB`,
  },
  Ut =
    `ariaLabel.carouselStore.children.className.classNameAnimation.classNameTray.classNameTrayWrap.currentSlide.disableAnimation.disableKeyboard.dragEnabled.hasMasterSpinner.interval.isPageScrollLocked.isPlaying.lockOnWindowScroll.masterSpinnerFinished.moveThreshold.naturalSlideHeight.naturalSlideWidth.onMasterSpinner.orientation.playDirection.privateUnDisableAnimation.slideSize.slideTraySize.spinner.style.totalSlides.touchEnabled.trayProps.trayTag.visibleSlides.isIntrinsicHeight`.split(
      `.`,
    ),
  Wt = [
    `dragStep`,
    `step`,
    `infinite`,
    `preventVerticalScrollOnTouch`,
    `preventingVerticalScroll`,
    `horizontalPixelThreshold`,
    `verticalPixelThreshold`,
  ],
  Gt = [
    `className`,
    `onClickCapture`,
    `onMouseDown`,
    `onTouchCancel`,
    `onTouchEnd`,
    `onTouchMove`,
    `onTouchStart`,
    `ref`,
    `style`,
  ],
  Kt = (function (e) {
    function t(e) {
      var r;
      return (
        k(this, t),
        (r = n.call(this, e)),
        (r.getSliderRef = r.getSliderRef.bind(F(r))),
        (r.handleDocumentScroll = r.handleDocumentScroll.bind(F(r))),
        (r.handleOnClickCapture = r.handleOnClickCapture.bind(F(r))),
        (r.handleOnKeyDown = r.handleOnKeyDown.bind(F(r))),
        (r.handleOnMouseDown = r.handleOnMouseDown.bind(F(r))),
        (r.handleOnMouseMove = r.handleOnMouseMove.bind(F(r))),
        (r.handleOnMouseUp = r.handleOnMouseUp.bind(F(r))),
        (r.handleOnTouchCancel = r.handleOnTouchCancel.bind(F(r))),
        (r.handleOnTouchEnd = r.handleOnTouchEnd.bind(F(r))),
        (r.handleOnTouchMove = r.handleOnTouchMove.bind(F(r))),
        (r.handleOnTouchStart = r.handleOnTouchStart.bind(F(r))),
        (r.playBackward = r.playBackward.bind(F(r))),
        (r.playForward = r.playForward.bind(F(r))),
        (r.callCallback = r.callCallback.bind(F(r))),
        (r.blockWindowScroll = r.blockWindowScroll.bind(F(r))),
        (r.state = {
          cancelNextClick: !1,
          deltaX: 0,
          deltaY: 0,
          isBeingMouseDragged: !1,
          isBeingTouchDragged: !1,
          preventingVerticalScroll: !1,
          startX: 0,
          startY: 0,
        }),
        (r.interval = null),
        (r.isDocumentScrolling = null),
        (r.moveTimer = null),
        (r.originalOverflow = null),
        (r.scrollParent = null),
        (r.scrollStopTimer = null),
        r
      );
    }
    N(t, e);
    var n = I(t);
    return (
      A(
        t,
        [
          {
            key: `componentDidMount`,
            value: function () {
              (this.props.lockOnWindowScroll &&
                window.addEventListener(
                  `scroll`,
                  this.handleDocumentScroll,
                  !1,
                ),
                (this.props.touchEnabled ||
                  this.props.preventVerticalScrollOnTouch) &&
                  window.addEventListener(
                    `touchmove`,
                    this.blockWindowScroll,
                    !1,
                  ),
                document.documentElement.addEventListener(
                  `mouseleave`,
                  this.handleOnMouseUp,
                  !1,
                ),
                document.documentElement.addEventListener(
                  `mousemove`,
                  this.handleOnMouseMove,
                  !1,
                ),
                document.documentElement.addEventListener(
                  `mouseup`,
                  this.handleOnMouseUp,
                  !1,
                ),
                this.props.isPlaying && this.play());
            },
          },
          {
            key: `componentDidUpdate`,
            value: function (e) {
              (!e.isPlaying && this.props.isPlaying && this.play(),
                e.isPlaying && !this.props.isPlaying && this.stop(),
                !e.isPageScrollLocked &&
                  this.props.isPageScrollLocked &&
                  this.lockScroll(),
                e.isPageScrollLocked &&
                  !this.props.isPageScrollLocked &&
                  this.unlockScroll(),
                !1 === e.privateUnDisableAnimation &&
                  !0 === this.props.privateUnDisableAnimation &&
                  this.props.carouselStore.setStoreState({
                    privateUnDisableAnimation: !1,
                    disableAnimation: !1,
                  }));
            },
          },
          {
            key: `componentWillUnmount`,
            value: function () {
              (document.documentElement.removeEventListener(
                `mouseleave`,
                this.handleOnMouseUp,
                !1,
              ),
                document.documentElement.removeEventListener(
                  `mousemove`,
                  this.handleOnMouseMove,
                  !1,
                ),
                document.documentElement.removeEventListener(
                  `mouseup`,
                  this.handleOnMouseUp,
                  !1,
                ),
                window.removeEventListener(
                  `scroll`,
                  this.handleDocumentScroll,
                  !1,
                ),
                window.removeEventListener(
                  `touchmove`,
                  this.blockWindowScroll,
                  !1,
                ),
                this.stop(),
                window.cancelAnimationFrame.call(window, this.moveTimer),
                window.clearTimeout(this.scrollStopTimer),
                (this.isDocumentScrolling = null),
                (this.moveTimer = null),
                (this.scrollStopTimer = null));
            },
          },
          {
            key: `getSliderRef`,
            value: function (e) {
              if (((this.sliderTrayElement = e), e && window)) {
                var t = e.closest(`.carousel`);
                t &&
                  (this.rtl =
                    window
                      .getComputedStyle(t, null)
                      .getPropertyValue(`direction`) === `rtl`);
              }
            },
          },
          {
            key: `fakeOnDragStart`,
            value: function (e) {
              var t = e.screenX,
                n = e.screenY,
                r = e.touchDrag,
                i = r !== void 0 && r,
                a = e.mouseDrag,
                o = a !== void 0 && a;
              (this.props.carouselStore.setStoreState({ isPlaying: !1 }),
                window.cancelAnimationFrame.call(window, this.moveTimer),
                this.props.orientation === `vertical` &&
                  this.props.carouselStore.setStoreState({
                    isPageScrollLocked: !0,
                  }),
                this.setState({
                  isBeingTouchDragged: i,
                  isBeingMouseDragged: o,
                  startX: t,
                  startY: n,
                }));
            },
          },
          {
            key: `fakeOnDragMove`,
            value: function (e, t) {
              var n = this;
              (window.cancelAnimationFrame.call(window, this.moveTimer),
                (this.moveTimer = window.requestAnimationFrame.call(
                  window,
                  function () {
                    n.setState(function (r) {
                      return {
                        deltaX: (e - r.startX) * (n.rtl ? -1 : 1),
                        deltaY: t - r.startY,
                        preventingVerticalScroll:
                          Math.abs(t - r.startY) <=
                            n.props.verticalPixelThreshold &&
                          Math.abs(e - r.startX) >=
                            n.props.horizontalPixelThreshold,
                      };
                    });
                  },
                )));
            },
          },
          {
            key: `fakeOnDragEnd`,
            value: function () {
              (window.cancelAnimationFrame.call(window, this.moveTimer),
                this.computeCurrentSlide(),
                this.props.orientation === `vertical` &&
                  this.props.carouselStore.setStoreState({
                    isPageScrollLocked: !1,
                  }),
                this.setState({
                  deltaX: 0,
                  deltaY: 0,
                  isBeingTouchDragged: !1,
                  isBeingMouseDragged: !1,
                }),
                (this.isDocumentScrolling =
                  !this.props.lockOnWindowScroll && null));
            },
          },
          {
            key: `callCallback`,
            value: function (e, t) {
              var n = this.props.trayProps;
              n && typeof n[e] == `function` && (t.persist(), n[e](t));
            },
          },
          {
            key: `handleOnMouseDown`,
            value: function (e) {
              if (!this.props.dragEnabled)
                return void this.callCallback(`onMouseDown`, e);
              (e.preventDefault(),
                this.fakeOnDragStart({
                  screenX: e.screenX,
                  screenY: e.screenY,
                  mouseDrag: !0,
                }),
                this.callCallback(`onMouseDown`, e));
            },
          },
          {
            key: `handleOnMouseMove`,
            value: function (e) {
              this.state.isBeingMouseDragged &&
                (this.setState({ cancelNextClick: !0 }),
                e.preventDefault(),
                this.fakeOnDragMove(e.screenX, e.screenY));
            },
          },
          {
            key: `handleOnMouseUp`,
            value: function (e) {
              this.state.isBeingMouseDragged &&
                (e.preventDefault(), this.fakeOnDragEnd());
            },
          },
          {
            key: `handleOnClickCapture`,
            value: function (e) {
              if (!this.state.cancelNextClick)
                return void this.callCallback(`onClickCapture`, e);
              (e.preventDefault(),
                this.setState({ cancelNextClick: !1 }),
                this.callCallback(`onClickCapture`, e));
            },
          },
          {
            key: `handleOnTouchStart`,
            value: function (e) {
              if (!this.props.touchEnabled)
                return void this.callCallback(`onTouchStart`, e);
              this.props.orientation === `vertical` && e.preventDefault();
              var t = e.targetTouches[0];
              (this.fakeOnDragStart({
                screenX: t.screenX,
                screenY: t.screenY,
                touchDrag: !0,
              }),
                this.callCallback(`onTouchStart`, e));
            },
          },
          {
            key: `handleDocumentScroll`,
            value: function () {
              var e = this;
              this.props.touchEnabled &&
                ((this.isDocumentScrolling = !0),
                window.clearTimeout(this.scrollStopTimer),
                (this.scrollStopTimer = window.setTimeout(function () {
                  e.isDocumentScrolling = !1;
                }, 66)));
            },
          },
          {
            key: `handleOnTouchMove`,
            value: function (e) {
              if (
                !this.props.touchEnabled ||
                (this.props.lockOnWindowScroll && this.isDocumentScrolling)
              )
                return void this.callCallback(`onTouchMove`, e);
              var t = e.targetTouches[0];
              t &&
                (this.fakeOnDragMove(t.screenX, t.screenY),
                this.callCallback(`onTouchMove`, e));
            },
          },
          {
            key: `forward`,
            value: function () {
              var e = this.props,
                t = e.currentSlide,
                n = e.step,
                r = e.totalSlides,
                i = e.visibleSlides;
              return Math.min(t + n, r - i);
            },
          },
          {
            key: `backward`,
            value: function () {
              var e = this.props,
                t = e.currentSlide,
                n = e.step;
              return Math.max(t - n, 0);
            },
          },
          {
            key: `handleOnKeyDown`,
            value: function (e) {
              var t = e.keyCode,
                n = this.props,
                r = n.carouselStore,
                i = n.currentSlide,
                a = n.disableKeyboard,
                o = n.totalSlides,
                s = n.visibleSlides,
                c = {};
              !0 === a ||
                o <= s ||
                (t === 37 &&
                  (e.preventDefault(),
                  this.focus(),
                  (c.currentSlide = Math.max(0, i - 1)),
                  (c.isPlaying = !1)),
                t === 39 &&
                  (e.preventDefault(),
                  this.focus(),
                  (c.currentSlide = Math.min(o - s, i + 1)),
                  (c.isPlaying = !1)),
                r.setStoreState(c));
            },
          },
          {
            key: `playForward`,
            value: function () {
              var e = this.props,
                t = e.carouselStore,
                n = e.currentSlide;
              t.setStoreState({
                currentSlide: this.forward() === n ? 0 : this.forward(),
              });
            },
          },
          {
            key: `playBackward`,
            value: function () {
              var e = this.props,
                t = e.carouselStore,
                n = e.currentSlide,
                r = e.totalSlides,
                i = e.visibleSlides;
              t.setStoreState({
                currentSlide: this.backward() === n ? r - i : this.backward(),
              });
            },
          },
          {
            key: `play`,
            value: function () {
              var e = this.props.playDirection;
              this.interval = setInterval(
                e === `forward` ? this.playForward : this.playBackward,
                this.props.interval,
              );
            },
          },
          {
            key: `stop`,
            value: function () {
              (window.clearInterval(this.interval), (this.interval = null));
            },
          },
          {
            key: `lockScroll`,
            value: function () {
              var e = new Ht();
              ((this.scrollParent = e.getScrollParent(this.sliderTrayElement)),
                this.scrollParent &&
                  ((this.originalOverflow =
                    this.originalOverflow || this.scrollParent.style.overflow),
                  (this.scrollParent.style.overflow = `hidden`)));
            },
          },
          {
            key: `unlockScroll`,
            value: function () {
              this.scrollParent &&=
                ((this.scrollParent.style.overflow = this.originalOverflow),
                (this.originalOverflow = null),
                null);
            },
          },
          {
            key: `blockWindowScroll`,
            value: function (e) {
              this.state.preventingVerticalScroll &&
                (e.preventDefault(), e.stopImmediatePropagation());
            },
          },
          {
            key: `computeCurrentSlide`,
            value: function () {
              var e = t.slideSizeInPx(
                  this.props.orientation,
                  this.sliderTrayElement.clientWidth,
                  this.sliderTrayElement.clientHeight,
                  this.props.totalSlides,
                ),
                n = t.slidesMoved(
                  this.props.moveThreshold,
                  this.props.orientation,
                  this.state.deltaX,
                  this.state.deltaY,
                  e,
                  this.props.dragStep,
                ),
                r =
                  this.props.totalSlides -
                  Math.min(this.props.totalSlides, this.props.visibleSlides),
                i = Ve({ min: 0, max: r, x: this.props.currentSlide + n });
              (this.props.infinite &&
                (this.props.currentSlide >= r && n > 0 && (i = 0),
                this.props.currentSlide === 0 && n < 0 && (i = r)),
                this.props.carouselStore.setStoreState({ currentSlide: i }));
            },
          },
          {
            key: `focus`,
            value: function () {
              this.sliderElement.focus();
            },
          },
          {
            key: `handleOnTouchEnd`,
            value: function (e) {
              (this.endTouchMove(), this.callCallback(`onTouchEnd`, e));
            },
          },
          {
            key: `handleOnTouchCancel`,
            value: function (e) {
              (this.endTouchMove(), this.callCallback(`onTouchCancel`, e));
            },
          },
          {
            key: `endTouchMove`,
            value: function () {
              this.props.touchEnabled && this.fakeOnDragEnd();
            },
          },
          {
            key: `renderMasterSpinner`,
            value: function () {
              var e = this.props,
                t = e.hasMasterSpinner,
                n = e.masterSpinnerFinished,
                r = e.spinner;
              return t && !n
                ? (typeof this.props.onMasterSpinner == `function` &&
                    this.props.onMasterSpinner(),
                  D.createElement(
                    `div`,
                    {
                      className: L([
                        J.masterSpinnerContainer,
                        `carousel__master-spinner-container`,
                      ]),
                    },
                    r && r(),
                    !r && D.createElement(Nt, null),
                  ))
                : null;
            },
          },
          {
            key: `render`,
            value: function () {
              var e = this,
                t = this.props,
                n = t.ariaLabel,
                r = (t.carouselStore, t.children),
                i = t.className,
                a = t.classNameAnimation,
                o = t.classNameTray,
                s = t.classNameTrayWrap,
                c = t.currentSlide,
                l = t.disableAnimation,
                u =
                  (t.disableKeyboard,
                  t.dragEnabled,
                  t.hasMasterSpinner,
                  t.interval,
                  t.isPageScrollLocked,
                  t.isPlaying,
                  t.lockOnWindowScroll,
                  t.masterSpinnerFinished,
                  t.moveThreshold,
                  t.naturalSlideHeight),
                d = t.naturalSlideWidth,
                f = (t.onMasterSpinner, t.orientation),
                p = (t.playDirection, t.privateUnDisableAnimation, t.slideSize),
                m = t.slideTraySize,
                h = (t.spinner, t.style),
                g = (t.totalSlides, t.touchEnabled),
                _ = t.trayProps,
                v = t.trayTag,
                y = t.visibleSlides,
                b = t.isIntrinsicHeight,
                x = P(t, Ut),
                S = M({}, h),
                C = {};
              f === `vertical` &&
                ((C.height = 0),
                (C.paddingBottom = R((100 * u * y) / d)),
                (C.width = R(100)));
              var w = {},
                T = R(p * c * -1);
              ((this.state.isBeingTouchDragged ||
                this.state.isBeingMouseDragged ||
                l) &&
                (w.transition = `none`),
                b && ((w.display = `flex`), (w.alignItems = `stretch`)),
                f === `vertical`
                  ? ((w.transform = `translateY(${T}) translateY(${this.state.deltaY}px)`),
                    (w.width = R(100)),
                    (w.flexDirection = `column`))
                  : ((w.width = R(m)),
                    (w.transform = `translateX(${T}) translateX(${this.state.deltaX}px)`),
                    (w.flexDirection = `row`)));
              var E = L([
                  f === `vertical` ? J.verticalSlider : J.horizontalSlider,
                  !g && J.touchDisabled,
                  `carousel__slider`,
                  f === `vertical`
                    ? `carousel__slider--vertical`
                    : `carousel__slider--horizontal`,
                  i,
                ]),
                ee = L([
                  J.sliderTrayWrap,
                  `carousel__slider-tray-wrapper`,
                  f === `vertical`
                    ? J.verticalSlideTrayWrap
                    : J.horizontalTrayWrap,
                  f === `vertical`
                    ? `carousel__slider-tray-wrap--vertical`
                    : `carousel__slider-tray-wrap--horizontal`,
                  s,
                ]),
                te = L([
                  J.sliderTray,
                  a || J.sliderAnimation,
                  `carousel__slider-tray`,
                  f === `vertical` ? J.verticalTray : J.horizontalTray,
                  f === `vertical`
                    ? `carousel__slider-tray--vertical`
                    : `carousel__slider-tray--horizontal`,
                  o,
                ]),
                ne =
                  (x.dragStep,
                  x.step,
                  x.infinite,
                  x.preventVerticalScrollOnTouch,
                  x.preventingVerticalScroll,
                  x.horizontalPixelThreshold,
                  x.verticalPixelThreshold,
                  P(x, Wt)),
                O =
                  (_.className,
                  _.onClickCapture,
                  _.onMouseDown,
                  _.onTouchCancel,
                  _.onTouchEnd,
                  _.onTouchMove,
                  _.onTouchStart,
                  _.ref,
                  _.style,
                  P(_, Gt));
              return D.createElement(
                `div`,
                M(
                  {
                    ref: function (t) {
                      e.sliderElement = t;
                    },
                    className: E,
                    "aria-live": `polite`,
                    "aria-label": n,
                    role: this.props.role,
                    style: S,
                    onKeyDown: this.handleOnKeyDown,
                  },
                  ne,
                ),
                D.createElement(
                  `div`,
                  { className: ee, style: C },
                  D.createElement(
                    v,
                    M(
                      {
                        ref: this.getSliderRef,
                        className: te,
                        style: w,
                        onTouchStart: this.handleOnTouchStart,
                        onTouchMove: this.handleOnTouchMove,
                        onTouchEnd: this.handleOnTouchEnd,
                        onTouchCancel: this.handleOnTouchCancel,
                        onMouseDown: this.handleOnMouseDown,
                        onClickCapture: this.handleOnClickCapture,
                      },
                      O,
                    ),
                    r,
                  ),
                  this.renderMasterSpinner(),
                ),
              );
            },
          },
        ],
        [
          {
            key: `slideSizeInPx`,
            value: function (e, t, n, r) {
              return (e === `horizontal` ? t : n) / r;
            },
          },
          {
            key: `slidesMoved`,
            value: function (e, t, n, r, i, a) {
              var o = t === `horizontal` ? n : r,
                s = Math.abs(Math.round(o / i)),
                c = Math.abs(o) >= i * e ? a : 0,
                l = Math.max(c, s);
              if (o < 0) return l;
              var u = -l;
              return u === 0 ? 0 : u;
            },
          },
        ],
      ),
      t
    );
  })(D.Component),
  qt = V(
    (j(Kt, `propTypes`, {
      ariaLabel: H.string,
      carouselStore: H.object.isRequired,
      children: H.node.isRequired,
      className: H.string,
      classNameAnimation: H.string,
      classNameTray: H.string,
      classNameTrayWrap: H.string,
      currentSlide: H.number.isRequired,
      disableAnimation: H.bool,
      disableKeyboard: H.bool,
      dragEnabled: H.bool.isRequired,
      dragStep: H.number,
      hasMasterSpinner: H.bool.isRequired,
      infinite: H.bool,
      interval: H.number.isRequired,
      isPageScrollLocked: H.bool.isRequired,
      isPlaying: H.bool.isRequired,
      lockOnWindowScroll: H.bool.isRequired,
      preventVerticalScrollOnTouch: H.bool,
      horizontalPixelThreshold: H.number,
      verticalPixelThreshold: H.number,
      masterSpinnerFinished: H.bool.isRequired,
      moveThreshold: H.number,
      naturalSlideHeight: H.number.isRequired,
      naturalSlideWidth: H.number.isRequired,
      onMasterSpinner: H.func,
      orientation: U.orientation.isRequired,
      playDirection: U.direction.isRequired,
      privateUnDisableAnimation: H.bool,
      role: H.string,
      slideSize: H.number.isRequired,
      slideTraySize: H.number.isRequired,
      spinner: H.func,
      step: H.number.isRequired,
      style: H.object,
      totalSlides: H.number.isRequired,
      touchEnabled: H.bool.isRequired,
      trayProps: H.shape({
        className: H.string,
        onClickCapture: H.func,
        onMouseDown: H.func,
        onTouchCancel: H.func,
        onTouchEnd: H.func,
        onTouchMove: H.func,
        onTouchStart: H.func,
        ref: H.shape({}),
        style: H.string,
      }),
      trayTag: H.string,
      visibleSlides: H.number,
      isIntrinsicHeight: H.bool,
    }),
    j(Kt, `defaultProps`, {
      ariaLabel: `slider`,
      className: null,
      classNameAnimation: null,
      classNameTray: null,
      classNameTrayWrap: null,
      disableAnimation: !1,
      disableKeyboard: !1,
      dragStep: 1,
      infinite: !1,
      preventVerticalScrollOnTouch: !0,
      horizontalPixelThreshold: 15,
      verticalPixelThreshold: 10,
      moveThreshold: 0.1,
      onMasterSpinner: null,
      privateUnDisableAnimation: !1,
      role: `listbox`,
      spinner: null,
      style: {},
      trayProps: {},
      trayTag: `div`,
      visibleSlides: 1,
      isIntrinsicHeight: !1,
    }),
    Kt),
    function (e) {
      return {
        currentSlide: e.currentSlide,
        disableAnimation: e.disableAnimation,
        privateUnDisableAnimation: e.privateUnDisableAnimation,
        disableKeyboard: e.disableKeyboard,
        dragEnabled: e.dragEnabled,
        hasMasterSpinner: e.hasMasterSpinner,
        infinite: e.infinite,
        interval: e.interval,
        isPageScrollLocked: e.isPageScrollLocked,
        isPlaying: e.isPlaying,
        lockOnWindowScroll: e.lockOnWindowScroll,
        preventingVerticalScroll: e.preventingVerticalScroll,
        masterSpinnerFinished: e.masterSpinnerFinished,
        naturalSlideHeight: e.naturalSlideHeight,
        naturalSlideWidth: e.naturalSlideWidth,
        orientation: e.orientation,
        playDirection: e.playDirection,
        slideSize: e.slideSize,
        slideTraySize: e.slideTraySize,
        step: e.step,
        dragStep: e.dragStep,
        totalSlides: e.totalSlides,
        touchEnabled: e.touchEnabled,
        visibleSlides: e.visibleSlides,
        isIntrinsicHeight: e.isIntrinsicHeight,
      };
    },
  ),
  Jt = `HRbFcf6y6hE-`,
  Yt = `-ZUk3xT7ZlY-`,
  Xt = `KLUTL0g4Wbo-`,
  Zt = `glnkf1Fqlvc-`,
  Qt = `loez15u80yI-`,
  Y = r(),
  $t = `bTrailerCarouselAutoAdvance`,
  en,
  tn = new Set();
function nn() {
  if (en === void 0) {
    let e = c($t);
    en = !e || e.toLowerCase() === `true`;
  }
  return en;
}
function rn(e) {
  (w($t, String(e), 3650), (en = e), tn.forEach((e) => e()));
}
function an(e) {
  return (tn.add(e), () => tn.delete(e));
}
function on() {
  return [D.useSyncExternalStore(an, nn, () => !0), rn];
}
function sn(e) {
  let [t, n] = on();
  return (0, Y.jsx)(`div`, {
    className: f(Qt, e.bPhoneOnly && `fvIP8xIxKbo-`),
    children: (0, Y.jsx)(h, {
      className: f(a, Zt),
      controlled: !0,
      checked: t,
      label: l(`#SaleTrailerCarousel_AutoAdvanceEnabled`),
      onChange: n,
    }),
  });
}
var cn = 1e4;
function ln(e) {
  let {
      className: t,
      currentItemKey: n,
      autoAdvanceMsec: r,
      fnAdvance: i,
      enabled: a,
      pauseReason: o,
      countdownToken: c = `#SaleTrailerCarousel_NextGameInSeconds`,
      progressTarget: l,
    } = e,
    [u] = on(),
    d = r === void 0 ? cn : r,
    [p, m] = D.useState(d),
    h = o !== void 0,
    g = un(o);
  (b(
    () => {
      let e = p - 30;
      e <= 0 ? (i(), m(d)) : m(Math.max(e, 0));
    },
    30,
    [d],
    a && u && !h && d > 0 && p > 0,
  ),
    D.useEffect(() => {
      m(d);
    }, [n, d, u]));
  let _ = `${100 - (p / d) * 100}%`,
    v = !a || !u ? `off` : h ? `paused` : `running`;
  return (
    D.useEffect(() => {
      let e = l?.current;
      e &&
        (e.style.setProperty(`--auto-advance-ratio`, _),
        (e.dataset.autoAdvance = v));
    }, [l, _, v]),
    (0, Y.jsxs)(`div`, {
      className: t,
      children: [
        (0, Y.jsxs)(`div`, {
          className: f(Jt, (!a || !u) && `X8q-iPdWKKw-`, h && `_3E-10Et-w2o-`),
          children: [
            (0, Y.jsx)(`div`, {
              className: Yt,
              children: !h || !g ? s(c, Math.ceil(p / 1e3)) : g,
            }),
            (0, Y.jsx)(`div`, {
              className: Xt,
              style: { "--auto-advance-ratio": _ },
            }),
          ],
        }),
        (0, Y.jsx)(sn, {}),
      ],
    })
  );
}
function un(e) {
  switch (e) {
    case 4:
      return l(`#SaleTrailerCarousel_AutoAdvanceVideoPaused`);
    case 3:
    case 5:
      return l(`#SaleTrailerCarousel_AutoAdvanceHover`);
  }
}
function dn() {
  let [e, t] = D.useState(!1),
    [n, r] = D.useState(!1);
  D.useEffect(() => {
    let e = () => t(document.hidden);
    return (
      document.addEventListener(`visibilitychange`, e),
      () => document.removeEventListener(`visibilitychange`, e)
    );
  }, []);
  let i = D.useCallback((e) => r(!e.isIntersecting), []);
  return {
    bTabHidden: e,
    bOffscreen: n,
    refIntersection: C(i, { threshold: 0.5 }),
  };
}
var fn = `_--jO3lLROzo-`,
  pn = `DyOrE-LFQDQ-`,
  mn = `_538FwVlPb0E-`,
  hn = `bYSGIkS6GvM-`,
  gn = `eROFrrQM5Ew-`,
  _n = `bKYQmUBfOtY-`,
  vn = `Udbg33O1Kjs-`,
  yn = `ux4DPxJOkL8-`,
  bn = `-LFP33ltPBY-`,
  xn = `_4uWRflget-8-`,
  Sn = `IxjyotVSZiA-`,
  Cn = `cD9zjaueru0-`,
  wn = `_6KPsWUgnjok-`,
  Tn = `RiCuzM-PsMk-`,
  En = `_8kxQAkw3gko-`,
  Dn = `CKl3kyOE6XE-`,
  On = `_4CFowarbZF0-`,
  kn = `I5j74q712SQ-`,
  An = `FStnZRH332A-`,
  jn = `eqYBsdUkt5U-`,
  X = 9;
function Mn(e, t) {
  let n = D.useRef(0);
  if (e <= X)
    return {
      rgPills: Array.from({ length: e }, (e, t) => ({ nPage: t })),
      strClassName: kn,
      bWindowed: !1,
      nPages: e,
      nSelectedPage: t,
    };
  let r = n.current;
  return (
    t < r ? (r = t) : t >= r + X && (r = t - X + 1),
    (r = Math.min(Math.max(r, 0), e - X)),
    (n.current = r),
    {
      rgPills: Array.from({ length: X }, (e, t) => ({ nPage: r + t })),
      strClassName: kn,
      bWindowed: !0,
      nPages: e,
      nSelectedPage: t,
    }
  );
}
function Nn(e) {
  let { pillWindow: t, children: n } = e;
  return (0, Y.jsxs)(`div`, {
    className: On,
    children: [
      (0, Y.jsx)(`div`, { className: t.strClassName, children: n }),
      t.bWindowed &&
        (0, Y.jsx)(`span`, {
          className: `xAhUZDLR-Fs-`,
          children: l(
            `#Sale_Carousel_PageOfPages`,
            g(t.nSelectedPage + 1),
            g(t.nPages),
          ),
        }),
    ],
  });
}
function Pn() {
  return An;
}
function Fn(e) {
  let { bSelected: t, bCountdown: n } = e,
    r = t && n;
  return (0, Y.jsx)(`span`, {
    className: f(jn, t && `bY2thn3lfUw-`, r && `D6a-33r-4xk-`),
    children: r && (0, Y.jsx)(`span`, { className: `NItUkZKCFW8-` }),
  });
}
function In(e) {
  let { count: t, selectedIndex: n, fnNavigate: r, bCountdown: i } = e,
    a = Mn(t, n);
  return (0, Y.jsx)(v, {
    "flow-children": `row`,
    className: f(Dn, En),
    children: (0, Y.jsx)(Nn, {
      pillWindow: a,
      children: a.rgPills.map((e) =>
        (0, Y.jsx)(
          `div`,
          {
            className: Pn(),
            onClick: r ? () => r(e.nPage) : void 0,
            children: (0, Y.jsx)(Fn, {
              bSelected: e.nPage === n,
              bCountdown: i,
            }),
          },
          e.nPage,
        ),
      ),
    }),
  });
}
var Ln = `_1MsO62M-piw-`,
  Rn = `QZKBcFqGSTo-`,
  zn = 0.6;
function Bn(e, t, n) {
  let r = D.useRef(t);
  r.current = t;
  let i = !!t;
  D.useEffect(() => {
    if (!i || !e || typeof IntersectionObserver > `u`) return;
    let t = Array.from(e.children);
    if (!t.length) return;
    let n = Math.round(e.scrollLeft / e.clientWidth),
      a = new IntersectionObserver(
        (e) => {
          for (let i of e) {
            if (!i.isIntersecting || i.intersectionRatio < zn) continue;
            let e = t.indexOf(i.target);
            e < 0 || e === n || ((n = e), r.current?.(e));
          }
        },
        { root: e, threshold: zn },
      );
    for (let e of t) a.observe(e);
    return () => a.disconnect();
  }, [e, i, n]);
}
function Vn(e, t, n, r) {
  let i = e.getBoundingClientRect(),
    a = t.getBoundingClientRect();
  return n ? i.right - r - a.right : a.left - (i.left + r);
}
function Hn(e) {
  return Array.from(e.children).filter((e) => e.getClientRects().length > 0);
}
var Un = 10;
function Wn(e, t, n) {
  let [r, i] = D.useState(0),
    [a, o] = D.useState(t);
  return (
    D.useEffect(() => {
      if (!n || !e) return;
      let t = 0,
        r = () => {
          t = 0;
          let n = Hn(e);
          o(n.length);
          let r = e.scrollWidth - e.clientWidth,
            a = r > 0 && Math.abs(e.scrollLeft) >= r - 2,
            s = getComputedStyle(e),
            c = s.direction === `rtl`,
            l = parseFloat(s.scrollPaddingInlineStart) || 0;
          if (
            (e.toggleAttribute(
              `data-more-after`,
              Math.abs(e.scrollLeft) < r - 2,
            ),
            e.toggleAttribute(
              `data-more-before`,
              a &&
                n.some((t) => {
                  let n = Vn(e, t, c, l);
                  return n < -2 && n + t.getBoundingClientRect().width > 2;
                }),
            ),
            a)
          ) {
            i(n.length - 1);
            return;
          }
          let u = 0;
          (n.forEach((t, n) => {
            Vn(e, t, c, l) <= Un && (u = n);
          }),
            i(u));
        },
        a = () => {
          t ||= requestAnimationFrame(r);
        };
      e.addEventListener(`scroll`, a, { passive: !0 });
      let s = new ResizeObserver(a);
      s.observe(e);
      for (let t of Array.from(e.children)) s.observe(t);
      return (
        r(),
        () => {
          (e.removeEventListener(`scroll`, a),
            s.disconnect(),
            t && cancelAnimationFrame(t));
        }
      );
    }, [e, t, n]),
    [
      r,
      D.useCallback(
        (t) => {
          let n = e ? Hn(e)[t] : void 0;
          if (!e || !n) return;
          let r = getComputedStyle(e),
            i = r.direction === `rtl`,
            a = Vn(e, n, i, parseFloat(r.scrollPaddingInlineStart) || 0);
          e.scrollBy({ left: i ? -a : a, behavior: `smooth` });
        },
        [e],
      ),
      a,
    ]
  );
}
function Gn(e) {
  let { nSlideIndex: t, nStartingSlideIndex: n, ref: r, children: i } = e;
  return n === void 0
    ? i
    : (0, Y.jsx)(`div`, { ref: t === n ? r : void 0, children: i });
}
function Kn(e) {
  let {
      padded: t,
      gap: n,
      children: r,
      bLazyRenderChildren: a,
      lazyRenderPlaceholderWidth: s,
      lazyRenderPlaceholderHeight: c,
      startingSlide: l,
      onSlide: u,
    } = e,
    d = D.useRef(null),
    p = D.useRef(null),
    m = te(),
    h = D.Children.count(r),
    [g, _] = D.useState(null),
    y = D.useCallback((e) => {
      ((d.current = e), _(e));
    }, []);
  Bn(g, u, h);
  let b = D.useContext(i) && !m && h > 1,
    [x, S, C] = Wn(g, h, b);
  D.useLayoutEffect(() => {
    d.current &&
      p.current &&
      (d.current.scrollLeft +=
        p.current.getBoundingClientRect().left -
        d.current.getBoundingClientRect().left);
  }, [l]);
  let w = D.Children.map(r, (e, t) =>
      a
        ? (0, Y.jsx)(o, {
            rootMargin: `0px 50% 0px 50%`,
            horizontal: !0,
            placeholderWidth: s ?? 1,
            placeholderHeight: 1,
            holdGamepadFocus: m,
            children: (0, Y.jsx)(Gn, {
              nSlideIndex: t,
              nStartingSlideIndex: l,
              ref: p,
              children: e,
            }),
          })
        : (0, Y.jsx)(Gn, {
            nSlideIndex: t,
            nStartingSlideIndex: l,
            ref: p,
            children: e,
          }),
    ),
    T = (0, Y.jsx)(v, {
      "flow-children": `row`,
      style: { gap: n ? n + `px` : void 0 },
      className: f(
        { SaleSectionCarouselPadding: t },
        `ScrollSnapCarousel`,
        `SaleSectionCarousel`,
        Ln,
        b && `DE3YQ2XTqZE-`,
        e.className,
      ),
      ref: y,
      children: w,
    }),
    E = b
      ? (0, Y.jsxs)(`div`, {
          className: f(Rn, `PillScrollRowCtn`),
          children: [
            T,
            (0, Y.jsx)(In, { count: C, selectedIndex: x, fnNavigate: S }),
          ],
        })
      : T;
  return a
    ? (0, Y.jsx)(o, {
        rootMargin: `50% 0px 50% 0px`,
        horizontal: !1,
        placeholderWidth: 1,
        placeholderHeight: c ?? 1,
        children: E,
      })
    : E;
}
var qn = e(n());
function Jn(e, t) {
  let {
      currentSlide: n,
      step: r,
      totalSlides: i,
      visibleSlides: a,
      infinite: o,
    } = e,
    s = i - a,
    c;
  return (
    (c =
      t === `next`
        ? o && n === s
          ? 0
          : Math.min(n + r, s)
        : o && n === 0
          ? s
          : Math.max(n - r, 0)),
    c === n ? void 0 : c
  );
}
function Z(e) {
  let {
      eDirection: t,
      onNavIntent: n,
      className: r,
      style: i,
      children: a,
    } = e,
    o = D.useContext(G),
    s = D.useRef(n);
  s.current = n;
  let c = D.useRef(!1),
    l = D.useRef(!1),
    u = D.useCallback(() => {
      let e = Jn(o.state, t);
      e !== void 0 && s.current?.(e, t);
    }, [o, t]),
    d = !!n;
  D.useEffect(() => {
    if (!d) return;
    let e = o.state.currentSlide,
      t = () => {
        let t = o.state.currentSlide;
        t !== e && ((e = t), (c.current || l.current) && u());
      };
    return (o.subscribe(t), () => o.unsubscribe(t));
  }, [d, o, u]);
  let f = t === `next` ? mt : it;
  return n
    ? (0, Y.jsx)(f, {
        className: r,
        style: i,
        "aria-label": e[`aria-label`],
        onMouseEnter: () => {
          ((c.current = !0), u());
        },
        onMouseLeave: () => {
          c.current = !1;
        },
        onFocus: () => {
          ((l.current = !0), u());
        },
        onBlur: () => {
          l.current = !1;
        },
        children: a,
      })
    : (0, Y.jsx)(f, {
        className: r,
        style: i,
        "aria-label": e[`aria-label`],
        children: a,
      });
}
var Yn = V(
  class extends D.Component {
    render() {
      let {
          showArrows: e,
          arrowFill: t,
          arrowStyle: n,
          onNavIntent: r,
        } = this.props,
        i = this.props.visibleSlides,
        a = this.props.totalSlides,
        o = this.props.currentSlide;
      if (i >= a) return null;
      let s = (100 * o) / a,
        c = 100 * (1 - Math.min(o + i, a) / a),
        l = s + (50 * i) / a,
        u = 100 - l;
      return (0, Y.jsxs)(`div`, {
        className: vn,
        children: [
          e &&
            (0, Y.jsx)(Z, {
              eDirection: `previous`,
              onNavIntent: r,
              className: f(`iqx2UWGqqKU-`, `oKffwUnx6co-`, `_--jO3lLROzo-`),
              children: (0, Y.jsx)($, {
                arrowFill: t,
                arrowStyle: n,
                direction: `left`,
              }),
            }),
          (0, Y.jsxs)(`div`, {
            className: xn,
            children: [
              (0, Y.jsx)(`div`, { className: Sn }),
              (0, Y.jsx)(`div`, {
                className: Cn,
                style: { insetInlineStart: s + `%`, insetInlineEnd: c + `%` },
              }),
              (0, Y.jsx)(`div`, {
                className: yn,
                style: { insetInlineStart: `0%`, width: l + `%` },
                children: (0, Y.jsx)(Z, {
                  eDirection: `previous`,
                  onNavIntent: r,
                  className: f(fn, bn),
                  style: { color: `red` },
                  children: (0, Y.jsx)(`div`, {}),
                }),
              }),
              (0, Y.jsx)(`div`, {
                className: yn,
                style: { insetInlineEnd: `0%`, width: u + `%` },
                children: (0, Y.jsx)(Z, {
                  eDirection: `next`,
                  onNavIntent: r,
                  className: f(fn, bn),
                  children: (0, Y.jsx)(`div`, {}),
                }),
              }),
            ],
          }),
          e &&
            (0, Y.jsx)(Z, {
              eDirection: `next`,
              onNavIntent: r,
              className: f(`iqx2UWGqqKU-`, `O2Vg9rmPwSE-`, `_--jO3lLROzo-`),
              children: (0, Y.jsx)($, {
                arrowFill: t,
                arrowStyle: n,
                direction: `right`,
              }),
            }),
        ],
      });
    }
  },
  (e) => ({
    currentSlide: e.currentSlide,
    totalSlides: e.totalSlides,
    visibleSlides: e.visibleSlides,
  }),
);
function Xn(e) {
  let { bForceSimpleCarousel: t, screenIsWide: n, children: r } = e,
    i = te();
  return (n || i) && !t
    ? (0, Y.jsx)(Zn, { ...e, children: r })
    : (0, Y.jsx)(Kn, { ...e, children: r });
}
function Zn(e) {
  let t = te(),
    n = D.useContext(i),
    [r, a] = D.useState(!1),
    { bTabHidden: s, bOffscreen: c, refIntersection: l } = dn(),
    u = () => D.Children.count(e.children),
    p = () => Math.min(u(), e.visibleElements),
    m = () =>
      D.Children.map(e.children, (n, r) => {
        let i =
          e.bLazyRenderChildren && !t
            ? (0, Y.jsx)(o, {
                rootMargin: `0px 100% 0px 100%`,
                horizontal: !0,
                placeholderWidth: e.lazyRenderPlaceholderWidth ?? 1,
                placeholderHeight: e.lazyRenderPlaceholderHeight ?? 1,
                children: n,
              })
            : n;
        return (0, Y.jsx)(
          Vt,
          {
            className: wn,
            index: r,
            role: `listitem`,
            "aria-label": void 0,
            children: i,
          },
          `slide_` + r,
        );
      }),
    h = u(),
    g = p();
  if (!h || !g) return null;
  let _ = g < h,
    y = e.hideArrows || !_,
    b = !_ || e.hidePips,
    x = !!e.bAutoAdvance && _ && !t,
    S;
  r && !d() ? (S = 5) : s ? (S = 1) : c && (S = 2);
  let C = 4 / 3,
    w = !0;
  e.slideAspectRatio && ((C = e.slideAspectRatio), (w = !1));
  let T = `items_in_row_${e.visibleElements}`;
  return (0, Y.jsx)(v, {
    "flow-children": `row`,
    className: f(pn, e.className, T),
    navKey: e.navKey,
    ref: l,
    onMouseEnter: () => a(!0),
    onMouseLeave: () => a(!1),
    children: (0, Y.jsxs)(nt, {
      visibleSlides: e.visibleElements,
      totalSlides: u(),
      naturalSlideWidth: 100 * C,
      naturalSlideHeight: 100,
      step: e.visibleElements,
      infinite: !e.disableEdgeWrap,
      isIntrinsicHeight: w,
      dragEnabled: !1,
      touchEnabled: !1,
      lockOnWindowScroll: !0,
      orientation: `horizontal`,
      disableKeyboard: !0,
      currentSlide: e.startingSlide,
      children: [
        (0, Y.jsx)(tr, {
          bHideArrows: y,
          onSlide: e.onSlide,
          onNavIntent: e.onNavIntent,
          arrowFill: e.arrowFill,
          arrowStyle: e.arrowStyle,
          children: m(),
        }),
        !b &&
          (e.useTestScrollbar && !n
            ? (0, Y.jsx)(Yn, {
                showArrows: y,
                onNavIntent: e.onNavIntent,
                carouselStore: null,
              })
            : (0, Y.jsx)(`div`, {
                className: (0, qn.default)({
                  "I8j65FBXdOY-": !0,
                  "_8kxQAkw3gko-": n,
                  "uhUggqIYXBc-": e.className?.includes(`template-carousel`),
                }),
                children: (0, Y.jsx)(Qn, {
                  ...e,
                  nPageSize: g,
                  children: e.children,
                }),
              })),
        x && (0, Y.jsx)(er, { pauseReason: S }),
      ],
    }),
  });
}
function Qn(e) {
  let { nPageSize: t } = e,
    n = D.useContext(G),
    r = D.useContext(i),
    [a, o] = D.useState(n.state.currentSlide);
  D.useEffect(
    () =>
      n.subscribe(() => {
        o(n.state.currentSlide);
      }),
    [n],
  );
  let s = Math.ceil(a / t),
    c = Mn(Math.ceil(D.Children.count(e.children) / t), s);
  return r
    ? (0, Y.jsx)(Nn, {
        pillWindow: c,
        children: c.rgPills.map((e) =>
          (0, Y.jsx)(
            xt,
            {
              slide: e.nPage * t,
              className: Pn(),
              children: (0, Y.jsx)(Fn, { bSelected: e.nPage === s }),
            },
            e.nPage,
          ),
        ),
      })
    : (0, Y.jsx)(Y.Fragment, {
        children: D.Children.map(e.children, (n, r) => {
          if (r % t !== 0) return null;
          let i = s * t === r;
          return (0, Y.jsx)(
            xt,
            {
              slide: r,
              className: _n,
              children: (0, Y.jsx)(rr, { ...e, bIsActive: i }),
            },
            r,
          );
        }),
      });
}
function $n(e) {
  e.current &&= (window.clearTimeout(e.current), null);
}
function er(e) {
  let { pauseReason: t } = e,
    n = D.useContext(G),
    [r, i] = D.useState(n.state.currentSlide),
    [a, o] = D.useState(!0),
    s = D.useRef(null),
    c = D.useRef(n.state.currentSlide);
  D.useEffect(() => {
    let e = () => {
      let e = n.state.currentSlide;
      e !== c.current &&
        ((c.current = e),
        i(e),
        s.current === e ? (s.current = null) : s.current === null && o(!1));
    };
    return (n.subscribe(e), () => n.unsubscribe(e));
  }, [n]);
  let l = D.useCallback(() => {
    let { currentSlide: e, visibleSlides: t, totalSlides: r } = n.state,
      i = 0;
    (e + t < r && (i = Math.min(e + t, r - t)),
      i !== e && ((s.current = i), n.setStoreState({ currentSlide: i })));
  }, [n]);
  return (0, Y.jsx)(ln, {
    className: gn,
    enabled: a,
    currentItemKey: r,
    autoAdvanceMsec: cn,
    fnAdvance: l,
    pauseReason: t,
    countdownToken: `#Carousel_AutoAdvanceNextInSeconds`,
  });
}
function tr(e) {
  let {
      bHideArrows: t,
      children: n,
      onSlide: r,
      onNavIntent: i,
      arrowFill: a,
      arrowStyle: o,
    } = e,
    s = D.useContext(G),
    c = D.useRef(s.state.currentSlide),
    [u, d] = D.useState(null),
    p = D.useRef(null);
  D.useEffect(() => {
    let e = () => {
      let e = c.current,
        t = s.state.currentSlide;
      (r && r(t),
        d(t > e ? `Right` : t < e ? `Left` : null),
        $n(p),
        (p.current = window.setTimeout(() => {
          p.current && (d(null), $n(p));
        }, 1e3)),
        (c.current = t));
    };
    return (
      s.subscribe(e),
      () => {
        (s.unsubscribe(e), $n(p));
      }
    );
  }, [s]);
  let h = !!u && `CarouselSliding` + u;
  return (0, Y.jsxs)(`div`, {
    className: f(mn, `SliderBody`, h),
    children: [
      !t &&
        (0, Y.jsx)(Z, {
          eDirection: `previous`,
          onNavIntent: i,
          className: f(
            `_6KbJ1ZwTIeY-`,
            `oKffwUnx6co-`,
            `_--jO3lLROzo-`,
            `CarouselBtnLeft`,
          ),
          "aria-label": l(`#Carousel_Prev`),
          children: (0, Y.jsx)($, {
            arrowFill: a,
            arrowStyle: o,
            direction: `left`,
          }),
        }),
      (0, Y.jsx)(qt, {
        className: m.GetScrollableClassname(),
        classNameTray: hn,
        classNameAnimation: Tn,
        role: `list`,
        children: (0, Y.jsx)(S, { children: n }),
      }),
      !t &&
        (0, Y.jsx)(Z, {
          eDirection: `next`,
          onNavIntent: i,
          className: f(
            `_6KbJ1ZwTIeY-`,
            `O2Vg9rmPwSE-`,
            `_--jO3lLROzo-`,
            `CarouselBtnRight`,
          ),
          "aria-label": l(`#Carousel_Next`),
          children: (0, Y.jsx)($, {
            arrowFill: a,
            arrowStyle: o,
            direction: `right`,
          }),
        }),
    ],
  });
}
var Q = (function (e) {
    return (
      (e.k_ECutArrowStyle = `single`),
      (e.k_EDoubleArrowStyle = `double`),
      (e.k_EThickChevron = `chevron`),
      (e.k_EFilledArrow = `filled`),
      (e.k_EPointyArrow = `pointy`),
      e
    );
  })({}),
  nr = (function (e) {
    return (
      (e.k_EPillCrumb = `pill`),
      (e.k_ECircularCrumb = `circle`),
      (e.k_ESquareCrumb = `square`),
      e
    );
  })({});
function $(e) {
  let { arrowFill: t, arrowStyle: n, direction: r } = e;
  switch (n) {
    default:
    case Q.k_ECutArrowStyle: {
      let e = r == `right` ? 0 : 180;
      return (0, Y.jsx)(p, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case Q.k_EDoubleArrowStyle: {
      let e = r == `right` ? 180 : 0;
      return (0, Y.jsx)(_, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case Q.k_EThickChevron: {
      let e = r == `right` ? 0 : 180;
      return (0, Y.jsx)(u, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case Q.k_EFilledArrow: {
      let e = r == `right` ? 90 : 270;
      return (0, Y.jsx)(T, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case Q.k_EPointyArrow:
      return (0, Y.jsx)(x, {
        fill: t || `white`,
        role: `presentation`,
        direction: r || `left`,
      });
  }
}
function rr(e) {
  let {
      bIsActive: t,
      breadcrumbActiveColor: n,
      breadcrumbColor: r,
      breadcrumbStyle: i,
    } = e,
    a = t ? n || `#FFFFFF` : r || `#606974`;
  switch (i) {
    default:
    case nr.k_EPillCrumb:
      return (0, Y.jsx)(ee, { fill: a, role: `presentation` });
    case nr.k_ECircularCrumb:
      return (0, Y.jsx)(E, { fill: a, role: `presentation` });
    case nr.k_ESquareCrumb:
      return (0, Y.jsx)(y, { fill: a, role: `presentation` });
  }
}
export { ln as a, Kn as i, rr as n, dn as o, Xn as r, $ as t };
