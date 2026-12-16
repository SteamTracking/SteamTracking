/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
/* Third-party software licenses can be found at licenses.txt */
import {
  At as e,
  C as t,
  E as n,
  O as r,
  S as i,
  T as a,
  W as o,
  _ as s,
  _t as c,
  a as l,
  b as u,
  c as d,
  cn as f,
  d as p,
  f as ee,
  g as te,
  h as m,
  kt as ne,
  lt as h,
  m as re,
  n as ie,
  o as ae,
  pt as g,
  r as oe,
  rt as _,
  tn as v,
  u as se,
  v as ce,
  vt as le,
  w as ue,
  y as de,
} from "./chunk~de7f2df91c.js";
import {
  Dt as fe,
  Et as pe,
  I as me,
  Pt as he,
  St as ge,
  _ as _e,
  b as ve,
  bt as ye,
  d as be,
  f as xe,
  o as Se,
  p as Ce,
  s as we,
  x as Te,
} from "./chunk~25a6634263.js";
import { o as Ee } from "./chunk~c0bc1e08f9.js";
var y = f(e(), 1),
  b = le(),
  x = {
    PerYear: 31536e3,
    PerMonth: 2628e3,
    PerWeek: 604800,
    PerDay: 86400,
    PerHour: 3600,
    PerMinute: 60,
  };
function De(e, t) {
  return e.getFullYear() == t.getFullYear();
}
function Oe(e) {
  return new Date(e.getFullYear(), e.getMonth(), e.getDate(), 0, 0, 0, 0);
}
function ke(e) {
  return new Promise((t) => setTimeout(t, e));
}
function Ae() {
  return Math.floor(Date.now() / 1e3);
}
function je(e) {
  return Math.floor(e.getTime() / 1e3);
}
var Me = (function () {
    let e = typeof document < `u` && document.createElement(`link`).relList;
    return e && e.supports && e.supports(`modulepreload`)
      ? `modulepreload`
      : `preload`;
  })(),
  Ne = function (e, t) {
    return new URL(e, t).href;
  },
  Pe = {},
  Fe = function (e) {
    return e.pathname.endsWith(`.css`);
  },
  Ie = function (e, t, n) {
    if (t in e) return e[t];
    let r = n();
    if (!r) {
      e[t] = void 0;
      return;
    }
    let i = r.then(
      () => {
        e[t] = void 0;
      },
      (n) => {
        throw ((e[t] = void 0), n);
      },
    );
    return ((e[t] = i), i);
  },
  S = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e,
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      function o(e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      }
      function s(e) {
        return import.meta.resolve
          ? new URL(import.meta.resolve(e))
          : new URL(e, import.meta.url);
      }
      r = o(
        t
          .map((t) => {
            t = Ne(t, n);
            let r = s(t),
              i = Fe(r);
            return Ie(Pe, r.href, () => {
              if (e === void 0) {
                e = { all: new Set(), styles: new Set() };
                let t = document.getElementsByTagName(`link`);
                for (let n = t.length - 1; n >= 0; n--) {
                  let r = t[n];
                  (e.all.add(r.href),
                    r.rel === `stylesheet` && e.styles.add(r.href));
                }
              }
              if ((i ? e.styles : e.all).has(r.href)) return;
              let t = document.createElement(`link`);
              if (
                ((t.rel = i ? `stylesheet` : Me),
                i || (t.as = `script`),
                (t.crossOrigin = ``),
                (t.href = r.href),
                a && t.setAttribute(`nonce`, a),
                document.head.appendChild(t),
                i)
              )
                return new Promise((e, n) => {
                  (function t(i, a) {
                    (i.addEventListener(`load`, e),
                      i.addEventListener(`error`, () => {
                        a
                          ? setTimeout(() => {
                              let e = i.cloneNode();
                              (i.replaceWith(e), t(e, !1));
                            }, 500)
                          : n(Error(`Unable to preload CSS for ${r}`));
                      }));
                  })(t, !0);
                });
            });
          })
          .filter((e) => e !== void 0),
      );
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
        throw e;
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  };
function Le(e, t, n, r) {
  y.useEffect(() => {
    let i = e && `current` in e ? e.current : e;
    if (i && n)
      return (i.addEventListener(t, n, r), () => i.removeEventListener(t, n));
  }, [e, t, n]);
}
function Re(e, t, n) {
  return ge(
    (r) => {
      if (r && t)
        return (r.addEventListener(e, t, n), () => r.removeEventListener(e, t));
    },
    [e, t],
  );
}
function C(e, t, n, r) {
  y.useEffect(() => {
    if (e && n)
      return (
        e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)
      );
  }, [e, t, n]);
}
function ze(e, t, n, r) {
  return C(
    e,
    `message`,
    y.useCallback(
      function (r) {
        r.data === t && n(e, r);
      },
      [e, t, n],
    ),
    r,
  );
}
function Be() {
  let [e, t] = y.useState(!1);
  return [
    e,
    {
      onPointerEnter: y.useCallback((e) => {
        (e && `pointerType` in e && e.pointerType !== `mouse`) || t(!0);
      }, []),
      onPointerLeave: y.useCallback(
        () =>
          window.sessionStorage &&
          window.sessionStorage.getItem(`DEBUG_StickyHovers`) != `true` &&
          t(!1),
        [],
      ),
    },
  ];
}
function Ve(e) {
  let [t, n] = y.useState(!1);
  return (
    y.useEffect(() => {
      if (!e.current) return;
      let t = !1,
        r = (i) => {
          let a = e.current?.contains(i.target);
          (n(!!a),
            a || (window.removeEventListener(`pointermove`, r), (t = !1)));
        },
        i = () => {
          (n(!0), (t ||= (window.addEventListener(`pointermove`, r), !0)));
        };
      return (
        e.current.addEventListener(`pointerenter`, i),
        () => {
          (window.removeEventListener(`pointerenter`, i),
            t && window.removeEventListener(`pointermove`, r));
        }
      );
    }, [e]),
    t
  );
}
function He(e) {
  let t = y.useRef(null);
  return (
    y.useEffect(() => {
      e && t.current && t.current.focus({ preventScroll: !0 });
    }, [e, t]),
    t
  );
}
var w = f(pe(), 1),
  Ue = y.createContext({ Component: we });
function We(e) {
  let {
      "flow-children": t,
      onActivate: n,
      onCancel: r,
      focusClassName: i,
      focusWithinClassName: a,
      ...o
    } = e,
    { elemProps: s, navOptions: c, gamepadEvents: l } = Se(o),
    u = {},
    d = ve(t);
  (d != me.NONE && (u.layout = d),
    n && ((s.onClick = s.onClick || n), (l.onOKButton = l.onOKButton || n)),
    l.onOKButton &&
      c.focusable === void 0 &&
      c.focusableIfEmpty === void 0 &&
      (c.focusable = !0),
    r && (l.onCancelButton = l.onCancelButton || r));
  let { ref: f, node: p } = xe({ ...u, ...c }),
    ee = _e();
  ((s.className = (0, w.default)(s.className, `Panel`, ee && `Focusable`)),
    Te(l, f));
  let te = Ce(p),
    m = ye(f, e.ref, te);
  ((!c.focusable && !c.focusableIfEmpty) ||
    (p && p.Tree.BUseVirtualFocus()) ||
    (s.tabIndex = s.tabIndex || 0),
    c.focusable && (n || l.onOKButton) && (s.role ??= `button`));
  let ne = (0, y.useContext)(Ue).Component;
  return (0, b.jsx)(be.Provider, {
    value: p,
    children: p
      ? (0, b.jsx)(ne, {
          ...s,
          divRef: m,
          node: p,
          focusClassName: (0, w.default)(i, `gpfocus`),
          focusWithinClassName: (0, w.default)(a, `gpfocuswithin`),
        })
      : (0, b.jsx)(`div`, { ...s, ref: m }),
  });
}
var T = {};
((T.arabic = () =>
  S(() => import(`./chunk~a641cb37f3.js`), [], import.meta.url)),
  (T.brazilian = () =>
    S(() => import(`./chunk~9b6b4b357c.js`), [], import.meta.url)),
  (T.bulgarian = () =>
    S(() => import(`./chunk~d59100d995.js`), [], import.meta.url)),
  (T.czech = () =>
    S(() => import(`./chunk~858f9480e0.js`), [], import.meta.url)),
  (T.danish = () =>
    S(() => import(`./chunk~10120b32ba.js`), [], import.meta.url)),
  (T.dutch = () =>
    S(() => import(`./chunk~3d99762b4b.js`), [], import.meta.url)),
  (T.english = () =>
    S(() => import(`./chunk~f3142ec806.js`), [], import.meta.url)),
  (T.finnish = () =>
    S(() => import(`./chunk~baf8eaa4e1.js`), [], import.meta.url)),
  (T.french = () =>
    S(() => import(`./chunk~b78763b0a3.js`), [], import.meta.url)),
  (T.german = () =>
    S(() => import(`./chunk~cfacd45854.js`), [], import.meta.url)),
  (T.greek = () =>
    S(() => import(`./chunk~5efde47970.js`), [], import.meta.url)),
  (T.hungarian = () =>
    S(() => import(`./chunk~09efc3e8f0.js`), [], import.meta.url)),
  (T.indonesian = () =>
    S(() => import(`./chunk~b188d9d795.js`), [], import.meta.url)),
  (T.italian = () =>
    S(() => import(`./chunk~60a956585b.js`), [], import.meta.url)),
  (T.japanese = () =>
    S(() => import(`./chunk~dbe08d26c2.js`), [], import.meta.url)),
  (T.koreana = () =>
    S(() => import(`./chunk~6f04061b28.js`), [], import.meta.url)),
  (T.latam = () =>
    S(() => import(`./chunk~2738391677.js`), [], import.meta.url)),
  (T.malay = () =>
    S(() => import(`./chunk~72d5ab27cf.js`), [], import.meta.url)),
  (T.norwegian = () =>
    S(() => import(`./chunk~bba0ff03db.js`), [], import.meta.url)),
  (T.polish = () =>
    S(() => import(`./chunk~d92d595e1b.js`), [], import.meta.url)),
  (T.portuguese = () =>
    S(() => import(`./chunk~1a5b86c734.js`), [], import.meta.url)),
  (T.romanian = () =>
    S(() => import(`./chunk~f08295683d.js`), [], import.meta.url)),
  (T.russian = () =>
    S(() => import(`./chunk~6b9fa3fad0.js`), [], import.meta.url)),
  (T.sc_schinese = () =>
    S(() => import(`./chunk~8511140d94.js`), [], import.meta.url)),
  (T.schinese = () =>
    S(() => import(`./chunk~1ed5a72e3d.js`), [], import.meta.url)),
  (T.spanish = () =>
    S(() => import(`./chunk~b8d08d88b3.js`), [], import.meta.url)),
  (T.swedish = () =>
    S(() => import(`./chunk~aa855ed1eb.js`), [], import.meta.url)),
  (T.tchinese = () =>
    S(() => import(`./chunk~958d196ca0.js`), [], import.meta.url)),
  (T.thai = () =>
    S(() => import(`./chunk~6843dc12db.js`), [], import.meta.url)),
  (T.turkish = () =>
    S(() => import(`./chunk~07a56e7008.js`), [], import.meta.url)),
  (T.ukrainian = () =>
    S(() => import(`./chunk~5b848a7e76.js`), [], import.meta.url)),
  (T.vietnamese = () =>
    S(() => import(`./chunk~2d7eb26c5c.js`), [], import.meta.url)));
async function Ge(e) {
  if (T[e]) return await T[e]();
}
var E = Ee(Ge),
  Ke = function () {};
function qe(e) {
  throw Error(`[mobx-utils] ` + e);
}
function D(e, t) {
  (t === void 0 && (t = `Illegal state`), e || qe(t));
}
var Je = function (e) {
    return (
      e &&
      e !== Object.prototype &&
      Object.getOwnPropertyNames(e).concat(Je(Object.getPrototypeOf(e)) || [])
    );
  },
  Ye = function (e) {
    var t = Je(e);
    return t.filter(function (e, n) {
      return t.indexOf(e) === n;
    });
  },
  Xe = function (e) {
    return Ye(e).filter(function (e) {
      return e !== `constructor` && !~e.indexOf(`__`);
    });
  },
  Ze = `pending`,
  O = `fulfilled`,
  k = `rejected`;
function Qe(e) {
  switch (this.state) {
    case Ze:
      return e.pending && e.pending(this.value);
    case k:
      return e.rejected && e.rejected(this.value);
    case O:
      return e.fulfilled ? e.fulfilled(this.value) : this.value;
  }
}
function $e(e, t) {
  if (
    (D(arguments.length <= 2, `fromPromise expects up to two arguments`),
    D(
      typeof e == `function` ||
        (typeof e == `object` && e && typeof e.then == `function`),
      `Please pass a promise or function to fromPromise`,
    ),
    e.isPromiseBasedObservable === !0)
  )
    return e;
  typeof e == `function` && (e = new Promise(e));
  var n = e;
  (e.then(
    l(`observableFromPromise-resolve`, function (e) {
      ((n.value = e), (n.state = O));
    }),
    l(`observableFromPromise-reject`, function (e) {
      ((n.value = e), (n.state = k));
    }),
  ),
    (n.isPromiseBasedObservable = !0),
    (n.case = Qe));
  var r =
    t && (t.state === `fulfilled` || t.state === `pending`) ? t.value : void 0;
  return (p(n, { value: r, state: Ze }, {}, { deep: !1 }), n);
}
(function (e) {
  e.reject = l(`fromPromise.reject`, function (t) {
    var n = e(Promise.reject(t));
    return ((n.state = k), (n.value = t), n);
  });
  function t(t) {
    t === void 0 && (t = void 0);
    var n = e(Promise.resolve(t));
    return ((n.state = O), (n.value = t), n);
  }
  e.resolve = l(`fromPromise.resolve`, t);
})(($e ||= {}));
function A(e, t, n) {
  (t === void 0 && (t = Ke), n === void 0 && (n = void 0));
  var r = !1,
    i = !1,
    a = n,
    o = function () {
      r && ((r = !1), t());
    },
    s = se(
      `ResourceBasedObservable`,
      function () {
        (D(!r && !i),
          (r = !0),
          e(function (e) {
            ae(!0, function () {
              ((a = e), s.reportChanged());
            });
          }));
      },
      o,
    );
  return {
    current: function () {
      return (
        D(!i, `subscribingObservable has already been disposed`),
        !s.reportObserved() &&
          !r &&
          console.warn(
            "Called `get` of a subscribingObservable outside a reaction. Current value will be returned but no new subscription has started",
          ),
        a
      );
    },
    dispose: function () {
      ((i = !0), o());
    },
    isAlive: function () {
      return r;
    },
  };
}
var j = function (e, t, n, r) {
  var i = arguments.length,
    a =
      i < 3 ? t : r === null ? (r = Object.getOwnPropertyDescriptor(t, n)) : r,
    o;
  if (typeof Reflect == `object` && typeof Reflect.decorate == `function`)
    a = Reflect.decorate(e, t, n, r);
  else
    for (var s = e.length - 1; s >= 0; s--)
      (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
  return (i > 3 && a && Object.defineProperty(t, n, a), a);
};
(function () {
  function e(e, t) {
    var r = this;
    (Object.defineProperty(this, "current", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0,
    }),
      Object.defineProperty(this, "subscription", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      i(this),
      n(function () {
        ((r.current = t), (r.subscription = e.subscribe(r)));
      }));
  }
  return (
    Object.defineProperty(e.prototype, "dispose", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function () {
        this.subscription && this.subscription.unsubscribe();
      },
    }),
    Object.defineProperty(e.prototype, "next", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function (e) {
        this.current = e;
      },
    }),
    Object.defineProperty(e.prototype, "complete", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function () {
        this.dispose();
      },
    }),
    Object.defineProperty(e.prototype, "error", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function (e) {
        ((this.current = e), this.dispose());
      },
    }),
    j([t.ref], e.prototype, `current`, void 0),
    j([l.bound], e.prototype, `next`, null),
    j([l.bound], e.prototype, `complete`, null),
    j([l.bound], e.prototype, `error`, null),
    e
  );
})();
var M = function () {
    return (
      (M =
        Object.assign ||
        function (e) {
          for (var t, n = 1, r = arguments.length; n < r; n++)
            for (var i in ((t = arguments[n]), t))
              Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
          return e;
        }),
      M.apply(this, arguments)
    );
  },
  N = function (e, t, n, r) {
    var i = arguments.length,
      a =
        i < 3
          ? t
          : r === null
            ? (r = Object.getOwnPropertyDescriptor(t, n))
            : r,
      o;
    if (typeof Reflect == `object` && typeof Reflect.decorate == `function`)
      a = Reflect.decorate(e, t, n, r);
    else
      for (var s = e.length - 1; s >= 0; s--)
        (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
    return (i > 3 && a && Object.defineProperty(t, n, a), a);
  },
  et = [
    `model`,
    `reset`,
    `submit`,
    `isDirty`,
    `isPropertyDirty`,
    `resetProperty`,
  ];
(function () {
  function e(e) {
    var n = this;
    (Object.defineProperty(this, "model", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: e,
    }),
      Object.defineProperty(this, "localValues", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: t.map({}),
      }),
      Object.defineProperty(this, "localComputedValues", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: t.map({}),
      }),
      Object.defineProperty(this, "isPropertyDirty", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: function (e) {
          return n.localValues.has(e);
        },
      }),
      i(this),
      D(de(e), `createViewModel expects an observable object`));
    var r = Xe(this);
    Xe(e).forEach(function (t) {
      if (!r.includes(t) && t !== ie && t !== `__mobxDidRunLazyInitializers`) {
        if (
          (D(
            et.indexOf(t) === -1,
            `The propertyname ` +
              t +
              ` is reserved and cannot be used with viewModels`,
          ),
          m(e, t))
        ) {
          var i = ee(e, t),
            a = i.derivation.bind(n),
            o = i.setter_?.bind(n);
          n.localComputedValues.set(t, d(a, { set: o }));
        }
        var s = Object.getOwnPropertyDescriptor(e, t),
          c = s ? { enumerable: s.enumerable } : {};
        Object.defineProperty(
          n,
          t,
          M(M({}, c), {
            configurable: !0,
            get: function () {
              return m(e, t)
                ? n.localComputedValues.get(t).get()
                : n.isPropertyDirty(t)
                  ? n.localValues.get(t)
                  : n.model[t];
            },
            set: l(function (r) {
              m(e, t)
                ? n.localComputedValues.get(t).set(r)
                : r === n.model[t]
                  ? n.localValues.delete(t)
                  : n.localValues.set(t, r);
            }),
          }),
        );
      }
    });
  }
  return (
    Object.defineProperty(e.prototype, "isDirty", {
      get: function () {
        return this.localValues.size > 0;
      },
      enumerable: !1,
      configurable: !0,
    }),
    Object.defineProperty(e.prototype, "changedValues", {
      get: function () {
        return new Map(this.localValues);
      },
      enumerable: !1,
      configurable: !0,
    }),
    Object.defineProperty(e.prototype, "submit", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function () {
        var e = this;
        (u(this.localValues).forEach(function (t) {
          var n = e.localValues.get(t),
            r = e.model[t];
          s(r)
            ? r.replace(n)
            : ce(r)
              ? (r.clear(), r.merge(n))
              : re(n) || (e.model[t] = n);
        }),
          this.localValues.clear());
      },
    }),
    Object.defineProperty(e.prototype, "reset", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function () {
        this.localValues.clear();
      },
    }),
    Object.defineProperty(e.prototype, "resetProperty", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function (e) {
        this.localValues.delete(e);
      },
    }),
    N([d], e.prototype, `isDirty`, null),
    N([d], e.prototype, `changedValues`, null),
    N([l.bound], e.prototype, `submit`, null),
    N([l.bound], e.prototype, `reset`, null),
    N([l.bound], e.prototype, `resetProperty`, null),
    e
  );
})();
var P = {};
function F(e) {
  return (
    e === void 0 && (e = 1e3),
    te()
      ? (P[e] || (typeof e == `number` ? (P[e] = tt(e)) : (P[e] = nt())),
        P[e].current())
      : Date.now()
  );
}
function tt(e) {
  var t;
  return A(
    function (n) {
      (n(Date.now()),
        (t = setInterval(function () {
          return n(Date.now());
        }, e)));
    },
    function () {
      clearInterval(t);
    },
    Date.now(),
  );
}
function nt() {
  var e = A(
    function (t) {
      t(Date.now());
      function n() {
        window.requestAnimationFrame(function () {
          (t(Date.now()), e.isAlive() && n());
        });
      }
      n();
    },
    function () {},
    Date.now(),
  );
  return e;
}
var rt = (function () {
  var e = function (t, n) {
    return (
      (e =
        Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array &&
          function (e, t) {
            e.__proto__ = t;
          }) ||
        function (e, t) {
          for (var n in t)
            Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
        }),
      e(t, n)
    );
  };
  return function (t, n) {
    e(t, n);
    function r() {
      this.constructor = t;
    }
    t.prototype =
      n === null ? Object.create(n) : ((r.prototype = n.prototype), new r());
  };
})();
(function (e) {
  rt(n, e);
  function n(t, n, i) {
    var a = i === void 0 ? {} : i,
      o = a.name,
      s = o === void 0 ? `ogm` + ((Math.random() * 1e3) | 0) : o,
      c = a.keyToName,
      l =
        c === void 0
          ? function (e) {
              return `` + e;
            }
          : c,
      u = e.call(this) || this;
    (Object.defineProperty(u, "_base", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: void 0,
    }),
      Object.defineProperty(u, "_ogmInfoKey", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      Object.defineProperty(u, "_groupBy", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      Object.defineProperty(u, "_keyToName", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      Object.defineProperty(u, "_disposeBaseObserver", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      (u._keyToName = l),
      (u._groupBy = n),
      (u._ogmInfoKey = Symbol(`ogmInfo` + s)),
      (u._base = t));
    for (var d = 0; d < t.length; d++) u._addItem(t[d]);
    return (
      (u._disposeBaseObserver = ue(u._base, function (e) {
        if (e.type === `splice`)
          r(function () {
            for (var t = 0, n = e.removed; t < n.length; t++) {
              var r = n[t];
              u._removeItem(r);
            }
            for (var i = 0, a = e.added; i < a.length; i++) {
              var o = a[i];
              u._addItem(o);
            }
          });
        else if (e.type === `update`)
          r(function () {
            (u._removeItem(e.oldValue), u._addItem(e.newValue));
          });
        else throw Error(`illegal state`);
      })),
      u
    );
  }
  return (
    Object.defineProperty(n.prototype, "clear", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function () {
        throw Error(`not supported`);
      },
    }),
    Object.defineProperty(n.prototype, "delete", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function (e) {
        throw Error(`not supported`);
      },
    }),
    Object.defineProperty(n.prototype, "set", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function (e, t) {
        throw Error(`not supported`);
      },
    }),
    Object.defineProperty(n.prototype, "dispose", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function () {
        this._disposeBaseObserver();
        for (var e = 0; e < this._base.length; e++) {
          var t = this._base[e];
          (t[this._ogmInfoKey].reaction(), delete t[this._ogmInfoKey]);
        }
      },
    }),
    Object.defineProperty(n.prototype, "_getGroupArr", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function (n) {
        var r = e.prototype.get.call(this, n);
        return (
          r === void 0 &&
            ((r = t([], {
              name: `GroupArray[` + this._keyToName(n) + `]`,
              deep: !1,
            })),
            e.prototype.set.call(this, n, r)),
          r
        );
      },
    }),
    Object.defineProperty(n.prototype, "_removeFromGroupArr", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function (t, n) {
        var r = e.prototype.get.call(this, t);
        r.length === 1
          ? e.prototype.delete.call(this, t)
          : (n === r.length - 1 ||
              ((r[n] = r[r.length - 1]),
              (r[n][this._ogmInfoKey].groupArrIndex = n)),
            r.length--);
      },
    }),
    Object.defineProperty(n.prototype, "_addItem", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function (e) {
        var t = this,
          n = this._groupBy(e),
          r = this._getGroupArr(n),
          i = {
            groupByValue: n,
            groupArrIndex: r.length,
            reaction: a(
              function () {
                return t._groupBy(e);
              },
              function (n, r) {
                var i = e[t._ogmInfoKey];
                t._removeFromGroupArr(i.groupByValue, i.groupArrIndex);
                var a = t._getGroupArr(n),
                  o = a.length;
                (a.push(e), (i.groupByValue = n), (i.groupArrIndex = o));
              },
            ),
          };
        (Object.defineProperty(e, this._ogmInfoKey, {
          configurable: !0,
          enumerable: !1,
          value: i,
        }),
          r.push(e));
      },
    }),
    Object.defineProperty(n.prototype, "_removeItem", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function (e) {
        var t = e[this._ogmInfoKey];
        (this._removeFromGroupArr(t.groupByValue, t.groupArrIndex),
          t.reaction(),
          delete e[this._ogmInfoKey]);
      },
    }),
    n
  );
})(oe);
var it = (function () {
  function e(e, t) {
    (Object.defineProperty(this, "base", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: e,
    }),
      Object.defineProperty(this, "args", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: t,
      }),
      Object.defineProperty(this, "root", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      Object.defineProperty(this, "closest", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
      Object.defineProperty(this, "closestIdx", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 0,
      }),
      Object.defineProperty(this, "isDisposed", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: !1,
      }));
    for (
      var n = (this.closest = this.root = e), r = 0;
      r < this.args.length - 1 && ((n = n.get(t[r])), n);
      r++
    )
      this.closest = n;
    this.closestIdx = r;
  }
  return (
    Object.defineProperty(e.prototype, "exists", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function () {
        this.assertNotDisposed();
        var e = this.args.length;
        return this.closestIdx >= e - 1 && this.closest.has(this.args[e - 1]);
      },
    }),
    Object.defineProperty(e.prototype, "get", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function () {
        if ((this.assertNotDisposed(), !this.exists()))
          throw Error(`Entry doesn't exist`);
        return this.closest.get(this.args[this.args.length - 1]);
      },
    }),
    Object.defineProperty(e.prototype, "set", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function (e) {
        this.assertNotDisposed();
        for (
          var t = this.args.length, n = this.closest, r = this.closestIdx;
          r < t - 1;
          r++
        ) {
          var i = new Map();
          (n.set(this.args[r], i), (n = i));
        }
        ((this.closestIdx = t - 1),
          (this.closest = n),
          n.set(this.args[t - 1], e));
      },
    }),
    Object.defineProperty(e.prototype, "delete", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function () {
        if ((this.assertNotDisposed(), !this.exists()))
          throw Error(`Entry doesn't exist`);
        var e = this.args.length;
        this.closest.delete(this.args[e - 1]);
        for (var t = this.root, n = [t], r = 0; r < e - 1; r++)
          ((t = t.get(this.args[r])), n.push(t));
        for (var r = n.length - 1; r > 0; r--)
          n[r].size === 0 && n[r - 1].delete(this.args[r - 1]);
        this.isDisposed = !0;
      },
    }),
    Object.defineProperty(e.prototype, "assertNotDisposed", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function () {
        if (this.isDisposed) throw Error(`Concurrent modification exception`);
      },
    }),
    e
  );
})();
(function () {
  function e() {
    (Object.defineProperty(this, "store", {
      enumerable: !0,
      configurable: !0,
      writable: !0,
      value: new Map(),
    }),
      Object.defineProperty(this, "argsLength", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -1,
      }),
      Object.defineProperty(this, "last", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }));
  }
  return (
    Object.defineProperty(e.prototype, "entry", {
      enumerable: !1,
      configurable: !0,
      writable: !0,
      value: function (e) {
        if (this.argsLength === -1) this.argsLength = e.length;
        else if (this.argsLength !== e.length)
          throw Error(
            `DeepMap should be used with functions with a consistent length, expected: ` +
              this.argsLength +
              `, got: ` +
              e.length,
          );
        return (
          this.last && (this.last.isDisposed = !0),
          (this.last = new it(this.store, e))
        );
      },
    }),
    e
  );
})();
var at = 2147483647;
function ot(e, t) {
  return st(Date.now() / 1e3 - e, t);
}
function st(e, t, n) {
  let r;
  r =
    typeof t == `boolean`
      ? { eSuffix: +!t, bForceSingleUnits: n, bHighGranularity: !1 }
      : { eSuffix: 1, bForceSingleUnits: !1, bHighGranularity: !1, ...t };
  let i = `#TimeInterval_`;
  r.eSuffix == 1
    ? (i = `#TimeSince_`)
    : r.eSuffix == 2 && (i = `#TimeRemaining_`);
  let a = (e) => Math.floor(e);
  if (
    (r.bAllowDecimal && (a = (e) => Math.round(e * 10) / 10),
    e >= x.PerYear * 2)
  )
    return Y(i + `XYears`, a(e / x.PerYear));
  if (e >= x.PerYear)
    return (
      (e -= x.PerYear),
      e >= x.PerMonth * 2 && !r.bForceSingleUnits
        ? Y(i + `1YearXMonths`, a(e / x.PerMonth))
        : Y(i + `1Year`)
    );
  if (e >= x.PerMonth * 2) return Y(i + `XMonths`, a(e / x.PerMonth));
  if (e >= x.PerWeek * 2) return Y(i + `XWeeks`, a(e / x.PerWeek));
  if (e >= x.PerWeek) return Y(i + `1Week`, a(e / x.PerWeek));
  if (e >= x.PerDay * 2) return Y(i + `XDays`, a(e / x.PerDay));
  if (e >= x.PerDay)
    return (
      (e -= x.PerDay),
      e >= x.PerHour * 2 && !r.bForceSingleUnits
        ? Y(i + `1DayXHours`, a(e / x.PerHour))
        : Y(i + `1Day`)
    );
  if (e >= x.PerHour * 2) return Y(i + `XHours`, a(e / x.PerHour));
  if (e >= x.PerHour)
    return (
      (e -= x.PerHour),
      e >= x.PerMinute * 2 && !r.bForceSingleUnits
        ? Y(i + `1HourXMinutes`, a(e / x.PerMinute))
        : Y(i + `1Hour`)
    );
  if (e >= x.PerMinute * 2) {
    let t = Math.floor(e / x.PerMinute),
      n = e % x.PerMinute;
    return !r.bHighGranularity || n == 0
      ? Y(i + `XMinutes`, a(e / x.PerMinute))
      : n == 1
        ? Y(i + `XMinutes1Second`, t)
        : Y(i + `XMinutesXSeconds`, t, n);
  }
  if (e >= x.PerMinute) {
    let t = e % x.PerMinute;
    return !r.bHighGranularity || t == 0
      ? Y(i + `1Minute`)
      : t == 1
        ? Y(i + `1Minute1Second`)
        : Y(i + `1MinuteXSeconds`, t);
  }
  return r.bHighGranularity
    ? e == 1
      ? Y(i + `1Second`)
      : Y(i + `XSeconds`, e)
    : Y(i + `LessThanAMinute`);
}
function ct(e, t, n) {
  let r;
  r =
    t === void 0 || t === !0 || t === !1
      ? { weekday: n ? `long` : `short`, year: t ? void 0 : `numeric` }
      : t;
  let i = new Date(e * 1e3),
    a = {
      weekday: `short`,
      month: `long`,
      day: `numeric`,
      year: `numeric`,
      ...r,
    };
  return i.toLocaleDateString(Q.GetPreferredLocales(), a);
}
function lt(e, t, n = !1) {
  let r = new Date(e * 1e3),
    i = new Date(t * 1e3);
  return !n &&
    (r.getFullYear() != i.getFullYear() ||
      r.getMonth() != i.getMonth() ||
      r.getDate() != i.getDate())
    ? ut(e, t)
    : R(e) + ` - ` + R(t);
}
function ut(e, t, n) {
  let r = new Date(e * 1e3),
    i = new Date(t * 1e3),
    a = new Date();
  if (
    r.getFullYear() != i.getFullYear() ||
    a.getFullYear() != r.getFullYear() ||
    n
  )
    return `${I(e)} - ${I(t)}`;
  let o = { month: `short`, day: `numeric` },
    s = r.toLocaleDateString(Q.GetPreferredLocales(), o) + ` - `;
  return r.getMonth() == i.getMonth()
    ? s + i.toLocaleDateString(Q.GetPreferredLocales(), { day: `numeric` })
    : s + i.toLocaleDateString(Q.GetPreferredLocales(), o);
}
function I(e, t) {
  let n = new Date(e * 1e3),
    r = { year: `numeric`, month: `short`, day: `numeric`, ...t };
  return n.toLocaleDateString(Q.GetPreferredLocales(), r);
}
function dt(e) {
  return q(new Date(e * 1e3));
}
var L = new Map();
function ft(e) {
  let t = L.get(e);
  if (t === !0 || t === !1) return t;
  let n = new Date();
  return (
    n.setHours(15),
    (t =
      n.toLocaleTimeString(e, { hour: `numeric` }) ==
      n.toLocaleTimeString(e, { hour: `numeric`, hour12: !1 })),
    L.set(e, t),
    t
  );
}
function R(e, t, n) {
  let r = new Date(e * 1e3),
    i = { hour: `numeric`, minute: `2-digit`, hourCycle: `h23` },
    a = { hour: `numeric`, minute: `2-digit` },
    o = Q.GetPreferredLocales(),
    s = { ...(t?.bForce24HourClock || ft(o[0]) ? i : a), ...n };
  return r.toLocaleTimeString(o, s);
}
var z = new Map();
function pt(e, t, n = !0, r = !0, i = !1) {
  let a = new Date(),
    o = new Date(e * 1e3);
  if (o.getFullYear() != a.getFullYear()) return I(e);
  r && F(new Date().setHours(24, 0, 0, 0) - a.getTime());
  let s = new Date();
  if ((s.setHours(0, 0, 0, 0), n)) {
    if (o >= s) {
      if ((s.setDate(s.getDate() + 1), o < s)) return Y(`#Time_Today`);
      if ((s.setDate(s.getDate() + 1), o < s)) return Y(`#Time_Tomorrow`);
    } else if ((s.setDate(s.getDate() - 1), o >= s))
      return Y(`#Time_Yesterday`);
  }
  let c = { month: t ? `long` : `short`, day: `numeric` };
  i && (c.weekday = `long`);
  let l = o.setHours(0, 0, 0, 0) + c.month,
    u = z.get(l);
  return (
    u ||
    ((u = o.toLocaleDateString(Q.GetPreferredLocales(), c)), z.set(l, u), u)
  );
}
function mt(e, t, n, r) {
  return (
    _t(new Date(e * 1e3), !1, !1) +
    ` ` +
    R(e, { bForce24HourClock: t }, { timeZone: r }) +
    ` ` +
    n
  );
}
function ht(e, t) {
  let n = new Date(e * 1e3),
    r = new Date(),
    i = {
      bGranularFutureTime: !1,
      bGranularTodayTimeOnly: !1,
      bGranularToday: !1,
      bGranularYesterday: !1,
      bGranularWeek: !1,
      bGranularPast: !1,
      bAbbreviateDayOfWeek: !1,
      bForce24HourClock: !1,
      ...t,
    };
  if (n > r) {
    if (!i.bGranularFutureTime)
      return (
        F(Math.min(n.getTime() - r.getTime(), at)),
        n.getFullYear() == r.getFullYear() ? K(n) : q(n)
      );
    F(new Date().setHours(24, 0, 0, 0) - r.getTime());
    let e = new Date();
    return (
      e.setHours(0, 0, 0, 0),
      e.setDate(e.getDate() + 1),
      n < e
        ? Y(`#Time_Today`)
        : (e.setDate(e.getDate() + 1),
          n < e
            ? Y(`#Time_Tomorrow`)
            : (e.setDate(e.getDate() + 5),
              n < e ? vt(n) : G(n, !0, i.bAbbreviateDayOfWeek)))
    );
  }
  F(new Date().setHours(24, 0, 0, 0) - r.getTime());
  let a = new Date();
  if ((a.setHours(0, 0, 0, 0), n >= a))
    return i.bGranularToday
      ? i.bGranularTodayTimeOnly
        ? R(e, { bForce24HourClock: i.bForce24HourClock })
        : Y(`#Time_Today_At`, R(e, { bForce24HourClock: i.bForce24HourClock }))
      : Y(`#Time_Today`);
  if ((a.setDate(r.getDate() - 1), n >= a))
    return i.bGranularYesterday
      ? Y(
          `#Time_Yesterday_At`,
          R(e, { bForce24HourClock: i.bForce24HourClock }),
        )
      : Y(`#Time_Yesterday`);
  a.setDate(r.getDate() - 6);
  let o = new Date(a);
  if (i.bGranularWeek && n >= o) return G(n, !1, !i.bAbbreviateDayOfWeek);
  if (i.bGranularPast)
    return Y(
      `#Time_Past_At`,
      ct(e, n.getFullYear() == r.getFullYear(), !i.bAbbreviateDayOfWeek),
      R(e, { bForce24HourClock: i.bForce24HourClock }),
    );
  if (n >= o) return Y(`#TimeSince_ThisWeek`);
  if (n.getMonth() == r.getMonth() && n.getFullYear() == r.getFullYear()) {
    let e = Math.floor((o.valueOf() - n.valueOf()) / (x.PerWeek * 1e3)) + 1;
    return e == 1 ? Y(`#TimeSince_1Week`) : Y(`#TimeSince_XWeeks`, e);
  }
  return n.getFullYear() == r.getFullYear() ? K(n) : q(n);
}
var B = new Map(),
  V = new Map(),
  H = new Map(),
  U = new Map(),
  W = new Map(),
  gt = new Map();
function _t(e, t = !1, n = !0) {
  let r = {
      weekday: n ? `long` : `short`,
      day: `numeric`,
      month: t ? `long` : `short`,
      year: `numeric`,
    },
    i = e.setHours(0, 0, 0, 0) + r.weekday + r.month,
    a = W.get(i);
  return (
    a ||
    ((a = e.toLocaleDateString(Q.GetPreferredLocales(), r)), W.set(i, a), a)
  );
}
function G(e, t = !1, n = !0) {
  let r = {
      weekday: n ? `long` : `short`,
      day: `numeric`,
      month: t ? `long` : `short`,
    },
    i = e.setHours(0, 0, 0, 0) + r.weekday + r.month,
    a = W.get(i);
  return (
    a ||
    ((a = e.toLocaleDateString(Q.GetPreferredLocales(), r)), W.set(i, a), a)
  );
}
function vt(e) {
  let t = B.get(e.getDay());
  return (
    t ||
    ((t = e.toLocaleDateString(Q.GetPreferredLocales(), { weekday: `long` })),
    B.set(e.getDay(), t),
    t)
  );
}
function K(e) {
  let t = V.get(e.getMonth());
  return (
    t ||
    ((t = e.toLocaleDateString(Q.GetPreferredLocales(), { month: `long` })),
    V.set(e.getMonth(), t),
    t)
  );
}
function yt(e) {
  let t = gt.get(e.getMonth());
  return (
    t ||
    ((t = e.toLocaleDateString(Q.GetPreferredLocales(), { month: `short` })),
    gt.set(e.getMonth(), t),
    t)
  );
}
function bt(e) {
  let t = H.get(e.getFullYear());
  return (
    t ||
    ((t = e.toLocaleDateString(Q.GetPreferredLocales(), { year: `numeric` })),
    H.set(e.getFullYear(), t),
    t)
  );
}
function q(e) {
  let t = e.getMonth() + 12 * e.getFullYear(),
    n = U.get(t);
  return (
    n ||
    ((n = e.toLocaleDateString(Q.GetPreferredLocales(), {
      month: `long`,
      year: `numeric`,
    })),
    U.set(t, n),
    n)
  );
}
function xt(e, t) {
  switch (e.getUTCMonth()) {
    case 0:
    case 1:
    case 2:
      return Y(
        t ? `#Time_QuarterOfYear_Expanded_Q1` : `#Time_QuarterOfYear_Q1`,
        e.getUTCFullYear(),
      );
    case 3:
    case 4:
    case 5:
      return Y(
        t ? `#Time_QuarterOfYear_Expanded_Q2` : `#Time_QuarterOfYear_Q2`,
        e.getUTCFullYear(),
      );
    case 6:
    case 7:
    case 8:
      return Y(
        t ? `#Time_QuarterOfYear_Expanded_Q3` : `#Time_QuarterOfYear_Q3`,
        e.getUTCFullYear(),
      );
    default:
      return Y(
        t ? `#Time_QuarterOfYear_Expanded_Q4` : `#Time_QuarterOfYear_Q4`,
        e.getUTCFullYear(),
      );
  }
}
function St(e) {
  let t = Math.floor(e / x.PerYear),
    n = Math.floor(e / x.PerMonth),
    r = Math.floor((e % x.PerMonth) / x.PerDay),
    i = Math.floor((e % x.PerDay) / x.PerHour),
    a = Math.floor((e % x.PerHour) / x.PerMinute);
  return (
    (e %= x.PerMinute),
    t > 0
      ? Y(`#TimeRemaining_MoreThanOneYear`)
      : n > 0
        ? Y(`#TimeRemaining_MonthsDays`, n, r)
        : r > 0
          ? Y(
              `#TimeRemaining_DaysHoursMinutes`,
              r,
              i.toString().padStart(2, `0`),
              a.toString().padStart(2, `0`),
            )
          : i > 0
            ? Y(
                `#TimeRemaining_HoursMinutesSeconds`,
                i.toString().padStart(2, `0`),
                a.toString().padStart(2, `0`),
                e.toString().padStart(2, `0`),
              )
            : Y(
                `#TimeRemaining_MinutesSeconds`,
                a.toString().padStart(2, `0`),
                e.toString().padStart(2, `0`),
              )
  );
}
function Ct(e, t, n) {
  for (; e.length < t;) e = n + e;
  return e;
}
function wt(e) {
  return (
    (e === void 0 || isNaN(e)) && (e = 0),
    {
      hours: Math.floor(e / 3600),
      minutes: Math.floor((e % 3600) / 60),
      seconds: Math.floor(e % 60),
      fraction: e - Math.floor(e),
    }
  );
}
function Tt(e, t, n) {
  let r = e < 0;
  e = r ? 0 - e : e;
  let i = wt(e),
    a = Ct(i.seconds.toString(), 2, `0`),
    o = i.fraction.toFixed(2).split(`.`)[1],
    s = t ?? !0,
    c = !s || o == `00`;
  r && i.hours == 0 && i.minutes == 0 && i.seconds == 0 && c && (r = !1);
  let l = ``;
  if (i.hours) {
    let e = Ct(i.minutes.toString(), 2, `0`);
    l = Y(
      s
        ? `#Duration_HourMinuteSecondMillisecond`
        : `#Duration_HourMinuteSecond`,
      i.hours,
      e,
      a,
      o,
    );
  } else {
    let e = i.minutes.toString(),
      t = s ? `#Duration_MinuteSecondMillisecond` : `#Duration_MinuteSecond`;
    l = E.Localize(t, e, a, o);
  }
  return (
    r && (l = n ? E.Localize(`#Duration_WrittenNegation`, l) : `-` + l), l
  );
}
function Et(e) {
  let t = wt(e),
    n = t.hours * 60 + t.minutes,
    r = t.hours,
    i = Math.floor(t.hours / 24),
    a = Math.floor(i / 30);
  return a > 1
    ? Y(`#ReadableDuration_Months`, a)
    : a === 1
      ? Y(`#ReadableDuration_OneMonth`, i)
      : i > 1
        ? Y(`#ReadableDuration_Days`, i)
        : r > 2
          ? Y(`#ReadableDuration_Hours`, r)
          : n > 2
            ? Y(`#ReadableDuration_Minutes`, n)
            : Y(
                n > 1
                  ? `#ReadableDuration_OneMinute`
                  : `#ReadableDuration_LessThanOneMinute`,
              );
}
var J = class e {
  m_mapTokens = new Map();
  m_mapFallbackTokens = new Map();
  m_cbkTokensChanged = new fe();
  m_rgLocalesToUse;
  m_bReportIndividualMissingTokens = !0;
  m_bReady = !1;
  static GetLanguageFallback(e) {
    return e === `sc_schinese` ? `schinese` : `english`;
  }
  static GetELanguageFallback(e) {
    return e === 29 ? 6 : 0;
  }
  static IsELanguageValidInRealm(e, t) {
    return t === (e === 29 ? c.k_ESteamRealmChina : c.k_ESteamRealmGlobal);
  }
  static GetLanguageListForRealms(e) {
    let t = [];
    for (let n = 0; n < 32; n++)
      for (let r of e)
        if (this.IsELanguageValidInRealm(n, r)) {
          t.push(n);
          break;
        }
    return t;
  }
  InitFromObjects(e, t, n, r) {
    (r && (this.m_bReportIndividualMissingTokens = !1),
      n || this.m_mapTokens.clear(),
      this.AddTokens(e, t || {}),
      this.m_cbkTokensChanged.Dispatch());
  }
  InitDirect(e, t) {
    (this.m_mapTokens.clear(),
      this.m_mapFallbackTokens.clear(),
      this.AddTokens(e, t),
      this.m_cbkTokensChanged.Dispatch());
  }
  SetReady(e) {
    this.m_bReady = e;
  }
  DisableMissingTokenReports() {
    this.m_bReportIndividualMissingTokens = !1;
  }
  AddTokens(e, t) {
    (Object.keys(e).forEach((t) => {
      this.m_mapTokens.set(t, e[t]);
    }),
      t &&
        Object.keys(t).forEach((e) => {
          (this.m_mapTokens.has(e) || this.m_mapTokens.set(e, t[e]),
            this.m_mapFallbackTokens.set(e, t[e]));
        }));
  }
  GetTokensChangedCallbackList() {
    return this.m_cbkTokensChanged;
  }
  GetPreferredLocales() {
    return this.m_rgLocalesToUse
      ? this.m_rgLocalesToUse
      : navigator && navigator.languages
        ? navigator.languages
        : [`en-US`];
  }
  GetELanguageFallbackOrder(t = null) {
    let n = [];
    return (
      n.push(g(_.LANGUAGE)),
      (_.SUPPORTED_LANGUAGES || []).forEach((e) => {
        e.value != _.LANGUAGE && n.push(g(e.value));
      }),
      t &&
        e.GetLanguageListForRealms(t).forEach((e) => {
          n.indexOf(e) == -1 && n.push(e);
        }),
      n
    );
  }
  SetPreferredLocales(e) {
    this.m_rgLocalesToUse = e;
  }
  BLooksLikeToken(e) {
    return !!e && e.length > 0 && e.charAt(0) == `#`;
  }
  LocalizeIfToken(e, t) {
    return this.BLooksLikeToken(e) ? this.LocalizeString(e, t) : e;
  }
  LocalizeString(e, t) {
    if (!this.BLooksLikeToken(e)) return;
    let n = this.m_mapTokens.get(e.substring(1));
    if (n === void 0) {
      if (E.HasKey(e)) return E.Localize(e);
      this.m_mapTokens.size === 0
        ? v(
            !1,
            `Attempting to localize token '${e}' with no tokens in our map for language '${_.LANGUAGE}'. SharedLoc ready: ${E.IsReady()}. site has inited: ${this.m_bReady}`,
          )
        : !t &&
          this.m_bReportIndividualMissingTokens &&
          ne().ReportError(
            Error(
              `Unable to find localization token '${e}' for language '${_.LANGUAGE}', ${this.m_mapTokens.size} tokens in map. SharedLoc ready: ${E.IsReady()}. site has inited: ${this.m_bReady}`,
            ),
            { bIncludeMessageInIdentifier: !0 },
          );
    } else return n;
  }
  LocalizeStringFromFallback(e) {
    if (!e || e.length == 0 || e.charAt(0) != `#`) return;
    let t = this.m_mapFallbackTokens.get(e.substring(1));
    if (t !== void 0) return t;
  }
  static GetTokenWithFallback(t) {
    if (!t) return ``;
    let n = g(_.LANGUAGE),
      r = t.find((e) => e.language == n);
    if (r) return r.localized_string;
    let i = e.GetELanguageFallback(n);
    return t.find((e) => e.language == i)?.localized_string ?? ``;
  }
  static BHasTokenLanguage(e, t) {
    return !!t.find((t) => t.language == e);
  }
};
function Y(e, ...t) {
  let n = Q.LocalizeString(e);
  return n === void 0 ? e : jt(n, ...t);
}
function X(e, ...t) {
  let n = Q.LocalizeString(e);
  if (n === void 0) return e;
  let r = [],
    i = /(.*?)%(\d+)\$s/g,
    a = 0,
    o;
  for (; (o = i.exec(n));) {
    ((a += o[0].length), r.push(o[1]));
    let e = parseInt(o[2]);
    e >= 1 && e <= t.length && r.push(t[e - 1]);
  }
  return (r.push(n.substr(a)), y.createElement(y.Fragment, null, ...r));
}
function Dt(e, t, ...n) {
  return t === 1 || t === `1`
    ? X(e, t, ...n)
    : X(e + `_Plural`, t.toLocaleString(Q.GetPreferredLocales()), ...n);
}
function Ot(e, ...t) {
  let n = Q.LocalizeIfToken(e);
  return n === void 0 ? e : Z(n, ...t);
}
function kt(e, t, ...n) {
  let r;
  return (
    (r = Y(t === 1 || t === `1` ? e : e + `_Plural`, t)),
    r === void 0 ? e : Z(r, ...n)
  );
}
function Z(e, ...t) {
  let n = [],
    r = new RegExp(/(.*?)<(\d+)>(.*?)<\/(\2)>/, `gs`),
    i = 0,
    a;
  for (; (a = r.exec(e));) {
    ((i += a[0].length), n.push(a[1]));
    let e = parseInt(a[2]),
      r = a[3] || ``,
      o = Z(r, ...t),
      s =
        e >= 1 && e <= t.length && t[e - 1]
          ? y.cloneElement(t[e - 1], {}, r ? o : null)
          : r;
    n.push(s);
  }
  return (n.push(e.substr(i)), y.createElement(y.Fragment, null, ...n));
}
function At(e, t, ...n) {
  return Y(t === 1 || t === `1` ? e : e + `_Plural`, t, ...n);
}
function jt(e, ...t) {
  return (
    t.length == 0 ||
      (e = e.replace(/%(?:(\d+)\$)?s/g, function (e, n) {
        if (n <= t.length && n >= 1) {
          let e = t[n - 1];
          return String(e ?? ``);
        }
        return e;
      })),
    e
  );
}
var Mt = class e {
    static Set(e, t, n) {
      if (((e ||= he([], 32, null)), e.length <= t)) {
        if (t >= 32) return e;
        e = he(e, t + 1, null);
      }
      return ((e[t] = n), e);
    }
    static Get(e, t) {
      return (e && e.length > t && e[t]) || ``;
    }
    static GetWithFallback(t, n) {
      return t ? e.Get(t, n) || e.Get(t, J.GetELanguageFallback(n)) : null;
    }
    static BHas(e, t) {
      return !!(e && e.length > t && e[t]);
    }
  },
  Nt = {
    english: `en`,
    german: `de`,
    french: `fr`,
    italian: `it`,
    korean: `ko`,
    latam: `es-419`,
    spanish: `es`,
    schinese: `zh-cn`,
    tchinese: `zh-tw`,
    russian: `ru`,
    thai: `th`,
    japanese: `ja`,
    brazilian: `pt-br`,
    portuguese: `pt`,
    polish: `pl`,
    danish: `da`,
    dutch: `nl`,
    finnish: `fi`,
    norwegian: `no`,
    swedish: `sv`,
    hungarian: `hu`,
    czech: `cs`,
    romanian: `ro`,
    turkish: `tr`,
    arabic: `ar`,
    bulgarian: `bg`,
    greek: `el`,
    ukrainian: `uk`,
    vietnamese: `vi`,
    indonesian: `id`,
    malay: `ms`,
    sc_schinese: `zh-cn`,
    koreana: `ko`,
  },
  Pt = {
    en: 0,
    "en-US": 0,
    de: 1,
    "de-DE": 1,
    fr: 2,
    "fr-FR": 2,
    it: 3,
    "it-IT": 3,
    ko: 4,
    "ko-KR": 4,
    es: 5,
    "es-ES": 5,
    "zh-cn": 6,
    "zh-CN": 6,
    "zh-tw": 7,
    "zh-TW": 7,
    ru: 8,
    "ru-RU": 8,
    th: 9,
    "th-TH": 9,
    ja: 10,
    "ja-JP": 10,
    pt: 11,
    "pt-PT": 11,
    pl: 12,
    "pl-PL": 12,
    da: 13,
    "da-DK": 13,
    nl: 14,
    "nl-NL": 14,
    fi: 15,
    "fi-FI": 15,
    nb: 16,
    "nb-NO": 16,
    sv: 17,
    "sv-SE": 17,
    hu: 18,
    "hu-HU": 18,
    cs: 19,
    "cs-CZ": 19,
    ro: 20,
    "ro-RO": 20,
    tr: 21,
    "tr-TR": 21,
    "pt-BR": 22,
    bg: 23,
    "bg-BG": 23,
    el: 24,
    "el-GR": 24,
    ar: 25,
    "ar-SA": 25,
    uk: 26,
    "uk-UA": 26,
    "es-419": 27,
    vi: 28,
    "vi-VN": 28,
    id: 30,
    "id-ID": 30,
    ms: 30,
    "ms-MY": 30,
  };
function Ft() {
  return Nt[_.LANGUAGE] || null;
}
function It(e) {
  return Nt[e];
}
function Lt(e = !1) {
  let t = new Map();
  for (let n = 0; n < 32; ++n) {
    if (n == 25 || (n == 29 && !e)) continue;
    let r = h(n);
    t.set(r, Y(`#Language_` + r));
  }
  return t;
}
function Rt(e) {
  return (
    typeof e == `number` && (e = h(e)),
    e === `none` ? `None` : Y(`#language_selection_${e}`)
  );
}
function zt(e, t) {
  let n = [];
  return (
    e.forEach((e, r, i) => {
      let a = t(e, r, i);
      n.push(a);
    }),
    n
  );
}
var Q = new J();
window.LocalizationManager = Q;
function Bt(e, t) {
  return ge(
    (n) => {
      if (!n) return;
      let r = n.ownerDocument.defaultView;
      if (!r) return;
      let i = !0,
        a = t(r, (t) => {
          i && t.length && e(t[t.length - 1]);
        });
      return (
        a.observe(n),
        () => {
          ((i = !1), a.disconnect());
        }
      );
    },
    [e, t],
  );
}
function Vt(e) {
  return Bt(
    e,
    y.useCallback(
      (e, t) =>
        e.ResizeObserver
          ? new e.ResizeObserver(t)
          : (v(!1, `ResizeObserver is not available`),
            { observe: () => {}, unobserve: () => {}, disconnect: () => {} }),
      [],
    ),
  );
}
function Ht(e, t) {
  let n = t?.root,
    r = t?.rootMargin,
    i = t?.threshold;
  return Bt(
    e,
    y.useCallback(
      (e, t) =>
        new e.IntersectionObserver(t, { root: n, rootMargin: r, threshold: i }),
      [n, r, i],
    ),
  );
}
function Ut(e, t) {
  let n = y.useRef(void 0),
    r = y.useRef(e);
  return (
    (r.current = e),
    Ht(
      y.useCallback((e) => {
        let t = r.current;
        (!n.current && e.isIntersecting && t.onEnter?.(e),
          n.current && !e.isIntersecting && t.onLeave?.(e),
          t.onIntersectionChange?.(e),
          (n.current = e.isIntersecting));
      }, []),
      t,
    )
  );
}
function Wt(e, ...t) {
  let n = new e.ownerDocument.defaultView.ResizeObserver(...t);
  return (n.observe(e), n);
}
function Gt(e, ...t) {
  let n = new e.ownerDocument.defaultView.IntersectionObserver(...t);
  return (n.observe(e), n);
}
function $(e) {
  if (e === void 0)
    return (console.error(`Cannot GetHostname on empty URL`), ``);
  let t = RegExp(
      `^(steam://openurl(_external)?/)?((f|ht)tps?://)?([^@/?#]*@)?([^/#?]+)`,
      `im`,
    ),
    n = e.match(t);
  return n && n.length > 5 ? n[6].toString() : e;
}
function Kt(e) {
  let t = $(e);
  return (t.startsWith(`www.`) && (t = t.slice(4)), t);
}
function qt(e) {
  return e
    .replace(/{STEAM_CLAN_IMAGE}/g, `${o.CLAN_CDN_ASSET_URL}images/`)
    .replace(/{STEAM_CLAN_LOC_IMAGE}/g, `${o.CLAN_CDN_ASSET_URL}images/`);
}
function Jt(e) {
  return (
    e &&
    (o.EUNIVERSE == 1 &&
      (e.substring(0, 5) == `http:` && (e = `https:` + e.substring(5)),
      v(o.MEDIA_CDN_URL, `Media CDN not setup`),
      (e = e.replace(/https:\/\/steamcdn-a.akamaihd.net\//g, o.MEDIA_CDN_URL)),
      (e = e.replace(/https:\/\/media.steampowered.com\//g, o.MEDIA_CDN_URL)),
      (e = e.replace(
        /https:\/\/cdn.akamai.steamstatic.com\//g,
        o.MEDIA_CDN_URL,
      )),
      (e = e.replace(
        /https:\/\/cdn.cloudflare.steamstatic.com\//g,
        o.MEDIA_CDN_URL,
      )),
      (e = e.replace(
        /https:\/\/cdn.edgecast.steamstatic.com\//g,
        o.MEDIA_CDN_URL,
      )),
      (e = e.replace(
        /https:\/\/cdn.fastly.steamstatic.com\//g,
        o.MEDIA_CDN_URL,
      )),
      (e = e.replace(/https:\/\/cdn.dota2.com\//g, o.MEDIA_CDN_URL)),
      (e = e.replace(
        /https:\/\/storefront.steampowered.com\/v\/gfx\//g,
        o.MEDIA_CDN_URL + `steam/`,
      )),
      (e = e.replace(
        /https:\/\/clan.akamai.steamstatic.com\//g,
        o.CLAN_CDN_ASSET_URL,
      )),
      (e = e.replace(
        /https:\/\/clan.cloudflare.steamstatic.com\//g,
        o.CLAN_CDN_ASSET_URL,
      )),
      (e = e.replace(
        /https:\/\/clan.fastly.steamstatic.com\//g,
        o.CLAN_CDN_ASSET_URL,
      )),
      (e = e.replace(
        /https:\/\/cdn.steamcommunity.com\//g,
        o.COMMUNITY_CDN_URL,
      )),
      (e = e.replace(
        /https:\/\/community.akamai.steamstatic.com\//g,
        o.COMMUNITY_CDN_URL,
      )),
      (e = e.replace(
        /https:\/\/community.cloudflare.steamstatic.com\//g,
        o.COMMUNITY_CDN_URL,
      )),
      (e = e.replace(
        /https:\/\/community.edgecast.steamstatic.com\//g,
        o.COMMUNITY_CDN_URL,
      ))),
    (e = e.replace(/{IMG_URL}/g, _.IMG_URL)),
    (e = e.replace(/{MEDIA_CDN_URL}/g, o.MEDIA_CDN_URL)),
    (e = e.replace(/{MEDIA_CDN_COMMUNITY_URL}/g, o.MEDIA_CDN_COMMUNITY_URL)),
    (e = e.replace(/{COMMUNITY_CDN_URL}/g, o.COMMUNITY_CDN_URL)),
    (e = qt(e)),
    e)
  );
}
function Yt(e) {
  if (!e) return !0;
  let t = $(e).toLocaleLowerCase();
  return (
    [
      $(o.COMMUNITY_CDN_URL).toLocaleLowerCase(),
      $(o.MEDIA_CDN_URL).toLocaleLowerCase(),
      $(o.MEDIA_CDN_COMMUNITY_URL).toLocaleLowerCase(),
      $(o.STORE_CDN_URL).toLocaleLowerCase(),
      $(o.BASE_URL_SHARED_CDN).toLocaleLowerCase(),
      $(o.CLAN_CDN_ASSET_URL).toLocaleLowerCase(),
      $(o.VIDEO_CDN_URL).toLocaleLowerCase(),
      `support.steampowered.com`,
      `steamcdn-a.akamaihd.net`,
      `cdn.cloudflare.steamstatic.com`,
      `cdn.fastly.steamstatic.com`,
      `cdn.akamai.steamstatic.com`,
    ].indexOf(t) >= 0
  );
}
function Xt(e) {
  return _.SNR &&
    _.SNR.length > 0 &&
    e &&
    e.toLocaleLowerCase().indexOf(`snr=`) == -1
    ? e + (e.indexOf(`?`) >= 0 ? `&` : `?`) + `snr=` + _.SNR
    : e;
}
function Zt() {
  return `${o.HELP_BASE_URL}${Ft()}/`;
}
function Qt(e, t) {
  return (
    o.IN_STEAMUI &&
      !e.startsWith(`steam://`) &&
      (e = t ? `steam://openurl_external/${e}` : `steam://openurl/${e}`),
    e
  );
}
function $t(e, t, n) {
  let r = new URL(e),
    i = r.pathname.split(`/`).filter(Boolean),
    a = i.findIndex((e) => e.startsWith(t));
  return a === -1
    ? null
    : ((i[a] = i[a] + n), (r.pathname = `/` + i.join(`/`)), r.toString());
}
function en(e) {
  return e.startsWith(`http://`) || e.startsWith(`https://`);
}
function tn(e) {
  return !!e?.startsWith(`data:`);
}
export {
  F as $,
  Dt as A,
  Tt as B,
  Y as C,
  Rt as D,
  kt as E,
  ht as F,
  dt as G,
  R as H,
  G as I,
  yt as J,
  I as K,
  _t as L,
  K as M,
  q as N,
  At as O,
  xt as P,
  ut as Q,
  bt as R,
  Q as S,
  Z as T,
  lt as U,
  mt as V,
  Et as W,
  st as X,
  St as Y,
  ot as Z,
  J as _,
  $ as a,
  ze as at,
  Lt as b,
  en as c,
  He as ct,
  Gt as d,
  De as dt,
  E as et,
  Wt as f,
  Oe as ft,
  Mt as g,
  Vt as h,
  je as ht,
  Zt as i,
  C as it,
  zt as j,
  X as k,
  Xt as l,
  S as lt,
  Ht as m,
  ke as mt,
  tn as n,
  Le as nt,
  Kt as o,
  Be as ot,
  Ut as p,
  x as pt,
  pt as q,
  Yt as r,
  Re as rt,
  Qt as s,
  Ve as st,
  $t as t,
  We as tt,
  Jt as u,
  Ae as ut,
  Ft as v,
  Ot as w,
  Pt as x,
  It as y,
  ct as z,
};
