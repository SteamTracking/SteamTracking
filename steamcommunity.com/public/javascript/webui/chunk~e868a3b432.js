/**** (c) Valve Corporation. Use is governed by the terms of the Steam Subscriber Agreement http://store.steampowered.com/subscriber_agreement/.
 ****/
/* Third-party software licenses can be found at licenses.txt */
import { i as e } from "./chunk~f025431ab0.js";
import { Mr as t } from "./chunk~d3515eca4e.js";
import { n } from "./chunk~0ef0cd2c00.js";
var r = class {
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
  i = typeof window > `u` || `Deno` in globalThis;
function a() {}
function o(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function s(e) {
  return typeof e == `number` && e >= 0 && e !== 1 / 0;
}
function c(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function l(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function u(e, t) {
  return typeof e == `function` ? e(t) : e;
}
function d(e, t) {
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
      if (t.queryHash !== p(o, t.options)) return !1;
    } else if (!h(t.queryKey, o)) return !1;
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
function f(e, t) {
  let { exact: n, status: r, predicate: i, mutationKey: a } = e;
  if (a) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (m(t.options.mutationKey) !== m(a)) return !1;
    } else if (!h(t.options.mutationKey, a)) return !1;
  }
  return !((r && t.state.status !== r) || (i && !i(t)));
}
function p(e, t) {
  return (t?.queryKeyHashFn || m)(e);
}
function m(e) {
  return JSON.stringify(e, (e, t) =>
    y(t)
      ? Object.keys(t)
          .sort()
          .reduce((e, n) => ((e[n] = t[n]), e), {})
      : t,
  );
}
function h(e, t) {
  return e === t
    ? !0
    : typeof e == typeof t &&
        e &&
        t &&
        typeof e == `object` &&
        typeof t == `object`
      ? !Object.keys(t).some((n) => !h(e[n], t[n]))
      : !1;
}
function g(e, t) {
  if (e === t) return e;
  let n = v(e) && v(t);
  if (n || (y(e) && y(t))) {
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
        : ((s[o] = g(e[o], t[o])), s[o] === e[o] && e[o] !== void 0 && c++);
    }
    return i === o && c === i ? e : s;
  }
  return t;
}
function _(e, t) {
  if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
  for (let n in e) if (e[n] !== t[n]) return !1;
  return !0;
}
function v(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function y(e) {
  if (!b(e)) return !1;
  let t = e.constructor;
  if (t === void 0) return !0;
  let n = t.prototype;
  return !(
    !b(n) ||
    !n.hasOwnProperty(`isPrototypeOf`) ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function b(e) {
  return Object.prototype.toString.call(e) === `[object Object]`;
}
function x(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function S(e, t, n) {
  return typeof n.structuralSharing == `function`
    ? n.structuralSharing(e, t)
    : n.structuralSharing === !1
      ? t
      : g(e, t);
}
function C(e, t, n = 0) {
  let r = [...e, t];
  return n && r.length > n ? r.slice(1) : r;
}
function w(e, t, n = 0) {
  let r = [t, ...e];
  return n && r.length > n ? r.slice(0, -1) : r;
}
var T = Symbol();
function E(e, t) {
  return !e.queryFn && t?.initialPromise
    ? () => t.initialPromise
    : !e.queryFn || e.queryFn === T
      ? () => Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`))
      : e.queryFn;
}
var D = new (class extends r {
    #e;
    #t;
    #n;
    constructor() {
      (super(),
        (this.#n = (e) => {
          if (!i && window.addEventListener) {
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
  O = new (class extends r {
    #e = !0;
    #t;
    #n;
    constructor() {
      (super(),
        (this.#n = (e) => {
          if (!i && window.addEventListener) {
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
function k() {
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
function A(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function j(e) {
  return (e ?? `online`) !== `online` || O.isOnline();
}
var M = class extends Error {
  constructor(e) {
    (super(`CancelledError`),
      (this.revert = e?.revert),
      (this.silent = e?.silent));
  }
};
function N(e) {
  return e instanceof M;
}
function P(e) {
  let t = !1,
    n = 0,
    r = !1,
    a,
    o = k(),
    s = (t) => {
      r || (p(new M(t)), e.abort?.());
    },
    c = () => {
      t = !0;
    },
    l = () => {
      t = !1;
    },
    u = () =>
      D.isFocused() &&
      (e.networkMode === `always` || O.isOnline()) &&
      e.canRun(),
    d = () => j(e.networkMode) && e.canRun(),
    f = (t) => {
      r || ((r = !0), e.onSuccess?.(t), a?.(), o.resolve(t));
    },
    p = (t) => {
      r || ((r = !0), e.onError?.(t), a?.(), o.reject(t));
    },
    m = () =>
      new Promise((t) => {
        ((a = (e) => {
          (r || u()) && t(e);
        }),
          e.onPause?.());
      }).then(() => {
        ((a = void 0), r || e.onContinue?.());
      }),
    h = () => {
      if (r) return;
      let a,
        o = n === 0 ? e.initialPromise : void 0;
      try {
        a = o ?? e.fn();
      } catch (e) {
        a = Promise.reject(e);
      }
      Promise.resolve(a)
        .then(f)
        .catch((a) => {
          if (r) return;
          let o = e.retry ?? (i ? 0 : 3),
            s = e.retryDelay ?? A,
            c = typeof s == `function` ? s(n, a) : s,
            l =
              o === !0 ||
              (typeof o == `number` && n < o) ||
              (typeof o == `function` && o(n, a));
          t || !l
            ? p(a)
            : (n++,
              e.onFail?.(n, a),
              x(c)
                .then(() => (u() ? void 0 : m()))
                .then(() => {
                  t ? p(a) : h();
                }));
        });
    };
  return {
    promise: o,
    cancel: s,
    continue: () => (a?.(), o),
    cancelRetry: c,
    continueRetry: l,
    canStart: d,
    start: () => (d() ? h() : m().then(h), o),
  };
}
function F() {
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
var I = F(),
  L = class {
    #e;
    destroy() {
      this.clearGcTimeout();
    }
    scheduleGc() {
      (this.clearGcTimeout(),
        s(this.gcTime) &&
          (this.#e = setTimeout(() => {
            this.optionalRemove();
          }, this.gcTime)));
    }
    updateGcTime(e) {
      this.gcTime = Math.max(this.gcTime || 0, e ?? (i ? 1 / 0 : 3e5));
    }
    clearGcTimeout() {
      this.#e &&= (clearTimeout(this.#e), void 0);
    }
  },
  R = class extends L {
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
        (this.#e = B(this.options)),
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
      let n = S(this.state.data, e, this.options);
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
      return (this.#r?.cancel(e), t ? t.then(a).catch(a) : Promise.resolve());
    }
    destroy() {
      (super.destroy(), this.cancel({ silent: !0 }));
    }
    reset() {
      (this.destroy(), this.setState(this.#e));
    }
    isActive() {
      return this.observers.some((e) => u(e.options.enabled, this) !== !1);
    }
    isDisabled() {
      return this.getObserversCount() > 0
        ? !this.isActive()
        : this.options.queryFn === T ||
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
        !c(this.state.dataUpdatedAt, e)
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
            let e = E(this.options, t),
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
        ((N(e) && e.silent) || this.#o({ type: `error`, error: e }),
          N(e) ||
            (this.#n.config.onError?.(e, this),
            this.#n.config.onSettled?.(this.state.data, e, this)),
          this.scheduleGc());
      };
      return (
        (this.#r = P({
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
              ...z(t.data, this.options),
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
            return N(n) && n.revert && this.#t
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
        I.batch(() => {
          (this.observers.forEach((e) => {
            e.onQueryUpdate();
          }),
            this.#n.notify({ query: this, type: `updated`, action: e }));
        }));
    }
  };
function z(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: j(t.networkMode) ? `fetching` : `paused`,
    ...(e === void 0 && { error: null, status: `pending` }),
  };
}
function B(e) {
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
var V = e(t(), 1),
  H = n(),
  U = V.createContext(void 0),
  W = (e) => {
    let t = V.useContext(U);
    if (e) return e;
    if (!t)
      throw Error(`No QueryClient set, use QueryClientProvider to set one`);
    return t;
  },
  G = ({ client: e, children: t }) => (
    V.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e],
    ),
    (0, H.jsx)(U.Provider, { value: e, children: t })
  );
export {
  r as A,
  S as C,
  _ as D,
  l as E,
  T as O,
  h as S,
  u as T,
  i as _,
  L as a,
  d as b,
  k as c,
  C as d,
  w as f,
  p as g,
  m as h,
  z as i,
  c as k,
  O as l,
  o as m,
  W as n,
  I as o,
  E as p,
  R as r,
  P as s,
  G as t,
  D as u,
  s as v,
  g as w,
  a as x,
  f as y,
};
