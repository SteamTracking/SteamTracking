/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
/* Third-party software licenses can be found at licenses.txt */
import {
  At as e,
  C as t,
  cn as n,
  i as r,
  o as i,
  rn as a,
} from "./chunk~de7f2df91c.js";
import { a as o, i as s, n as c } from "./chunk~c0bc1e08f9.js";
var l = n(e());
function u(e, t) {
  if (d(e, t)) return !0;
  if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (var i = 0; i < n.length; i++)
    if (!Object.hasOwnProperty.call(t, n[i]) || !d(e[n[i]], t[n[i]])) return !1;
  return !0;
}
function d(e, t) {
  return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
var f = Symbol(`patchMixins`),
  p = Symbol(`patchedDefinition`);
function m(e, t) {
  var n = (e[f] = e[f] || {}),
    r = (n[t] = n[t] || {});
  return ((r.locks = r.locks || 0), (r.methods = r.methods || []), r);
}
function h(e, t) {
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
function g(e, t) {
  return function () {
    var n = [...arguments];
    h.call.apply(h, [this, e, t].concat(n));
  };
}
function _(e, t, n) {
  var r = m(e, t);
  r.methods.indexOf(n) < 0 && r.methods.push(n);
  var i = Object.getOwnPropertyDescriptor(e, t);
  if (!(i && i[p])) {
    var a = e[t],
      o = v(e, t, i ? i.enumerable : void 0, r, a);
    Object.defineProperty(e, t, o);
  }
}
function v(e, t, n, r, i) {
  var a,
    o = g(i, r);
  return (
    (a = {}),
    (a[p] = !0),
    (a.get = function () {
      return o;
    }),
    (a.set = function (i) {
      if (this === e) o = g(i, r);
      else {
        var a = v(this, t, n, r, i);
        Object.defineProperty(this, t, a);
      }
    }),
    (a.configurable = !0),
    (a.enumerable = n),
    a
  );
}
var y = Symbol(`ObserverAdministration`),
  b = Symbol(`isMobXReactObserver`);
function x(e) {
  return (
    e[y] ??
    (e[y] = {
      reaction: null,
      mounted: !1,
      reactionInvalidatedBeforeMount: !1,
      forceUpdate: null,
      name: C(e.constructor),
      state: void 0,
      props: void 0,
      context: void 0,
    })
  );
}
function S(e) {
  var t = e.prototype;
  if (e[b]) {
    var n = C(e);
    throw Error(
      `The provided component class (` +
        n +
        `) has already been declared as an observer component.`,
    );
  }
  if (((e[b] = !0), t.componentWillReact))
    throw Error(
      `The componentWillReact life-cycle event is no longer supported`,
    );
  if (e.__proto__ !== l.PureComponent) {
    if (!t.shouldComponentUpdate) t.shouldComponentUpdate = E;
    else if (t.shouldComponentUpdate !== E)
      throw Error(
        `It is not allowed to use shouldComponentUpdate in observer based components.`,
      );
  }
  var r = t.render;
  if (typeof r != `function`) {
    var i = C(e);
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
        value: o() ? r : w.call(this, r),
      }),
      this.render()
    );
  };
  var a = t.componentDidMount;
  return (
    (t.componentDidMount = function () {
      var e = this,
        t = x(this);
      return (
        (t.mounted = !0),
        s.unregister(this),
        (t.forceUpdate = function () {
          return e.forceUpdate();
        }),
        (!t.reaction || t.reactionInvalidatedBeforeMount) && t.forceUpdate(),
        a?.apply(this, arguments)
      );
    }),
    _(t, `componentWillUnmount`, function () {
      var e;
      if (!o()) {
        var t = x(this);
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
function C(e) {
  return e.displayName || e.name || `<component>`;
}
function w(e) {
  var t = e.bind(this),
    n = x(this);
  function r() {
    n.reaction || ((n.reaction = T(n)), n.mounted || s.register(this, n, this));
    var e = void 0,
      r = void 0;
    if (
      (n.reaction.track(function () {
        try {
          r = i(!1, t);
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
function T(e) {
  return new r(e.name + `.render()`, function () {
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
function E(e, t) {
  return (
    o() &&
      console.warn(
        `[mobx-react] It seems that a re-rendering of a React component is triggered while in static (server-side) mode. Please make sure components are rendered only once server-side.`,
      ),
    this.state !== t || !u(this.props, e)
  );
}
function D(e, t) {
  if (t && t.kind !== `class`)
    throw Error(`The @observer decorator can be used on classes only`);
  return (
    e.isMobxInjector === !0 &&
      console.warn(
        "Mobx observer: You are trying to use `observer` on a component that already has `inject`. Please apply `observer` before applying `inject`",
      ),
    Object.prototype.isPrototypeOf.call(l.Component, e) ||
    Object.prototype.isPrototypeOf.call(l.PureComponent, e)
      ? S(e)
      : c(e)
  );
}
if ((`19.2.9`.split(`.`)[0], !l.Component))
  throw Error(`mobx-react requires React to be available`);
if (!t) throw Error(`mobx-react requires mobx to be available`);
function O() {
  return (
    (O = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    O.apply(null, arguments)
  );
}
function k(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function A(e, t) {
  return (
    (A = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e);
        }),
    A(e, t)
  );
}
function j(e, t) {
  ((e.prototype = Object.create(t.prototype)),
    (e.prototype.constructor = e),
    A(e, t));
}
var M = a((e, t) => {
    t.exports = `SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`;
  }),
  N = a((e, t) => {
    var n = M();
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
  P = a((e, t) => {
    t.exports = N()();
  }),
  F = n(P());
function I(e) {
  return e.charAt(0) === `/`;
}
function L(e, t) {
  for (var n = t, r = n + 1, i = e.length; r < i; n += 1, r += 1) e[n] = e[r];
  e.pop();
}
function ee(e, t) {
  t === void 0 && (t = ``);
  var n = (e && e.split(`/`)) || [],
    r = (t && t.split(`/`)) || [],
    i = e && I(e),
    a = t && I(t),
    o = i || a;
  if (
    (e && I(e) ? (r = n) : n.length && (r.pop(), (r = r.concat(n))), !r.length)
  )
    return `/`;
  var s;
  if (r.length) {
    var c = r[r.length - 1];
    s = c === `.` || c === `..` || c === ``;
  } else s = !1;
  for (var l = 0, u = r.length; u >= 0; u--) {
    var d = r[u];
    d === `.` ? L(r, u) : d === `..` ? (L(r, u), l++) : l && (L(r, u), l--);
  }
  if (!o) for (; l--;) r.unshift(`..`);
  !o || r[0] === `` || (r[0] && I(r[0])) || r.unshift(``);
  var f = r.join(`/`);
  return (s && f.substr(-1) !== `/` && (f += `/`), f);
}
function te(e) {
  return e.valueOf ? e.valueOf() : Object.prototype.valueOf.call(e);
}
function R(e, t) {
  if (e === t) return !0;
  if (e == null || t == null) return !1;
  if (Array.isArray(e))
    return (
      Array.isArray(t) &&
      e.length === t.length &&
      e.every(function (e, n) {
        return R(e, t[n]);
      })
    );
  if (typeof e == `object` || typeof t == `object`) {
    var n = te(e),
      r = te(t);
    return n !== e || r !== t
      ? R(n, r)
      : Object.keys(Object.assign({}, e, t)).every(function (n) {
          return R(e[n], t[n]);
        });
  }
  return !1;
}
var ne = `Invariant failed`;
function z(e, t) {
  if (!e) throw Error(ne);
}
function B(e) {
  return e.charAt(0) === `/` ? e : `/` + e;
}
function re(e) {
  return e.charAt(0) === `/` ? e.substr(1) : e;
}
function ie(e, t) {
  return (
    e.toLowerCase().indexOf(t.toLowerCase()) === 0 &&
    `/?#`.indexOf(e.charAt(t.length)) !== -1
  );
}
function ae(e, t) {
  return ie(e, t) ? e.substr(t.length) : e;
}
function oe(e) {
  return e.charAt(e.length - 1) === `/` ? e.slice(0, -1) : e;
}
function se(e) {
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
function V(e) {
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
function H(e, t, n, r) {
  var i;
  typeof e == `string`
    ? ((i = se(e)), (i.state = t))
    : ((i = O({}, e)),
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
          (i.pathname = ee(i.pathname, r.pathname))
        : (i.pathname = r.pathname)
      : i.pathname || (i.pathname = `/`),
    i
  );
}
function ce(e, t) {
  return (
    e.pathname === t.pathname &&
    e.search === t.search &&
    e.hash === t.hash &&
    e.key === t.key &&
    R(e.state, t.state)
  );
}
function U() {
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
var W = !!(
  typeof window < `u` &&
  window.document &&
  window.document.createElement
);
function G(e, t) {
  t(window.confirm(e));
}
function le() {
  var e = window.navigator.userAgent;
  return (e.indexOf(`Android 2.`) !== -1 || e.indexOf(`Android 4.0`) !== -1) &&
    e.indexOf(`Mobile Safari`) !== -1 &&
    e.indexOf(`Chrome`) === -1 &&
    e.indexOf(`Windows Phone`) === -1
    ? !1
    : window.history && `pushState` in window.history;
}
function ue() {
  return window.navigator.userAgent.indexOf(`Trident`) === -1;
}
function de() {
  return window.navigator.userAgent.indexOf(`Firefox`) === -1;
}
function fe(e) {
  return e.state === void 0 && navigator.userAgent.indexOf(`CriOS`) === -1;
}
var pe = `popstate`,
  K = `hashchange`;
function me() {
  try {
    return window.history.state || {};
  } catch {
    return {};
  }
}
function he(e) {
  (e === void 0 && (e = {}), !W && z(!1));
  var t = window.history,
    n = le(),
    r = !ue(),
    i = e,
    a = i.forceRefresh,
    o = a !== void 0 && a,
    s = i.getUserConfirmation,
    c = s === void 0 ? G : s,
    l = i.keyLength,
    u = l === void 0 ? 6 : l,
    d = e.basename ? oe(B(e.basename)) : ``;
  function f(e) {
    var t = e || {},
      n = t.key,
      r = t.state,
      i = window.location,
      a = i.pathname,
      o = i.search,
      s = i.hash,
      c = a + o + s;
    return (d && (c = ae(c, d)), H(c, r, n));
  }
  function p() {
    return Math.random().toString(36).substr(2, u);
  }
  var m = U();
  function h(e) {
    (O(F, e), (F.length = t.length), m.notifyListeners(F.location, F.action));
  }
  function g(e) {
    fe(e) || y(f(e.state));
  }
  function _() {
    y(f(me()));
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
    var t = F.location,
      n = S.indexOf(t.key);
    n === -1 && (n = 0);
    var r = S.indexOf(e.key);
    r === -1 && (r = 0);
    var i = n - r;
    i && ((v = !0), E(i));
  }
  var x = f(me()),
    S = [x.key];
  function C(e) {
    return d + V(e);
  }
  function w(e, r) {
    var i = `PUSH`,
      a = H(e, r, p(), F.location);
    m.confirmTransitionTo(a, i, c, function (e) {
      if (e) {
        var r = C(a),
          s = a.key,
          c = a.state;
        if (n) {
          if ((t.pushState({ key: s, state: c }, null, r), o))
            window.location.href = r;
          else {
            var l = S.indexOf(F.location.key),
              u = S.slice(0, l + 1);
            (u.push(a.key), (S = u), h({ action: i, location: a }));
          }
        } else window.location.href = r;
      }
    });
  }
  function T(e, r) {
    var i = `REPLACE`,
      a = H(e, r, p(), F.location);
    m.confirmTransitionTo(a, i, c, function (e) {
      if (e) {
        var r = C(a),
          s = a.key,
          c = a.state;
        if (n) {
          if ((t.replaceState({ key: s, state: c }, null, r), o))
            window.location.replace(r);
          else {
            var l = S.indexOf(F.location.key);
            (l !== -1 && (S[l] = a.key), h({ action: i, location: a }));
          }
        } else window.location.replace(r);
      }
    });
  }
  function E(e) {
    t.go(e);
  }
  function D() {
    E(-1);
  }
  function k() {
    E(1);
  }
  var A = 0;
  function j(e) {
    ((A += e),
      A === 1 && e === 1
        ? (window.addEventListener(pe, g), r && window.addEventListener(K, _))
        : A === 0 &&
          (window.removeEventListener(pe, g),
          r && window.removeEventListener(K, _)));
  }
  var M = !1;
  function N(e) {
    e === void 0 && (e = !1);
    var t = m.setPrompt(e);
    return (
      (M ||= (j(1), !0)),
      function () {
        return (M && ((M = !1), j(-1)), t());
      }
    );
  }
  function P(e) {
    var t = m.appendListener(e);
    return (
      j(1),
      function () {
        (j(-1), t());
      }
    );
  }
  var F = {
    length: t.length,
    action: `POP`,
    location: x,
    createHref: C,
    push: w,
    replace: T,
    go: E,
    goBack: D,
    goForward: k,
    block: N,
    listen: P,
  };
  return F;
}
var ge = `hashchange`,
  _e = {
    hashbang: {
      encodePath: function (e) {
        return e.charAt(0) === `!` ? e : `!/` + re(e);
      },
      decodePath: function (e) {
        return e.charAt(0) === `!` ? e.substr(1) : e;
      },
    },
    noslash: { encodePath: re, decodePath: B },
    slash: { encodePath: B, decodePath: B },
  };
function ve(e) {
  var t = e.indexOf(`#`);
  return t === -1 ? e : e.slice(0, t);
}
function q() {
  var e = window.location.href,
    t = e.indexOf(`#`);
  return t === -1 ? `` : e.substring(t + 1);
}
function ye(e) {
  window.location.hash = e;
}
function J(e) {
  window.location.replace(ve(window.location.href) + `#` + e);
}
function be(e) {
  (e === void 0 && (e = {}), !W && z(!1));
  var t = window.history;
  de();
  var n = e,
    r = n.getUserConfirmation,
    i = r === void 0 ? G : r,
    a = n.hashType,
    o = a === void 0 ? `slash` : a,
    s = e.basename ? oe(B(e.basename)) : ``,
    c = _e[o],
    l = c.encodePath,
    u = c.decodePath;
  function d() {
    var e = u(q());
    return (s && (e = ae(e, s)), H(e));
  }
  var f = U();
  function p(e) {
    (O(I, e), (I.length = t.length), f.notifyListeners(I.location, I.action));
  }
  var m = !1,
    h = null;
  function g(e, t) {
    return (
      e.pathname === t.pathname && e.search === t.search && e.hash === t.hash
    );
  }
  function _() {
    var e = q(),
      t = l(e);
    if (e !== t) J(t);
    else {
      var n = d(),
        r = I.location;
      if ((!m && g(r, n)) || h === V(n)) return;
      ((h = null), v(n));
    }
  }
  function v(e) {
    if (m) ((m = !1), p());
    else {
      var t = `POP`;
      f.confirmTransitionTo(e, t, i, function (n) {
        n ? p({ action: t, location: e }) : y(e);
      });
    }
  }
  function y(e) {
    var t = I.location,
      n = C.lastIndexOf(V(t));
    n === -1 && (n = 0);
    var r = C.lastIndexOf(V(e));
    r === -1 && (r = 0);
    var i = n - r;
    i && ((m = !0), D(i));
  }
  var b = q(),
    x = l(b);
  b !== x && J(x);
  var S = d(),
    C = [V(S)];
  function w(e) {
    var t = document.querySelector(`base`),
      n = ``;
    return (
      t && t.getAttribute(`href`) && (n = ve(window.location.href)),
      n + `#` + l(s + V(e))
    );
  }
  function T(e, t) {
    var n = `PUSH`,
      r = H(e, void 0, void 0, I.location);
    f.confirmTransitionTo(r, n, i, function (e) {
      if (e) {
        var t = V(r),
          i = l(s + t);
        if (q() !== i) {
          ((h = t), ye(i));
          var a = C.lastIndexOf(V(I.location)),
            o = C.slice(0, a + 1);
          (o.push(t), (C = o), p({ action: n, location: r }));
        } else p();
      }
    });
  }
  function E(e, t) {
    var n = `REPLACE`,
      r = H(e, void 0, void 0, I.location);
    f.confirmTransitionTo(r, n, i, function (e) {
      if (e) {
        var t = V(r),
          i = l(s + t);
        q() !== i && ((h = t), J(i));
        var a = C.indexOf(V(I.location));
        (a !== -1 && (C[a] = t), p({ action: n, location: r }));
      }
    });
  }
  function D(e) {
    t.go(e);
  }
  function k() {
    D(-1);
  }
  function A() {
    D(1);
  }
  var j = 0;
  function M(e) {
    ((j += e),
      j === 1 && e === 1
        ? window.addEventListener(ge, _)
        : j === 0 && window.removeEventListener(ge, _));
  }
  var N = !1;
  function P(e) {
    e === void 0 && (e = !1);
    var t = f.setPrompt(e);
    return (
      (N ||= (M(1), !0)),
      function () {
        return (N && ((N = !1), M(-1)), t());
      }
    );
  }
  function F(e) {
    var t = f.appendListener(e);
    return (
      M(1),
      function () {
        (M(-1), t());
      }
    );
  }
  var I = {
    length: t.length,
    action: `POP`,
    location: S,
    createHref: w,
    push: T,
    replace: E,
    go: D,
    goBack: k,
    goForward: A,
    block: P,
    listen: F,
  };
  return I;
}
var xe = a((e, t) => {
    t.exports =
      Array.isArray ||
      function (e) {
        return Object.prototype.toString.call(e) == `[object Array]`;
      };
  }),
  Se = a((e, t) => {
    var n = xe();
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
            C = y === `?` || y === `*`,
            w = h || c,
            T = _ || v,
            E =
              h || (typeof n[n.length - 1] == `string` ? n[n.length - 1] : ``);
          n.push({
            name: g || i++,
            prefix: h || ``,
            delimiter: w,
            optional: C,
            repeat: S,
            partial: x,
            asterisk: !!b,
            pattern: T ? d(T) : b ? `.*` : a(w, E),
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
  Ce = a((e) => {
    typeof Symbol == `function` && Symbol.for;
  }),
  we = a((e, t) => {
    t.exports = Ce();
  }),
  Te = a((e) => {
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
  Ee = a((e, t) => {
    t.exports = Te();
  }),
  De = a((e, t) => {
    var n = Ee(),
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
  }),
  Oe = n(Se());
we();
var ke = n(De()),
  Y = 1073741823,
  Ae =
    typeof globalThis < `u`
      ? globalThis
      : typeof window < `u`
        ? window
        : typeof global < `u`
          ? global
          : {};
function je() {
  var e = `__global_unique_id__`;
  return (Ae[e] = (Ae[e] || 0) + 1);
}
function Me(e, t) {
  return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
function Ne(e) {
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
function Pe(e) {
  return Array.isArray(e) ? e[0] : e;
}
function Fe(e, t) {
  var n,
    r,
    i = `__create-react-context-` + je() + `__`,
    a = (function (e) {
      j(n, e);
      function n() {
        var t,
          n = [...arguments];
        return (
          (t = e.call.apply(e, [this].concat(n)) || this),
          (t.emitter = Ne(t.props.value)),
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
            Me(n, r)
              ? (i = 0)
              : ((i = typeof t == `function` ? t(n, r) : Y),
                (i |= 0),
                i !== 0 && this.emitter.set(e.value, i));
          }
        }),
        (r.render = function () {
          return this.props.children;
        }),
        n
      );
    })(l.Component);
  a.childContextTypes = ((n = {}), (n[i] = F.default.object.isRequired), n);
  var o = (function (t) {
    j(n, t);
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
        this.observedBits = t ?? Y;
      }),
      (r.componentDidMount = function () {
        this.context[i] && this.context[i].on(this.onUpdate);
        var e = this.props.observedBits;
        this.observedBits = e ?? Y;
      }),
      (r.componentWillUnmount = function () {
        this.context[i] && this.context[i].off(this.onUpdate);
      }),
      (r.getValue = function () {
        return this.context[i] ? this.context[i].get() : e;
      }),
      (r.render = function () {
        return Pe(this.props.children)(this.state.value);
      }),
      n
    );
  })(l.Component);
  return (
    (o.contextTypes = ((r = {}), (r[i] = F.default.object), r)),
    { Provider: a, Consumer: o }
  );
}
var Ie = l.createContext || Fe,
  Le = function (e) {
    var t = Ie();
    return ((t.displayName = e), t);
  },
  Re = Le(`Router-History`),
  X = Le(`Router`),
  ze = (function (e) {
    (j(t, e),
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
        return l.createElement(
          X.Provider,
          {
            value: {
              history: this.props.history,
              location: this.state.location,
              match: t.computeRootMatch(this.state.location.pathname),
              staticContext: this.props.staticContext,
            },
          },
          l.createElement(Re.Provider, {
            children: this.props.children || null,
            value: this.props.history,
          }),
        );
      }),
      t
    );
  })(l.Component);
l.Component;
var Be = (function (e) {
  j(t, e);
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
})(l.Component);
function Ve(e) {
  var t = e.message,
    n = e.when,
    r = n === void 0 || n;
  return l.createElement(X.Consumer, null, function (e) {
    if ((!e && z(!1), !r || e.staticContext)) return null;
    var n = e.history.block;
    return l.createElement(Be, {
      onMount: function (e) {
        e.release = n(t);
      },
      onUpdate: function (e, r) {
        r.message !== t && (e.release(), (e.release = n(t)));
      },
      onUnmount: function (e) {
        e.release();
      },
      message: t,
    });
  });
}
var Z = {},
  He = 1e4,
  Ue = 0;
function We(e) {
  if (Z[e]) return Z[e];
  var t = Oe.default.compile(e);
  return (Ue < He && ((Z[e] = t), Ue++), t);
}
function Ge(e, t) {
  return (
    e === void 0 && (e = `/`),
    t === void 0 && (t = {}),
    e === `/` ? e : We(e)(t, { pretty: !0 })
  );
}
function Ke(e) {
  var t = e.computedMatch,
    n = e.to,
    r = e.push,
    i = r !== void 0 && r;
  return l.createElement(X.Consumer, null, function (e) {
    !e && z(!1);
    var r = e.history,
      a = e.staticContext,
      o = i ? r.push : r.replace,
      s = H(
        t
          ? typeof n == `string`
            ? Ge(n, t.params)
            : O({}, n, { pathname: Ge(n.pathname, t.params) })
          : n,
      );
    return a
      ? (o(s), null)
      : l.createElement(Be, {
          onMount: function () {
            o(s);
          },
          onUpdate: function (e, t) {
            var n = H(t.to);
            ce(n, O({}, s, { key: n.key })) || o(s);
          },
          to: n,
        });
  });
}
var qe = {},
  Je = 1e4,
  Ye = 0;
function Xe(e, t) {
  var n = `` + t.end + t.strict + t.sensitive,
    r = qe[n] || (qe[n] = {});
  if (r[e]) return r[e];
  var i = [],
    a = { regexp: (0, Oe.default)(e, i, t), keys: i };
  return (Ye < Je && ((r[e] = a), Ye++), a);
}
function Q(e, t) {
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
    var r = Xe(n, { end: a, strict: s, sensitive: l }),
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
function Ze(e) {
  return l.Children.count(e) === 0;
}
var Qe = (function (e) {
  j(t, e);
  function t() {
    return e.apply(this, arguments) || this;
  }
  var n = t.prototype;
  return (
    (n.render = function () {
      var e = this;
      return l.createElement(X.Consumer, null, function (t) {
        !t && z(!1);
        var n = e.props.location || t.location,
          r = e.props.computedMatch
            ? e.props.computedMatch
            : e.props.path
              ? Q(n.pathname, e.props)
              : t.match,
          i = O({}, t, { location: n, match: r }),
          a = e.props,
          o = a.children,
          s = a.component,
          c = a.render;
        return (
          Array.isArray(o) && Ze(o) && (o = null),
          l.createElement(
            X.Provider,
            { value: i },
            i.match
              ? o
                ? typeof o == `function`
                  ? o(i)
                  : o
                : s
                  ? l.createElement(s, i)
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
})(l.Component);
l.Component;
var $e = (function (e) {
  j(t, e);
  function t() {
    return e.apply(this, arguments) || this;
  }
  var n = t.prototype;
  return (
    (n.render = function () {
      var e = this;
      return l.createElement(X.Consumer, null, function (t) {
        !t && z(!1);
        var n = e.props.location || t.location,
          r,
          i;
        return (
          l.Children.forEach(e.props.children, function (e) {
            if (i == null && l.isValidElement(e)) {
              r = e;
              var a = e.props.path || e.props.from;
              i = a ? Q(n.pathname, O({}, e.props, { path: a })) : t.match;
            }
          }),
          i ? l.cloneElement(r, { location: n, computedMatch: i }) : null
        );
      });
    }),
    t
  );
})(l.Component);
function et(e) {
  var t = `withRouter(` + (e.displayName || e.name) + `)`,
    n = function (t) {
      var n = t.wrappedComponentRef,
        r = k(t, [`wrappedComponentRef`]);
      return l.createElement(X.Consumer, null, function (t) {
        return (!t && z(!1), l.createElement(e, O({}, r, t, { ref: n })));
      });
    };
  return ((n.displayName = t), (n.WrappedComponent = e), (0, ke.default)(n, e));
}
var $ = l.useContext;
function tt() {
  return $(Re);
}
function nt() {
  return $(X).location;
}
function rt() {
  var e = $(X).match;
  return e ? e.params : {};
}
export {
  D as C,
  O as S,
  z as _,
  $e as a,
  A as b,
  tt as c,
  et as d,
  De as f,
  V as g,
  H as h,
  ze as i,
  nt as l,
  be as m,
  Ke as n,
  X as o,
  he as p,
  Qe as r,
  Q as s,
  Ve as t,
  rt as u,
  P as v,
  k as x,
  j as y,
};
