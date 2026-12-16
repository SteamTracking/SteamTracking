/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
/* Third-party software licenses can be found at licenses.txt */
import {
  At as e,
  H as t,
  cn as n,
  et as r,
  j as i,
  tt as a,
  vt as o,
  z as s,
} from "./chunk~de7f2df91c.js";
import { E as c, Et as l } from "./chunk~25a6634263.js";
import {
  Gn as u,
  Hn as d,
  Kn as f,
  Kt as p,
  Ui as m,
  Wn as h,
  ar as g,
  cr as _,
  vr as v,
  wi as y,
} from "./chunk~1fa4b8f2ff.js";
import { C as b, O as x, m as S, tt as C } from "./chunk~31ad425656.js";
import { n as w } from "./chunk~9d71b14b50.js";
import { t as T } from "./chunk~03152989b9.js";
import { n as E, t as ee } from "./chunk~710e3cfd2f.js";
import { t as te } from "./chunk~967b42dac9.js";
var D = o(),
  O = n(e());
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
function k(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ne(Object(n), !0).forEach(function (t) {
          M(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ne(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function A(e, t) {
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
function j(e, t, n) {
  return (
    t && re(e.prototype, t),
    n && re(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function M(e, t, n) {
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
function N() {
  return (N = Object.assign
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
function P(e, t) {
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
function F(e, t) {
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
function I(e) {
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
  return I(e);
}
function L(e) {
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
function R(e) {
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
function z(e) {
  return `${e}%`;
}
function be(e, t, n) {
  if (e === t) return !0;
  var r = G[Ke(e)],
    i = G[Ke(t)];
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
function B(e, t) {
  return !1 !== t.clone && t.isMergeableObject(e) ? V(Oe(e), e, t) : e;
}
function ke(e, t, n) {
  return e.concat(t).map(function (e) {
    return B(e, n);
  });
}
function Ae(e, t) {
  if (!t.customMerge) return V;
  var n = t.customMerge(e);
  return typeof n == `function` ? n : V;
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
        r[t] = B(e[t], n);
      }),
    Me(t).forEach(function (i) {
      Pe(e, i) ||
        (r[i] =
          Ne(e, i) && n.isMergeableObject(t[i])
            ? Ae(i, n)(e[i], t[i], n)
            : B(t[i], n));
    }),
    r
  );
}
function V(e, t, n) {
  (((n ||= {}).arrayMerge = n.arrayMerge || ke),
    (n.isMergeableObject = n.isMergeableObject || Je),
    (n.cloneUnlessOtherwiseSpecified = B));
  var r = Array.isArray(t);
  return r === Array.isArray(e)
    ? r
      ? n.arrayMerge(e, t, n)
      : Fe(e, t, n)
    : B(t, n);
}
function H(e) {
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
          A(this, r),
          (a = i.call(this, e, n)),
          (a.state = t(k({}, n.state))),
          (a.updateStateProps = a.updateStateProps.bind(I(a))),
          a
        );
      }
      P(r, n);
      var i = L(r);
      return (
        j(r, [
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
              this.setState(t(k({}, this.context.state)));
            },
          },
          {
            key: `render`,
            value: function () {
              var t = this,
                n = this.props,
                r = n.children,
                i = F(n, rt),
                a = Xe(this.state, i, He);
              return O.createElement(
                e,
                N(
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
    })(O.Component);
  return (
    M(n, `contextType`, K),
    M(n, `propTypes`, { children: W.children }),
    M(n, `defaultProps`, { children: null }),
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
  U = he(function (e) {
    e.exports = Le();
  }),
  Re = `loading`,
  ze = `success`,
  Be = `error`,
  W = {
    children: U.oneOfType([U.arrayOf(U.node), U.node]),
    direction: U.oneOf([`forward`, `backward`]),
    height: function (e, t) {
      var n = e[t];
      return e.orientation !== `vertical` ||
        (n !== null && typeof n == `number`)
        ? null
        : Error(
            `Missing required property '${t}' when orientation is vertical.  You must supply a number representing the height in pixels`,
          );
    },
    orientation: U.oneOf([`horizontal`, `vertical`]),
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
        A(this, t),
        (r = n.call(this, e)),
        (r.handleOnClick = r.handleOnClick.bind(I(r))),
        r
      );
    }
    P(t, e);
    var n = L(t);
    return (
      j(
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
                i = F(e, We),
                a = R([Ue.buttonBack, `carousel__back-button`, n]),
                o = t.setDisabled(
                  this.props.disabled,
                  this.props.currentSlide,
                  r,
                );
              return O.createElement(
                `button`,
                N(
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
  })(O.Component);
(M(Ge, `propTypes`, {
  carouselStore: U.object.isRequired,
  children: W.children.isRequired,
  className: U.string,
  currentSlide: U.number.isRequired,
  disabled: U.bool,
  onClick: U.func,
  step: U.number.isRequired,
  totalSlides: U.number.isRequired,
  visibleSlides: U.number.isRequired,
  infinite: U.bool,
}),
  M(Ge, `defaultProps`, {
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
var G = {};
((G.number = function (e, t) {
  return e !== e && t !== t;
}),
  (G.function = function (e, t, n) {
    return (
      e.toString() === t.toString() &&
      G.object(e, t, n) &&
      be(e.prototype, t.prototype)
    );
  }),
  (G.date = function (e, t) {
    return +e == +t;
  }),
  (G.regexp = function (e, t) {
    return e.toString() === t.toString();
  }),
  (G.element = function (e, t) {
    return e.outerHTML === t.outerHTML;
  }),
  (G.textnode = function (e, t) {
    return e.textContent === t.textContent;
  }),
  (G.arguments = G[`bit-array`] = G.array = xe(Se)),
  (G.object = xe(Ce)));
var qe = be,
  Je = function (e) {
    return Te(e) && !Ee(e);
  },
  Ye =
    typeof Symbol == `function` && Symbol.for
      ? Symbol.for(`react.element`)
      : 60103;
V.all = function (e, t) {
  if (!Array.isArray(e)) throw Error(`first argument should be an array`);
  return e.reduce(function (e, n) {
    return V(e, n, t);
  }, {});
};
var Xe = V,
  K = O.createContext(),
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
      (A(this, e),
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
      j(e, [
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
        (A(this, t),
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
    P(t, e);
    var n = L(t);
    return (
      j(t, [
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
                F(e, et)),
              r = R([`carousel`, this.props.className]);
            return O.createElement(
              t,
              N({ className: r }, n),
              O.createElement(
                K.Provider,
                { value: this.carouselStore },
                this.props.children,
              ),
            );
          },
        },
      ]),
      t
    );
  })(O.Component),
  nt =
    (M(tt, `propTypes`, {
      children: W.children.isRequired,
      className: U.string,
      currentSlide: U.number,
      disableAnimation: U.bool,
      disableKeyboard: U.bool,
      hasMasterSpinner: U.bool,
      interval: U.number,
      isPageScrollLocked: U.bool,
      isPlaying: U.bool,
      lockOnWindowScroll: U.bool,
      naturalSlideHeight: U.number.isRequired,
      naturalSlideWidth: U.number.isRequired,
      orientation: W.orientation,
      playDirection: W.direction,
      step: U.number,
      dragStep: U.number,
      tag: U.string,
      totalSlides: U.number.isRequired,
      touchEnabled: U.bool,
      dragEnabled: U.bool,
      visibleSlides: U.number,
      infinite: U.bool,
      isIntrinsicHeight: U.bool,
    }),
    M(tt, `defaultProps`, {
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
K.Consumer;
var rt = [`children`],
  it = H(Ge, function (e) {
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
        A(this, t),
        (e = n.call(this)),
        (e.handleOnClick = e.handleOnClick.bind(I(e))),
        e
      );
    }
    P(t, e);
    var n = L(t);
    return (
      j(t, [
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
              i = (e.onClick, e.totalSlides, F(e, ot)),
              a = R([at.buttonFirst, `carousel__first-button`, t]),
              o = r === null ? n === 0 : r;
            return O.createElement(
              `button`,
              N(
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
  })(O.Component);
H(
  (M(st, `propTypes`, {
    carouselStore: U.object.isRequired,
    children: W.children.isRequired,
    className: U.string,
    currentSlide: U.number.isRequired,
    disabled: U.bool,
    onClick: U.func,
    totalSlides: U.number.isRequired,
  }),
  M(st, `defaultProps`, { className: null, disabled: null, onClick: null }),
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
        A(this, t),
        (e = n.call(this)),
        (e.handleOnClick = e.handleOnClick.bind(I(e))),
        e
      );
    }
    P(t, e);
    var n = L(t);
    return (
      j(t, [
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
              o = F(e, lt),
              s = R([ct.buttonLast, `carousel__last-button`, t]),
              c = r === null ? n >= i - a : r;
            return O.createElement(
              `button`,
              N(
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
  })(O.Component);
H(
  (M(ut, `propTypes`, {
    carouselStore: U.object.isRequired,
    children: W.children.isRequired,
    className: U.string,
    currentSlide: U.number.isRequired,
    disabled: U.bool,
    onClick: U.func,
    totalSlides: U.number.isRequired,
    visibleSlides: U.number.isRequired,
  }),
  M(ut, `defaultProps`, { className: null, disabled: null, onClick: null }),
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
        A(this, t),
        (r = n.call(this, e)),
        (r.handleOnClick = r.handleOnClick.bind(I(r))),
        r
      );
    }
    P(t, e);
    var n = L(t);
    return (
      j(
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
                c = F(e, ft),
                l = R([dt.buttonNext, `carousel__next-button`, n]),
                u = t.setDisabled(i, r, o, a, s);
              return O.createElement(
                `button`,
                N(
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
  })(O.PureComponent),
  mt = H(
    (M(pt, `propTypes`, {
      carouselStore: U.object.isRequired,
      children: W.children.isRequired,
      className: U.string,
      currentSlide: U.number.isRequired,
      disabled: U.bool,
      onClick: U.func,
      step: U.number.isRequired,
      totalSlides: U.number.isRequired,
      visibleSlides: U.number.isRequired,
      infinite: U.bool,
    }),
    M(pt, `defaultProps`, {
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
        A(this, t),
        (r = n.call(this, e)),
        (r.handleOnClick = r.handleOnClick.bind(I(r))),
        r
      );
    }
    P(t, e);
    var n = L(t);
    return (
      j(t, [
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
              a = (e.onClick, F(e, gt)),
              o = R([ht.buttonNext, `carousel__play-button`, r]);
            return O.createElement(
              `button`,
              N(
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
  })(O.PureComponent);
H(
  (M(_t, `propTypes`, {
    carouselStore: U.object.isRequired,
    children: U.node,
    childrenPaused: U.node,
    childrenPlaying: U.node,
    className: U.string,
    isPlaying: U.bool.isRequired,
    onClick: U.func,
  }),
  M(_t, `defaultProps`, {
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
        A(this, t),
        (r = n.call(this, e)),
        (r.handleOnClick = r.handleOnClick.bind(I(r))),
        r
      );
    }
    P(t, e);
    var n = L(t);
    return (
      j(t, [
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
              s = F(e, yt),
              c = a >= n && a < n + o,
              l = typeof i == `boolean` ? i : c,
              u = typeof r == `boolean` ? r : !0 === c,
              d = R([
                vt.dot,
                l && vt.dotSelected,
                `carousel__dot`,
                `carousel__dot--${a}`,
                l && `carousel__dot--selected`,
                t,
              ]);
            return O.createElement(
              `button`,
              N(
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
  })(O.Component),
  xt = H(
    (M(bt, `propTypes`, {
      carouselStore: U.object.isRequired,
      children: W.children,
      className: U.string,
      currentSlide: U.number.isRequired,
      disabled: U.bool,
      onClick: U.func,
      selected: U.bool,
      slide: U.number.isRequired,
      totalSlides: U.number.isRequired,
      visibleSlides: U.number.isRequired,
    }),
    M(bt, `defaultProps`, {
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
      return (A(this, t), n.apply(this, arguments));
    }
    P(t, e);
    var n = L(t);
    return (
      j(t, [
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
              return (s.renderDots, o(F(s, Ct)));
            }
            for (var c = [], l = 0; l < n; l += 1) {
              var u = l >= t && l < t + r,
                d = a ? l === t : u,
                f = l >= n - r ? n - r : l;
              c.push(
                O.createElement(
                  xt,
                  { key: l, slide: f, selected: d, disabled: !!i && d },
                  O.createElement(
                    `span`,
                    { className: R[`carousel__dot-group-dot`] },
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
                F(e, wt)),
              i = R([St.DotGroup, `carousel__dot-group`, n]);
            return O.createElement(
              `div`,
              N({ className: i }, r),
              this.renderDots(),
              t,
            );
          },
        },
      ]),
      t
    );
  })(O.Component);
H(
  (M(Tt, `propTypes`, {
    children: W.children,
    className: U.string,
    currentSlide: U.number.isRequired,
    carouselStore: U.object.isRequired,
    totalSlides: U.number.isRequired,
    visibleSlides: U.number.isRequired,
    dotNumbers: U.bool,
    disableActiveDots: U.bool,
    showAsSelectedForCurrentSlideOnly: U.bool,
    renderDots: U.func,
  }),
  M(Tt, `defaultProps`, {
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
var q = { image: `image___xtQGH` },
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
        A(this, t),
        (r = n.call(this, e)),
        (r.state = { imageStatus: Re }),
        (r.handleImageLoad = r.handleImageLoad.bind(I(r))),
        (r.handleImageError = r.handleImageError.bind(I(r))),
        (r.image = null),
        r
      );
    }
    P(t, e);
    var n = L(t);
    return (
      j(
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
                n = R([
                  q.image,
                  q.imageLoading,
                  `carousel__image`,
                  this.props.isBgImage && `carousel__image--with-background`,
                  `carousel__image--loading`,
                  this.props.className,
                ]);
              return O.createElement(
                t,
                N({ className: n }, e),
                this.customRender(`renderLoading`),
              );
            },
          },
          {
            key: `renderError`,
            value: function (e) {
              var t = this.tempTag(),
                n = R([
                  q.image,
                  q.imageError,
                  `carousel__image`,
                  this.props.isBgImage && `carousel__image--with-background`,
                  `carousel__image--error`,
                  this.props.className,
                ]);
              return O.createElement(
                t,
                N({ className: n }, e),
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
                i = R([
                  q.image,
                  `carousel__image`,
                  this.props.isBgImage && `carousel__image--with-background`,
                  `carousel__image--success`,
                  this.props.className,
                ]),
                a = N({}, n),
                o = e;
              if (r !== `img`) {
                var s = e.src;
                (e.alt,
                  (o = F(e, Et)),
                  (a = N({}, n, {
                    backgroundImage: `url("${s}")`,
                    backgroundSize: `cover`,
                  })));
              }
              return O.createElement(
                r,
                N({ className: i, style: a }, o),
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
                  F(e, Dt));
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
  })(O.Component);
(M(Ot, `propTypes`, {
  alt: U.string,
  carouselStore: U.object.isRequired,
  children: W.children,
  className: U.string,
  hasMasterSpinner: U.bool.isRequired,
  isBgImage: W.isBgImage,
  onError: U.func,
  onLoad: U.func,
  renderError: U.func,
  renderLoading: U.func,
  src: U.string.isRequired,
  style: U.object,
  tag: U.string,
}),
  M(Ot, `defaultProps`, {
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
var kt = H(Ot, function (e) {
    return { hasMasterSpinner: e.hasMasterSpinner, orientation: e.orientation };
  }),
  At = { spinner: `spinner___27VUp`, spin: `spin___S3UuE` },
  jt = [`className`],
  Mt = (function (e) {
    function t() {
      return (A(this, t), n.apply(this, arguments));
    }
    P(t, e);
    var n = L(t);
    return (
      j(t, [
        {
          key: `render`,
          value: function () {
            var e = this.props,
              t = e.className,
              n = F(e, jt),
              r = R([At.spinner, `carousel__spinner`, t]);
            return O.createElement(`div`, N({ className: r }, n));
          },
        },
      ]),
      t
    );
  })(O.PureComponent),
  Nt =
    (M(Mt, `propTypes`, { className: U.string }),
    M(Mt, `defaultProps`, { className: null }),
    Mt),
  J = {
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
H(
  ((Ft = (function (e) {
    function t(e) {
      var r;
      return (
        A(this, t),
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
        (r.handleImageComplete = r.handleImageComplete.bind(I(r))),
        (r.handleImageLoadError = r.handleImageLoadError.bind(I(r))),
        (r.handleOnMouseMove = r.handleOnMouseMove.bind(I(r))),
        (r.handleOnMouseOut = r.handleOnMouseOut.bind(I(r))),
        (r.handleOnMouseOver = r.handleOnMouseOver.bind(I(r))),
        (r.handleOnTouchEnd = r.handleOnTouchEnd.bind(I(r))),
        (r.handleOnTouchMove = r.handleOnTouchMove.bind(I(r))),
        (r.handleOnTouchStart = r.handleOnTouchStart.bind(I(r))),
        r
      );
    }
    P(t, e);
    var n = L(t);
    return (
      j(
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
                var t = z((e.nativeEvent.offsetX / e.target.offsetWidth) * 100),
                  n = z((e.nativeEvent.offsetY / e.target.offsetHeight) * 100);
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
                  s.distance = t.distanceBetweenTwoTouches(k({}, s));
                  var c = t.midpointBetweenTwoTouches(k({}, s));
                  ((s.cx = c.x), (s.cy = c.y));
                  var l = {
                    x1: r[0].clientX,
                    y1: r[0].clientY,
                    x2: r[1].clientX,
                    y2: r[1].clientY,
                  };
                  l.distance = t.distanceBetweenTwoTouches(k({}, l));
                  var u = t.midpointBetweenTwoTouches(k({}, l));
                  ((l.cx = u.x), (l.cy = u.y));
                  var d = z(
                      Ve({
                        min: 0,
                        max: 100,
                        x: ((l.cx - i.left) / i.width) * 100,
                      }),
                    ),
                    f = z(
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
                return O.createElement(
                  `div`,
                  {
                    className: R([
                      J.imageLoadingSpinnerContainer,
                      `carousel__image-loading-spinner-container`,
                    ]),
                  },
                  e && e(),
                  !e && O.createElement(Nt, null),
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
                u = F(e, Pt),
                d = R([J.container, i]),
                f = R([J.image, `carousel__zoom-image`, a]),
                p = R([
                  J.overlay,
                  `carousel__zoom-image-overlay`,
                  this.state.isHovering && J.hover,
                  this.state.isZooming && J.zoom,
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
                O.createElement(
                  l,
                  N({ className: d }, u),
                  O.createElement(
                    kt,
                    N(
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
                  O.createElement(kt, {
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
  })(O.Component)),
  M(Ft, `propTypes`, {
    alt: U.string,
    bgImageProps: U.object,
    bgImageTag: U.string,
    carouselStore: U.object.isRequired,
    className: U.string,
    imageClassName: U.string,
    overlayClassName: U.string,
    spinner: U.func,
    onLoad: U.func,
    onError: U.func,
    src: U.string.isRequired,
    srcZoomed: U.string,
    tag: U.string,
    isPinchZoomEnabled: U.bool,
  }),
  M(Ft, `defaultProps`, {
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
        A(this, t),
        (r = n.call(this, e)),
        (r.handleOnFocus = r.handleOnFocus.bind(I(r))),
        (r.handleOnBlur = r.handleOnBlur.bind(I(r))),
        (r.state = { focused: !1 }),
        r
      );
    }
    P(t, e);
    var n = L(t);
    return (
      j(t, [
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
              ? O.createElement(`div`, {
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
              g = F(t, zt),
              _ = {};
            u === `horizontal`
              ? ((_.width = z(d)), (_.paddingBottom = z((100 * c) / (l * m))))
              : ((_.width = z(100)), (_.paddingBottom = z((100 * c) / l)));
            var v = {};
            h &&
              (u === `horizontal` ? (_.height = `unset`) : (_.width = `unset`),
              (_.paddingBottom = `unset`),
              (v.position = `unset`));
            var y = N({}, _, f),
              b = this.isVisible(),
              x = R([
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
              S = R([Rt.slideInner, `carousel__inner-slide`, o]);
            return O.createElement(
              p,
              N(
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
              O.createElement(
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
  })(O.PureComponent),
  Vt = H(
    (M(Bt, `propTypes`, {
      ariaLabel: U.string,
      carouselStore: U.object,
      children: W.children,
      className: U.string,
      classNameHidden: U.string,
      classNameVisible: U.string,
      currentSlide: U.number.isRequired,
      index: U.number.isRequired,
      innerClassName: U.string,
      innerTag: U.string,
      naturalSlideHeight: U.number.isRequired,
      naturalSlideWidth: U.number.isRequired,
      onBlur: U.func,
      onFocus: U.func,
      orientation: W.orientation.isRequired,
      slideSize: U.number.isRequired,
      role: U.string,
      style: U.object,
      tag: U.string,
      totalSlides: U.number.isRequired,
      visibleSlides: U.number.isRequired,
      isIntrinsicHeight: U.bool,
    }),
    M(Bt, `defaultProps`, {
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
      A(this, e);
    }
    return (
      j(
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
  Y = {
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
        A(this, t),
        (r = n.call(this, e)),
        (r.getSliderRef = r.getSliderRef.bind(I(r))),
        (r.handleDocumentScroll = r.handleDocumentScroll.bind(I(r))),
        (r.handleOnClickCapture = r.handleOnClickCapture.bind(I(r))),
        (r.handleOnKeyDown = r.handleOnKeyDown.bind(I(r))),
        (r.handleOnMouseDown = r.handleOnMouseDown.bind(I(r))),
        (r.handleOnMouseMove = r.handleOnMouseMove.bind(I(r))),
        (r.handleOnMouseUp = r.handleOnMouseUp.bind(I(r))),
        (r.handleOnTouchCancel = r.handleOnTouchCancel.bind(I(r))),
        (r.handleOnTouchEnd = r.handleOnTouchEnd.bind(I(r))),
        (r.handleOnTouchMove = r.handleOnTouchMove.bind(I(r))),
        (r.handleOnTouchStart = r.handleOnTouchStart.bind(I(r))),
        (r.playBackward = r.playBackward.bind(I(r))),
        (r.playForward = r.playForward.bind(I(r))),
        (r.callCallback = r.callCallback.bind(I(r))),
        (r.blockWindowScroll = r.blockWindowScroll.bind(I(r))),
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
    P(t, e);
    var n = L(t);
    return (
      j(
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
                  O.createElement(
                    `div`,
                    {
                      className: R([
                        Y.masterSpinnerContainer,
                        `carousel__master-spinner-container`,
                      ]),
                    },
                    r && r(),
                    !r && O.createElement(Nt, null),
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
                x = F(t, Ut),
                S = N({}, h),
                C = {};
              f === `vertical` &&
                ((C.height = 0),
                (C.paddingBottom = z((100 * u * y) / d)),
                (C.width = z(100)));
              var w = {},
                T = z(p * c * -1);
              ((this.state.isBeingTouchDragged ||
                this.state.isBeingMouseDragged ||
                l) &&
                (w.transition = `none`),
                b && ((w.display = `flex`), (w.alignItems = `stretch`)),
                f === `vertical`
                  ? ((w.transform = `translateY(${T}) translateY(${this.state.deltaY}px)`),
                    (w.width = z(100)),
                    (w.flexDirection = `column`))
                  : ((w.width = z(m)),
                    (w.transform = `translateX(${T}) translateX(${this.state.deltaX}px)`),
                    (w.flexDirection = `row`)));
              var E = R([
                  f === `vertical` ? Y.verticalSlider : Y.horizontalSlider,
                  !g && Y.touchDisabled,
                  `carousel__slider`,
                  f === `vertical`
                    ? `carousel__slider--vertical`
                    : `carousel__slider--horizontal`,
                  i,
                ]),
                ee = R([
                  Y.sliderTrayWrap,
                  `carousel__slider-tray-wrapper`,
                  f === `vertical`
                    ? Y.verticalSlideTrayWrap
                    : Y.horizontalTrayWrap,
                  f === `vertical`
                    ? `carousel__slider-tray-wrap--vertical`
                    : `carousel__slider-tray-wrap--horizontal`,
                  s,
                ]),
                te = R([
                  Y.sliderTray,
                  a || Y.sliderAnimation,
                  `carousel__slider-tray`,
                  f === `vertical` ? Y.verticalTray : Y.horizontalTray,
                  f === `vertical`
                    ? `carousel__slider-tray--vertical`
                    : `carousel__slider-tray--horizontal`,
                  o,
                ]),
                D =
                  (x.dragStep,
                  x.step,
                  x.infinite,
                  x.preventVerticalScrollOnTouch,
                  x.preventingVerticalScroll,
                  x.horizontalPixelThreshold,
                  x.verticalPixelThreshold,
                  F(x, Wt)),
                ne =
                  (_.className,
                  _.onClickCapture,
                  _.onMouseDown,
                  _.onTouchCancel,
                  _.onTouchEnd,
                  _.onTouchMove,
                  _.onTouchStart,
                  _.ref,
                  _.style,
                  F(_, Gt));
              return O.createElement(
                `div`,
                N(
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
                  D,
                ),
                O.createElement(
                  `div`,
                  { className: ee, style: C },
                  O.createElement(
                    v,
                    N(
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
                      ne,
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
  })(O.Component),
  qt = H(
    (M(Kt, `propTypes`, {
      ariaLabel: U.string,
      carouselStore: U.object.isRequired,
      children: U.node.isRequired,
      className: U.string,
      classNameAnimation: U.string,
      classNameTray: U.string,
      classNameTrayWrap: U.string,
      currentSlide: U.number.isRequired,
      disableAnimation: U.bool,
      disableKeyboard: U.bool,
      dragEnabled: U.bool.isRequired,
      dragStep: U.number,
      hasMasterSpinner: U.bool.isRequired,
      infinite: U.bool,
      interval: U.number.isRequired,
      isPageScrollLocked: U.bool.isRequired,
      isPlaying: U.bool.isRequired,
      lockOnWindowScroll: U.bool.isRequired,
      preventVerticalScrollOnTouch: U.bool,
      horizontalPixelThreshold: U.number,
      verticalPixelThreshold: U.number,
      masterSpinnerFinished: U.bool.isRequired,
      moveThreshold: U.number,
      naturalSlideHeight: U.number.isRequired,
      naturalSlideWidth: U.number.isRequired,
      onMasterSpinner: U.func,
      orientation: W.orientation.isRequired,
      playDirection: W.direction.isRequired,
      privateUnDisableAnimation: U.bool,
      role: U.string,
      slideSize: U.number.isRequired,
      slideTraySize: U.number.isRequired,
      spinner: U.func,
      step: U.number.isRequired,
      style: U.object,
      totalSlides: U.number.isRequired,
      touchEnabled: U.bool.isRequired,
      trayProps: U.shape({
        className: U.string,
        onClickCapture: U.func,
        onMouseDown: U.func,
        onTouchCancel: U.func,
        onTouchEnd: U.func,
        onTouchMove: U.func,
        onTouchStart: U.func,
        ref: U.shape({}),
        style: U.string,
      }),
      trayTag: U.string,
      visibleSlides: U.number,
      isIntrinsicHeight: U.bool,
    }),
    M(Kt, `defaultProps`, {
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
  $t = `_9ba2ib7ZRIQ-`,
  en = `bTrailerCarouselAutoAdvance`,
  tn,
  nn = new Set();
function rn() {
  if (tn === void 0) {
    let e = r(en);
    tn = !e || e.toLowerCase() === `true`;
  }
  return tn;
}
function an(e) {
  (a(en, String(e), 3650), (tn = e), nn.forEach((e) => e()));
}
function on(e) {
  return (nn.add(e), () => nn.delete(e));
}
function sn() {
  return [O.useSyncExternalStore(on, rn, () => !0), an];
}
function cn(e) {
  let [t, n] = sn();
  return (0, D.jsx)(`div`, {
    className: i(Qt, e.bPhoneOnly && `fvIP8xIxKbo-`),
    children: (0, D.jsx)(p, {
      className: i($t, Zt),
      controlled: !0,
      checked: t,
      label: b(`#SaleTrailerCarousel_AutoAdvanceEnabled`),
      onChange: n,
    }),
  });
}
var ln = 1e4;
function un(e) {
  let {
      className: t,
      currentItemKey: n,
      autoAdvanceMsec: r,
      fnAdvance: a,
      enabled: o,
      pauseReason: s,
      countdownToken: l = `#SaleTrailerCarousel_NextGameInSeconds`,
      progressTarget: u,
    } = e,
    [d] = sn(),
    f = r === void 0 ? ln : r,
    [p, m] = O.useState(f),
    h = s !== void 0,
    g = dn(s);
  (c(
    () => {
      let e = p - 30;
      e <= 0 ? (a(), m(f)) : m(Math.max(e, 0));
    },
    30,
    [f],
    o && d && !h && f > 0 && p > 0,
  ),
    O.useEffect(() => {
      m(f);
    }, [n, f, d]));
  let _ = `${100 - (p / f) * 100}%`,
    v = !o || !d ? `off` : h ? `paused` : `running`;
  return (
    O.useEffect(() => {
      let e = u?.current;
      e &&
        (e.style.setProperty(`--auto-advance-ratio`, _),
        (e.dataset.autoAdvance = v));
    }, [u, _, v]),
    (0, D.jsxs)(`div`, {
      className: t,
      children: [
        (0, D.jsxs)(`div`, {
          className: i(Jt, (!o || !d) && `X8q-iPdWKKw-`, h && `_3E-10Et-w2o-`),
          children: [
            (0, D.jsx)(`div`, {
              className: Yt,
              children: !h || !g ? x(l, Math.ceil(p / 1e3)) : g,
            }),
            (0, D.jsx)(`div`, {
              className: Xt,
              style: { "--auto-advance-ratio": _ },
            }),
          ],
        }),
        (0, D.jsx)(cn, {}),
      ],
    })
  );
}
function dn(e) {
  switch (e) {
    case 4:
      return b(`#SaleTrailerCarousel_AutoAdvanceVideoPaused`);
    case 3:
    case 5:
      return b(`#SaleTrailerCarousel_AutoAdvanceHover`);
  }
}
function fn() {
  let [e, t] = O.useState(!1),
    [n, r] = O.useState(!1);
  O.useEffect(() => {
    let e = () => t(document.hidden);
    return (
      document.addEventListener(`visibilitychange`, e),
      () => document.removeEventListener(`visibilitychange`, e)
    );
  }, []);
  let i = O.useCallback((e) => r(!e.isIntersecting), []);
  return {
    bTabHidden: e,
    bOffscreen: n,
    refIntersection: S(i, { threshold: 0.5 }),
  };
}
var pn = `_--jO3lLROzo-`,
  mn = `DyOrE-LFQDQ-`,
  hn = `_538FwVlPb0E-`,
  gn = `bYSGIkS6GvM-`,
  _n = `eROFrrQM5Ew-`,
  vn = `bKYQmUBfOtY-`,
  yn = `Udbg33O1Kjs-`,
  bn = `ux4DPxJOkL8-`,
  xn = `-LFP33ltPBY-`,
  Sn = `_4uWRflget-8-`,
  Cn = `IxjyotVSZiA-`,
  wn = `cD9zjaueru0-`,
  Tn = `_6KPsWUgnjok-`,
  En = `RiCuzM-PsMk-`,
  Dn = `_8kxQAkw3gko-`,
  On = `CKl3kyOE6XE-`,
  kn = `_4CFowarbZF0-`,
  An = `I5j74q712SQ-`,
  jn = `FStnZRH332A-`,
  Mn = `eqYBsdUkt5U-`,
  X = 9;
function Nn(e, t) {
  let n = O.useRef(0);
  if (e <= X)
    return {
      rgPills: Array.from({ length: e }, (e, t) => ({ nPage: t })),
      strClassName: An,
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
      strClassName: An,
      bWindowed: !0,
      nPages: e,
      nSelectedPage: t,
    }
  );
}
function Pn(e) {
  let { pillWindow: t, children: n } = e;
  return (0, D.jsxs)(`div`, {
    className: kn,
    children: [
      (0, D.jsx)(`div`, { className: t.strClassName, children: n }),
      t.bWindowed &&
        (0, D.jsx)(`span`, {
          className: `xAhUZDLR-Fs-`,
          children: b(
            `#Sale_Carousel_PageOfPages`,
            w(t.nSelectedPage + 1),
            w(t.nPages),
          ),
        }),
    ],
  });
}
function Fn() {
  return jn;
}
function In(e) {
  let { bSelected: t, bCountdown: n } = e,
    r = t && n;
  return (0, D.jsx)(`span`, {
    className: i(Mn, t && `bY2thn3lfUw-`, r && `D6a-33r-4xk-`),
    children: r && (0, D.jsx)(`span`, { className: `NItUkZKCFW8-` }),
  });
}
function Ln(e) {
  let { count: t, selectedIndex: n, fnNavigate: r, bCountdown: a } = e,
    o = Nn(t, n);
  return (0, D.jsx)(C, {
    "flow-children": `row`,
    className: i(On, Dn),
    children: (0, D.jsx)(Pn, {
      pillWindow: o,
      children: o.rgPills.map((e) =>
        (0, D.jsx)(
          `div`,
          {
            className: Fn(),
            onClick: r ? () => r(e.nPage) : void 0,
            children: (0, D.jsx)(In, {
              bSelected: e.nPage === n,
              bCountdown: a,
            }),
          },
          e.nPage,
        ),
      ),
    }),
  });
}
var Rn = `_1MsO62M-piw-`,
  zn = `QZKBcFqGSTo-`,
  Bn = 0.6;
function Vn(e, t, n) {
  let r = O.useRef(t);
  r.current = t;
  let i = !!t;
  O.useEffect(() => {
    if (!i || !e || typeof IntersectionObserver > `u`) return;
    let t = Array.from(e.children);
    if (!t.length) return;
    let n = Math.round(e.scrollLeft / e.clientWidth),
      a = new IntersectionObserver(
        (e) => {
          for (let i of e) {
            if (!i.isIntersecting || i.intersectionRatio < Bn) continue;
            let e = t.indexOf(i.target);
            e < 0 || e === n || ((n = e), r.current?.(e));
          }
        },
        { root: e, threshold: Bn },
      );
    for (let e of t) a.observe(e);
    return () => a.disconnect();
  }, [e, i, n]);
}
function Hn(e, t, n, r) {
  let i = e.getBoundingClientRect(),
    a = t.getBoundingClientRect();
  return n ? i.right - r - a.right : a.left - (i.left + r);
}
function Un(e) {
  return Array.from(e.children).filter((e) => e.getClientRects().length > 0);
}
var Wn = 10;
function Gn(e, t, n) {
  let [r, i] = O.useState(0),
    [a, o] = O.useState(t);
  return (
    O.useEffect(() => {
      if (!n || !e) return;
      let t = 0,
        r = () => {
          t = 0;
          let n = Un(e);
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
                  let n = Hn(e, t, c, l);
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
            Hn(e, t, c, l) <= Wn && (u = n);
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
      O.useCallback(
        (t) => {
          let n = e ? Un(e)[t] : void 0;
          if (!e || !n) return;
          let r = getComputedStyle(e),
            i = r.direction === `rtl`,
            a = Hn(e, n, i, parseFloat(r.scrollPaddingInlineStart) || 0);
          e.scrollBy({ left: i ? -a : a, behavior: `smooth` });
        },
        [e],
      ),
      a,
    ]
  );
}
function Kn(e) {
  let { nSlideIndex: t, nStartingSlideIndex: n, ref: r, children: i } = e;
  return n === void 0
    ? i
    : (0, D.jsx)(`div`, { ref: t === n ? r : void 0, children: i });
}
function qn(e) {
  let {
      padded: t,
      gap: n,
      children: r,
      bLazyRenderChildren: a,
      lazyRenderPlaceholderWidth: o,
      lazyRenderPlaceholderHeight: c,
      startingSlide: l,
      onSlide: u,
    } = e,
    d = O.useRef(null),
    f = O.useRef(null),
    p = s(),
    m = O.Children.count(r),
    [h, g] = O.useState(null),
    _ = O.useCallback((e) => {
      ((d.current = e), g(e));
    }, []);
  Vn(h, u, m);
  let v = O.useContext(T) && !p && m > 1,
    [y, b, x] = Gn(h, m, v);
  O.useLayoutEffect(() => {
    d.current &&
      f.current &&
      (d.current.scrollLeft +=
        f.current.getBoundingClientRect().left -
        d.current.getBoundingClientRect().left);
  }, [l]);
  let S = O.Children.map(r, (e, t) =>
      a
        ? (0, D.jsx)(ee, {
            rootMargin: `0px 50% 0px 50%`,
            horizontal: !0,
            placeholderWidth: o ?? 1,
            placeholderHeight: 1,
            holdGamepadFocus: p,
            children: (0, D.jsx)(Kn, {
              nSlideIndex: t,
              nStartingSlideIndex: l,
              ref: f,
              children: e,
            }),
          })
        : (0, D.jsx)(Kn, {
            nSlideIndex: t,
            nStartingSlideIndex: l,
            ref: f,
            children: e,
          }),
    ),
    w = (0, D.jsx)(C, {
      "flow-children": `row`,
      style: { gap: n ? n + `px` : void 0 },
      className: i(
        { SaleSectionCarouselPadding: t },
        `ScrollSnapCarousel`,
        `SaleSectionCarousel`,
        Rn,
        v && `DE3YQ2XTqZE-`,
        e.className,
      ),
      ref: _,
      children: S,
    }),
    E = v
      ? (0, D.jsxs)(`div`, {
          className: i(zn, `PillScrollRowCtn`),
          children: [
            w,
            (0, D.jsx)(Ln, { count: x, selectedIndex: y, fnNavigate: b }),
          ],
        })
      : w;
  return a
    ? (0, D.jsx)(ee, {
        rootMargin: `50% 0px 50% 0px`,
        horizontal: !1,
        placeholderWidth: 1,
        placeholderHeight: c ?? 1,
        children: E,
      })
    : E;
}
var Z = (function (e) {
    return (
      (e.k_ECutArrowStyle = `single`),
      (e.k_EDoubleArrowStyle = `double`),
      (e.k_EThickChevron = `chevron`),
      (e.k_EFilledArrow = `filled`),
      (e.k_EPointyArrow = `pointy`),
      e
    );
  })({}),
  Jn = (function (e) {
    return (
      (e.k_EPillCrumb = `pill`),
      (e.k_ECircularCrumb = `circle`),
      (e.k_ESquareCrumb = `square`),
      e
    );
  })({});
function Q(e) {
  let { arrowFill: t, arrowStyle: n, direction: r } = e;
  switch (n) {
    default:
    case Z.k_ECutArrowStyle: {
      let e = r == `right` ? 0 : 180;
      return (0, D.jsx)(g, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case Z.k_EDoubleArrowStyle: {
      let e = r == `right` ? 180 : 0;
      return (0, D.jsx)(_, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case Z.k_EThickChevron: {
      let e = r == `right` ? 0 : 180;
      return (0, D.jsx)(y, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case Z.k_EFilledArrow: {
      let e = r == `right` ? 90 : 270;
      return (0, D.jsx)(v, {
        fill: t || `white`,
        role: `presentation`,
        angle: e,
      });
    }
    case Z.k_EPointyArrow:
      return (0, D.jsx)(d, {
        fill: t || `white`,
        role: `presentation`,
        direction: r || `left`,
      });
  }
}
function Yn(e) {
  let {
      bIsActive: t,
      breadcrumbActiveColor: n,
      breadcrumbColor: r,
      breadcrumbStyle: i,
    } = e,
    a = t ? n || `#FFFFFF` : r || `#606974`;
  switch (i) {
    default:
    case Jn.k_EPillCrumb:
      return (0, D.jsx)(u, { fill: a, role: `presentation` });
    case Jn.k_ECircularCrumb:
      return (0, D.jsx)(h, { fill: a, role: `presentation` });
    case Jn.k_ESquareCrumb:
      return (0, D.jsx)(f, { fill: a, role: `presentation` });
  }
}
var Xn = n(l());
function Zn(e, t) {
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
function $(e) {
  let {
      eDirection: t,
      onNavIntent: n,
      className: r,
      style: i,
      children: a,
    } = e,
    o = O.useContext(K),
    s = O.useRef(n);
  s.current = n;
  let c = O.useRef(!1),
    l = O.useRef(!1),
    u = O.useCallback(() => {
      let e = Zn(o.state, t);
      e !== void 0 && s.current?.(e, t);
    }, [o, t]),
    d = !!n;
  O.useEffect(() => {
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
    ? (0, D.jsx)(f, {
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
    : (0, D.jsx)(f, {
        className: r,
        style: i,
        "aria-label": e[`aria-label`],
        children: a,
      });
}
var Qn = H(
  class extends O.Component {
    render() {
      let {
          showArrows: e,
          arrowFill: t,
          arrowStyle: n,
          onNavIntent: r,
        } = this.props,
        a = this.props.visibleSlides,
        o = this.props.totalSlides,
        s = this.props.currentSlide;
      if (a >= o) return null;
      let c = (100 * s) / o,
        l = 100 * (1 - Math.min(s + a, o) / o),
        u = c + (50 * a) / o,
        d = 100 - u;
      return (0, D.jsxs)(`div`, {
        className: yn,
        children: [
          e &&
            (0, D.jsx)($, {
              eDirection: `previous`,
              onNavIntent: r,
              className: i(`iqx2UWGqqKU-`, `oKffwUnx6co-`, `_--jO3lLROzo-`),
              children: (0, D.jsx)(Q, {
                arrowFill: t,
                arrowStyle: n,
                direction: `left`,
              }),
            }),
          (0, D.jsxs)(`div`, {
            className: Sn,
            children: [
              (0, D.jsx)(`div`, { className: Cn }),
              (0, D.jsx)(`div`, {
                className: wn,
                style: { insetInlineStart: c + `%`, insetInlineEnd: l + `%` },
              }),
              (0, D.jsx)(`div`, {
                className: bn,
                style: { insetInlineStart: `0%`, width: u + `%` },
                children: (0, D.jsx)($, {
                  eDirection: `previous`,
                  onNavIntent: r,
                  className: i(pn, xn),
                  style: { color: `red` },
                  children: (0, D.jsx)(`div`, {}),
                }),
              }),
              (0, D.jsx)(`div`, {
                className: bn,
                style: { insetInlineEnd: `0%`, width: d + `%` },
                children: (0, D.jsx)($, {
                  eDirection: `next`,
                  onNavIntent: r,
                  className: i(pn, xn),
                  children: (0, D.jsx)(`div`, {}),
                }),
              }),
            ],
          }),
          e &&
            (0, D.jsx)($, {
              eDirection: `next`,
              onNavIntent: r,
              className: i(`iqx2UWGqqKU-`, `O2Vg9rmPwSE-`, `_--jO3lLROzo-`),
              children: (0, D.jsx)(Q, {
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
function $n(e) {
  let { bForceSimpleCarousel: t, screenIsWide: n, children: r } = e,
    i = s();
  return (n || i) && !t
    ? (0, D.jsx)(er, { ...e, children: r })
    : (0, D.jsx)(qn, { ...e, children: r });
}
function er(e) {
  let n = s(),
    r = O.useContext(T),
    [a, o] = O.useState(!1),
    { bTabHidden: c, bOffscreen: l, refIntersection: u } = fn(),
    d = () => O.Children.count(e.children),
    f = () => Math.min(d(), e.visibleElements),
    p = () =>
      O.Children.map(e.children, (t, r) => {
        let i =
          e.bLazyRenderChildren && !n
            ? (0, D.jsx)(ee, {
                rootMargin: `0px 100% 0px 100%`,
                horizontal: !0,
                placeholderWidth: e.lazyRenderPlaceholderWidth ?? 1,
                placeholderHeight: e.lazyRenderPlaceholderHeight ?? 1,
                children: t,
              })
            : t;
        return (0, D.jsx)(
          Vt,
          {
            className: Tn,
            index: r,
            role: `listitem`,
            "aria-label": void 0,
            children: i,
          },
          `slide_` + r,
        );
      }),
    m = d(),
    h = f();
  if (!m || !h) return null;
  let g = h < m,
    _ = e.hideArrows || !g,
    v = !g || e.hidePips,
    y = !!e.bAutoAdvance && g && !n,
    b;
  a && !t() ? (b = 5) : c ? (b = 1) : l && (b = 2);
  let x = 4 / 3,
    S = !0;
  e.slideAspectRatio && ((x = e.slideAspectRatio), (S = !1));
  let w = `items_in_row_${e.visibleElements}`;
  return (0, D.jsx)(C, {
    "flow-children": `row`,
    className: i(mn, e.className, w),
    navKey: e.navKey,
    ref: u,
    onMouseEnter: () => o(!0),
    onMouseLeave: () => o(!1),
    children: (0, D.jsxs)(nt, {
      visibleSlides: e.visibleElements,
      totalSlides: d(),
      naturalSlideWidth: 100 * x,
      naturalSlideHeight: 100,
      step: e.visibleElements,
      infinite: !e.disableEdgeWrap,
      isIntrinsicHeight: S,
      dragEnabled: !1,
      touchEnabled: !1,
      lockOnWindowScroll: !0,
      orientation: `horizontal`,
      disableKeyboard: !0,
      currentSlide: e.startingSlide,
      children: [
        (0, D.jsx)(ir, {
          bHideArrows: _,
          onSlide: e.onSlide,
          onNavIntent: e.onNavIntent,
          arrowFill: e.arrowFill,
          arrowStyle: e.arrowStyle,
          children: p(),
        }),
        !v &&
          (e.useTestScrollbar && !r
            ? (0, D.jsx)(Qn, {
                showArrows: _,
                onNavIntent: e.onNavIntent,
                carouselStore: null,
              })
            : (0, D.jsx)(`div`, {
                className: (0, Xn.default)({
                  "I8j65FBXdOY-": !0,
                  "_8kxQAkw3gko-": r,
                  "uhUggqIYXBc-": e.className?.includes(`template-carousel`),
                }),
                children: (0, D.jsx)(tr, {
                  ...e,
                  nPageSize: h,
                  children: e.children,
                }),
              })),
        y && (0, D.jsx)(rr, { pauseReason: b }),
      ],
    }),
  });
}
function tr(e) {
  let { nPageSize: t } = e,
    n = O.useContext(K),
    r = O.useContext(T),
    [i, a] = O.useState(n.state.currentSlide);
  O.useEffect(
    () =>
      n.subscribe(() => {
        a(n.state.currentSlide);
      }),
    [n],
  );
  let o = Math.ceil(i / t),
    s = Nn(Math.ceil(O.Children.count(e.children) / t), o);
  return r
    ? (0, D.jsx)(Pn, {
        pillWindow: s,
        children: s.rgPills.map((e) =>
          (0, D.jsx)(
            xt,
            {
              slide: e.nPage * t,
              className: Fn(),
              children: (0, D.jsx)(In, { bSelected: e.nPage === o }),
            },
            e.nPage,
          ),
        ),
      })
    : (0, D.jsx)(D.Fragment, {
        children: O.Children.map(e.children, (n, r) => {
          if (r % t !== 0) return null;
          let i = o * t === r;
          return (0, D.jsx)(
            xt,
            {
              slide: r,
              className: vn,
              children: (0, D.jsx)(Yn, { ...e, bIsActive: i }),
            },
            r,
          );
        }),
      });
}
function nr(e) {
  e.current &&= (window.clearTimeout(e.current), null);
}
function rr(e) {
  let { pauseReason: t } = e,
    n = O.useContext(K),
    [r, i] = O.useState(n.state.currentSlide),
    [a, o] = O.useState(!0),
    s = O.useRef(null),
    c = O.useRef(n.state.currentSlide);
  O.useEffect(() => {
    let e = () => {
      let e = n.state.currentSlide;
      e !== c.current &&
        ((c.current = e),
        i(e),
        s.current === e ? (s.current = null) : s.current === null && o(!1));
    };
    return (n.subscribe(e), () => n.unsubscribe(e));
  }, [n]);
  let l = O.useCallback(() => {
    let { currentSlide: e, visibleSlides: t, totalSlides: r } = n.state,
      i = 0;
    (e + t < r && (i = Math.min(e + t, r - t)),
      i !== e && ((s.current = i), n.setStoreState({ currentSlide: i })));
  }, [n]);
  return (0, D.jsx)(un, {
    className: _n,
    enabled: a,
    currentItemKey: r,
    autoAdvanceMsec: ln,
    fnAdvance: l,
    pauseReason: t,
    countdownToken: `#Carousel_AutoAdvanceNextInSeconds`,
  });
}
function ir(e) {
  let {
      bHideArrows: t,
      children: n,
      onSlide: r,
      onNavIntent: a,
      arrowFill: o,
      arrowStyle: s,
    } = e,
    c = O.useContext(K),
    l = O.useRef(c.state.currentSlide),
    [u, d] = O.useState(null),
    f = O.useRef(null);
  O.useEffect(() => {
    let e = () => {
      let e = l.current,
        t = c.state.currentSlide;
      (r && r(t),
        d(t > e ? `Right` : t < e ? `Left` : null),
        nr(f),
        (f.current = window.setTimeout(() => {
          f.current && (d(null), nr(f));
        }, 1e3)),
        (l.current = t));
    };
    return (
      c.subscribe(e),
      () => {
        (c.unsubscribe(e), nr(f));
      }
    );
  }, [c]);
  let p = !!u && `CarouselSliding` + u;
  return (0, D.jsxs)(`div`, {
    className: i(hn, `SliderBody`, p),
    children: [
      !t &&
        (0, D.jsx)($, {
          eDirection: `previous`,
          onNavIntent: a,
          className: i(
            `_6KbJ1ZwTIeY-`,
            `oKffwUnx6co-`,
            `_--jO3lLROzo-`,
            `CarouselBtnLeft`,
          ),
          "aria-label": b(`#Carousel_Prev`),
          children: (0, D.jsx)(Q, {
            arrowFill: o,
            arrowStyle: s,
            direction: `left`,
          }),
        }),
      (0, D.jsx)(qt, {
        className: E.GetScrollableClassname(),
        classNameTray: gn,
        classNameAnimation: En,
        role: `list`,
        children: (0, D.jsx)(m, { children: n }),
      }),
      !t &&
        (0, D.jsx)($, {
          eDirection: `next`,
          onNavIntent: a,
          className: i(
            `_6KbJ1ZwTIeY-`,
            `O2Vg9rmPwSE-`,
            `_--jO3lLROzo-`,
            `CarouselBtnRight`,
          ),
          "aria-label": b(`#Carousel_Next`),
          children: (0, D.jsx)(Q, {
            arrowFill: o,
            arrowStyle: s,
            direction: `right`,
          }),
        }),
    ],
  });
}
var ar = O.createContext(null),
  or = null;
function sr() {
  return (
    (or ||=
      (console.warn(
        `Missing context, this is not ssr safe, using s_FallbackEmoticonStore`,
      ),
      new te())),
    or
  );
}
function cr(e) {
  let [t] = O.useState(() => new te()),
    n = e.store ?? t;
  return (0, D.jsx)(ar.Provider, { value: n, children: e.children });
}
function lr() {
  return O.useContext(ar) ?? sr();
}
function ur(e) {
  return (0, D.jsx)(D.Fragment, { children: e.children(lr()) });
}
export { Q as a, Jn as c, $n as i, ur as n, Yn as o, lr as r, Z as s, cr as t };
